import test from 'node:test'
import assert from 'node:assert/strict'
import {route, alertFor,validate,contextFor} from '../supabase/functions/portfolio/logic.mjs'
import {facts,titles} from '../supabase/functions/portfolio/profile.mjs'
const env=()=> 'dummy'
const success=()=>Response.json({choices:[{message:{content:'ok'}}]})
for(const [index,expected] of ['NVIDIA','Groq','Gemini','local'].entries()){
 test('Routing stops at '+expected,async()=>{
  let calls=0
  const result=await route('projects',facts,env,async()=>calls++===index?success():new Response('',{status:429}))
  assert.equal(calls,Math.min(index+1,3))
  assert.equal(result.provider,expected)
  assert.equal(result.answer,index===3?null:'ok')
  assert.ok(!alertFor(result).text.includes('dummy'))
  assert.ok(!alertFor(result).text.includes('Replace a key'))
 })
}
test('timeout, invalid credential and successful last provider',async()=>{
 let n=0
 let r=await route('test',facts,env,async(url,{signal})=>{
  if(!n++)return new Promise((_,reject)=>signal.addEventListener('abort',()=>reject(Error())))
  if(n===2)return new Response('do not leak',{status:401})
  return success()
 },15)
 assert.equal(r.provider,'Gemini')
 assert.deepEqual(r.failures,[['NVIDIA','timeout'],['Groq','access denied']])
 assert.ok(alertFor(r).text.includes('key validity'))
})
test('no keys means no external requests',async()=>{
 let calls=0
 assert.equal((await route('hi',facts,()=>undefined,async()=>calls++)).provider,'local')
 assert.equal(calls,0)
})
test('visit requires consent, only sends whitelisted fields',()=>{
 const v={kind:'visit',id:crypto.randomUUID(),city:'Bengaluru',actions:['resume'],projects:[titles[0]],latitude:12}
 assert.equal(validate(v,titles),null)
 v.consent=true
 assert.ok(!('latitude' in validate(v,titles)))
 assert.equal(validate({...v,actions:['bogus']},titles),null)
 assert.equal(validate({...v,projects:['<script>']},titles),null)
})
test('profile retrieval includes requested evidence',()=>{
 assert.equal(titles.length,8)
 assert.match(contextFor('Where is Ankit based?',facts),/based in Bhubaneswar, Odisha/)
 assert.ok(contextFor('Auralis',facts).includes('4.78'))
 assert.doesNotMatch(facts.join(''),/\+91[ -]?\d{5}/)
})
test('provider settings stay separate and only final responses reach the visitor',async()=>{
 const models={NVIDIA_MODEL:'nvidia/nemotron-3.5-lightning-30b-a3b',GROQ_MODEL:'openai/gpt-oss-20b',GEMINI_MODEL:'gemini-3.1-flash-lite'}
 const messages=[]
 const r=await route('Where is Ankit based?',facts,k=>models[k]||'fixture',async(_,options)=>{
  messages.push(JSON.parse(options.body))
  if(messages.length===1)return Response.json({choices:[{message:{content:'<think>internal</think>'}}]})
  if(messages.length===2)return new Response(null,{status:429})
  return success()
 })
 assert.equal(r.provider,'Gemini')
 assert.equal(r.answer,'ok')
 assert.equal(messages[0].chat_template_kwargs.enable_thinking,false)
 assert.equal(messages[1].reasoning_effort,'low')
 assert.equal(messages[1].include_reasoning,false)
 assert.equal(messages[2].chat_template_kwargs,undefined)
 assert.equal(messages[2].reasoning_effort,undefined)
})
test('long chat and injected recipient are rejected or stripped',()=>{
 assert.equal(validate({kind:'chat',consent:true,question:'z'.repeat(601)},titles),null)
 const inquiry={kind:'contact',name:'Alice',email:'alice@example.org',subject:'Hello',message:'Hi',to:'other'}
 assert.equal(validate(inquiry,titles).to,undefined)
 assert.equal(validate({...inquiry,email:'x@y.org\nBcc:z@b.co'},titles),null)
})
