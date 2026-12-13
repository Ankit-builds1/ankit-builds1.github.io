import test from 'node:test'
import assert from 'node:assert/strict'
let handle
const origin='https://ankit-builds1.github.io'
const env={PORTFOLIO_ORIGIN:origin,SUPABASE_URL:'https://database.invalid',
 SUPABASE_SERVICE_ROLE_KEY:'fixture',RATE_SALT:'test',NVIDIA_MODEL:'test',NVIDIA_API_KEY:'fixture'}
globalThis.Deno={env:{get:key=>env[key]},serve:fn=>{handle=fn}}
await import('../supabase/functions/portfolio/index.ts')
const ask=(body,source=origin)=>handle(new Request('https://example.invalid',{
  method:'POST',headers:{origin:source,'content-type':'application/json','x-forwarded-for':'192.0.2.4'},body:JSON.stringify(body)
}))
const chat={kind:'chat',question:'Skills?',consent:true}
test('reject unknown origins, missing consent and oversized bodies before calling any service',async()=>{
 globalThis.fetch=()=>assert.fail('unexpected request')
 assert.equal((await ask(chat,'https://example.org')).status,403)
 assert.equal((await ask({...chat,consent:false})).status,400)
 assert.equal((await ask({kind:'visit'})).status,400)
 assert.equal((await ask('x'.repeat(9000))).status,413)
})
test('quota denial and database errors block all model calls',async()=>{
 globalThis.fetch=()=>Response.json(false)
 assert.equal((await ask(chat)).status,429)
 globalThis.fetch=()=>new Response(null,{status:500})
 assert.equal((await ask(chat)).status,503)
})
test('only a daily digest reaches rate limiting and only an answer reaches the visitor',async()=>{
 const calls=[]
 globalThis.fetch=(url,opts)=>{
  calls.push([url,JSON.parse(opts.body)])
  return calls.length===1?Response.json(true):Response.json({choices:[{message:{content:'Python'}}]})
 }
 const r=await ask(chat)
 assert.equal(r.headers.get('access-control-allow-origin'),origin)
 assert.deepEqual(await r.json(),{answer:'Python'})
 assert.equal(calls.length,2)
 assert.match(calls[0][1].fingerprint,/^[a-f0-9]{64}$/)
 assert.ok(!JSON.stringify(calls).includes('192.0.2.4'))
})
test('mail off prevents visit storage, quota usage and contact delivery',async()=>{
 env.RESEND_API_KEY='fixture'
 let count=0
 globalThis.fetch=()=>{count++;return Response.json(true)}
 const r=await ask({kind:'visit',consent:true,city:'',actions:[],projects:[],id:crypto.randomUUID()})
 assert.equal(r.status,503)
 assert.equal((await ask({kind:'contact',name:'Test',email:'test@example.org',subject:'Test',message:'Test'})).status,503)
 assert.equal(count,0)
})
test('a visitor cannot select recipients or add GPS data',async()=>{
 env.PORTFOLIO_MAIL_ENABLED='true'
 Object.assign(env,{MAIL_FROM:'from@example.org',ALERT_EMAIL:'owner@example.org',RESEND_API_KEY:'fixture'})
 const calls=[]
 globalThis.fetch=(url,opts)=>{calls.push(JSON.parse(opts.body));return Response.json(true)}
 const r=await ask({kind:'visit',consent:true,city:'Mumbai',actions:['resume'],projects:[],
  id:crypto.randomUUID(),to:'other@example.org',latitude:19.07})
 assert.equal(r.status,200)
 assert.deepEqual(calls[2].to,['owner@example.org'])
 assert.ok(!JSON.stringify(calls).includes('19.07'))
})
for(const [status,expected] of [[200,1],[403,2],[422,2],[429,1],[500,1]]){
 test('mail routing after HTTP '+status,async()=>{
  Object.assign(env,{PORTFOLIO_MAIL_ENABLED:'true',MAIL_FROM:'from@example.org',ALERT_EMAIL:'owner@example.org',
    ALERT_EMAIL_BACKUP:'backup@example.org',RESEND_API_KEY:'fixture'})
  const calls=[]
  globalThis.fetch=(url,opts)=>{
   if(!url.startsWith('https://api.resend.com/'))return Response.json(true)
   calls.push([JSON.parse(opts.body).to,opts.headers['Idempotency-Key']])
   return Response.json({},{status:calls.length===1?status:200})
  }
  const id=crypto.randomUUID()
  const r=await ask({kind:'visit',consent:true,id,city:'',actions:[],projects:[],to:'other@example.org'})
  assert.equal(r.status,status===200||expected===2?200:503)
  assert.equal(calls.length,expected)
  assert.deepEqual(calls[0],[['owner@example.org'],'visit-'+id])
  if(expected===2)assert.deepEqual(calls[1],[['backup@example.org'],'visit-'+id+'-backup'])
 })
}
