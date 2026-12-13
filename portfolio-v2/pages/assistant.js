// Guided replies use the same public records as the seven portfolio sections.
const guide = (() => {
  const topics = {
    projects:'🚀 Top Projects', skills:'💻 Core Skills', resume:'📄 Download Resume',
    contact:'📬 Contact Details', experience:'💼 Internships', education:'🎓 Education',
    awards:'🏅 Certifications', ongoing:'🔭 In Progress', services:'🛠️ Services', about:'👋 About Ankit'
  }
  const aside = $('aside')
  const close = '<button aria-label="Close chat" class="dismiss">'+icon('Close')+'</button>'
  aside.setAttribute('aria-label','Portfolio assistant')
  aside.innerHTML =
    '<div class="tip"><div class="heading"><img src="'+photo+'" alt=""><b>Ankit’s Assistant</b><button aria-label="Dismiss" class="dismiss">'+icon('Close')+'</button></div><p>Curious about my work? Ask about a project or get my résumé.</p></div>'+
    '<section class="chat" hidden role="dialog" aria-label="Ankit’s AI Portfolio Assistant">'+
    '<div class="guide-head"><img src="'+photo+'" alt=""><div><b>Ankit’s AI Assistant</b><small><i class="live"></i> Portfolio guide</small></div>'+
    '<button class="restart" aria-label="Restart conversation" title="Restart conversation"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4v6h6M3 10a9 9 0 1 1 2 8"/></svg></button>'+close+'</div>'+
    '<div class="thread" role="log" aria-live="polite" aria-label="Conversation" tabindex="0"></div>'+
    '<div class="composer"><form><input required maxlength="220" autocomplete="off" placeholder="Ask about Ankit’s work…" aria-label="Question"><button aria-label="Send question" disabled>'+icon('Arrow')+'</button></form>'+
    '<label class="cloud" hidden><input type="checkbox"> <span>Use cloud AI for other questions. NVIDIA, Groq or Google may receive them. Avoid personal information.</span></label></div></section>'+
    '<button class="launcher" aria-expanded="false" aria-label="Open chatbot">'+icon('Chat')+'<i class="live"></i></button>'
  const panel=$('.chat'), thread=$('.thread'), input=$('.chat form input'), send=$('.chat form button')
  const launcher=$('.launcher'), optIn=$('.cloud input')
  let cloud, version=0, waiting=false
  const hideTip=()=>{$('.tip').hidden=true}
  setTimeout(hideTip,6500)
  function toggle(open){
    hideTip()
    const wasOpen=!panel.hidden
    panel.hidden=!open
    launcher.setAttribute('aria-expanded',String(open))
    launcher.ariaLabel=open?'Close chatbot':'Open chatbot'
    launcher.innerHTML=open?icon('Close'):icon('Chat')+'<i class="live"></i>'
    if(open){
      if(!thread.childElementCount)welcome()
      input.focus({preventScroll:true})
    }else if(wasOpen)launcher.focus({preventScroll:true})
  }
  function element(tag,parent,text,cls){
    const el=document.createElement(tag)
    if(text!==undefined)el.textContent=text
    if(cls)el.className=cls
    parent.append(el)
    return el
  }
  function bubble(user=false){
    const row=element('div',thread,undefined,user?'turn visitor':'turn')
    const body=element('div',row,undefined,'bubble')
    const now=new Date()
    const time=element('time',row,now.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',hour12:true}))
    time.dateTime=now.toISOString()
    return body
  }
  function actions(parent,items){
    const group=element('div',parent,undefined,'guide-links')
    for(const [label,url] of items){
      const a=element('a',group,label)
      a.href=url
      if(url===resume)a.download='Ankit-Dash-Resume.pdf'
      else if(url.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}
    }
  }
  function suggest(parent,keys=Object.keys(topics).slice(0,4)){
    const block=element('div',parent,undefined,'suggest')
    element('strong',block,'Suggested questions')
    const grid=element('div',block)
    for(const key of keys)element('button',grid,topics[key]).dataset.ask=key
  }
  function welcome(){
    const body=bubble()
    element('strong',body,'Hi there! 👋 I’m Ankit’s AI Portfolio Assistant.')
    element('p',body,'Ask me about Ankit Dash’s '+projects.length+' featured projects, Python and PyTorch skills, '+internships.length+' internships or SAP certifications. You can also download his résumé.')
    suggest(body)
  }
  function section(body,title,detail){
    const entry=element('div',body,undefined,'guide-entry')
    element('strong',entry,title)
    if(detail)element('p',entry,detail)
    return entry
  }
  function project(body,p,index){
    const [name,repo,,stack,brief,results,demo]=p
    const entry=section(body,index?index+'. '+name:name,brief)
    element('p',entry,index?stack:results,index?'stack':'')
    if(!index)element('p',entry,stack,'stack')
    else {
      const details=element('details',entry)
      element('summary',details,'Results & evaluation')
      element('p',details,results)
    }
    const links=[['GitHub ↗',gh+'/'+repo]]
    if(demo)links.unshift(['Live demo ↗',demo])
    actions(entry,links)
  }
  function lookup(raw){
    const q=raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
    const contains=s=>q.includes(s.toLowerCase())
    const aliases=[/\bsos\b/,/auralis/,/omni\s?sight/,/cyber\s?watch/,/sleep|shhs|\beeg\b|\beog\b/,/cricbuzz|cricket/,/shadow\s?guard/,/malware/]
    const work=projects.find((p,i)=>contains(p[0])||aliases[i]?.test(q))
    const progress=ongoing.find(t=>contains(t[0].split(/[ -]/)[0])||contains(t[0]))
    const job=internships.find(t=>contains(t[2])||contains(t[2].split(' ')[0])&&t[2].split(' ')[0].length>3)
    if(/\b(resume|cv)\b/.test(q))return ['resume']
    if(progress||/upcoming|ongoing|in progress|working on/.test(q))return ['ongoing',progress]
    if(work)return ['project',work]
    if(job||/intern|experience|worked (at|for)/.test(q))return ['experience',job]
    if(/certif|credential|achievement|credly|\bsap\b|abap|oracle/.test(q))return ['awards']
    if(/college|school|diploma|degree|education|cgpa|gpa|university|graduat|b\.?tech|centurion|semester/.test(q))return ['education']
    if(/service|freelanc|pricing|rate per/.test(q))return ['services']
    if(/contact|e-?mail|hir(e|ing)|availab|reach|linkedin|github|phone|relocat|connect/.test(q))return ['contact']
    if(/project|portfolio|demo|built|gallery|work sample/.test(q))return ['projects']
    const group=skillGroups.find(g=>g[3].split('|').some(x=>x.length>2&&contains(x)))
    if(group||/skill|stack|technolog|programming|tools|framework/.test(q))return ['skills',group]
    if(/about (ankit|you|him)|who (is|are)|where|based|location|city|introduce|^hi\b|^hello\b|^hey\b/.test(q))return ['about']
    return ['unknown']
  }
  const contact=['Contact Ankit','#Contact'], about=['About Ankit','#About']
  const gallery=['View all '+projects.length+' projects','#Projects']
  function renderReply(body,key,match){
    const say=t=>element('p',body,t)
    const links=(...items)=>actions(body,items)
    switch(key){
      case 'projects':
        say('Ankit’s '+projects.length+' featured projects range from emergency message triage to sleep research. Here are five highlights.')
        projects.slice(0,5).forEach((p,i)=>project(body,p,i+1))
        links(gallery,['Visit Community SOS ↗',projects[0][6]])
        break
      case 'project':
        project(body,match)
        links(gallery)
        break
      case 'skills':
        if(match)section(body,match[0],match[3].split('|').join(', '))
        else{
          say('Ankit builds and evaluates AI systems, then connects them to web apps. Here’s his core toolkit.')
          for(const [heading,tools] of [
            ['🧠 Machine learning','Python, PyTorch, scikit-learn, XGBoost, ONNX'],
            ['🤖 Generative AI','LangGraph, LangChain, retrieval-augmented generation (RAG), Hugging Face'],
            ['🎙️ Vision & speech','OpenCV, Whisper, WebRTC, Qwen2.5-VL'],
            ['📊 Data & analytics','SQL, Pandas, PostgreSQL, Redis, Power BI'],
            ['🛠️ Web & deployment','FastAPI, React, Next.js, Docker, GitHub Actions']
          ])section(body,heading,tools)
        }
        links(['Browse all '+skillGroups.length+' skill groups','#Skills'])
        break
      case 'resume':
        say('Download Ankit’s résumé for his education, technical skills, internship experience and selected ML projects.')
        links(['Download Resume (PDF)',resume],about,contact)
        break
      case 'contact':
        say('Ankit is based in Bhubaneswar, Odisha, India. He’s open to AI/ML roles, freelance projects and relocation.')
        links([email,'mailto:'+email],['LinkedIn ↗',li],['GitHub ↗',gh],['Send an inquiry','#Contact'])
        break
      case 'experience':
        if(!match)say('Ankit’s '+internships.length+' internships cover AI engineering, machine learning and data science.')
        for(const [dates,role,company,desc] of match?[match]:internships){
          const el=section(body,company,role+' · '+dates)
          element('p',el,'“'+desc+'”')
        }
        links(['View experience','#About'])
        break
      case 'education':
        for(const [dates,title,info] of journey)section(body,title,dates+' · '+info)
        section(body,'Secondary education','Biswanath Bidya Pitha, Athagarh, Odisha · 2021')
        links(about)
        break
      case 'awards':
        say('Ankit holds '+certs.length+' SAP certifications. Each badge links to the credential.')
        for(const [title,id,date,info] of certs){
          const entry=section(body,title,date+' · '+info)
          actions(entry,[['View on Credly ↗','https://www.credly.com/badges/'+id]])
        }
        section(body,'Oracle Cloud Infrastructure','2025 Certified AI Foundations Associate · March 2026')
        links(['See achievements','#Achievements'])
        break
      case 'ongoing':
        say('These projects are in progress. Ankit has shared the following public summaries.')
        for(const item of match?[match]:ongoing)section(body,...item)
        links(gallery)
        break
      case 'services':
        say('Ankit offers the following freelance services. For a quote, send a brief with your goals and timeline.')
        for(const [title,info] of serviceList)section(body,title,info)
        links(['Explore services','#Services'],contact)
        break
      case 'about':
        say('Ankit Dash is an AI/ML and generative AI developer based in Bhubaneswar, Odisha, India. He studies computer science at Centurion University and expects to graduate in 2027.')
        say('In Community SOS, he measured how often the model caught critical messages alongside overall accuracy.')
        links(about,gallery)
        break
      default:
        say('I don’t have a confirmed answer for that. Try a project name, an internship or a skill, or ask Ankit directly.')
        links(contact)
    }
  }
  const next={
    projects:['skills','resume','contact','ongoing'],skills:['projects','awards','resume','experience'],
    resume:['projects','skills','contact','education'],contact:['projects','skills','resume','services'],
    experience:['education','awards','projects','resume'],education:['experience','awards','skills','resume'],
    awards:['skills','education','experience','resume'],about:['education','experience','services','awards'],
    ongoing:['projects','experience','skills','contact'],services:['contact','projects','resume','about']
  }
  function update(){send.disabled=waiting||!input.value.trim()}
  async function respond(raw,shortcut=false){
    const text=shortcut?topics[raw]:raw.trim()
    if(!text||waiting)return
    const exact=Object.keys(topics).find(k=>topics[k].split(' ').slice(1).join(' ').toLowerCase()===text.toLowerCase())
    const [key,match]=shortcut?[raw]:exact?[exact]:lookup(text)
    const id=version
    thread.querySelector('.suggest')?.remove()
    const question=bubble(true)
    question.textContent=text
    input.value=''
    update()
    const reply=bubble()
    const reveal=()=>{thread.scrollTop=question.parentElement.offsetTop-10}
    if(!shortcut&&!exact&&cloud&&optIn.checked&&!['contact','resume','services','awards','education','ongoing'].includes(key)){
      waiting=true;update()
      reply.textContent='Thinking…'
      reveal()
      try{
        const result=await cloud({kind:'chat',question:text,consent:true})
        if(id!==version)return
        if(!result.answer)throw Error('No answer')
        reply.textContent=result.answer
        actions(reply,[gallery,contact])
      }catch{
        if(id!==version)return
        reply.replaceChildren()
        renderReply(reply,key,match)
      }finally{
        if(id===version){waiting=false;update()}
      }
    }else renderReply(reply,key,match)
    suggest(reply,next[key])
    reveal()
  }
  $('.restart').onclick=()=>{
    version++;waiting=false;thread.replaceChildren();optIn.checked=false
    input.value='';update();welcome();input.focus({preventScroll:true})
  }
  input.oninput=update
  $('.chat form').onsubmit=e=>{e.preventDefault();respond(input.value)}
  return {toggle,hideTip,respond,enable(post){cloud=post;$('.cloud').hidden=false}}
})()
function chat(open){guide.toggle(open)}
function hideTip(){guide.hideTip()}
function answer(topic){guide.respond(topic,true)}
function enableCloudChat(post){guide.enable(post)}
