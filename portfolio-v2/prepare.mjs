import fs from 'node:fs'
import vm from 'node:vm'
// Read only the approved public content arrays from the local frontend.
const source=fs.readFileSync('pages/app.js','utf8')
function array(name,end){
  const start=source.indexOf('const '+name+'=')
  const stop=source.indexOf(end,start)
  if(start<0||stop<0)throw Error('Missing '+name)
  return vm.runInNewContext(source.slice(start,stop)+'\n'+name,{}, {timeout:500})
}
const projects=array('projects','const ongoing=')
const certs=array('certs','const internships=')
const internships=array('internships','const tech=')
const ongoing=array('ongoing','const certs=')
const skills=array('skillGroups','let category=')
const journey=array('journey','function timeline')
const titles=projects.map(p=>p[0])
const facts=[
  "Ankit Dash is an AI/ML and generative AI developer based in Bhubaneswar, Odisha, India. He is open to roles, relocation and freelance projects. Use Contact to reach him. Education: "+journey.flat().join(' ')+
  " Featured projects: "+titles.join(', ')+". Internships: "+internships.map(i=>i[2]).join(', ')+
  ". SAP certifications: "+certs.map(c=>c[0]).join(', '),
  ...projects.map(p=>[p[0],p[3],p[4],p[5]].join(' ')),
  ...internships.map(i=>"Internship "+i.join(' ')),
  ...skills.map(g=>"Skills: "+g[0]+" "+g[3].replaceAll('|',', ')),
  ...ongoing.map(p=>"In progress. Only this brief is public: "+p.join(' '))
]
fs.writeFileSync('supabase/functions/portfolio/profile.mjs','export const titles='+JSON.stringify(titles)+'\nexport const facts='+JSON.stringify(facts,null,2)+'\n')
