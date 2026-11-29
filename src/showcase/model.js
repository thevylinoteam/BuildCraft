// Browser-only fictional demo data. No backend requests.
export const KEY='buildcraft-showcase-v1';
export const statuses=['Planned','In progress','Completed'];
export const team=['Amelia Brooks','Oliver Watts','Alex Smith','Jordan Lee'];
export const roles={manager:{email:'manager@buildcraft.example',password:'BuildDemo2027'},client:{email:'client@buildcraft.example',password:'BuildDemo2027'}};
export const seed=()=>({projects:[
{id:'p1',name:'Riverside Residences',type:'Residential',client:'Riverside Development',budget:480000,spent:292000,status:'In progress',progress:61,due:'2027-03-30'},
{id:'p2',name:'Northgate Commercial',type:'Commercial',client:'Northgate Property',budget:820000,spent:230000,status:'In progress',progress:28,due:'2027-06-18'},
{id:'p3',name:'Oakfield Refurbishment',type:'Renovation',client:'Oakfield Studio',budget:95000,spent:92000,status:'Completed',progress:100,due:'2026-11-22'}],
tasks:[{id:'t1',projectId:'p1',title:'Structural inspection',owner:team[0],status:'Completed',due:'2026-12-04'},{id:'t2',projectId:'p1',title:'Electrical first fix',owner:team[1],status:'In progress',due:'2026-12-12'},{id:'t3',projectId:'p2',title:'Foundation survey',owner:team[2],status:'Planned',due:'2026-12-15'},{id:'t4',projectId:'p3',title:'Final handover',owner:team[3],status:'Completed',due:'2026-11-22'}],
leads:[{id:'l1',name:'Morgan Taylor',email:'morgan@example.com',type:'Commercial',message:'Sample enquiry for office refurbishment.',status:'New'},{id:'l2',name:'Casey Reed',email:'casey@example.com',type:'Residential',message:'Sample extension project.',status:'Quoted'}]});
export function readDemo(){try{const raw=JSON.parse(localStorage.getItem(KEY));return raw&&Array.isArray(raw.projects)&&Array.isArray(raw.tasks)&&Array.isArray(raw.leads)?raw:seed();}catch{return seed();}}
export function writeDemo(data){try{localStorage.setItem(KEY,JSON.stringify(data));return true;}catch{return false;}}
export function metrics(data){return {active:data.projects.filter(p=>p.status==='In progress').length,open:data.tasks.filter(t=>t.status!=='Completed').length,budget:data.projects.reduce((s,p)=>s+p.budget,0),spent:data.projects.reduce((s,p)=>s+p.spent,0)};}
export function authenticate(email,password){return Object.keys(roles).find(r=>roles[r].email===email.trim().toLowerCase()&&roles[r].password===password)||null;}
export function newId(){return globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);}
