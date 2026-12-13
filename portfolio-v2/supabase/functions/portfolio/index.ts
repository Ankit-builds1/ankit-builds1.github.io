import {validate, route, alertFor} from "./logic.mjs"
import {titles,facts} from "./profile.mjs"
declare const EdgeRuntime: {waitUntil(p: Promise<unknown>):void}
const env=(name:string)=>Deno.env.get(name)
function required(name:string) {
  const value=env(name)
  if(!value) throw new Error("Missing configuration")
  return value
}
async function rpc(name:string,body:Record<string,unknown>){
  const secret=required("SUPABASE_SERVICE_ROLE_KEY")
  const r=await fetch(required("SUPABASE_URL")+"/rest/v1/rpc/portfolio_"+name,{
    method:"POST", redirect:"error", signal:AbortSignal.timeout(3500),
    headers:{apikey:secret,Authorization:"Bearer "+secret,"Content-Type":"application/json"},
    body:JSON.stringify(body)
  })
  if(!r.ok) throw new Error("Database unavailable")
  return await r.json()
}
async function mail(subject:string,text:string,id?:string,reply?:string){
  const primary=required("ALERT_EMAIL")
  const backup=env("ALERT_EMAIL_BACKUP")?.trim()
  const attempt=async(to:string,suffix:string)=>{
    const headers:Record<string,string>={"Content-Type":"application/json",Authorization:"Bearer "+required("RESEND_API_KEY")}
    if(id)headers["Idempotency-Key"]=id+suffix
    return await fetch("https://api.resend.com/emails",{
      method:"POST",headers,redirect:"error",signal:AbortSignal.timeout(5000),
      body:JSON.stringify({from:required("MAIL_FROM"),to:[to],subject,text,reply_to:reply})
    })
  }
  const first=await attempt(primary,"")
  if(first.ok)return "primary"
  // A timeout may mean the first email was accepted. Only reroute explicit rejections.
  if(backup && backup.toLowerCase()!==primary.toLowerCase() && [400,403,422].includes(first.status)){
    const retry=await attempt(backup,"-backup")
    if(retry.ok)return "backup"
    throw new Error("Backup mail HTTP "+retry.status)
  }
  throw new Error("Primary mail HTTP "+first.status)
}
async function fingerprint(req:Request){
  const ip=req.headers.get("x-forwarded-for")?.split(",")[0].trim()||"shared"
  const date=new Date().toISOString().slice(0,10)
  const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(required("RATE_SALT")+":"+date+":"+ip))
  return Array.from(new Uint8Array(buf),b=>b.toString(16).padStart(2,"0")).join("")
}
Deno.serve(async(req:Request)=>{
  const origin=req.headers.get("origin")
  if(!origin||origin!==env("PORTFOLIO_ORIGIN"))return new Response(null,{status:403})
  const headers={"Access-Control-Allow-Origin":origin,"Vary":"Origin","Access-Control-Allow-Headers":"content-type",
    "Access-Control-Allow-Methods":"POST, OPTIONS","Cache-Control":"no-store"}
  const reply=(data:unknown,status=200)=>Response.json(data,{status,headers})
  if(req.method==="OPTIONS")return new Response(null,{headers,status:204})
  if(req.method!=="POST")return reply({},405)
  if(req.headers.get("content-type")?.split(";")[0]!=="application/json")return reply({},415)
  if(Number(req.headers.get("content-length"))>8500)return reply({},413)
  try{
    const reader=req.body?.getReader()
    if(!reader)return reply({},400)
    let size=0, raw=""
    const decoder=new TextDecoder()
    while(true){
      const {done,value}=await reader.read()
      if(done)break
      if((size+=value.byteLength)>8500){await reader.cancel();return reply({},413)}
      raw+=decoder.decode(value,{stream:true})
    }
    let data
    try{data=validate(JSON.parse(raw+decoder.decode()),titles)}catch{return reply({},400)}
    if(!data)return reply({},400)
    const mailReady=env("PORTFOLIO_MAIL_ENABLED")==="true" && !!env("RESEND_API_KEY")
    if(data.kind!=="chat" && !mailReady)return reply({error:"Mail unavailable"},503)
    if(await rpc("allow",{scope:data.kind,fingerprint:await fingerprint(req)})!==true)return reply({},429)
    if(data.kind==="contact"){
      await mail("New portfolio inquiry",
        ["Website message",data.name,data.email,data.subject,data.message].join("\n\n"),undefined,data.email)
      return reply({accepted:true})
    }
    if(data.kind==="visit"){
      await rpc("visit",{session_key:data.id,shared_city:data.city||null,viewed:data.projects,events:data.actions})
      await mail("A visitor shared a portfolio summary",
        ["Shared voluntarily by a portfolio visitor.","City: "+(data.city||"Not shared"),
        "Projects opened: "+(data.projects.join(", ")||"None"),
        "Actions: "+(data.actions.join(", ")||"None")].join("\n"),"visit-"+data.id)
      return reply({accepted:true})
    }
    const observed=new Date().toISOString()
    const result=await route(data.question,facts,env)
    if(mailReady)EdgeRuntime.waitUntil((async()=>{
      const revision=await rpc("transition",{provider:result.provider,observed})
      if(revision>0){
        const {subject,text}=alertFor(result)
        await mail(subject,text+"\n"+observed,"portfolio-transition-"+revision)
      }
    })().catch(()=>console.error("Portfolio state notification failed")))
    return reply({answer:result.answer})
  }catch{
    return reply({error:"Service unavailable"},503)
  }
})
