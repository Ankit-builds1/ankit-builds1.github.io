// Offline mode is the default. Cloud calls start only after configuration.
const remote=window.portfolioEndpoint
async function post(data){
  const r=await fetch(remote,{method:'POST',redirect:'error',credentials:'omit',
    headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(25000),
    body:JSON.stringify(data)})
  if(!r.ok)throw Error('Unavailable')
  const result=await r.json()
  if(data.kind!=='chat' && result.accepted!==true)throw Error('Unconfirmed submission')
  return result
}
if(/^https:\/\/[a-z0-9-]+\.supabase\.co\/functions\/v1\/portfolio$/.test(remote)){
  const projectsSeen=new Set(), eventsSeen=new Set()
  let sharing=false
  const share=document.createElement('button')
  share.textContent='Share visit summary'
  share.className='accent'
  if(window.portfolioMailEnabled)document.querySelector('.copyright').before(share)
  share.onclick=()=>{
    const modal=document.querySelector('dialog')
    modal.innerHTML='<form><h3>Share this visit?</h3><p>Review the projects and actions you open from now until reload before emailing Ankit. No precise location or chat text. Database copies expire after seven days. Ankit may keep the email until deleted. Contact Ankit to request deletion.</p><p id="summary"></p><label>City (optional)<input maxlength="60" name="city" autocomplete="off"></label><div class="row"><button class="btn primary"></button><button type="button" class="pill" id="cancel">No thanks</button></div><p role="status"></p></form>'
    const form=modal.querySelector('form')
    const city=form.elements.city
    city.parentNode.style.display=sharing?'block':'none'
    form.querySelector('.primary').textContent=sharing?'Email this summary':'Start locally'
    if(sharing)form.querySelector('#summary').textContent=[...projectsSeen,...eventsSeen].join(' · ')||'No actions yet.'
    const reset=()=>{sharing=false;projectsSeen.clear();eventsSeen.clear();modal.close();share.textContent='Share visit summary'}
    form.querySelector('#cancel').onclick=reset
    const cancel=form.querySelector('#cancel')
    const submit=form.querySelector('.primary')
    if(sharing)cancel.textContent='Discard'
    modal.oncancel=e=>{e.preventDefault();if(!submit.disabled)reset()}
    const id=crypto.randomUUID()
    form.onsubmit=async e=>{
      e.preventDefault()
      if(!sharing){sharing=true;share.textContent='Review or discard visit summary';modal.close();return}
      if(submit.disabled)return
      submit.disabled=cancel.disabled=city.disabled=true
      try{
        await post({kind:'visit',consent:true,id,city:city.value.trim(),projects:[...projectsSeen],actions:[...eventsSeen]})
        reset();share.textContent='Summary submitted'
      }catch{
        form.querySelector('[role=status]').textContent='Could not confirm submission. The database may retain this visit for seven days. Check your city or try later.'
        submit.disabled=cancel.disabled=city.disabled=false
      }
    }
    modal.showModal()
  }
  document.addEventListener('click',e=>{
    if(!sharing)return
    const card=e.target.closest('.flip')
    if(card)projectsSeen.add(card.querySelector('.front h3').textContent)
    const a=e.target.closest('a')
    if(a?.href===resume)eventsSeen.add('resume')
    if(a?.hostname==='github.com')eventsSeen.add('github')
    if(a?.textContent.includes('Live demo'))eventsSeen.add('demo')
    if(e.target.closest('.launcher'))eventsSeen.add('chat')
  },true)
  const faq=answer
  const choice=document.createElement('label')
  choice.style.cssText='font-weight:400;font-size:12px'
  choice.innerHTML='<input type="checkbox" style="display:inline;width:auto"> Use cloud AI. Questions may go to NVIDIA, Groq or Google. Avoid personal information.'
  document.querySelector('.chat form').after(choice)
  let busy=false
  answer=async q=>{
    if(busy||!q.trim())return
    if(!choice.querySelector('input').checked)return faq(q)
    busy=true
    const box=document.querySelector('.thread')
    const question=document.createElement('p'),reply=document.createElement('p')
    question.className='ask';question.textContent=q;reply.textContent='Thinking…'
    box.append(question,reply);box.scrollTop=box.scrollHeight
    const input=document.querySelector('.chat form input')
    input.value='';input.disabled=true
    try{
      const result=await post({kind:'chat',consent:true,question:q})
      if(!result.answer)throw Error('Local fallback')
      reply.textContent=result.answer
    }catch{
      question.remove();reply.remove();faq(q)
    }finally{
      input.disabled=false;busy=false;box.scrollTop=box.scrollHeight
    }
  }
  function wireForm(){
    const form=document.querySelector('#contact')
    if(!form)return
    const send=form.querySelector('button'),status=form.querySelector('p')
    form.elements.email.maxLength=180
    send.textContent='Send inquiry'
    status.textContent='Your message and contact details will be emailed to Ankit.'
    status.setAttribute('role','status')
    form.onsubmit=async e=>{
      e.preventDefault()
      if(send.disabled)return
      const f=new FormData(form)
      send.disabled=true
      try{
        await post({kind:'contact',name:f.get('person'),email:f.get('email'),subject:f.get('subject'),message:f.get('message')})
        status.textContent='Your inquiry has been accepted for delivery.'
        form.reset()
      }catch{status.textContent='Could not confirm delivery. Email Ankit directly at '+email}
      finally{send.disabled=false}
    }
  }
  if(window.portfolioMailEnabled){
    wireForm()
    new MutationObserver(wireForm).observe(document.querySelector('main'),{childList:true})
  }
}
