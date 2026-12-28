if(window.self!==window.top)document.body.classList.add('embedded');
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={
 shield:'<path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z"/><path d="m9 12 2 2 4-5"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
 file:'<path d="M6 2h8l5 5v15H6z"/><path d="M14 2v6h5M9 12h7M9 16h7"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 wallet:'<rect x="3" y="5" width="18" height="15" rx="3"/><path d="M3 9V6a3 3 0 0 1 3-3h12M16 12h5v5h-5a2.5 2.5 0 0 1 0-5Z"/>',
 refresh:'<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5 9a8 8 0 0 1 14-3l1 6M4 12l1 6a8 8 0 0 0 14-3"/>',
 claim:'<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
 chart:'<path d="M4 20V4M4 20h17M8 16v-5M13 16V7M18 16V9"/>',
 bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 20h4"/>',
 down:'<path d="m6 9 6 6 6-6"/>', menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 moon:'<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>', search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6M17 2v6M3 10h18"/>',
 check:'<path d="m4 12 5 5L20 6"/>', arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 trend:'<path d="m3 17 6-6 4 4 8-10M15 5h6v6"/>'
};
function icon(n,s=19){return '<svg aria-hidden="true" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(paths[n]||paths.file)+'</svg>'}
const types=['Endowment Plan','Health Insurance','Money Back Plan','Child Plan','Pension Plan','Term Insurance'];
const statuses=['Active','Pending','Matured','Lapsed','Renewal Due'];
const frequencies=['Monthly','Quarterly','Half-Yearly','Yearly','Single Premium'];
const roles=['Admin','Manager','Agent'];
const dateStr=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
function offset(days=0,months=0){const d=new Date();d.setDate(1);d.setMonth(d.getMonth()+months);d.setDate(Math.min(new Date(d.getFullYear(),d.getMonth()+1,0).getDate(),new Date().getDate())+days);return dateStr(d)}
const today=()=>dateStr(new Date());
const formatDate=v=>v?new Date(v+'T12:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}):'—';
const money=v=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(Number(v)||0);
const compact=v=>Number(v)>=10000000?money(Number(v)/10000000)+' Cr':Number(v)>=100000?money(Number(v)/100000)+' L':money(v);
const uid=p=>p+'-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,5).toUpperCase();
function seed(){
 const names=['Aarav Sharma','Meera Patel','Rohan Mehta','Ananya Iyer','Kabir Singh','Neha Rao','Vikram Joshi','Priya Nair'];
 const holders=names.map((name,i)=>({id:'PH-'+String(1001+i),name,email:name.toLowerCase().replace(' ','.')+'@example.com',phone:'90000000'+String(10+i),dob:offset(0,-(30+i*2)*12),address:['Mumbai','Pune','Bengaluru','Chennai'][i%4],nominee:['Shreya Sharma','Dev Patel','Isha Mehta','Kiran Iyer'][i%4]}));
 const policies=holders.map((h,i)=>({id:'PF-'+(2401+i),holder:h.id,type:types[i%6],premium:[24000,18500,32000,15000,42000,28000,21000,36000][i],sum:[500000,750000,1000000,400000,900000,1200000,600000,800000][i],term:10+i%4,freq:'Yearly',start:offset(0,-12-i),next:offset([12,24,-2,38,8,55,70,90][i]),status:i===2?'Renewal Due':i===7?'Pending':'Active'}));
 const payments=[];for(let m=0;m<6;m++)for(let i=0;i<5;i++)payments.push({id:'RC-'+(5000+m*10+i),policy:policies[i].id,amount:policies[i].premium,date:offset(-i,-m),method:'Bank transfer'});
 return {holders,policies,payments,claims:[{id:'CL-3001',policy:'PF-2402',date:offset(-9),amount:18000,status:'Under review',notes:'Hospital reimbursement'},{id:'CL-3002',policy:'PF-2401',date:offset(-25),amount:12000,status:'Approved',notes:'Partial benefit'}],comms:[],accounts:[{name:'Demo Admin',email:'admin@example.com',role:'Admin'}],session:'admin@example.com',dark:false};
}
const storageKey='policyflow-workspace-v1';
let db;try{db=JSON.parse(localStorage.getItem(storageKey))||seed()}catch{db=seed()}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(db))}catch{toast('Browser storage is full or unavailable. Changes may not persist.')}}
function holder(id){return db.holders.find(h=>h.id===id)||{name:'Unknown holder',id}}
function policy(id){return db.policies.find(p=>p.id===id)||{id,holder:'',type:'Unknown'}}
function current(){return db.accounts.find(a=>a.email===db.session)||{name:'Guest preview',role:'Guest'}}
function toast(msg){const el=$('toast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),3200)}
const pages=[['dashboard','Dashboard','grid'],['holders','Policy holders','users'],['issue','Policy issuance','file'],['policies','Policy portfolio','shield'],['payments','Premium collection','wallet'],['renewals','Renewals','refresh'],['claims','Claims','claim'],['communications','Communication','mail'],['reports','Reports','chart']];
let page='dashboard',selectedHolder='',selectedPolicy='';
function nav(){
 $('brandIcon').innerHTML=icon('shield',25);$('helpIcon').innerHTML=icon('shield',22);
 $('menuBtn').innerHTML=icon('menu');$('alertBtn').innerHTML=icon('bell');$('chevron').innerHTML=icon('down',15);
 $('sideNav').innerHTML=pages.map(([id,label,ic])=>'<button class="navitem" data-go="'+id+'">'+icon(ic)+'<span>'+label+'</span></button>').join('');
 $('sideNav').querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
 $('menuBtn').onclick=()=>{$('sidebar').classList.add('open');$('scrim').classList.add('open')};
 $('scrim').onclick=closeNav;$('themeBtn').onclick=()=>{db.dark=!db.dark;save();theme()};
 $('accountBtn').onclick=accountDialog;$('alertBtn').onclick=alerts;theme();
}
function closeNav(){$('sidebar').classList.remove('open');$('scrim').classList.remove('open')}
function theme(){document.body.classList.toggle('dark',db.dark);$('themeBtn').innerHTML=icon(db.dark?'sun':'moon')+(db.dark?'Light mode':'Dark mode');const u=current();$('accountName').textContent=u.name;$('accountRole').textContent=u.role;$('avatar').textContent=u.name[0]||'G'}
function go(id){page=id;closeNav();$('crumbPage').textContent=pages.find(p=>p[0]===id)?.[1]||'Workspace';$('sideNav').querySelectorAll('[data-go]').forEach(b=>b.classList.toggle('active',b.dataset.go===id));render();window.scrollTo(0,0)}
function head(k,title,sub,actions=''){return '<div class="pagehead"><div><div class="eyebrow">'+esc(k)+'</div><h1>'+esc(title)+'</h1><p class="sub">'+esc(sub)+'</p></div><div class="actions">'+actions+'</div></div>'}
function btn(label,action,ic='plus',secondary=false){return '<button class="btn '+(secondary?'secondary':'')+'" data-action="'+action+'">'+(ic?icon(ic,16):'')+esc(label)+'</button>'}
function status(s){const c=['Active','Approved','Paid','Renewed','Sent'].includes(s)?'good':['Pending','Renewal Due','Under review','Registered'].includes(s)?'warn':['Lapsed','Rejected'].includes(s)?'bad':'neutral';return '<span class="status '+c+'">'+esc(s)+'</span>'}
function person(h){return '<div class="person"><span class="personicon">'+esc(h.name.split(' ').map(x=>x[0]).slice(0,2).join(''))+'</span><div><b>'+esc(h.name)+'</b><small>'+esc(h.id)+'</small></div></div>'}
function table(headers,rows,empty='No records found.'){return '<div class="tablewrap"><table><thead><tr>'+headers.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+(rows.length?rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join(''):'<tr><td class="empty" colspan="'+headers.length+'">'+esc(empty)+'</td></tr>')+'</tbody></table></div>'}
function link(label,action,id){return '<button class="textbtn" data-action="'+action+'" data-id="'+esc(id)+'">'+esc(label)+' '+icon('arrow',13)+'</button>'}
function bind(root=$('content')){root.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));root.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>act(b.dataset.action,b.dataset.id))}
function render(){
 const views={dashboard,holders:holdersPage,issue:issuePage,policies:policiesPage,payments:paymentsPage,renewals:renewalsPage,claims:claimsPage,communications:commsPage,reports:reportsPage};
 $('content').innerHTML=views[page]();bind();if(page==='holders'||page==='policies')filterBindings();
 if(page==='issue')bindIssue();if(page==='reports'){$('reportType').onchange=reportPreview;reportPreview()}
}
const duePolicies=()=>db.policies.filter(p=>['Active','Renewal Due'].includes(p.status)&&p.next&&p.next<=offset(30)).sort((a,b)=>a.next.localeCompare(b.next));
function chart(){
 const months=Array.from({length:6},(_,i)=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()+i-5);return {key:dateStr(d).slice(0,7),label:d.toLocaleDateString('en-IN',{month:'short'})}});
 const vals=months.map(m=>db.payments.filter(p=>p.date.startsWith(m.key)).reduce((a,p)=>a+Number(p.amount),0));
 const max=Math.max(10000,...vals)*1.12;const points=vals.map((v,i)=>[58+i*69,163-v/max*130]);
 const line=points.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join(' ');
 const grid=Array.from({length:4},(_,i)=>{const y=33+i*130/3;return '<line class="chartgrid" x1="58" x2="418" y1="'+y+'" y2="'+y+'"/><text x="50" y="'+(y+3)+'" text-anchor="end">'+esc(compact(max*(3-i)/3))+'</text>'}).join('');
 return '<svg class="chart" viewBox="0 0 440 197" role="img" aria-label="Premium collections over the last six months"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#9b73ff" stop-opacity=".42"/><stop offset="1" stop-color="#9b73ff" stop-opacity=".03"/></linearGradient></defs>'+grid+'<path d="'+line+' L403 163 L58 163 Z" fill="url(#area)"/><path d="'+line+'" fill="none" stroke="#7c3aed" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>'+points.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#7c3aed" stroke="white" stroke-width="2"/><text x="'+x+'" y="184" text-anchor="middle">'+months[i].label+'</text>').join('')+'</svg>';
}
function distribution(){
 const colors=['#7c3aed','#a78bfa','#c4b5fd','#5e49ba','#ac83e5','#e1d4ff'];let start=0;
 const counts=types.map(t=>db.policies.filter(p=>p.type===t).length);const total=counts.reduce((a,b)=>a+b,0);
 const stops=counts.map((n,i)=>{const a=start;start+=total?n/total*100:0;return colors[i]+' '+a+'% '+start+'%'}).join(',');
 return '<div class="donutwrap"><div class="donut" style="background:'+(total?'conic-gradient('+stops+')':'var(--soft)')+'"><div class="donutcenter"><b>'+total+'</b><small>Policies</small></div></div><div class="legend">'+types.map((t,i)=>'<div class="legendrow"><i class="dot" style="background:'+colors[i]+'"></i>'+esc(t)+'<b>'+counts[i]+'</b></div>').join('')+'</div></div>';
}
function policyRows(list){return list.map(p=>[person(holder(p.holder)),esc(p.id),esc(p.type),money(p.premium),status(p.status),link('Details','policyDetail',p.id)])}
function dashboard(){
 const month=today().slice(0,7);const collected=db.payments.filter(p=>p.date.startsWith(month)).reduce((a,p)=>a+Number(p.amount),0);
 const open=db.claims.filter(c=>['Registered','Under review'].includes(c.status)).length;
 const metrics=[['Policy holders',db.holders.length,'Registered members','users',''],['Premium collected',compact(collected),'This month','wallet','teal'],['Renewals due',duePolicies().length,'Next 30 days / overdue','refresh','amber'],['Open claims',open,'Awaiting a decision','claim','blue']];
 return head('Overview','Insurance dashboard','Monitor your portfolio, collections and pending activity.',btn('Register holder','registerHolder','plus'))+
 '<div class="metrics">'+metrics.map(([l,v,n,ic,c])=>'<div class="metric"><div class="metricrow"><div class="metricicon '+c+'">'+icon(ic,21)+'</div></div><div class="metriclabel">'+l+'</div><div class="metricvalue">'+v+'</div><div class="metricnote">'+n+'</div></div>').join('')+'</div>'+
 '<div class="dashcharts"><section class="card"><div class="cardhead"><div><h2>Premium collections</h2><p>Monthly collections over the last 6 months</p></div><span class="tag">'+icon('trend',13)+' 6 months</span></div>'+chart()+'</section><section class="card"><div class="cardhead"><div><h2>Policy distribution</h2><p>Portfolio by policy type</p></div></div>'+distribution()+'</section></div>'+
 '<section class="card tablecard"><div class="cardhead"><div><h2>Recent policies</h2><p>Latest policies in your workspace</p></div><button class="textbtn" data-go="policies">View portfolio '+icon('arrow',15)+'</button></div>'+table(['Policy holder','Policy ID','Type','Premium','Status',''],policyRows([...db.policies].reverse().slice(0,5)))+'</section>';
}
function holdersPage(){return head('People','Policy holders','Register and manage policy holder profiles.',btn('Register holder','registerHolder'))+
 '<div class="filterbar"><label>Search holders<input id="q" placeholder="Name, email or holder ID"></label><label>Policy type<select id="typeFilter">'+opts(types,'All types')+'</select></label><label>Status<select id="statusFilter">'+opts(statuses,'All statuses')+'</select></label><label>Issued from<input id="dateFilter" type="date"></label></div><section class="card tablecard"><div class="cardhead"><h2>Holder directory</h2><span class="tag" id="count"></span></div><div id="results"></div></section>'}
function policiesPage(){return head('Portfolio','Policy portfolio','Browse issued policies and their current status.',btn('Issue policy','issuePolicy'))+
 '<div class="filterbar"><label>Search policies<input id="q" placeholder="Policy ID or holder"></label><label>Policy type<select id="typeFilter">'+opts(types,'All types')+'</select></label><label>Status<select id="statusFilter">'+opts(statuses,'All statuses')+'</select></label><label>Issued from<input id="dateFilter" type="date"></label></div><section class="card tablecard"><div class="cardhead"><h2>All policies</h2><span class="tag" id="count"></span></div><div id="results"></div></section>'}
function opts(items,first=''){return (first?'<option value="">'+esc(first)+'</option>':'')+items.map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('')}
function filterBindings(){
 const update=()=>{const q=$('q').value.toLowerCase(),t=$('typeFilter').value,s=$('statusFilter').value,d=$('dateFilter').value;
 const pp=db.policies.filter(p=>(!t||p.type===t)&&(!s||p.status===s)&&(!d||p.start>=d));
 if(page==='holders'){const list=db.holders.filter(h=>(h.name+' '+h.email+' '+h.id).toLowerCase().includes(q)&&(!(t||s||d)||pp.some(p=>p.holder===h.id)));
 $('results').innerHTML=table(['Policy holder','Email','Phone','Policies',''],list.map(h=>[person(h),esc(h.email),esc(h.phone),db.policies.filter(p=>p.holder===h.id).length,link('View','holderDetail',h.id)]));$('count').textContent=list.length+' holders';}
 else{const list=pp.filter(p=>(p.id+' '+holder(p.holder).name).toLowerCase().includes(q));$('results').innerHTML=table(['Policy holder','Policy ID','Type','Premium','Status',''],policyRows(list));$('count').textContent=list.length+' policies'}bind($('results'));};
 ['q','typeFilter','statusFilter','dateFilter'].forEach(id=>$(id).addEventListener(id==='q'?'input':'change',update));update();
}
function issuePage(){return head('New business','Policy issuance','Issue a policy to an existing registered holder.')+
 '<section class="card"><div class="cardhead"><div><h2>Issue a new policy</h2><p>Enter the policy terms and premium details.</p></div><div class="sectionicon">'+icon('file')+'</div></div><div id="issueFormArea">'+issueForm()+'</div></section><section class="card tablecard sectiongap"><div class="cardhead"><h2>Issued policies</h2></div>'+table(['Policy holder','Policy ID','Type','Premium','Status',''],policyRows([...db.policies].reverse().slice(0,5)))+'</section>'}
function issueForm(){return '<form id="issueForm"><div class="formgrid">'+field('holder','Policy holder','select',db.holders.map(h=>[h.id,h.name+' · '+h.id]))+field('type','Policy type','select',types)+field('premium','Premium amount (₹)','number')+field('sum','Sum assured (₹)','number')+field('term','Term (years)','number')+field('freq','Payment frequency','select',frequencies)+field('start','Issue date','date',null,today())+field('next','Next premium date','date',null,offset(30))+field('document','Policy document (optional, up to 500 KB)','file',null,'',false)+'</div><div class="modalactions"><button class="btn" type="submit">'+icon('plus',16)+' Issue policy</button></div></form>'}
function paymentsPage(){return head('Collections','Premium collection','Record premiums and review payment receipts.',btn('Record payment','recordPayment','wallet'))+
 '<section class="card tablecard"><div class="cardhead"><h2>Payment history</h2><span class="tag">'+db.payments.length+' receipts</span></div>'+table(['Receipt','Policy','Holder','Amount','Date','Method',''],[...db.payments].sort((a,b)=>b.date.localeCompare(a.date)).map(r=>[esc(r.id),esc(r.policy),esc(holder(policy(r.policy).holder).name),money(r.amount),formatDate(r.date),esc(r.method),link('Receipt','receipt',r.id)]))+'</section>'}
function renewalsPage(){return head('Continuity','Renewal management','Track upcoming and overdue premiums and record renewals.')+
 '<div class="notice">Policies due within 30 days are shown here, including overdue policies.</div><section class="card tablecard"><div class="cardhead"><h2>Due for renewal</h2><span class="tag">'+duePolicies().length+' due</span></div>'+table(['Holder','Policy','Due date','Premium','Action'],duePolicies().map(p=>[person(holder(p.holder)),esc(p.id),formatDate(p.next),money(p.premium),'<div class="actions">'+link('Remind','remind',p.id)+link('Renew','renew',p.id)+'</div>']))+'</section>'}
function claimsPage(){return head('Claims desk','Claim processing','Register claims and track decisions.',btn('Register claim','newClaim','plus'))+
 '<section class="card tablecard"><div class="cardhead"><h2>Claim history</h2></div>'+table(['Claim ID','Policy','Holder','Filed','Amount','Status',''],[...db.claims].reverse().map(c=>[esc(c.id),esc(c.policy),esc(holder(policy(c.policy).holder).name),formatDate(c.date),money(c.amount),status(c.status),link('Review','claimDetail',c.id)]))+'</section>'}
function commsPage(){return head('Outreach','Communication','Simulate notifications and review communication history.',btn('New notification','newMessage','mail'))+
 '<div class="notice">Notifications are recorded locally for this demo. No email or SMS is sent.</div><section class="card tablecard"><div class="cardhead"><h2>Communication history</h2></div>'+table(['Date','Holder','Channel','Subject','Status',''],[...db.comms].reverse().map(c=>[formatDate(c.date),esc(holder(c.holder).name),esc(c.channel),esc(c.subject),status('Sent'),link('View','communicationDetail',c.id)]))+'</section>'}
function reportsPage(){return head('Analytics','Reports','Export current workspace data as CSV or print a report.')+
 '<section class="card"><div class="cardhead"><div><h2>Report center</h2><p>Choose a dataset to preview and export.</p></div></div><div class="filterbar"><label>Report type<select id="reportType">'+opts(['Policy holders','Policies','Premiums','Renewals','Claims'])+'</select></label><button class="btn" data-action="exportCsv">'+icon('download',16)+' Export CSV</button><button class="btn secondary" data-action="printReport">Print / PDF</button></div><div id="reportPreview"></div></section>'}
function reportData(){
 const t=$('reportType').value;
 if(t==='Policy holders')return [['Holder ID','Name','Email','Phone'],...db.holders.map(h=>[h.id,h.name,h.email,h.phone])];
 if(t==='Policies')return [['Policy ID','Holder','Type','Premium','Status'],...db.policies.map(p=>[p.id,holder(p.holder).name,p.type,p.premium,p.status])];
 if(t==='Premiums')return [['Receipt','Policy','Amount','Date'],...db.payments.map(p=>[p.id,p.policy,p.amount,p.date])];
 if(t==='Renewals')return [['Policy','Holder','Due date','Premium'],...duePolicies().map(p=>[p.id,holder(p.holder).name,p.next,p.premium])];
 return [['Claim ID','Policy','Amount','Date','Status'],...db.claims.map(c=>[c.id,c.policy,c.amount,c.date,c.status])];
}
function reportPreview(){const [h,...r]=reportData();$('reportPreview').innerHTML=table(h,r.map(row=>row.map(esc)))}
function field(name,label,type='text',items=null,val='',required=true){
 let control;if(type==='select'){control='<select name="'+name+'" '+(required?'required':'')+'><option value="">Select…</option>'+(items||[]).map(it=>{const [v,l]=Array.isArray(it)?it:[it,it];return '<option value="'+esc(v)+'" '+(String(v)===String(val)?'selected':'')+'>'+esc(l)+'</option>'}).join('')+'</select>'}
 else if(type==='textarea')control='<textarea name="'+name+'" '+(required?'required':'')+'>'+esc(val)+'</textarea>';
 else control='<input name="'+name+'" type="'+type+'" '+(type==='file'?'accept=".pdf,.png,.jpg,.jpeg"':'value="'+esc(val)+'"')+' '+(type==='number'?'min="1" step="1"':'')+' '+(required?'required':'')+'>';
 return '<label class="field '+(type==='textarea'?'widefield':'')+'">'+esc(label)+control+'</label>';
}
function openDialog(title,body,footer=''){
 const dlg=$('modal');$('modalContent').innerHTML='<div class="modalhead"><h2>'+esc(title)+'</h2><button class="iconbtn" id="closeDialog" aria-label="Close">'+icon('close',16)+'</button></div>'+body+footer;
 $('closeDialog').onclick=()=>dlg.close();if(!dlg.open)dlg.showModal();bind($('modalContent'));
}
function formDialog(title,fields,submit,caption='Save'){
 openDialog(title,'<form id="dialogForm"><div class="formgrid">'+fields+'</div><div class="modalactions"><button class="btn secondary" type="button" id="cancelDialog">Cancel</button><button class="btn" type="submit">'+esc(caption)+'</button></div></form>');
 $('cancelDialog').onclick=()=>$('modal').close();
 $('dialogForm').onsubmit=async e=>{e.preventDefault();const form=e.currentTarget;const data=Object.fromEntries(new FormData(form));await submit(data,form)};
}
function finish(message){save();$('modal').close();theme();render();toast(message)}
function holderOptions(){return db.holders.map(h=>[h.id,h.name+' · '+h.id])}
function policyOptions(){return db.policies.map(p=>[p.id,p.id+' · '+holder(p.holder).name])}
function registerHolder(){
 formDialog('Register policy holder',field('name','Full name')+field('email','Email','email')+field('phone','Phone','tel')+field('dob','Date of birth','date')+field('address','Address','textarea')+field('nominee','Nominee name'),d=>{
  if(d.dob>today()){toast('Date of birth cannot be in the future.');return}
  if(db.holders.some(h=>h.email.toLowerCase()===d.email.toLowerCase())){toast('A holder with that email already exists.');return}
  db.holders.push({...d,id:uid('PH')});finish('Policy holder registered');
 },'Register holder');
}
function bindIssue(){
 $('issueForm').onsubmit=async e=>{
  e.preventDefault();const d=Object.fromEntries(new FormData(e.target));if(!holder(d.holder).email){toast('Register a holder first.');return}
  if(d.next<d.start){toast('Next premium date must follow the issue date.');return}
  const file=d.document;delete d.document;let documentData=null;
  if(file?.size){if(file.size>500*1024){toast('Please choose a file under 500 KB.');return}
   documentData=await new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve({name:file.name,data:r.result});r.onerror=()=>resolve(null);r.readAsDataURL(file)});
   if(!documentData){toast('Could not read the document.');return}}
  db.policies.push({...d,id:uid('PF'),premium:Number(d.premium),sum:Number(d.sum),term:Number(d.term),status:'Active',document:documentData});save();go('policies');toast('Policy issued');
 };
}
function holderDetail(id){
 const h=holder(id);const pp=db.policies.filter(p=>p.holder===id);const ids=pp.map(p=>p.id);
 openDialog('Policy holder details','<div class="person">'+person(h)+'</div><div class="detailgrid sectiongap">'+[['Email',h.email],['Phone',h.phone],['Date of birth',formatDate(h.dob)],['Address',h.address],['Nominee',h.nominee]].map(detailRow).join('')+'</div><div class="actions sectiongap"><button class="btn secondary sm" data-action="editHolder" data-id="'+esc(id)+'">Edit holder</button></div><h3 class="sectiongap">Policies</h3>'+table(['Policy','Type','Status',''],pp.map(p=>[esc(p.id),esc(p.type),status(p.status),link('View','policyDetail',p.id)]))+'<h3 class="sectiongap">Payment history</h3>'+table(['Receipt','Amount','Date'],db.payments.filter(r=>ids.includes(r.policy)).map(r=>[esc(r.id),money(r.amount),formatDate(r.date)])));
}
function detailRow([label,value]){return '<div class="detailrow"><small>'+esc(label)+'</small><b>'+esc(value)+'</b></div>'}
function policyDetail(id){
 const p=policy(id);openDialog('Policy '+id,'<div class="detailgrid">'+[['Holder',holder(p.holder).name],['Policy type',p.type],['Premium',money(p.premium)],['Sum assured',money(p.sum)],['Term',p.term+' years'],['Frequency',p.freq],['Issue date',formatDate(p.start)],['Next premium',formatDate(p.next)],['Status',p.status]].map(detailRow).join('')+'</div><div class="actions sectiongap"><button class="btn sm" data-action="recordPayment" data-id="'+esc(id)+'">Record payment</button><button class="btn secondary sm" data-action="holderDetail" data-id="'+esc(p.holder)+'">Holder history</button><button class="btn secondary sm" data-action="changeStatus" data-id="'+esc(id)+'">Update status</button>'+(p.document?'<button class="btn secondary sm" data-action="document" data-id="'+esc(id)+'">Download document</button>':'')+'</div>');
}
function recordPayment(id){
 const p=id?policy(id):null;
 formDialog('Record premium payment',field('policy','Policy','select',policyOptions(),id||'')+field('amount','Amount (₹)','number',null,p?.premium||'')+field('date','Payment date','date',null,today())+field('method','Method','select',['Bank transfer','Cash','Card','UPI']),d=>{
  if(d.date>today()){toast('Payment date cannot be in the future.');return}
  db.payments.push({...d,amount:Number(d.amount),id:uid('RC')});finish('Payment recorded');
 },'Record payment');
 const f=$('dialogForm');f.elements.policy.onchange=()=>{f.elements.amount.value=policy(f.elements.policy.value).premium||''};
}
function receipt(id){
 const r=db.payments.find(x=>x.id===id);if(!r)return;
 openDialog('Premium receipt','<div class="notice">PolicyFlow · Payment acknowledgement</div><div class="detailgrid">'+[['Receipt',r.id],['Policy',r.policy],['Holder',holder(policy(r.policy).holder).name],['Amount',money(r.amount)],['Date',formatDate(r.date)],['Method',r.method]].map(detailRow).join('')+'</div><div class="modalactions"><button class="btn" id="printReceipt">Print receipt</button></div>');
 $('printReceipt').onclick=()=>{document.body.classList.add('printing');window.print();document.body.classList.remove('printing')};
}
function remind(id){
 const p=policy(id);formDialog('Renewal reminder',field('subject','Subject','text',null,'Renewal reminder for '+id)+field('message','Message','textarea',null,'Your premium of '+money(p.premium)+' is due on '+formatDate(p.next)+'.'),d=>{
  db.comms.push({id:uid('MSG'),holder:p.holder,channel:'Email',subject:d.subject,message:d.message,date:today()});finish('Reminder recorded locally');
 },'Simulate send');
}
function advanceDate(date,freq){
 const n={'Monthly':1,'Quarterly':3,'Half-Yearly':6,'Yearly':12,'Single Premium':0}[freq]||0;
 const d=new Date(date+'T12:00:00');const day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return dateStr(d);
}
function renew(id){
 const p=policy(id);formDialog('Record renewal',field('next','Next premium date','date',null,advanceDate(p.next,p.freq)),d=>{
  if(d.next<=p.next){toast('Choose a date after the current due date.');return}
  p.next=d.next;p.status='Active';finish('Renewal recorded');
 },'Confirm renewal');
}
function newClaim(){
 formDialog('Register claim',field('policy','Policy','select',policyOptions())+field('amount','Claim amount (₹)','number')+field('date','Filed date','date',null,today())+field('notes','Claim details','textarea'),d=>{
  if(d.date>today()){toast('Filed date cannot be in the future.');return}
  db.claims.push({...d,id:uid('CL'),amount:Number(d.amount),status:'Registered'});finish('Claim registered');
 },'Register claim');
}
function claimDetail(id){
 const c=db.claims.find(x=>x.id===id);if(!c)return;
 formDialog('Review claim '+id,'<div class="widefield notice">'+esc(c.policy)+' · '+money(c.amount)+' · '+formatDate(c.date)+'<br>'+esc(c.notes)+'</div>'+field('status','Claim status','select',['Registered','Under review','Approved','Rejected'],c.status),d=>{c.status=d.status;finish('Claim status updated')},'Update status');
}
function newMessage(){
 formDialog('Simulate notification',field('holder','Policy holder','select',holderOptions())+field('channel','Channel','select',['Email','SMS'])+field('subject','Subject')+field('message','Message','textarea'),d=>{
  db.comms.push({...d,id:uid('MSG'),date:today()});finish('Notification recorded locally');
 },'Simulate send');
}
function accountDialog(){
 const u=current();
 openDialog('Workspace account','<div class="notice">Local demonstration accounts. Role selection is for exploring the interface and does not provide real authentication.</div><div class="detailgrid">'+detailRow(['Name',u.name])+detailRow(['Role',u.role])+'</div><div class="modalactions"><button class="btn secondary" id="registerAccount">Register account</button><button class="btn" id="switchAccount">Log in / switch</button></div>');
 $('registerAccount').onclick=()=>formDialog('Register demo account',field('name','Display name')+field('email','Email','email')+field('role','Role','select',roles),d=>{
  d.email=d.email.toLowerCase();if(db.accounts.some(a=>a.email.toLowerCase()===d.email)){toast('This demo email is already registered.');return}
  db.accounts.push(d);db.session=d.email;finish('Demo account created');
 },'Register');
 $('switchAccount').onclick=()=>formDialog('Log in to demo',field('email','Registered email','select',db.accounts.map(a=>[a.email,a.name+' · '+a.role])),d=>{db.session=d.email;finish('Demo account selected')},'Continue');
}
function alerts(){
 openDialog('Due alerts','<div class="notice">Upcoming and overdue renewals within 30 days.</div>'+table(['Policy','Due date',''],duePolicies().map(p=>[esc(p.id),formatDate(p.next),link('Review','policyDetail',p.id)]))+'<div class="modalactions"><button class="btn" id="allRenewals">View renewals</button></div>');
 $('allRenewals').onclick=()=>{$('modal').close();go('renewals')};
}
function communicationDetail(id){
 const c=db.comms.find(x=>x.id===id);if(!c)return;
 openDialog('Notification history','<div class="detailgrid">'+[['Holder',holder(c.holder).name],['Channel',c.channel],['Date',formatDate(c.date)],['Subject',c.subject]].map(detailRow).join('')+'</div><p class="notice sectiongap">'+esc(c.message)+'</p>');
}
function editHolder(id){
 const h=holder(id);
 formDialog('Edit policy holder',field('name','Full name','text',null,h.name)+field('email','Email','email',null,h.email)+field('phone','Phone','tel',null,h.phone)+field('dob','Date of birth','date',null,h.dob)+field('address','Address','textarea',null,h.address)+field('nominee','Nominee name','text',null,h.nominee),d=>{
  if(d.dob>today()){toast('Date of birth cannot be in the future.');return}
  if(db.holders.some(x=>x.id!==id&&x.email.toLowerCase()===d.email.toLowerCase())){toast('Email already in use.');return}
  Object.assign(h,d);finish('Holder updated');
 },'Save changes');
}
function changePolicyStatus(id){
 const p=policy(id);formDialog('Update policy status',field('status','Status','select',statuses,p.status),d=>{p.status=d.status;finish('Policy status updated')},'Update');
}
function download(name,blob){
 const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function exportCsv(){
 const csv=reportData().map(row=>row.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\r\n');
 download('policyflow-'+$('reportType').value.toLowerCase().replace(/ /g,'-')+'.csv',new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));toast('CSV exported');
}
function act(action,id){
 const handlers={registerHolder,issuePolicy:()=>go('issue'),policyDetail:()=>policyDetail(id),holderDetail:()=>holderDetail(id),editHolder:()=>editHolder(id),changeStatus:()=>changePolicyStatus(id),recordPayment:()=>recordPayment(id),receipt:()=>receipt(id),remind:()=>remind(id),renew:()=>renew(id),newClaim,claimDetail:()=>claimDetail(id),newMessage,communicationDetail:()=>communicationDetail(id),exportCsv,printReport:()=>window.print(),document:()=>{const d=policy(id).document;if(d){const a=document.createElement('a');a.href=d.data;a.download=d.name;a.click()}}};
 if(handlers[action])handlers[action]();
}
nav();go('dashboard');
