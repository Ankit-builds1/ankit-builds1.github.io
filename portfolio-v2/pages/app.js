const $=q=>document.querySelector(q), gh='https://github.com/Ankit-builds1', li='https://www.linkedin.com/in/ankitdash05/', email='005ankitdash@gmail.com', resume=new URL('resume.pdf',document.baseURI).href, photo=new URL('me.jpg',document.baseURI).href
const paths={
Home:'M3 10l9-8 9 8v11H3z M9 21v-8h6v8',
About:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 11v6 M12 7v.3',
Skills:'M7 7l-5 5 5 5 M17 7l5 5-5 5 M14 4l-4 16',
Projects:'M2 5h7l3 3h10v12H2z M7 12v4 M11 11v5 M15 13v3',
Achievements:'M6 3h12v6a6 6 0 0 1-12 0z M6 5H2q0 7 5 7 M18 5h4q0 7-5 7 M12 15v6 M7 21h10',
Services:'M2 7h20v14H2z M9 7V3h6v4 M7 7v14 M17 7v14',
Contact:'M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4C12 24 0 11 4 3Z',
Mail:'M2 5h20v14H2z M2 6l10 8L22 6',Menu:'M3 6h18M3 12h18M3 18h18',Close:'M5 5l14 14 M19 5L5 19',
Sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2M12 21v2M1 12h2M21 12h2M4 4l2 2M18 18l2 2M20 4l-2 2M6 18l-2 2',Moon:'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',
Arrow:'M3 12h17M14 5l7 7-7 7',Download:'M12 3v12M6 10l6 6 6-6M3 16v5h18v-5',Chat:'M3 5q0-2 3-2h12q3 0 3 3v10q0 2-3 2H9l-6 4Z',Grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',List:'M3 5h18M3 12h18M3 19h18',
GitHub:'M9 22v-4c-4 1-4-2-6-2M15 22v-4q0-2-1-2c7-1 8-7 5-10l-.1-4-4 2q-3-1-6 0L5 2v4c-3 3-2 9 5 10q-1 1-1 2',
LinkedIn:'M4 9v12 M4 4v.3 M10 21V9 M10 14c0-6 10-7 10 0v7',
Chip:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3'}
const tabs=Object.keys(paths).slice(0,7)
const icon=n=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n==='LinkedIn'?3.6:1.85}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[n]}"/></svg>`
const link=(url,label,cls='')=>`<a class="${cls}" href="${url}" ${url.startsWith('https')?'target="_blank" rel="noopener"':''}>${label}</a>`
const brand='<a class="brand" href="#Home"><i>A</i><div>Ankit<b>.</b><small>AI / ML Engineer</small></div></a>'
const social=`<div class="social">${[['GitHub',gh],['LinkedIn',li],['Mail','mailto:'+email]].map(([n,url])=>`<a class="icon" aria-label="${n}" href="${url}" target="_blank" rel="noopener">${icon(n)}</a>`).join('')}</div>`
// Title, repository, category, tools, overview, evidence, demo, result, label, accent, artwork
const projects=[
  ['Community SOS','community-sos-platform','Generative AI','Python LangGraph RAG ONNX PostgreSQL','Routes multilingual emergency messages and retrieves relevant first-aid guidance.','On 50 held-out messages, the triage agent reached 98% category accuracy and 93% critical recall. Offline MiniLM reached 96% critical recall on a separate 40-message set. Retrieval Hit@1 rose from 60.7% to 82.1%.','https://community-sos-07io.onrender.com/','98%','Category accuracy','#ff7699','pulse'],
  ['Auralis','Auralis','Generative AI','React WebRTC Vite Whisper ONNX','A voice assistant that listens, responds and lets the speaker interrupt a reply.','All five detected segments were transcribed in a mid-review CPU test. In a later 10-turn local audit, median time to first synthesised audio was 4.78 seconds.','','5 / 5','Speech segments transcribed','#aa8bff','sound'],
  ['OmniSight','omnisight','Generative AI','Python FastAPI Qwen2.5-VL React','Finds clipped buttons on web pages and checks proposed fixes against a fresh screenshot.','The ML branch logged 36 attempts across two pages. Eighteen fixes passed visual rechecks for button clipping. This sample covers just one defect type.','','18 / 36','Verified UI repairs','#4fd5ea','eye'],
  ['CyberWatch','Cyberwatch_ai','Machine Learning','Python XGBoost BERT Docker','Brings six defensive ML pipelines together in one local command-line tool.','Held-out accuracy reached 97.14% for intrusion classification, 97.13% for malware families and 94.06% for traffic bursts. Each score belongs to a separate classifier.','','97.14%','Intrusion accuracy','#51d6aa','shield'],
  ['Sleep Quality & Stage Detection','sleep-quality-stage-detection','Deep Learning','Python PyTorch MNE Transformers','Classifies 30-second EEG and EOG segments and summarises a night of sleep.','DeepSleep AI scored 0.91 F1 for wake, 0.90 for NREM and 0.70 for REM on 52 held-out SHHS2 participants. REM was the most difficult stage to identify.','https://huggingface.co/spaces/Ankit-builds/deepSleep-AI','87%','Validation accuracy','#749fff','moon'],
  ['Cricbuzz LiveStats','cricbuzz-livestats','Data Analytics','Python Streamlit SQL','Pairs live cricket scores with historical match data and player comparisons.','The dashboard covers 9,400+ players and 310,000+ batting and bowling records. Its 25 SQL queries range from basic filters to window functions.','','10,000+','International matches','#ffb75e','ball'],
  ['ShadowGuardAI','shadowai-guardian','Privacy & Security','FastAPI Next.js Docker','Flags accidental exposure of sensitive information in prompts, files and Git changes.','The browser extension covers ChatGPT, Claude, Gemini, Microsoft Copilot and GitHub repository pages. The local dashboard summarises scans and exports PDF reports.','','5','Supported web platforms','#5fc9ff','lock'],
  ['Hierarchical Agentic Malware Detection','hierarchical-agentic-malware-classification','Privacy & Security','Python XGBoost ResNet18','Evaluates a two-stage classifier for identifying malware families from images.','The cascade and standalone XGBoost each classified 956 of 957 test images correctly, with F1 of 0.99895. Only four samples reached the second stage.','','99.90%','Test accuracy, rounded','#dd88f7','tree']
]
const ongoing=[
  ['AgentProof AI','A way to check whether AI agents can justify their decisions.'],
  ['Autonomous Research Agent','An assistant for exploring a research question and tracing claims to sources.'],
  ['SpectraOps-AI','A workspace for investigating layout bugs across screen sizes.']
]
const certs=[
 ['Back-End Developer – ABAP Cloud','11c3163d-149b-44dc-b0d5-bc8da0a3cedf','Nov 2026','ABAP Cloud, RAP business objects and CDS access controls.'],
 ['Data Analyst – SAP Analytics Cloud','68ec69d9-86ee-4809-af82-2f66f9bf2532','Jun 2026','Story design, data modelling, connections and planning.'],
 ['SAP Generative AI Developer','4d3d205e-abd2-4ff9-a2c0-f784bb4fc2b2','May 2026','Prompt engineering, SAP AI Core and AI orchestration.']
]
const internships=[
 ['Nov 2026 – Present','Artificial Intelligence Intern','Infosys Springboard','I work on team AI projects, integrating application components and reviewing our work with peers and mentors.'],
 ['Jul 2026 – Present','AI/ML Intern','Labmentix','I prepare data, train models and document experiments for machine learning, analytics and generative AI projects.'],
 ['Aug – Nov 2026','Generative AI Engineer Intern','Infotact Solutions','I built React dashboards and integrated WebRTC audio for Auralis. On OmniSight, I connected the FastAPI backend to a vision-language model and validated its output.'],
 ['May – Aug 2026','Data Science Intern','The Developers Arena','I explored datasets in weekly projects, revised my analysis using reviewer feedback and worked with SAP AI Launchpad.'],
 ['May – Jun 2026','Agentic AI Engineer Intern','ApexDevs','I integrated six detection pipelines in CyberWatch, packaged local inference with Docker and documented weekly milestones.'],
 ['Jun – Jul 2025','Machine Learning Intern','EdiGlobe','I cleaned at least three datasets with Pandas and NumPy, engineered features and compared classifiers using cross-validation and hyperparameter tuning.']
]
const tech=['Python','PyTorch','FastAPI','React','PostgreSQL','Docker','Redis','GitHub']
const chips=(items,logos=false)=>'<div class="chips">'+items.map(t=>`<span class="chip">${logos?`<img alt="" onerror="this.hidden=true" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${t.toLowerCase()}/${t.toLowerCase()}-original.svg">`:''}${t}</span>`).join('')+'</div>'
const lead=(tag,a,b,desc)=>`<div class="lead"><div class="eyebrow">${tag}</div><h1>${a} <span>${b}</span></h1><p>${desc}</p></div>`
const section=(tag,title)=>`<div class="section"><div class="eyebrow">${tag}</div><h2>${title}</h2></div>`
const cards=(data,action='')=>'<div class="grid">'+data.map(([title,desc,sym,extra])=>`<article class="card"><div class="tile">${icon(sym||'Chip')}</div><h3>${title}</h3><p>${desc}</p>${extra||action}</article>`).join('')+'</div>'
const focus=()=>cards([['AI agents','I build agents that record tool calls and check decisions against the evidence available at the time.','Skills'],['Applied machine learning','I compare models on held-out data, paying attention to the errors that matter for each task.','Chip'],['Model deployment','I use quantization and local inference to keep models usable when connectivity is limited.','Projects']],link('#Projects','Explore in Projects →','accent'))
const portrait=`<div class="portrait"><img class="photo" src="${photo}" alt="Ankit Dash" onerror="this.onerror=null;this.src='https://github.com/Ankit-builds1.png'">${[['','Chip','Machine learning','PyTorch'],['mid','Achievements','CGPA','8.48 / 10'],['bottom','Skills','Agentic AI','LangGraph']].map(([cls,s,k,v])=>`<div class="badge ${cls}">${icon(s)}<div><small>${k}</small>${v}</div></div>`).join('')}</div>`
const stats=items=>'<div class="stats">'+items.map(([n,t,d])=>`<div class="card"><div class="num">${n}</div><b>${t}</b><p>${d}</p></div>`).join('')+'</div>'
function home(){return `<div class="hero"><div class="intro"><div class="status"><i class="live"></i>Available for AI/ML roles <strong>CSE ’27</strong></div>
<h1>Hi, I'm <span>Ankit Dash</span></h1><h3>AI/ML Engineer & Generative AI Developer</h3>
<p>I’m a final-year computer science student at Centurion University. I build AI tools with <b>Python, PyTorch, LangGraph and FastAPI</b>. My projects range from sorting urgent SOS messages to classifying sleep stages from brain signals.</p>
${chips(tech,true)}<div class="row actions">${link('#Projects','View Projects '+icon('Arrow'),'btn primary')}${link(resume,icon('Download')+' View Resume','btn')}</div><div class="row"><small>Find me on</small>${social}</div></div>${portrait}</div>
${stats([['8.48','B.Tech CGPA','Through semester 6'],[projects.length,'Selected projects','AI, ML and analytics'],[internships.length,'Internships','AI and data science'],[certs.length,'SAP credentials','ABAP, analytics and AI']])}${section('Engineering values','How I build <span>AI systems</span>')}${focus()}`}
const journey=[['2024 – 2027','B.Tech in Computer Science & Engineering','Centurion University of Technology and Management, Bhubaneswar. Data Analytics and Machine Learning specialisation. CGPA of 8.48/10 through semester 6.'],['2021 – 2024','Diploma in Computer Science & Engineering','Dhabaleswar Institute of Polytechnic, Athagarh, Odisha. First division.']]
function timeline(){return section('Remote · India','Internship <span>experience</span>')+'<div class="timeline">'+internships.map(([dates,role,employer,desc])=>'<article><small>'+dates+'</small><h3>'+role+'</h3><b class="accent">'+employer+'</b><p>'+desc+'</p></article>').join('')+'</div>'}
function about(){return lead('About me','My path into','machine learning','From a computer science diploma to building AI tools for real-world tasks.')+`<div class="hero"><div class="intro"><h2>Hi, I’m <span>Ankit Dash</span></h2><p>I’m based in Odisha, India, and open to relocation. I like working on problems where the type of error matters. In Community SOS, for example, I measured how often the model caught a critical message, alongside overall accuracy.</p>${link(resume,'View Resume ↗','btn primary')}</div>${portrait}</div>`+timeline()+section('Academic background','Education')+journey.map(([d,t,p])=>`<article class="panel"><small class="accent">${d}</small><br><h3>${t}</h3><p>${p}</p></article>`).join('')+section('Specialisations','Primary engineering focus')+focus()}
const skillGroups=[
 ['Generative AI','Chat','LLMs, retrieval and agents','Generative AI|Large language models (LLMs)|AI agents|Agentic AI development|Multi-agent systems|Prompt engineering|AI orchestration|AI integration|RAG|LangGraph|LangChain|Embeddings|Knowledge graph reasoning|Transformers|Groq|Hugging Face|Mistral-7B|Qwen2.5-VL|Neural language models|NLP|BERT|XLM-RoBERTa|MiniLM|Fine-tuning|Knowledge distillation','Community SOS'],
 ['Machine learning','Chip','From training to evaluation','Artificial intelligence|Machine learning|Deep learning|PyTorch|TensorFlow|scikit-learn|XGBoost|Random forests|CNN|LSTM|TCN|Hierarchical clustering|Deep reinforcement learning|Transfer learning|Feature engineering|Model training|Model tuning|Cross-validation|Evaluation strategies|F1|Recall|MRR|Hit@1|ONNX|INT8 quantization|4-bit quantization|BitsAndBytes','CyberWatch'],
 ['Vision & speech','About','Images, voices and signals','Computer vision|OpenCV|Image masking|Image forgery detection|ResNet50|ResNet18|Vision-language models|Speech recognition|Whisper|Text-to-speech|Emotion recognition|Voice activity detection|MNE|EEG and EOG analysis|Time-series analysis','Auralis'],
 ['Data science','Projects','From raw data to decisions','Exploratory data analysis|Data preprocessing|Data science tools|Pandas|NumPy|Matplotlib|Seaborn|Jupyter|Power BI|Tableau|Microsoft Excel|Google Analytics|Web analytics|Big data analytics|Forecasting|Applied probability|Data visualisation|SQL|PostgreSQL|pgvector|DBMS|Redis','Cricbuzz LiveStats'],
 ['Web & software','Skills','Interfaces, APIs and fundamentals','Python|C|Java|HTML|CSS|JavaScript|React|Vite|WebRTC|Next.js|Streamlit|REST APIs|Web APIs|FastAPI|Django REST Framework|Pydantic|Celery|Computer science|Algorithms|Data structures|Operating systems|Computer networking|Modeling languages|Software development','OmniSight'],
 ['Cloud & DevOps','Services','Deployment and testing','Cloud infrastructure|Microsoft Azure Machine Learning|Azure AI Foundry|AWS fundamentals|Google Cloud fundamentals|Oracle Cloud Infrastructure|Git|GitHub|GitHub Actions|Docker|Docker Compose|Linux|Render|Neon|Hugging Face Spaces|Deployment planning|Production deployment|Hardware deployments|Model deployment|pytest|API testing|Regression testing|Debugging','Community SOS'],
 ['SAP & enterprise','Achievements','Certified SAP technologies','SAP BTP|SAP AI Core|SAP AI Launchpad|SAP Analytics Cloud|ABAP Cloud|RAP|CDS|Data modelling|Story design|Planning models|AI automation',''],
 ['Security','Chip','Defensive analysis and privacy','Malware analysis|Malware detection|Deception detection|Phishing detection|Anomaly detection|Privacy engineering|Secret scanning','ShadowGuardAI'],
 ['Professional','About','Working with teams','Research synthesis|Technical documentation|Problem solving|Teamwork|Communication|Workflow optimization|End-to-end project management|Performance appraisal|Copy testing|Computer science education','']
]
let category='All Projects', technology='All', skill='All skills',list=false
function skills(){return lead('Skills','Technical','toolkit','Search by tool, topic or skill to see where I apply it.')+
`<div class="skillbar"><input type="search" placeholder="Search skills, e.g. PyTorch or SAP…" aria-label="Search skills"><small id="skillCount" aria-live="polite"></small></div><div id="groups" class="row"></div><div id="results" class="skillgrid"></div>`}
function showSkills(){
 const query=$('.skillbar input').value.trim().toLowerCase()
 $('#groups').innerHTML=filters(['All skills',...skillGroups.map(g=>g[0])],skill,'skill')
 let count=0
 $('#results').innerHTML=skillGroups.map(([name,symbol,title,items,example],i)=>{
 if(skill!=='All skills'&&name!==skill)return ''
 let tags=items.split('|').filter(t=>(name+' '+t).toLowerCase().includes(query))
 if(!tags.length)return ''
 count+=tags.length
 return `<article class="skillset" style="--tone:${projects[i%8][9]}"><div class="heading"><div class="tile">${icon(symbol)}</div><small>${tags.length} ${tags.length===1?'skill':'skills'}</small></div><h3>${name}</h3><p>${title}</p>${chips(tags)}<div class="used">${example?`<button data-example="${example}">See ${example} ↗</button>`:link(i===6?'#Achievements':'#About',i===6?'SAP credentials ↗':'Internship experience ↗')}</div></article>`
 }).join('')||'<button class="btn" id="clearSkills">No matching skills · Reset</button>'
 $('#skillCount').textContent=count+(count===1?' skill':' skills')
}
const filters=(values,active,key)=>values.map(v=>`<button class="pill ${active===v?'active':''}" aria-pressed="${active===v}" data-${key}="${v}">${v}${key==='cat'?' · '+projects.filter(p=>v==='All Projects'||p[2]===v).length:''}</button>`).join('')
const motifs={
pulse:'M10 44H34L43 23L57 68L69 9L83 54L90 44H116',
sound:'M12 38V48M22 29V57M32 21V65M42 32V54M52 8V78M62 18V68M72 29V57M82 14V72M92 26V60M102 33V53M112 38V48',
eye:'M8 43Q64 -19 120 43Q64 105 8 43Z M83 43A19 19 0 1 1 45 43A19 19 0 1 1 83 43M70 43a6 6 0 1 1-12 0a6 6 0 1 1 12 0',
shield:'M64 6L96 18V38Q95 64 64 80Q33 64 32 38V18Z M48 41L60 53L80 31',
moon:'M79 70A34 34 0 1 1 57 9A35 35 0 0 0 79 70M84 14v20M74 24h20M105 40v10M100 45h10',
ball:'M98 43A34 34 0 1 1 30 43A34 34 0 1 1 98 43M40 19Q50 55 88 67M47 14Q57 50 93 60',
lock:'M41 35V28A23 23 0 1 1 87 28V35M33 35H95V77H33Z M69 52a5 5 0 1 1-10 0a5 5 0 1 1 10 0M64 57v8',
tree:'M53 6h22v18H53zM64 24V40M20 56V40H108V56M64 40V56M10 56h20v19H10zM54 56h20v19H54zM98 56h20v19H98z'}
function artwork(name){return `<svg class="motif" aria-hidden="true" viewBox="0 0 128 86" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="${motifs[name]}"/></svg>`}
function work(){return lead('Project portfolio','Featured','projects & systems','Flip a card to see the results, source code and available demos.')+
`<div class="jump row"><button class="pill active" data-jump="collection">Featured · ${projects.length}</button><button class="pill" data-jump="ongoing">Ongoing projects · ${ongoing.length} ↓</button></div>
<div class="panel" id="collection"><div class="toolbar"><input type="search" placeholder="Search by project or stack…" aria-label="Search projects"><small id="count" aria-live="polite"></small><button class="icon" aria-label="Grid view" data-view="grid">${icon('Grid')}</button><button class="icon" aria-label="Detailed list view" data-view="list">${icon('List')}</button></div><div class="row" id="categories"></div><div class="filters"><label>Technology<select aria-label="Filter by technology" id="tools">${['All',...new Set(projects.flatMap(p=>p[3].split(' ')))].map(t=>`<option ${t===technology?'selected':''}>${t}</option>`).join('')}</select></label></div></div><div id="results"></div>
<section id="ongoing">${section('In progress','Ongoing <span>projects</span>')}<div class="grid">${ongoing.map(([t,d])=>`<article class="card"><small class="row"><i class="live"></i> In development</small><h3>${t}</h3><p>${d}</p></article>`).join('')}</div></section>`}
function projectLinks(p){return link(gh+'/'+p[1],'GitHub ↗')+(p[6]?link(p[6],'Live demo ↗'):'')}
function flipCard(p){
 const [name,,group,tools,brief,details,,score,label,tone,symbol]=p
 return `<article class="flip" style="--tone:${tone}"><div class="rotor">
 <div class="face front"><div class="art"><small>${group}</small>${artwork(symbol)}</div><h3>${name}</h3><p>${brief}</p>${chips(tools.split(' '))}<button data-flip aria-label="Flip ${name}">View results <span>↻</span></button></div>
 <div class="face back" inert><small>${name}</small><h3>${score}</h3><strong>${label}</strong><p>${details}</p><div class="links">${projectLinks(p)}</div><button data-flip aria-label="Back to ${name}">Back to overview <span>↺</span></button></div>
 </div></article>`
}
function showProjects(){
 $('#categories').innerHTML=filters(['All Projects',...new Set(projects.map(p=>p[2]))],category,'cat')
 $('#tools').value=technology
 const query=$('input[type=search]').value.trim().toLowerCase()
 const matches=projects.filter(p=>(category==='All Projects'||category===p[2])&&(technology==='All'||p[3].split(' ').includes(technology))&&p.slice(0,6).join(' ').toLowerCase().includes(query))
 $('#count').textContent=matches.length+' found'
 document.querySelectorAll('[data-view]').forEach(b=>{let on=list===(b.dataset.view==='list');b.classList.toggle('accent',on);b.setAttribute('aria-pressed',on)})
 $('#results').className='gallery'+(list?' rows':'')
 $('#results').innerHTML=matches.map(flipCard).join('')||'<button class="btn" id="reset">No matches · Clear filters</button>'
}
function achievements(){return lead('Achievements','SAP','certifications','Three credentials in cloud development, analytics and generative AI.')+
`<div class="grid">${certs.map(([t,id,date,info])=>`<article class="card cert"><div class="heading"><b>SAP</b><small>${date}</small></div><h3>SAP Certified – ${t}</h3><p>${info}</p>${link('https://www.credly.com/badges/'+id,'View credential on Credly ↗','accent')}</article>`).join('')}</div>
${section('Project results','What I <span>measured</span>')}
<div class="split">${projects.map(p=>`<article class="card metric" style="--tone:${p[9]}"><div class="heading"><small>${p[0]}</small>${artwork(p[10])}</div><h3>${p[7]}</h3><strong>${p[8]}</strong><p>${p[5]}</p>${link(gh+'/'+p[1]+'#readme','See project notes ↗','accent')}</article>`).join('')}</div>`}
function services(){return lead('Freelance services','Web, cloud','& AI development','I help individuals and teams build websites, automate workflows and deploy AI applications.')+cards([
 ['HTML & CSS websites','Responsive portfolios, landing pages and business sites with accessible forms and mobile layouts.','Skills'],
 ['Full-stack web development','React and Next.js interfaces connected to Python APIs, PostgreSQL databases and admin dashboards.','Projects'],
 ['Cloud projects & deployment','Docker packaging, GitHub Actions, application hosting and database setup. I can also help prototype projects on Azure, AWS and Google Cloud.','Services'],
 ['AI assistants & automation','Document search, cited answers and multi-step workflows with human review.','Chat'],
 ['Machine learning','Data preparation, model training and evaluation against a baseline.','Chip'],
 ['Analytics dashboards','SQL reports and interactive dashboards in Streamlit, Tableau or Power BI.','Projects'],
 ['Backend APIs','FastAPI and Django endpoints with validation, documentation and automated tests.','Skills'],
 ['Model optimisation','ONNX inference and quantization with accuracy and latency comparisons.','Chip'],
 ['Website maintenance','Fix broken layouts, troubleshoot integrations and improve loading times.','Services']
 ],link('#Contact','Discuss a project →','accent'))+section('How I work','From idea to delivery')+stats([['01','Scope','Agree on a test case'],['02','Build','Create a prototype'],['03','Evaluate','Measure performance'],['04','Deliver','Document and deploy']])+'<div class="actions">'+link('#Contact','Discuss your project →','btn primary')+'</div>'}
function contact(){return lead('Contact','Let’s','work together','Based in Odisha, India. Open to AI/ML roles, freelance projects and relocation.')+`<div class="split"><article class="panel"><h3>Direct contact & channels</h3><p>Email</p><div class="row">${link('mailto:'+email,email)}<button class="pill" data-copy="${email}">Copy email</button></div><p>Professional profiles</p>${social}</article><form class="panel" id="contact"><h3>Send an inquiry</h3><label>Your name *<input name="person" required maxlength="90"></label><label>Email address *<input name="email" type="email" required></label><label>Subject<input name="subject" maxlength="120"></label><label>Message *<textarea name="message" rows="4" required maxlength="1200"></textarea></label><button class="btn primary">Open email draft ${icon('Arrow')}</button><p>Review and send the draft in your email app.</p></form></div>`}
let pending=''
const pages={Home:home,About:about,Skills:skills,Projects:work,Achievements:achievements,Services:services,Contact:contact}
function theme(){const light=document.body.classList.contains('light');$('#theme').innerHTML=icon(light?'Moon':'Sun');$('#theme').ariaLabel=light?'Switch to dark mode':'Switch to light mode'}
try{document.body.classList.toggle('light',localStorage.theme==='light')}catch{}
function render(){
const name=tabs.find(t=>t.toLowerCase()===location.hash.slice(1).toLowerCase())||'Home'
document.title='Ankit Dash | '+(name==='Home'?'AI & Machine Learning':name)
$('header').innerHTML=brand+'<nav>'+tabs.map(t=>`<a href="#${t}" ${name===t?'class="active" aria-current="page"':''}>${icon(t)}${t}</a>`).join('')+'</nav><div class="row">'+social+'<button id="theme" class="icon"></button><button aria-label="Toggle navigation" aria-expanded="false" class="icon menu">'+icon('Menu')+'</button></div>'
theme();$('main').innerHTML=pages[name]()
if(name==='Skills'){skill='All skills';showSkills();$('.skillbar input').oninput=showSkills}
if(name==='Projects'){category='All Projects';technology='All';showProjects();$('#tools').onchange=e=>{technology=e.target.value;showProjects()};$('input[type=search]').oninput=showProjects}
if(name==='Contact')$('#contact').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);location.href='mailto:'+email+'?subject='+encodeURIComponent(f.get('subject')||'Portfolio inquiry')+'&body='+encodeURIComponent(f.get('message')+'\n\n'+f.get('person')+'\n'+f.get('email'))}
if(name==='Projects'&&pending){$('input[type=search]').value=pending;pending='';showProjects();$('#collection').scrollIntoView()}else scrollTo(0,0)
}
$('footer').innerHTML=`<div class="footerPitch"><div><small class="row"><i class="live"></i>Available for work</small><h2>Have a project <span>in mind?</span></h2><p>Send me a short brief or a question about my work.</p></div>${link('mailto:'+email,email+' '+icon('Arrow'),'btn primary')}</div>
<div class="footerNav">${brand}<div class="row">${tabs.map(t=>link('#'+t,t)).join('')}</div>${social}</div>
<div class="heading copyright"><span>© ${new Date().getFullYear()} Ankit Dash · Odisha, India</span><button class="icon" id="top">Back to top ↑</button></div>`
const head=`<div class="heading"><img src="${photo}" alt=""><b>Ankit’s Assistant</b><button aria-label="Dismiss" class="dismiss">${icon('Close')}</button></div>`
$('aside').innerHTML=`<div class="tip">${head}<p>Have questions about my projects, skills or resume? Chat with me!</p></div><section class="chat" hidden>${head}<div class="thread" aria-live="polite"><p>Hi! Ask about Ankit’s projects, skills, internships or availability.</p></div><div class="row">${['Top projects','Core skills','Resume','Contact details'].map(t=>`<button class="pill" data-ask="${t}">${t}</button>`).join('')}</div><form><input required maxlength="220" placeholder="Ask about Ankit…" aria-label="Question"><button aria-label="Send question">${icon('Arrow')}</button></form></section><button class="launcher" aria-label="Open chatbot">${icon('Chat')}<i class="live"></i></button>`
function hideTip(){$('.tip').hidden=true}
setTimeout(hideTip,6500)
function chat(open){hideTip();$('.chat').hidden=!open;$('.launcher').ariaLabel=open?'Close chatbot':'Open chatbot';$('.launcher').innerHTML=open?icon('Close'):icon('Chat')+'<i class="live"></i>';if(open)$('.chat input').focus()}
function answer(q){
if(!q.trim())return
const box=$('.thread'), msg=document.createElement('p');msg.className='ask';msg.textContent=q;box.append(msg)
let p=projects.find(p=>q.toLowerCase().includes(p[0].toLowerCase()))||(/sleep/i.test(q)?projects[4]:/shadow/i.test(q)?projects[6]:/malware/i.test(q)?projects[7]:null)
let upcoming=ongoing.find(t=>q.toLowerCase().includes(t[0].toLowerCase()))
let result=upcoming?upcoming[1]:/ongoing|upcoming/i.test(q)?ongoing.map(t=>t[0]).join(', '):/sap|certification/i.test(q)?'Ankit has three SAP certifications. '+link('#Achievements','View credentials →','accent'):/resume|cv/i.test(q)?link(resume,'View Ankit’s resume ↗','accent'):/contact|email|hire|availab/i.test(q)?'Ankit is open to AI/ML roles and freelance projects. '+link('#Contact',email,'accent'):/skill|stack|python/i.test(q)?'Ankit works with Python, SQL, PyTorch, LangGraph, FastAPI and Docker. '+link('#Skills','All skills →','accent'):/experience|intern/i.test(q)?'Ankit’s six internships include Infosys Springboard, Labmentix, Infotact Solutions, The Developers Arena, ApexDevs and EdiGlobe. '+link('#About','Experience →','accent'):/college|degree|education|cgpa/i.test(q)?'B.Tech CSE at Centurion University, graduating July 2027. CGPA through semester 6 is 8.48/10.':p?p[4]+' '+p[5]+' '+link(gh+'/'+p[1],'Code ↗','accent'):/project|work|portfolio/i.test(q)?'Explore Community SOS, Auralis, OmniSight and five more featured projects. '+link('#Projects','All projects →','accent'):'I can answer questions about Ankit’s portfolio. Try a project name, skills, education or internships.'
let response=document.createElement('p');response.innerHTML=result;box.append(response);box.scrollTop=box.scrollHeight;$('.chat input').value=''
}
$('.chat form').onsubmit=e=>{e.preventDefault();answer($('.chat input').value)}
document.addEventListener('click',async e=>{
const a=e.target.closest('a'),b=e.target.closest('button')
if(a&&a.hash&&a.origin===location.origin){chat(false);hideTip();if(a.hash===location.hash)render()}
const flip=e.target.closest('.flip')
if(flip&&!a){
 const turn=flip.classList.toggle('flipped')
 flip.querySelector('.front').inert=turn
 flip.querySelector('.back').inert=!turn
 if(b)flip.querySelector('.face:not([inert]) button').focus({preventScroll:true})
 return
}
if(!b)return
let d=b.dataset
if(d.jump)$('#'+d.jump).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
if(d.example){category='All Projects';technology='All';location.hash='Projects';pending=d.example}
if(b.id==='clearSkills'){skill='All skills';$('.skillbar input').value='';showSkills()}
if(b.id==='theme'){document.body.classList.toggle('light');theme();try{localStorage.theme=document.body.classList.contains('light')?'light':'dark'}catch{}}
if(b.matches('.menu')){let show=$('nav').classList.toggle('open');b.setAttribute('aria-expanded',show);b.innerHTML=icon(show?'Close':'Menu')}
if(b.id==='top')scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
if(b.matches('.launcher'))chat($('.chat').hidden)
if(b.matches('.dismiss'))chat(false)
if(d.ask)answer(d.ask)
if(d.skill){skill=d.skill;showSkills()}
if(d.cat||d.tech||d.view||b.id==='reset'){
if(d.cat)category=d.cat
if(d.tech)technology=d.tech
if(d.view)list=d.view==='list'
if(b.id==='reset'){category='All Projects';technology='All';$('input[type=search]').value=''}
showProjects()}
if(d.copy){let prev=b.textContent;try{await navigator.clipboard.writeText(d.copy);b.textContent='Copied'}catch{b.textContent='Select the text to copy'}setTimeout(()=>b.textContent=prev,2000)}
})
addEventListener('keydown',e=>{if(e.key==='Escape'){chat(false);if($('nav.open'))$('.menu').click()}})
addEventListener('hashchange',render);render()
