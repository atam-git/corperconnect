// ===== Hiring: business accounts, jobs, applications, talent search and chat =====
// Added after the product compromise of 30 Nov 2026. Loaded after the main script in index.html.
//
// The rules this prototype shows:
//  - Two kinds of account: corper and business. Only approved businesses post jobs. Corpers no longer post jobs.
//  - A business signs up, staff approve it (admin console, Businesses), then it can post (3 open jobs free).
//  - A corper applies with one tap. The first time, they fill in a hiring profile (degree, school, skills).
//  - Businesses can also search corpers who turned on "Open to work". They see limited details, and can invite to apply.
//  - Chat exists only between a corper and a business. The business starts it, after an application. Corpers reply.
// Sample data only. Nothing is saved or sent.

// ---------- Businesses (built from the companies already named on the sample jobs) ----------
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const BIZ={};
const BCOL=['#8FB3FF','#FF8A3D','#B8E1C5','#F7B2D9','#FFD66B','#C4B5FD','#7DD3FC','#FDA4AF'];
const BABOUT={
  'Kano Digital Hub':'A product studio building software for small businesses in Kano. We hire corpers who want real projects, and we work around your CDS day.',
  'Lens & Co':'Event photography and video across Lagos. Weekend work, paid per event.',
  'Greenfield College':'A secondary school with campuses in Abuja and Abeokuta. We hire teachers and teaching assistants every term.'
};
Object.values(LISTINGS).filter(l=>l.kind==='job').forEach(l=>{
  const id='b-'+slug(l.company);
  if(!BIZ[id]) BIZ[id]={id,name:l.company,initials:initials(l.company),color:BCOL[Object.keys(BIZ).length%BCOL.length],verified:true,biz:true,state:l.state,about:BABOUT[l.company]||`${l.company} hires corpers and recent graduates for roles in ${l.state}.`,contact:'Hiring team'};
  l.owner=id; l.closes=l.closes||'Closes in 3 weeks'; l.contact={wa:false,call:false};
});
const MYBIZ='b-kano-digital-hub';
LISTINGS.job15={id:'job15',kind:'job',status:'Available',likes:0,saved:false,liked:false,color:'#2B343B',fees:[],contact:{wa:false,call:false},
  title:'Data analyst intern',company:'Kano Digital Hub',jobType:'Internship',price:50000,unit:'/ month',area:'Kano Municipal',state:'Kano',owner:MYBIZ,date:'Today',closes:'Closes 18 Dec',
  desc:'Three-month internship on our reporting team. You will clean data, build weekly dashboards and present them to clients. Any degree with strong spreadsheet skills is welcome.'};
const FREE_JOBS=3;

// ---------- Corpers who can be found ----------
const TALENT=[
  {id:'t1',name:'Emeka Okafor',initials:'EO',color:'#8FB3FF',degree:'Chemical Engineering',school:'Covenant University',skills:['Data analysis','Process safety','Excel'],state:'Kogi',city:'Lokoja',batch:'Batch B 2026',status:'Serving',open:true},
  {id:'t2',name:'Chiamaka Nwosu',initials:'CN',color:'#F7B2D9',degree:'Chemical Engineering',school:'University of Port Harcourt',skills:['Lab analysis','Data analysis','Report writing'],state:'Rivers',city:'Port Harcourt',batch:'Batch A 2026',status:'Serving',open:true},
  {id:'t3',name:'Tunde Adeyemi',initials:'TA',color:'#FFD66B',degree:'Computer Science',school:'University of Jos',skills:['React','Data analysis','UI design'],state:'Lagos',city:'Ikeja',batch:'Batch A 2026',status:'Serving',open:true},
  {id:'t4',name:'Amaka Okafor',initials:'AO',color:'#FF8A3D',degree:'Law',school:'University of Jos',skills:['Legal research','Public speaking','MCing'],state:'Kano',city:'Kano',batch:'Batch B 2026',status:'In camp',open:true},
  {id:'t5',name:'Fatima Nuhu',initials:'FN',color:'#B8E1C5',degree:'Microbiology',school:'Ahmadu Bello University',skills:['Lab work','Research writing'],state:'Kano',city:'Zaria',batch:'Batch B 2026',status:'In camp',open:true},
  {id:'t6',name:'Seun Adebayo',initials:'SA',color:'#C4B5FD',degree:'Mass Communication',school:'Covenant University',skills:['MCing','Video editing','Social media'],state:'Ogun',city:'Ota',batch:'Batch C 2025',status:'Completed',open:true},
  {id:'t7',name:'Ngozi Eze',initials:'NE',color:'#7DD3FC',degree:'Graphic Design (HND)',school:'Federal Polytechnic Oko',skills:['Design','Branding','Illustration'],state:'Anambra',city:'Awka',batch:'Batch A 2026',status:'Serving',open:true},
  {id:'t8',name:'Ibrahim Bello',initials:'IB',color:'#FDA4AF',degree:'Accounting',school:'University of Jos',skills:['Bookkeeping','Excel'],state:'Kano',city:'Kano',batch:'Batch B 2026',status:'In camp',open:false}
];
const who=t=>t==='me'?{id:'me',name:S.me.name,initials:S.me.initials,color:S.me.color,photo:S.me.photo,degree:S.me.degree||'Not added yet',school:S.me.school||'Not added yet',skills:S.me.skills||[],state:S.me.state,city:S.me.city||'',batch:S.me.batch,status:S.me.status}:TALENT.find(x=>x.id===t);
const lastInitial=n=>{const p=n.split(' ');return p.length>1?`${p[0]} ${p[p.length-1][0]}.`:p[0];};

// ---------- Applications and chats ----------
const APPS=[
  {id:'a1',job:'job1',t:'t3',status:'Shortlisted',when:'2 days ago',msg:'I built two React apps during service. Happy to share them.'},
  {id:'a2',job:'job1',t:'t1',status:'New',when:'5 hours ago',msg:'I can work around my CDS day.'},
  {id:'a3',job:'job15',t:'t1',status:'New',when:'3 hours ago',msg:'Data analysis was my final-year project.'},
  {id:'a4',job:'job15',t:'t5',status:'New',when:'1 day ago',msg:''},
  {id:'a5',job:'job3',t:'me',status:'Shortlisted',when:'3 days ago',msg:''}
];
const THREADS=[
  {id:'th1',biz:'b-greenfield-college',who:'me',job:'job3',unread:true,msgs:[{f:'biz',t:'Hello Chidi, thanks for applying for the teaching assistant role. Are you free for a short call on Friday afternoon?',time:'Tue 10:12'}]},
  {id:'th2',biz:MYBIZ,who:'t3',job:'job1',unread:false,msgs:[{f:'biz',t:'Hi Tunde, we liked your apps. Can you start on 4 January?',time:'Mon 14:02'},{f:'corper',t:'Yes. I finish service in December, so the first week of January works.',time:'Mon 15:40'}]}
];
const STATUSES_APP=['New','Shortlisted','Not selected','Hired'];
// Invitations from businesses to corpers (11a.9). One seeded so the corper side shows an "Invited" job.
const INVITES=[{to:'me',job:'job15',biz:MYBIZ,when:'Yesterday'}];
const invitedTo=(t,job)=>INVITES.some(i=>i.to===t&&i.job===job);
// Corper-side notification raised by something a business did.
const jobNotify=(text,go)=>{NOTIF.unshift({id:uid('n'),cat:'jobs',text,time:'Just now',read:false,go});};
const iso=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10);};
const fmtDay=x=>new Date(x+'T00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'});
const bizOn=()=>S.bizState==='approved';
// Business side: unread counts, its own notifications and applicant extras.
const bizApps=()=>{const mine=new Set(bizJobs().map(l=>l.id));return APPS.filter(a=>mine.has(a.job));};
const newCount=()=>bizApps().filter(a=>a.status==='New').length;
const bizUnread=()=>THREADS.filter(h=>h.biz===S.biz?.id&&h.unreadBiz).length;
const BNOTIF=[
  {id:'bn1',icon:'comment',text:'<b>Tunde Adeyemi</b> replied about <b>Junior frontend developer</b>',time:'Mon 15:40',read:false,go:['chat','th2']},
  {id:'bn2',icon:'file',text:'<b>Emeka Okafor</b> applied for <b>Data analyst intern</b>',time:'3 hours ago',read:false,go:['bjob','job15']},
  {id:'bn3',icon:'clock',text:'<b>Data analyst intern</b> closes soon. Extend it if you still need people.',time:'Today',read:true,go:['bjob','job15']}
];
const bizNotify=(job,icon,text,go)=>{if(LISTINGS[job].owner===MYBIZ)BNOTIF.unshift({id:uid('bn'),icon,text,time:'Just now',read:false,go});};
const AVAIL={t1:'After my service year',t3:'Available now',t5:'Weekends only'};
const availOf=p=>p.id==='me'?S.me.availability:(AVAIL[p.id]||'Available now');
const meTalent=()=>({...who('me'),city:S.me.city||S.me.state,open:true});
const findTalent=id=>id==='me'?meTalent():TALENT.find(x=>x.id===id);
const blockedByTalent=id=>THREADS.some(h=>h.who===id&&h.biz===S.biz?.id&&h.blocked&&h.blockedBy==='corper');
const threadApp=h=>APPS.find(a=>a.t===h.who&&a.job===h.job);
// A chat is read-only after Not selected, withdrawal, a block, or a suspension (11b.1).
const chatLock=h=>{if(h.blocked)return h.blockedBy===S.role?'You blocked this chat. It is read-only.':'This chat was closed by a block. It is read-only.';
  if(h.biz===MYBIZ&&S.bizState==='suspended')return 'This business is suspended. Chats are read-only.';
  const a=threadApp(h);if(!a)return 'The application was withdrawn. This chat is read-only.';
  if(a.status==='Not selected')return 'The application was not selected. This chat is read-only.';return '';};
function suspBanner(){return `<div class="card stack" style="gap:8px;border:1px solid #FF8A3D;background:transparent"><b style="display:flex;gap:8px;align-items:center;color:var(--orange-text)">${I('shield',18)}Your business is suspended</b><span style="font-size:13px;color:var(--soft);line-height:1.5">Staff reported a job that asked applicants to pay. Open jobs were closed. You cannot post, search or send messages, and chats are read-only.</span><button class="btn sm dark" style="align-self:flex-start" data-a="bizAppeal">Appeal this decision</button></div>`;}
A.bizAppeal=()=>toast('Appeal sent. Staff will reply by email.');
const appTag=st=>`<span class="tag ${st==='New'?'blue':st==='Shortlisted'||st==='Hired'?'lime':'line'}">${st}</span>`;
const hasHiring=()=>!!(S.me.degree&&S.me.school&&S.me.skills&&S.me.skills.length);
const myApp=id=>APPS.find(a=>a.t==='me'&&a.job===id);
const bizOf=l=>BIZ[l.owner];
const bizJobs=()=>Object.values(LISTINGS).filter(l=>l.kind==='job'&&l.owner===S.biz?.id&&!l.deleted);
const openBizJobs=()=>bizJobs().filter(l=>l.status==='Available');
const appsFor=job=>APPS.filter(a=>a.job===job);
const myThreads=()=>THREADS.filter(th=>S.role==='business'?th.biz===S.biz?.id:th.who==='me');
// How many chats have a message the corper has not opened. The Home header shows it as an orange count.
const unreadChats=()=>S.role==='business'?0:THREADS.filter(th=>th.who==='me'&&th.unread).length;

Object.values(LISTINGS).filter(l=>l.owner===MYBIZ&&l.kind==='job').forEach(l=>{const soon=l.id==='job15';l.closesIso=iso(soon?16:21);if(soon)l.closes='Closes '+fmtDay(l.closesIso);});
THREADS.find(h=>h.id==='th2').unreadBiz=true;
INVITES.push({to:'t5',job:'job15',biz:MYBIZ,when:'2 days ago'},{to:'t4',job:'job15',biz:MYBIZ,when:'Yesterday'});
{const l=Object.values(LISTINGS).find(x=>x.kind==='job'&&x.owner!==MYBIZ&&x.status==='Available'&&!APPS.some(a=>a.job===x.id));if(l){l.closesIso=iso(3);l.closes='Closes '+fmtDay(l.closesIso);}}
APPS.find(a=>a.id==='a5').changed=true;
Object.assign(S,{jobTab:'All jobs',jobQ:'',jobState:'All states',bizJobFilter:'All',role:'corper',biz:null,bizState:'approved',jobType:S.jobType||'All',bizFilter:'All',talentQ:{deg:'',school:'',skill:'',where:''},invited:new Set()});
Object.assign(S.me,{degree:'',school:'',skills:[],availability:'Available now',open:false,city:''});

// The business avatar uses the same circle as people. A small tag says it is a business.
const bizTag='<span class="tag lime" style="font-size:10px">Approved business</span>';
function bizAv(b,sz=46){return av(b,sz);}
function adsRow(l){return `<span style="display:block;font-size:12px;color:var(--soft)">${esc(l.company)}</span>`;}

// ---------- Business navigation ----------
function bnav(active){
  const b=(t,ic,l,n=0)=>`<button class="${active===t?'on':''}" data-a="tab" data-t="${t}" aria-label="${l}${n?', '+n+' new':''}" ${active===t?'aria-current="page"':''}>${I(ic,active===t?22:24)}${badge(n)}<span class="lb">${l}</span></button>`;
  return `<nav class="nav" aria-label="Main">${b('bjobs','briefcase','My jobs')}${b('bapplicants','file','Applicants',newCount())}${b('btalent','search','Find talent')}${b('binbox','comment','Chat',bizUnread())}${b('bprofile','user','Business')}</nav>`;
}

// ---------- Corper: Jobs tab ----------
const closingSoon=l=>l.status==='Available'&&!!l.closesIso&&l.closesIso>=iso(0)&&l.closesIso<=iso(5);
const jobRank=l=>l.at||(l.date==='Today'?1:0);
const allJobs=()=>Object.values(LISTINGS).filter(x=>x.kind==='job'&&!x.deleted).sort((a,b)=>jobRank(b)-jobRank(a));
const openInvites=()=>INVITES.filter(i=>i.to==='me'&&!i.declined&&LISTINGS[i.job].status==='Available'&&!myApp(i.job));
function jobResults(){const q=S.jobQ.trim().toLowerCase();
  const l=allJobs().filter(x=>x.status==='Available'&&(S.jobType==='All'||x.jobType===S.jobType)&&(S.jobState==='All states'||x.state===S.jobState)&&(!q||`${x.title} ${x.company} ${x.area} ${x.state}`.toLowerCase().includes(q)));
  // Without filters, invited jobs already show in their own section above.
  const above=!q&&S.jobType==='All'&&S.jobState==='All states'?openInvites().map(i=>i.job):[],shown=l.filter(x=>!above.includes(x.id));
  return `<div class="hint">${l.length} open job${l.length===1?'':'s'}. Never pay to get a job.</div>${l.length?shown.map(jobCard).join(''):empty('No jobs match','Try another word, state or type.','<button class="btn sm dark" data-a="jobClear">Clear filters</button>')}`;}
LIVE.jobQ=x=>{S.jobQ=x;const el=document.getElementById('jobResults');if(el)el.innerHTML=jobResults();};
CH.jobState=x=>{S.jobState=x;render();};
A.jobClear=()=>{S.jobQ='';S.jobState='All states';S.jobType='All';render();};
const seenChanges=()=>APPS.forEach(a=>{if(a.t==='me')a.changed=false;});
A.jobTab=d=>{if(S.jobTab==='Applied'&&d.v!=='Applied')seenChanges();S.jobTab=d.v;S.scrollMem[keyOf(topScreen())]=0;const sc=document.querySelector('#view .scroll');if(sc)sc.scrollTop=0;render();};
const openDot=on=>on?'<span class="odot" aria-hidden="true"></span>':'';
function openWorkCard(){const has=hasHiring(),hint=!has?'Add degree, school and skills to turn it on.':!S.me.city?'Add your town so nearby businesses find you.':S.me.open?'Businesses can find you.':'Off. Turn it on so businesses can find you.';
  return `<div class="card row" style="gap:12px;align-items:center;padding:12px 14px"><button data-a="go" data-s="hiringProfile" style="flex:1;min-width:0;text-align:left"><b style="display:flex;gap:7px;align-items:center;font-size:15px">Open to work${openDot(S.me.open&&has)}</b><span class="hint" style="display:block">${hint}</span><span style="display:block;font-size:13px;font-weight:600;color:var(--accent-text);margin-top:2px">${has?'Edit hiring profile':'Set up hiring profile'}</span></button>${sw(S.me.open,'x','Open to work').replace('data-a="toggleSet" data-k="x"','data-a="toggleOpen"')}</div>`;}
SC.jobs=()=>{
  const mine=APPS.filter(a=>a.t==='me'),saved=allJobs().filter(l=>l.saved),updated=mine.filter(a=>a.changed).length,cur=S.jobTab;
  const tab=(t,n,dot)=>`<button role="tab" aria-selected="${cur===t}" class="${cur===t?'on':''}" data-a="jobTab" data-v="${t}">${t}${n?' · '+n:''}${dot?'<span style="display:inline-block;width:8px;height:8px;border-radius:4px;background:#FF8A3D;margin-left:6px"><span class="vh">Updated</span></span>':''}</button>`;
  let body;
  if(cur==='Applied')body=`<div class="pad stack">${appRows()}</div>`;
  else if(cur==='Saved')body=`<div class="pad stack">${saved.length?saved.map(jobCard).join(''):empty('No saved jobs','Open a job and tap the bookmark.')}</div>`;
  else{const iv=openInvites(),states=['All states',...new Set(allJobs().filter(l=>l.status==='Available').map(l=>l.state))];
    body=`<div class="pad stack">${openWorkCard()}
    ${iv.length?`<div class="sec">Invited to apply · ${iv.length}</div>${iv.map(i=>`<div class="stack" style="gap:6px">${jobCard(LISTINGS[i.job])}<button class="btn sm dark" style="align-self:flex-end" data-a="inviteDecline" data-id="${i.job}">Not interested</button></div>`).join('')}`:''}
    <div class="row" style="gap:8px"><label class="vh" for="f-jobQ">Search jobs</label><input class="inp" id="f-jobQ" data-live="jobQ" value="${esc(S.jobQ)}" placeholder="Search jobs" style="flex:1;min-width:0"><label class="vh" for="f-jobState">State</label><select class="inp" id="f-jobState" data-c="jobState" style="width:42%">${states.map(x=>`<option ${x===S.jobState?'selected':''}>${esc(x)}</option>`).join('')}</select></div></div>
    ${chips(['All','Full-time','Part-time','Contract','Internship','Gig'],S.jobType,'jobFilter')}
    <div class="pad stack" id="jobResults">${jobResults()}</div>`;}
  return `${tb('Jobs',{back:false,right:`<button class="ib" style="position:relative" data-a="go" data-s="inbox" aria-label="Messages${unreadChats()?', '+unreadChats()+' unread':''}">${I('comment')}${badge(unreadChats())}</button>`})}
  <div class="scroll"><div class="pad" style="padding-bottom:10px"><div class="seg" role="tablist">${tab('All jobs')}${tab('Applied',mine.length,updated)}${tab('Saved',saved.length)}</div></div>${body}</div>${nav('jobs')}`;
};
A.inviteDecline=d=>{INVITES.filter(i=>i.to==='me'&&i.job===d.id).forEach(i=>{i.declined=true;});render();toast('Invitation removed. The business is not told.');};
function jobCard(l){
  const b=bizOf(l),mine=myApp(l.id),invited=!mine&&l.status==='Available'&&INVITES.some(i=>i.to==='me'&&i.job===l.id&&!i.declined);
  return `<button class="card" data-a="openListing" data-id="${l.id}" style="display:flex;gap:12px;align-items:center;text-align:left;width:100%;padding:12px">
    ${bizAv(b,56)}
    <span style="min-width:0;flex:1;display:block">
      <span style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><span class="tag orange">${esc(l.jobType)}</span>${l.status!=='Available'?statusPill(l.status,'job'):''}${mine?appTag(mine.status):''}${S.role!=='business'&&invited?'<span class="tag lime">Invited</span>':''}${closingSoon(l)?'<span class="tag oranges">Closing soon</span>':''}</span>
      <span style="display:block;font-weight:600;font-size:15px;margin-top:3px">${esc(l.title)}</span>
      <span style="display:block;font-size:12px;color:var(--soft)">${esc(l.company)} · ${esc(l.area)}, ${esc(l.state)}</span>
      <span class="hd" style="display:block;font-weight:700;font-size:17px;color:var(--accent-text)">${naira(l.price)}<span style="font-family:Inter;font-weight:500;font-size:12px;color:var(--muted)"> ${l.unit||''}</span></span>
      <span class="hint" style="display:block">${esc(l.status==='Available'?(l.closes||'Open'):'No longer taking applications')}</span>
    </span></button>`;
}
A.jobFilter=d=>{S.jobType=d.v;render();};
A.toggleOpen=()=>{
  if(!hasHiring()){toast('Add your degree, school and skills first');go('hiringProfile',{t:'open'});return;}
  S.me.open=!S.me.open;render();toast(S.me.open?'You are open to work. Businesses can find you.':'Hidden from business search');
};

// ---------- Corper: job detail and apply ----------
SC.jobDetail=t=>{
  const l=LISTINGS[t.id],b=bizOf(l),mine=myApp(l.id),isBiz=S.role==='business',own=isBiz&&l.owner===S.biz.id;
  const bar=own?`<button class="btn lime" style="flex:1" data-a="go" data-s="bjob" data-id="${l.id}">${I('file',18)}See applicants (${appsFor(l.id).length})</button>`
    :isBiz?`<div class="btn" style="flex:1;color:var(--muted)">Businesses cannot apply</div>`
    :l.status!=='Available'?`<div class="btn" style="flex:1;color:var(--muted)">This role is ${l.status.toLowerCase()}</div>`
    :mine?`<div class="row" style="flex:1;gap:8px;padding:0 8px;align-items:center"><span class="hint">Your application</span>${appTag(mine.status)}</div><button class="btn dark" data-a="go" data-s="myApps">View</button>`
    :`<button class="btn lime" style="flex:1" data-a="applyOpen" data-id="${l.id}">${I('send',18)}Apply</button>`;
  return `<div class="scroll" style="padding-bottom:110px">
  ${tb('Job',{right:`<button class="ib ${l.saved?'lime':''}" data-a="saveListing" data-id="${l.id}" aria-pressed="${l.saved}" aria-label="Save job">${I('bookmark',20,l.saved?'style="fill:currentColor"':'')}</button>`})}
  <div style="padding:4px 18px 0" class="stack">
    ${!mine&&!isBiz&&l.status==='Available'&&INVITES.some(i=>i.to==='me'&&i.job===l.id&&!i.declined)?`<div class="card row" style="gap:10px;align-items:center;background:#07B158;color:var(--ink);border:0">${I('check',20)}<span style="flex:1"><b style="display:block">${esc(b.name)} invited you to apply</b><span style="font-size:13px;display:block">Apply, or ignore this. The business is not told.</span><button data-a="inviteDecline" data-id="${l.id}" style="font-size:13px;font-weight:700;text-decoration:underline;color:inherit;padding:6px 0 0">Not interested</button></span></div>`:''}
    <div><div class="eyebrow" style="color:var(--orange-text);font-weight:700">Job · ${esc(l.jobType)} · ${esc(l.area)}</div>
    <h1 class="hd" style="margin:6px 0 0;font-weight:700;font-size:28px;letter-spacing:-.8px;line-height:1.05">${esc(l.title)}</h1></div>
    <div class="card" style="padding:14px"><div class="hint">Pay</div><div class="hd" style="font-weight:700;font-size:32px;color:var(--accent-text)">${naira(l.price)}<span style="font-family:Inter;font-weight:500;font-size:14px;color:var(--muted)"> ${l.unit||''}</span></div></div>
    <button class="card row" data-a="go" data-s="bizView" data-id="${b.id}" style="width:100%;text-align:left;padding:12px">${bizAv(b,46)}<span style="flex:1;min-width:0"><b style="display:flex;gap:6px;align-items:center;font-size:15px">${esc(b.name)}</b><span style="display:flex;gap:6px;align-items:center;margin-top:3px">${bizTag}<span class="hint">${esc(b.state)}</span></span></span>${chev}</button>
    <div class="list">${li({icon:'mappin',title:`${esc(l.area)}, ${esc(l.state)}`,sub:'Where the job is'})}${li({icon:'briefcase',title:esc(l.jobType),sub:'Type of work'})}${li({icon:'clock',title:esc(l.closes||'Open'),sub:'Applications close'})}</div>
    <p style="margin:0;font-size:15px;line-height:1.55;color:var(--soft)">${esc(l.desc)}</p>
    <div style="border:1px solid #FF8A3D;border-radius:20px;padding:14px"><div class="row" style="gap:8px;color:var(--orange-text);font-weight:700">${I('shield',18)}Check it’s real before you apply</div><ul style="margin:8px 0 0;padding-left:18px;font-size:13px;line-height:1.6;color:var(--soft)"><li>Never pay a fee to get a job or an interview.</li><li>Businesses on Corpers Connect are checked, but still be careful.</li><li>You only chat with a business after you apply. Report anything odd.</li></ul></div>
    ${isBiz?'':`<button class="btn block" style="color:var(--err)" data-a="report" data-kind="listing" data-id="${l.id}">${I('flag',18)}Report job</button>`}
  </div></div>
  <div style="position:absolute;left:12px;right:12px;bottom:18px;display:flex;gap:8px;padding:8px;border-radius:30px;background:var(--raised);box-shadow:0 10px 30px var(--shadow);z-index:4">${bar}</div>`;
};
A.applyOpen=d=>{
  if(!verified()){sheet({type:'gate',why:'Applying for jobs'});return;}
  if(!hasHiring()){toast('Add your degree, school and skills first');go('hiringProfile',{t:'apply',id:d.id});return;}
  S.draft.applyMsg='';sheet({type:'apply',id:d.id});
};
SH.apply=s=>{const l=LISTINGS[s.id],b=bizOf(l);
  return `<h2>Apply to ${esc(b.name)}</h2><p style="color:var(--soft);font-size:14px;margin:0 0 12px">${esc(l.title)}</p>
  <div class="card" style="padding:12px;background:var(--raised)"><div class="row" style="gap:10px">${av(S.me,40)}<span style="flex:1;min-width:0"><b style="display:block">${esc(S.me.name)}</b><span class="hint">${esc(S.me.degree)} · ${esc(S.me.school)}</span></span><button class="btn sm dark" data-a="go" data-s="hiringProfile" data-id="${s.id}" data-t="apply">Edit</button></div>${hasWork('me')?`<div class="hint" style="margin-top:8px">Your work samples and portfolio link go with this application.</div>`:''}
  <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:10px">${S.me.skills.map(k=>`<span class="tag line">${esc(k)}</span>`).join('')}</div></div>
  <div class="hint" style="margin:10px 2px">The business sees this profile, your state and your batch. It does not see your phone number or email.</div>
  ${fld('applyMsg','Short message',{area:true,opt:true,ph:'Why you are a good fit, in a sentence or two.',attrs:'maxlength="300"'})}
  <button class="btn lime block" data-a="sendApply" data-id="${s.id}">Send application</button><button class="btn block" style="color:var(--muted);margin-top:6px" data-a="closeSheet">Cancel</button>`;};
A.sendApply=d=>{APPS.unshift({id:uid('a'),job:d.id,t:'me',status:'New',when:'Just now',msg:v('applyMsg')});bizNotify(d.id,'file',`<b>${esc(S.me.name)}</b> applied for <b>${esc(LISTINGS[d.id].title)}</b>`,['bjob',d.id]);closeSheet();toast('Application sent. You will be notified when the business responds.');};

// ---------- Corper: hiring profile ----------
INIT.hiringProfile=p=>{S.draft={degree:S.me.degree,school:S.me.school,city:S.me.city||'',skills:(S.me.skills||[]).join(', '),availability:S.me.availability,from:p.t||'',jobId:p.id||''};};
SC.hiringProfile=t=>`${tb('Hiring profile')}
  <div class="scroll" style="padding-bottom:100px"><div class="pad stack" style="gap:16px">
    <div class="hint">Businesses see this when you apply, or when you turn on “Open to work”. Your phone number and email are never shown.</div>
    ${fld('degree','Degree or course',{ph:'e.g. Chemical Engineering'})}
    ${fld('school','School',{ph:'e.g. Covenant University'})}
    ${fld('skills','Skills',{ph:'e.g. Data analysis, MCing, Design',hint:'Separate with commas. Add up to 8.'})}
    ${fld('city','Town or city',{opt:true,ph:'e.g. Lokoja',hint:'Helps businesses near you find you.'})}
    ${fld('availability','Available',{opts:['Available now','After my service year','Weekends only']})}
    <div class="field"><span class="flabel">Show your work <span class="muted" style="font-weight:500">(optional)</span></span><div class="list">${workRow()}</div></div>
  </div></div><div class="bottombar"><button class="btn lime block" data-a="saveHiring">Save${t.t==='apply'?' and continue':''}</button></div>`;
A.saveHiring=()=>{S.errors={};let ok=need('degree','Add your degree or course.');ok=need('school','Add your school.')&&ok;ok=need('skills','Add at least one skill.')&&ok;if(!ok)return render();
  const from=S.draft.from,job=S.draft.jobId;
  Object.assign(S.me,{city:v('city'),degree:v('degree'),school:v('school'),skills:v('skills').split(',').map(x=>x.trim()).filter(Boolean).slice(0,8),availability:S.draft.availability||'Available now'});
  back();toast('Hiring profile saved');
  if(from==='apply'&&job){S.draft.applyMsg='';sheet({type:'apply',id:job});}
  if(from==='open'){S.me.open=true;render();toast('You are open to work');}
};

// ---------- Corper: my applications ----------
function progress(st){if(st==='Not selected')return '<span class="hint">Not selected this time.</span>';
  const steps=['Applied','Shortlisted','Hired'],at=st==='Hired'?2:st==='Shortlisted'?1:0;
  return `<div class="row" style="gap:6px" role="img" aria-label="Progress: ${steps[at]}">${steps.map((x,i)=>`<span style="flex:1;min-width:0"><span style="display:block;height:5px;border-radius:3px;background:${i<=at?'#07B158':'var(--line)'}"></span><span class="hint" style="display:block;margin-top:4px;${i===at?'font-weight:700;color:var(--text)':''}">${x}</span></span>`).join('')}</div>`;}
function similarJobs(l){const r=allJobs().filter(x=>x.id!==l.id&&x.status==='Available'&&!myApp(x.id)&&(x.jobType===l.jobType||x.state===l.state)).sort((a,b)=>((b.jobType===l.jobType)+(b.state===l.state))-((a.jobType===l.jobType)+(a.state===l.state))).slice(0,2);
  return r.length?`<div class="sec">Similar open jobs</div>${r.map(jobCard).join('')}`:'';}
function appRows(){const a=APPS.filter(x=>x.t==='me');
  return a.length?a.map(x=>{const l=LISTINGS[x.job],b=bizOf(l),th=THREADS.find(h=>h.who==='me'&&h.job===x.job);
    return `<div class="card stack" style="gap:10px;padding:12px"><button class="row" data-a="openListing" data-id="${l.id}" style="gap:12px;text-align:left;width:100%">${bizAv(b,44)}<span style="flex:1;min-width:0"><b style="display:block;font-size:15px">${esc(l.title)}</b><span class="hint">${esc(b.name)} · ${esc(x.when)}</span></span>${x.changed?'<span class="tag oranges">Updated</span>':''}</button>
    ${progress(x.status)}
    <div class="row" style="gap:8px">${th?`<button class="btn sm lime" data-a="go" data-s="chat" data-id="${th.id}">${I('comment',16)}Open chat${th.unread?' · new':''}</button>`:'<span class="hint" style="flex:1">If the business wants to talk, it will message you here.</span>'}${x.status==='Hired'||x.status==='Not selected'?'':`<button class="btn sm dark" data-a="withdrawAsk" data-id="${x.id}">Withdraw</button>`}</div></div>${x.status==='Not selected'?similarJobs(l):''}`;}).join(''):empty('No applications yet','Find a job and tap Apply.','<button class="btn sm lime" data-a="seeJobs">See jobs</button>');}
A.seeJobs=()=>{S.jobTab='All jobs';tabTo('jobs');};
SC.myApps=()=>`${tb('My applications')}<div class="scroll"><div class="pad stack">${appRows()}</div></div>`;
A.withdrawAsk=d=>sheet({type:'withdraw',id:d.id});
SH.withdraw=s=>`<h2>Withdraw this application?</h2><p style="color:var(--soft);font-size:14px;margin:0 0 14px">The business will no longer see it. You can apply again while the job is open.</p>
  <button class="btn danger block" data-a="withdrawDo" data-id="${s.id}">Withdraw</button><button class="btn block" style="color:var(--muted);margin-top:6px" data-a="closeSheet">Keep it</button>`;
A.withdrawDo=d=>{const i=APPS.findIndex(a=>a.id===d.id);if(i>-1){const j=APPS[i].job;APPS.splice(i,1);bizNotify(j,'x',`<b>${esc(S.me.name)}</b> withdrew from <b>${esc(LISTINGS[j].title)}</b>`,['bjob',j]);}closeSheet();toast('Application withdrawn');};

// ---------- A business, as a corper sees it ----------
SC.bizView=t=>{const b=BIZ[t.id],jobs=Object.values(LISTINGS).filter(l=>l.kind==='job'&&l.owner===b.id&&!l.deleted&&l.status==='Available');
  return `${tb('Business')}<div class="scroll"><div class="pad stack">
  <div class="card stack" style="align-items:center;text-align:center;gap:8px;padding:20px">${bizAv(b,72)}<b class="hd" style="font-size:22px">${esc(b.name)}</b>${bizTag}<span class="hint">${esc(b.state)}</span><p style="margin:6px 0 0;font-size:14px;line-height:1.5;color:var(--soft)">${esc(b.about)}</p></div>
  <div class="sec">Open jobs · ${jobs.length}</div>${jobs.length?jobs.map(jobCard).join(''):empty('No open jobs','Check back later.')}</div></div>`;};

// ---------- Chat (corper and business) ----------
SC.inbox=()=>{const th=myThreads(),biz=S.role==='business';
  const head=biz?tb('Chat',{back:false}):tb('Messages');
  return `${head}<div class="scroll"><div class="pad stack">
  <div class="hint">${biz?'You can message people who applied to your jobs. They can reply, but cannot start a chat.':'Only businesses you applied to can message you. You can reply.'}</div>
  ${th.length?th.map(h=>{const l=LISTINGS[h.job],other=biz?who(h.who):BIZ[h.biz],last=h.msgs[h.msgs.length-1];
    return `<button class="card row" data-a="go" data-s="chat" data-id="${h.id}" style="gap:12px;text-align:left;width:100%;padding:12px">${av(other,46)}<span style="flex:1;min-width:0"><b style="display:flex;gap:6px;align-items:center">${esc(other.name)}${(biz?h.unreadBiz:h.unread)?'<span class="dot" style="position:static"></span>':''}</b><span class="hint" style="display:block">${esc(l.title)}</span><span style="display:block;font-size:13px;color:var(--soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(last.t)}</span></span></button>`;}).join('')
    :empty('No messages yet',biz?'Open an applicant and tap Message to start a chat.':'When a business you applied to messages you, it shows here.')}
  </div></div>${biz?bnav('binbox'):''}`;};
SC.binbox=SC.inbox;
// Links in messages open through the existing link warning.
const linkify=t=>esc(t).replace(/(https?:\/\/[^\s<]+|www\.[^\s<]+|\b[a-z0-9-]+\.(?:com|ng|xyz|top|co|ly|io|org|net|me)\b[^\s<]*)/gi,u=>`<button type="button" data-a="openLink" data-v="${u}" style="text-decoration:underline;color:inherit;font:inherit;display:inline;padding:0;text-align:left">${u}</button>`);
SC.chat=t=>{const h=THREADS.find(x=>x.id===t.id),biz=S.role==='business';if(!h)return unavailable('chat');
  const l=LISTINGS[h.job],other=biz?who(h.who):BIZ[h.biz];if(biz)h.unreadBiz=false;else h.unread=false;
  const mineSide=biz?'biz':'corper',lock=chatLock(h);
  return `${tb(esc(other.name),{right:`<button class="ib" data-a="chatMenu" data-id="${h.id}" aria-label="Report or block">${I('flag')}</button>`})}
  <div class="scroll" style="padding-bottom:${biz&&!lock?140:90}px"><div class="pad stack" style="gap:10px">
    <div class="card" style="font-size:13px;color:var(--soft);background:transparent;border:1px dashed var(--line3)">Chat about <b>${esc(l.title)}</b>. It is only between you and ${biz?'this applicant':'this business'}. ${biz?'':'Businesses start chats. You can reply.'} Text only. Messages are deleted 90 days after the last one.</div>
    ${h.msgs.length?'':'<div class="hint" style="text-align:center">No messages yet. Say hello.</div>'}
    ${h.msgs.map(m=>`<div style="display:flex;justify-content:${m.f===mineSide?'flex-end':'flex-start'}"><div style="max-width:80%;padding:10px 14px;border-radius:18px;font-size:14px;line-height:1.45;word-break:break-word;${m.f===mineSide?'background:#07B158;color:var(--ink)':'background:var(--raised)'}">${linkify(m.t)}<div style="font-size:11px;opacity:.6;margin-top:4px">${esc(m.time)}</div></div></div>`).join('')}
    ${lock?`<div class="card" style="font-size:13px;text-align:center;color:var(--soft)">${esc(lock)}</div>`:''}
  </div></div>
  ${lock?'':`<div class="bottombar">${biz?`<div class="chips" style="padding:0 0 8px">${QUICK.map((q,i)=>`<button class="chip" data-a="quickReply" data-v="${i}">${q}</button>`).join('')}</div>`:''}<div class="row" style="gap:8px"><label for="f-chatMsg" class="vh">Message</label><input class="inp" id="f-chatMsg" data-k="chatMsg" value="${esc(S.draft.chatMsg||'')}" placeholder="Write a message" maxlength="1000" data-enter="sendChat" data-id="${h.id}" style="flex:1"><button class="btn lime" data-a="sendChat" data-id="${h.id}" aria-label="Send">${I('send',18)}</button></div></div>`}`;};
const QUICK=['Are you free for a short call this week?','When can you start?','Can you share samples of your work?','Thank you. We will get back to you soon.'];
A.quickReply=d=>{S.draft.chatMsg=QUICK[Number(d.v)];S.focus='f-chatMsg';render();};
A.sendChat=d=>{const h=THREADS.find(x=>x.id===d.id),m=(S.draft.chatMsg||'').trim();if(!h||!m)return;
  if(chatLock(h))return toast('This chat is read-only.');
  if(m.length>1000)return toast('Messages can be up to 1,000 characters.');
  const biz=S.role==='business';
  h.msgs.push({f:biz?'biz':'corper',t:m,time:'Now'});S.draft.chatMsg='';S.focus='f-chatMsg';
  if(biz&&h.who==='me'){h.unread=true;jobNotify(`<b>${esc(S.biz.name)}</b> sent you a message about <b>${esc(LISTINGS[h.job].title)}</b>`,['chat',h.id]);}
  if(!biz){h.unreadBiz=true;bizNotify(h.job,'comment',`<b>${esc(S.me.name)}</b> replied about <b>${esc(LISTINGS[h.job].title)}</b>`,['chat',h.id]);}
  render();};
A.chatMenu=d=>sheet({type:'chatMenu',id:d.id});
SH.chatMenu=s=>`<div class="list">${li({icon:'flag',title:'Report this chat',sub:'Staff can read a reported chat. This is recorded.',a:'chatReport',data:`data-id="${s.id}"`})}${li({icon:'ban',title:'Block',sub:'This ends the chat for both of you.',a:'chatBlock',data:`data-id="${s.id}"`})}</div>`;
A.chatReport=d=>{const h=THREADS.find(x=>x.id===d.id);if(h)h.reported=true;closeSheet();toast('Reported. Thank you. Staff will review it.');};
A.chatBlock=d=>{const h=THREADS.find(x=>x.id===d.id);if(h){h.blocked=true;h.blockedBy=S.role;}closeSheet();toast('Blocked. The chat is now read-only.');};

// ---------- Business: sign up ----------
INIT.bizSignup=()=>{S.draft={bname:'',babout:'',bstate:'Kano',bperson:'',bphone:'',bemail:'',breg:''};};
SC.bizSignup=()=>`${tb('Sign up as a business')}
  <div class="scroll" style="padding-bottom:100px"><div class="pad stack" style="gap:16px">
    <div class="card" style="font-size:13px;color:var(--soft);background:transparent;border:1px dashed var(--line3)">Businesses post jobs and find corpers. Our team checks every business once before it can post. This usually takes one to two working days.</div>
    ${fld('bname','Business name',{ph:'e.g. Kano Digital Hub'})}
    ${fld('babout','What does your business do?',{area:true,ph:'A sentence or two for corpers to read.'})}
    <div class="grid2">${fld('bstate','State',{opts:STATES})}${fld('bperson','Contact person',{ph:'Your name'})}</div>
    <div class="grid2">${fld('bphone','Phone',{type:'tel',ph:'0803 000 0000',hint:'Kept private. For our team only.'})}${fld('bemail','Work email',{type:'email',ph:'you@company.com'})}</div>
    ${fld('breg','CAC number or website',{ph:'e.g. RC 1234567 or company.com',hint:'We use this to check the business is real.'})}
  </div></div><div class="bottombar"><button class="btn lime block" data-a="bizSubmit">Send for approval</button></div>`;
A.bizSubmit=()=>{S.errors={};let ok=need('bname','Enter the business name.');ok=need('babout','Tell corpers what you do.')&&ok;ok=need('bperson','Enter a contact person.')&&ok;ok=need('bphone','Enter a valid phone number.',x=>NGPHONE.test(x.replace(/\s/g,'')))&&ok;ok=need('bemail','Enter a valid email address.',x=>EMAIL.test(x))&&ok;ok=need('breg','Enter a CAC number or website.')&&ok;
  if(!ok)return render();S.bizState='pending';go('bizPending');};
SC.bizPending=()=>`<div class="scroll nonav" style="padding:40px 20px"><div class="stack" style="gap:16px;align-items:center;text-align:center">
  <span class="av" style="width:64px;height:64px;border-radius:20px;background:#07B158">${I('clock',30)}</span>
  <h1 class="hd" style="margin:0;font-size:28px">We are checking your business</h1>
  <p class="muted" style="margin:0;line-height:1.5">${esc(S.draft.bname||'Your business')} is in review. You will get an email when it is approved. Until then you cannot post jobs.</p>
  <div class="list" style="width:100%;text-align:left">${li({icon:'check',title:'Submitted',sub:'Just now'})}${li({icon:'clock',title:'In review',sub:'Usually 1 to 2 working days'})}${li({icon:'shield',title:'Approved',sub:'Then you can post jobs and find talent'})}</div>
  <button class="btn lime block" data-a="bizDemo">Demo: skip ahead, I was approved</button>
  <button class="btn dark block" data-a="bizDemoState" data-v="rejected">Demo: staff rejected it</button>
  <button class="btn block" style="color:var(--muted)" data-a="restart">Back to start</button></div></div>`;
A.bizDemo=()=>{S.bizState='approved';S.role='business';S.biz=BIZ[MYBIZ];S.stack=[{s:'bjobs'}];S.sheet=null;render();toast('Welcome, Kano Digital Hub. Everything here is sample data.');};
A.restart=()=>{S.role='corper';S.biz=null;S.stack=[{s:'welcome'}];S.sheet=null;render();};

// ---------- Business: my jobs ----------
// Shared by the desktop right panel and the "My jobs" screen on smaller widths.
function hiringStats(){const mine=new Set(bizJobs().map(l=>l.id)),all=APPS.filter(a=>mine.has(a.job)),n=s=>all.filter(a=>a.status===s).length;
  const stat=(num,lab)=>`<button data-a="statGo" data-v="${lab}" style="flex:1;text-align:center;padding:4px 0;border-radius:12px"><b class="hd" style="display:block;font-size:24px">${num}</b><span class="hint">${lab}</span></button>`;
  return `<div class="row" style="gap:4px">${stat(openBizJobs().length+'/'+FREE_JOBS,'Open jobs')}${stat(n('New'),'New')}${stat(n('Shortlisted'),'Shortlisted')}${stat(n('Hired'),'Hired')}</div>`;}
A.statGo=d=>{if(d.v==='Open jobs'){tabTo('bjobs');return;}S.bizFilter=d.v;S.bizJobFilter='All';tabTo('bapplicants');};
const bell=()=>{const n=BNOTIF.filter(x=>!x.read).length;return `<button class="ib" style="position:relative" data-a="go" data-s="bnotifs" aria-label="Notifications${n?', '+n+' unread':''}">${I('bell')}${badge(n)}</button>`;};
SC.bnotifs=()=>`${tb('Notifications',{right:'<button class="btn sm dark" data-a="bizReadAll">Mark all read</button>'})}<div class="scroll"><div class="pad stack">${BNOTIF.length?`<div class="list">${BNOTIF.map(n=>`<button class="li" data-a="bizOpenNotif" data-id="${n.id}" style="${n.read?'':'background:var(--unread)'}"><span class="ico">${I(n.icon,18)}</span><span class="t"><span style="color:var(--text);font-size:14px;line-height:1.4">${n.text}</span><span>${n.time}</span></span></button>`).join('')}</div>`:empty('You’re all caught up','')}</div></div>`;
A.bizReadAll=()=>{BNOTIF.forEach(n=>n.read=true);render();};
A.bizOpenNotif=d=>{const n=BNOTIF.find(x=>x.id===d.id);if(!n)return;n.read=true;go(n.go[0],{id:n.go[1]});};
SC.bjobs=()=>{const jobs=bizJobs(),open=openBizJobs().length,full=open>=FREE_JOBS;
  return `${tb('My jobs',{back:false,right:bell()})}<div class="scroll"><div class="pad stack">
  ${bizOn()?'':suspBanner()}
  <style>@media (min-width:1100px){#view .bstats{display:none}}</style>
  <div class="card bstats"><div class="hd" style="font-weight:700;font-size:17px;margin-bottom:10px">Your hiring</div>${hiringStats()}</div>
  <div class="card row" style="gap:12px;align-items:center"><span style="flex:1"><b style="display:block">${open} of ${FREE_JOBS} free open jobs used</b><span class="hint">${full?'Close a job to post another.':'Jobs go live straight away. Scam phrases are checked.'}</span></span><button class="btn lime sm" data-a="bizPost" ${full||!bizOn()?'disabled':''}>${I('plus',16)}Post a job</button></div>
  ${jobs.length?jobs.map(l=>`<button class="card stack" data-a="go" data-s="bjob" data-id="${l.id}" style="gap:6px;text-align:left;width:100%;padding:12px"><span class="row" style="gap:6px"><span class="tag orange">${esc(l.jobType)}</span><span class="tag ${l.status==='Available'?'lime':'line'}">${l.status==='Available'?'Open':l.status}</span></span><b style="font-size:16px">${esc(l.title)}</b><span class="hint">${naira(l.price)} ${esc(l.unit||'')} · ${esc(l.area)}, ${esc(l.state)} · ${esc(l.closes||'')}</span><span style="font-size:13px;color:var(--accent-text);font-weight:600">${appsFor(l.id).length} applicant${appsFor(l.id).length===1?'':'s'}${appsFor(l.id).some(a=>a.status==='New')?` · <span style="color:var(--orange-text)">${appsFor(l.id).filter(a=>a.status==='New').length} new</span>`:''}</span></button>`).join(''):empty('No jobs yet','Post your first job. Corpers can apply straight away.')}
  </div></div>${bnav('bjobs')}`;};
A.bizPost=()=>{if(!bizOn())return toast('Your business is suspended. You cannot post jobs.');go('bpost');};
A.bizEdit=d=>{if(!bizOn())return toast('Your business is suspended.');go('bpost',{id:d.id});};

INIT.bpost=p=>{const l=p&&p.id?LISTINGS[p.id]:null;
  S.draft=l?{editId:l.id,title:l.title,jobType:l.jobType,price:String(l.price),period:l.unit||'/ month',state:l.state,area:l.area,closes:l.closesIso||'',desc:l.desc}
    :{title:'',jobType:'Full-time',price:'',period:'/ month',state:S.biz?.state||'Kano',area:'',closes:'',desc:''};};
SC.bpost=()=>`${tb(S.draft.editId?'Edit job':'Post a job',{close:true})}
  <div class="scroll" style="padding-bottom:100px"><div class="pad stack" style="gap:16px">
    <div class="card row" style="gap:10px;align-items:center">${bizAv(S.biz,40)}<span><b>${esc(S.biz.name)}</b><span class="hint" style="display:block">${S.draft.editId?'Edits are checked for scam wording again':'Posting as an approved business'}</span></span></div>
    ${fld('title','Job title',{ph:'e.g. Junior accountant',attrs:'maxlength="60"'})}
    ${fld('jobType','Type',{opts:['Full-time','Part-time','Contract','Internship','Gig']})}
    <div class="grid2">${fld('price','Pay',{type:'number',prefix:'₦',prefixW:30,ph:'0',attrs:'inputmode="numeric" min="0"',hint:'Required, so corpers know what to expect.'})}${fld('period','Paid',{opts:['/ month','/ week','/ day','/ event']})}</div>
    <div class="grid2">${fld('state','State',{opts:STATES})}${fld('area','Area or town',{ph:'e.g. Lokoja'})}</div>
    ${fld('closes','Applications close',{type:'date',attrs:`min="${iso(0)}" max="${iso(60)}"`,hint:'Up to 60 days from today. The job closes by itself on this date.'})}
    ${fld('desc','Description',{area:true,ph:'What the work is, hours, what you need from a corper.'})}
    <div class="card row" style="background:transparent;border:1px solid #FF8A3D;font-size:13px;align-items:flex-start">${I('shield',18,'style="color:var(--orange-text);margin-top:1px"')}<span>Never ask applicants to pay. Jobs that charge fees to apply are removed, and the business can be suspended.</span></div>
  </div></div><div class="bottombar"><div class="row" style="gap:8px"><button class="btn dark" data-a="bizPreview">${I('eye',18)}Preview</button><button class="btn lime" style="flex:1" data-a="bizPublish">${S.draft.editId?'Save changes':'Publish job'}</button></div></div>`;
function validJob(){S.errors={};let ok=need('title','Enter a job title.');ok=need('price','Enter the pay.',x=>Number(x)>0)&&ok;ok=need('area','Enter the area or town.')&&ok;ok=need('closes','Pick a closing date within 60 days.',x=>x>=iso(0)&&x<=iso(60))&&ok;ok=need('desc','Describe the job.',x=>x.length>=20)&&ok;
  if(/(registration|application|processing)\s+fee|pay to apply|send deposit/i.test(v('title')+' '+v('desc'))){S.errors.desc='This looks like it asks applicants to pay. Remove that and try again.';ok=false;}
  return ok;}
A.bizPreview=()=>{if(!validJob()){render();toast('Fix the marked fields to preview.');return;}sheet({type:'jobPreview'});};
SH.jobPreview=()=>`<h2>As corpers will see it</h2><div class="card stack" style="gap:8px;background:var(--raised)"><span class="row" style="gap:6px"><span class="tag orange">${esc(S.draft.jobType)}</span></span><b class="hd" style="font-size:22px">${esc(v('title'))}</b><span class="hint">${esc(S.biz.name)} · ${esc(v('area'))}, ${esc(S.draft.state)}</span><b class="hd" style="font-size:26px;color:var(--accent-text)">${naira(Number(v('price')))} <span class="hint">${esc(S.draft.period)}</span></b><span class="hint">Closes ${fmtDay(v('closes'))}</span><p style="margin:0;font-size:14px;line-height:1.5;color:var(--soft);white-space:pre-wrap">${esc(v('desc'))}</p></div><button class="btn lime block" style="margin-top:14px" data-a="bizPublish">${S.draft.editId?'Save changes':'Publish job'}</button><button class="btn block" style="color:var(--muted);margin-top:6px" data-a="closeSheet">Keep editing</button>`;
A.bizPublish=()=>{const eid=S.draft.editId;
  if(!bizOn())return toast('Your business is suspended.');
  const ok=validJob();
  if(!eid&&openBizJobs().length>=FREE_JOBS){toast('You already have 3 open jobs. Close one first.');return;}
  if(!ok){S.sheet=null;return render();}
  const f={title:v('title'),jobType:S.draft.jobType,price:Number(v('price')),unit:S.draft.period,area:v('area'),state:S.draft.state,closesIso:v('closes'),closes:'Closes '+fmtDay(v('closes')),desc:v('desc')};
  if(eid){Object.assign(LISTINGS[eid],f);back();toast('Job updated.');return;}
  const id=uid('job');LISTINGS[id]={id,kind:'job',status:'Available',likes:0,saved:false,liked:false,color:'#2B343B',fees:[],contact:{wa:false,call:false},company:S.biz.name,owner:S.biz.id,date:'Just now',at:Date.now(),...f};
  back();toast('Job published. Corpers can apply now.');};

// ---------- Business: one job and its applicants ----------
const isFinal=a=>a.status==='Hired'||a.status==='Not selected';
const statusBtn=(a,x,label=x)=>`<button class="btn sm ${a.status===x?'lime':'dark'}" data-a="setAppStatus" data-id="${a.id}" data-v="${x}" aria-pressed="${a.status===x}" ${isFinal(a)&&a.status!==x?'disabled':''}>${label}</button>`;
const msgBtn=a=>a.status==='Not selected'?'<span class="hint" style="align-self:center">Chat closed</span>':`<button class="btn sm outline" data-a="bizMessage" data-id="${a.id}">${I('comment',16)}Message</button>`;
function applicantCard(a,showJob){const p=who(a.t),l=LISTINGS[a.job];
  return `<div class="card stack" style="gap:10px;padding:12px"><button class="row" data-a="appView" data-id="${a.id}" style="gap:12px;align-items:center;text-align:left;width:100%">${av(p,46)}<span style="flex:1;min-width:0"><b style="display:block">${esc(p.name)}</b><span class="hint" style="display:block">${esc(p.degree)} · ${esc(p.school)}</span>${showJob?`<span class="hint" style="display:block">For: ${esc(l.title)}</span>`:''}</span>${appTag(a.status)}${chev}</button>
    ${a.msg?`<p style="margin:0;font-size:14px;line-height:1.45;color:var(--soft)">“${esc(a.msg)}”</p>`:''}
    ${workStrip(a.t,'sm')}${workLink(a.t)?`<span class="row">${workLink(a.t)}</span>`:''}
    ${a.note?`<span class="hint">Your note: ${esc(a.note)}</span>`:''}
    <div class="row" style="gap:6px;flex-wrap:wrap">${isFinal(a)?'':statusBtn(a,'Shortlisted',a.status==='Shortlisted'?'Shortlisted':'Shortlist')}${msgBtn(a)}<button class="btn sm dark" data-a="appView" data-id="${a.id}">Details</button></div>
    <span class="hint">Applied ${esc(a.when)}</span></div>`;
}
A.appView=d=>{const a=APPS.find(x=>x.id===d.id);if(!a)return;S.draft.bnote=a.note||'';sheet({type:'appView',id:a.id});};
SH.appView=s=>{const a=APPS.find(x=>x.id===s.id),p=who(a.t),l=LISTINGS[a.job];
  return `<div class="row" style="gap:12px;align-items:center">${av(p,56)}<span style="flex:1;min-width:0"><b class="hd" style="font-size:20px;display:block">${esc(p.name)}</b><span class="hint">For: ${esc(l.title)} · ${esc(a.when)}</span></span>${appTag(a.status)}</div>
  <div class="list" style="margin-top:12px">${li({icon:'book',title:esc(p.degree),sub:'Degree'})}${li({icon:'building',title:esc(p.school),sub:'School'})}${li({icon:'mappin',title:`${p.city?esc(p.city)+', ':''}${esc(p.state)}`,sub:esc(shortBatch(p.batch))})}${li({icon:'clock',title:esc(availOf(p)),sub:'Availability'})}</div>
  <div class="row" style="gap:6px;flex-wrap:wrap;margin:12px 0">${p.skills.map(k=>`<span class="tag line">${esc(k)}</span>`).join('')}</div>
  ${a.msg?`<p style="margin:0 0 12px;font-size:14px;line-height:1.5;color:var(--soft)">“${esc(a.msg)}”</p>`:''}
  <div class="row" style="gap:6px;flex-wrap:wrap">${STATUSES_APP.filter(x=>x!=='New').map(x=>statusBtn(a,x)).join('')}${msgBtn(a)}</div>
  ${isFinal(a)?`<div class="hint" style="margin-top:6px">${a.status} is final and cannot be changed.</div>`:''}
  <div style="margin-top:12px">${workSection(a.t)}</div>
  <div style="margin-top:14px">${fld('bnote','Private note',{area:true,opt:true,ph:'Only your business sees this.',attrs:'maxlength="300"'})}</div>
  <button class="btn lime block" style="margin-top:10px" data-a="saveNoteApp" data-id="${a.id}">Save note</button><button class="btn block" style="color:var(--muted);margin-top:6px" data-a="closeSheet">Close</button>`;};
A.saveNoteApp=d=>{const a=APPS.find(x=>x.id===d.id);if(!a)return;a.note=v('bnote');closeSheet();toast('Note saved');};

SC.bjob=t=>{const l=LISTINGS[t.id],a=appsFor(l.id);
  return `${tb('Job')}<div class="scroll"><div class="pad stack">
  <div class="card stack" style="gap:6px"><span class="row" style="gap:6px"><span class="tag orange">${esc(l.jobType)}</span><span class="tag ${l.status==='Available'?'lime':'line'}">${l.status==='Available'?'Open':l.status}</span></span><b class="hd" style="font-size:22px">${esc(l.title)}</b><span class="hint">${naira(l.price)} ${esc(l.unit||'')} · ${esc(l.area)}, ${esc(l.state)} · ${esc(l.closes||'')}</span>
    <div class="row" style="gap:8px;margin-top:6px"><button class="btn sm dark" data-a="openListing" data-id="${l.id}">View as corpers see it</button><button class="btn sm dark" data-a="bizEdit" data-id="${l.id}">Edit</button></div>
    <div class="row" style="gap:8px;flex-wrap:wrap">${l.status==='Available'?`<button class="btn sm outline" data-a="bizExtend" data-id="${l.id}">Extend 2 weeks</button><button class="btn sm outline" data-a="bizSetJob" data-id="${l.id}" data-v="Filled">Mark as filled</button><button class="btn sm outline" data-a="bizSetJob" data-id="${l.id}" data-v="Closed">Close job</button>`:`<button class="btn sm outline" data-a="bizSetJob" data-id="${l.id}" data-v="Available">Reopen job</button><button class="btn sm outline" data-a="bizRepost" data-id="${l.id}">Post again</button>`}</div></div>
  <div class="sec">Applicants · ${a.length}</div>${a.length?a.map(x=>applicantCard(x,false)).join(''):empty('No applicants yet','They show here as corpers apply.')}</div></div>`;};
A.bizSetJob=d=>{const l=LISTINGS[d.id];if(!bizOn())return toast('Your business is suspended.');
  if(d.v==='Available'){if(openBizJobs().length>=FREE_JOBS)return toast('You already have 3 open jobs. Close one first.');
    if(l.closesIso&&l.closesIso<iso(0))return toast('The closing date has passed. Edit the job and pick a new date first.');
    l.status='Available';toast('Job reopened');}
  else{sheet({type:'endJob',id:l.id,v:d.v,hired:[],rest:true});return;}
  render();};
const waiting=job=>appsFor(job).filter(a=>!isFinal(a));
SH.endJob=s=>{const l=LISTINGS[s.id],w=waiting(s.id),filled=s.v==='Filled',left=w.length-s.hired.length;
  const opt=(on,title,sub,a,data)=>`<button class="li" data-a="${a}" ${data} role="switch" aria-checked="${on}"><span class="t"><b>${title}</b><span>${sub}</span></span><span class="sw ${on?'on':''}" aria-hidden="true"></span></button>`;
  return `<h2>${filled?'Mark as filled':'Close job'}</h2><p class="hint" style="margin:0 0 12px">${esc(l.title)}. No new applications after this.</p>
  ${filled&&w.length?`<div class="sec">Who got the job?</div><div class="list">${w.map(a=>opt(s.hired.includes(a.id),esc(who(a.t).name),a.status,'endPick',`data-id="${a.id}"`)).join('')}</div>`:''}
  ${left>0?`<div class="list" style="margin-top:10px">${opt(s.rest,`Mark the other ${left} as not selected`,'Final. Their chats close. They are notified.','endRest','')}</div>`:''}
  <button class="btn lime block" style="margin-top:14px" data-a="endDo">${filled?'Mark as filled':'Close job'}</button><button class="btn block" style="color:var(--muted);margin-top:6px" data-a="closeSheet">Cancel</button>`;};
A.endPick=d=>{const h=S.sheet.hired,i=h.indexOf(d.id);if(i>-1)h.splice(i,1);else h.push(d.id);render();};
A.endRest=()=>{S.sheet.rest=!S.sheet.rest;render();};
A.endDo=()=>{const s=S.sheet,l=LISTINGS[s.id];if(!bizOn())return toast('Your business is suspended.');
  waiting(s.id).forEach(a=>{if(s.hired.includes(a.id))setStatus(a,'Hired');else if(s.rest)setStatus(a,'Not selected');});
  l.status=s.v;closeSheet();toast(s.v==='Filled'?'Marked as filled. No new applications.':'Job closed. No new applications.');};
A.bizExtend=d=>{if(!bizOn())return toast('Your business is suspended.');const l=LISTINGS[d.id],from=new Date((l.closesIso&&l.closesIso>iso(0)?l.closesIso:iso(0))+'T12:00Z');from.setUTCDate(from.getUTCDate()+14);
  let to=from.toISOString().slice(0,10);if(to>iso(60))to=iso(60);if(to===l.closesIso)return toast('This job already runs the full 60 days.');
  l.closesIso=to;l.closes='Closes '+fmtDay(to);render();toast('Extended. '+l.closes+'.');};
A.bizRepost=d=>{if(!bizOn())return toast('Your business is suspended. You cannot post jobs.');go('bpost',{id:d.id});delete S.draft.editId;S.draft.closes='';S.stack[S.stack.length-1]={s:'bpost'};render();};
// Business account states (11a.3): pending, approved, rejected, suspended. Demo switches only.
SC.bizRejected=()=>`<div class="scroll nonav" style="padding:40px 20px"><div class="stack" style="gap:16px;align-items:center;text-align:center">
  <span class="av" style="width:64px;height:64px;border-radius:20px;background:#FF8A3D">${I('x',30)}</span>
  <h1 class="hd" style="margin:0;font-size:28px">We could not approve this business</h1>
  <div class="card" style="text-align:left;width:100%"><div class="hint">Reason from our team</div><p style="margin:4px 0 0;font-size:14px;line-height:1.5">The registration number does not match the business name. Send the correct CAC number or a website we can check.</p></div>
  <p class="muted" style="margin:0;line-height:1.5">You can fix the details and send them again. We also emailed you this.</p>
  <button class="btn lime block" data-a="bizFix">Fix details and send again</button>
  <button class="btn block" style="color:var(--muted)" data-a="restart">Back to start</button></div></div>`;
A.bizFix=()=>{go('bizSignup');Object.assign(S.draft,{bname:S.biz.name,babout:S.biz.about,bstate:S.biz.state,bperson:S.biz.contact==='Hiring team'?'':S.biz.contact});render();};
A.bizDemoState=d=>{
  if(d.v==='rejected'){S.role='business';S.biz=BIZ[MYBIZ];S.bizState='rejected';S.stack=[{s:'bizRejected'}];S.sheet=null;render();return;}
  if(d.v==='suspended'){S.bizState='suspended';bizJobs().forEach(l=>{if(l.status==='Available'){l.status='Closed';l.susp=true;}});render();toast('Suspended. Open jobs were closed and chats are read-only.');return;}
  S.bizState='approved';bizJobs().forEach(l=>{if(l.susp){l.status='Available';l.susp=false;}});render();toast('Suspension lifted. Jobs are open again.');};
A.bizJobFilter=d=>{S.bizJobFilter=d.v;render();};
SC.bapplicants=()=>{const jobs=bizJobs(),j=jobs.some(l=>l.id===S.bizJobFilter)?S.bizJobFilter:'All',all=bizApps().filter(a=>j==='All'||a.job===j),f=S.bizFilter,list=f==='All'?all:all.filter(a=>a.status===f);
  const jobChip=(id,t)=>`<button class="chip ${j===id?'on':''}" data-a="bizJobFilter" data-v="${id}" aria-pressed="${j===id}">${esc(t)}</button>`;
  return `${tb('Applicants',{back:false})}<div class="scroll">${bizOn()?'':`<div class="pad">${suspBanner()}</div>`}<div class="chips" style="padding-bottom:4px">${jobChip('All','All jobs')}${jobs.map(l=>jobChip(l.id,l.title)).join('')}</div><div class="pad stack" style="padding-bottom:6px">${chips(['All',...STATUSES_APP],f,'bizFilter')}</div><div class="pad stack">${list.length?list.map(a=>applicantCard(a,true)).join(''):empty('Nobody here','Applicants show up as corpers apply to your jobs.')}</div></div>${bnav('bapplicants')}`;};
A.bizFilter=d=>{S.bizFilter=d.v;render();};
A.setAppStatus=d=>{const a=APPS.find(x=>x.id===d.id);if(!a)return;
  if(!bizOn())return toast('Your business is suspended.');
  if(a.status===d.v)return;
  if(isFinal(a))return toast(a.status+' is final and cannot be changed.');
  if(d.v==='Hired'||d.v==='Not selected'){sheet({type:'confirm',title:`Mark ${esc(who(a.t).name)} as ${d.v.toLowerCase()}?`,body:`This is final and cannot be changed.${d.v==='Not selected'?' The chat closes.':''} The corper is notified.`,cta:`Yes, mark ${d.v.toLowerCase()}`,act:'setAppStatusDo',id:a.id,v:d.v,danger:d.v==='Not selected'});return;}
  setStatus(a,d.v);render();toast(`Marked ${d.v.toLowerCase()}. The corper is notified.`);};
function setStatus(a,st){a.status=st;if(a.t==='me')a.changed=true;
  if(a.t==='me')jobNotify(`<b>${esc(S.biz.name)}</b> marked your application for <b>${esc(LISTINGS[a.job].title)}</b> as ${st.toLowerCase()}`,['myApps','']);}
A.setAppStatusDo=d=>{const a=APPS.find(x=>x.id===d.id);if(!a||!bizOn()||isFinal(a))return closeSheet();setStatus(a,d.v);closeSheet();toast(`Marked ${d.v.toLowerCase()}. The corper is notified.`);};
A.bizMessage=d=>{const a=APPS.find(x=>x.id===d.id);if(!bizOn())return toast('Your business is suspended. You cannot send messages.');if(a.status==='Not selected')return toast('This application was not selected. You cannot start a chat.');let h=THREADS.find(x=>x.biz===S.biz.id&&x.who===a.t&&x.job===a.job);
  if(!h){h={id:uid('th'),biz:S.biz.id,who:a.t,job:a.job,unread:true,msgs:[]};THREADS.push(h);}go('chat',{id:h.id});};

// ---------- Business: find talent ----------
INIT.btalent=()=>{S.draft={tdeg:S.talentQ.deg,tschool:S.talentQ.school,tskill:S.talentQ.skill,twhere:S.talentQ.where};};
function talentMatches(){const q=S.talentQ,has=(s,x)=>!x||String(s).toLowerCase().includes(x.toLowerCase());
  const pool=TALENT.concat(S.me.open&&hasHiring()?[meTalent()]:[]);return pool.filter(t=>t.open&&!blockedByTalent(t.id)&&has(t.degree,q.deg)&&has(t.school,q.school)&&t.skills.join(' ').toLowerCase().includes((q.skill||'').toLowerCase())&&has(`${t.city} ${t.state}`,q.where));}
SC.btalent=()=>{const all=talentMatches(),r=S.talentWork?all.filter(t=>hasWork(t.id)):all;
  return `${tb('Find talent',{back:false})}<div class="scroll"><div class="pad stack">
  ${bizOn()?'':suspBanner()}
  <div class="card stack" style="gap:10px;padding:14px">
    <div class="grid2">${fld('tdeg','Degree',{ph:'e.g. Chemical Engineering'})}${fld('twhere','Place',{ph:'e.g. Lokoja or Rivers'})}</div>
    <div class="grid2">${fld('tskill','Skill',{ph:'e.g. Data analysis, MCing'})}${fld('tschool','School',{ph:'e.g. Covenant University'})}</div>
    <div class="row" style="gap:8px"><button class="btn lime" style="flex:1" data-a="talentSearch">${I('search',18)}Search</button><button class="btn dark" data-a="talentClear">Clear</button></div></div>
  <div class="hint">${S.me.open&&hasHiring()?'Demo: you turned on Open to work as a corper, so you appear in these results too. Invite yourself to see the corper side.':'Demo tip: turn on Open to work as a corper and you appear here too.'}</div>
  <div class="hint">Only corpers who turned on “Open to work” appear. You see limited details. Invite them to apply, and you can chat once they do.</div>
  ${invitedList()}
  <div class="row" style="justify-content:space-between;align-items:center"><div class="sec" style="padding:0">${r.length} corper${r.length===1?'':'s'} found</div><button class="chip ${S.talentWork?'on':''}" data-a="talentWork" aria-pressed="${!!S.talentWork}">Has work to show</button></div>
  ${r.length?r.map(t=>talentCard(t)).join(''):empty('No match','Try fewer words, or a nearby place.')}</div></div>${bnav('btalent')}`;};
function invitedList(){const iv=INVITES.filter(i=>i.biz===S.biz.id&&findTalent(i.to));if(!iv.length)return '';
  return `<div class="sec">Invited · ${iv.length}</div><div class="list">${iv.map(i=>{const a=APPS.find(x=>x.t===i.to&&x.job===i.job),t=findTalent(i.to);
    return li({icon:'send',title:esc(a?t.name:lastInitial(t.name)),sub:`${esc(LISTINGS[i.job].title)} · ${esc(i.when)}`,right:`<span class="tag ${a?'lime':'line'}">${a?'Applied':'Waiting'}</span>`,a:a?'appView':'talentView',data:`data-id="${a?a.id:i.to}"`});}).join('')}</div>`;}
function talentCard(t,preview=false){const invited=!preview&&INVITES.some(i=>i.to===t.id&&i.biz===S.biz.id),w=workOf(t.id);
  return `<article class="card stack tcard" ${preview?'':`data-a="talentView" data-id="${t.id}"`}><button class="row thead" ${preview?'tabindex="-1"':`data-a="talentView" data-id="${t.id}"`}>${av(t,46)}<span style="flex:1;min-width:0"><b style="display:block">${esc(lastInitial(t.name))}</b><span class="hint">${esc(t.degree)} · ${esc(t.school)}</span></span>${invited?'<span class="tag lime">Invited</span>':''}${preview?'':chev}</button>
    ${workStrip(t.id)}
    <span class="row" style="gap:6px;flex-wrap:wrap">${t.skills.map(k=>`<span class="tag line">${esc(k)}</span>`).join('')}<span class="tag grey">${esc(t.city)}, ${esc(t.state)}</span></span>
    ${w.link||(!preview&&!invited)?`<span class="row" style="gap:8px;align-items:center;justify-content:space-between">${workLink(t.id)||'<span></span>'}${preview||invited?'':`<button class="btn sm dark" data-a="inviteOpen" data-id="${t.id}" ${bizOn()?'':'disabled'}>Invite</button>`}</span>`:''}</article>`;}
A.talentSearch=()=>{if(!bizOn())return toast('Your business is suspended. You cannot search.');S.talentQ={deg:v('tdeg'),school:v('tschool'),skill:v('tskill'),where:v('twhere')};render();};
A.talentClear=()=>{S.talentQ={deg:'',school:'',skill:'',where:''};INIT.btalent();render();};
A.talentWork=()=>{S.talentWork=!S.talentWork;render();};
A.talentView=d=>go('talentProfile',{id:d.id});
// A full page, with the same limits as the search card: no full name or social profile until they apply.
SC.talentProfile=s=>{const t=findTalent(s.id),jb=openBizJobs(),inv=jb.length>0&&jb.every(j=>invitedTo(t.id,j.id)),some=INVITES.some(i=>i.to===t.id&&i.biz===S.biz.id);
  return `${tb('Talent')}<div class="scroll" style="padding-bottom:110px"><div class="pad stack" style="gap:14px">
  <div class="card stack" style="align-items:center;text-align:center;gap:6px;padding:20px">${av(t,84)}<b class="hd" style="font-size:24px">${esc(lastInitial(t.name))}</b><span class="hint">${esc(t.city)}, ${esc(t.state)} · ${esc(shortBatch(t.batch))}</span>${some?'<span class="tag lime">Invited</span>':''}</div>
  <div class="list">${li({icon:'book',title:esc(t.degree),sub:'Degree'})}${li({icon:'building',title:esc(t.school),sub:'School'})}${li({icon:'clock',title:esc(availOf(t)),sub:'Availability'})}</div>
  <div class="row" style="gap:6px;flex-wrap:wrap">${t.skills.map(k=>`<span class="tag line">${esc(k)}</span>`).join('')}</div>
  <div>${workSection(t.id)||'<div class="hint">No work added yet.</div>'}</div>
  <div class="hint">Full name and chat open after they apply to one of your jobs.</div></div></div>
  <div class="bottombar"><button class="btn lime block" data-a="inviteOpen" data-id="${t.id}" ${inv||!bizOn()?'disabled':''}>${inv?'Invited to all your open jobs':'Invite to apply'}</button></div>`;};
A.inviteOpen=d=>{if(!bizOn())return toast('Your business is suspended.');const jobs=openBizJobs().filter(l=>!invitedTo(d.id,l.id));if(!openBizJobs().length){toast('Post a job first, then invite people to it.');return;}if(!jobs.length){toast('Already invited to every open job.');return;}sheet({type:'invite',id:d.id});};
SH.invite=s=>`<h2>Invite to which job?</h2><div class="list">${openBizJobs().filter(l=>!invitedTo(s.id,l.id)).map(l=>li({icon:'briefcase',title:esc(l.title),sub:esc(l.jobType)+' · '+esc(l.area),a:'sendInvite',data:`data-id="${s.id}" data-j="${l.id}"`,right:chev})).join('')}</div>`;
A.sendInvite=d=>{if(invitedTo(d.id,d.j))return toast('Already invited to this job.');if(INVITES.filter(i=>i.biz===S.biz.id&&i.when==='Just now').length>=20)return toast('You can send up to 20 invitations a day.');
  INVITES.push({to:d.id,job:d.j,biz:S.biz.id,when:'Just now'});
  if(d.id==='me')jobNotify(`<b>${esc(S.biz.name)}</b> invited you to apply for <b>${esc(LISTINGS[d.j].title)}</b>`,['jobDetail',d.j]);
  closeSheet();render();toast('Invitation sent. If they apply, you can chat.');};

// ---------- Business: profile ----------
SC.bprofile=()=>{const b=S.biz;
  return `${tb('Business',{back:false})}<div class="scroll"><div class="pad stack">
  <div class="card stack" style="align-items:center;text-align:center;gap:8px;padding:20px">${bizAv(b,72)}<b class="hd" style="font-size:22px">${esc(b.name)}</b>${bizTag}${b.review?'<span class="tag line" style="font-size:10px">Changes in review</span>':''}${S.bizState==='suspended'?'<span class="tag orange" style="font-size:10px">Suspended</span>':''}<span class="hint">${esc(b.state)}</span><p style="margin:6px 0 0;font-size:14px;line-height:1.5;color:var(--soft)">${esc(b.about)}</p></div>
  ${bizOn()?'':suspBanner()}
  <div class="list">${li({icon:'user',title:esc(b.contact),sub:'Contact person'})}${li({icon:'edit',title:'Edit business details',sub:'Changes are checked again',a:'go',data:'data-s="bbiz"',right:chev})}${li({icon:'eye',title:'See my page as corpers do',a:'go',data:`data-s="bizView" data-id="${b.id}"`,right:chev})}${li({icon:'shield',title:'Safety tips',a:'go',data:'data-s="safety"',right:chev})}</div>
  <div class="list">${li({icon:'ban',title:S.bizState==='suspended'?'Demo: lift the suspension':'Demo: staff suspend this business',sub:S.bizState==='suspended'?'Jobs open again':'Jobs close, chats become read-only',a:'bizDemoState',data:`data-v="${S.bizState==='suspended'?'approved':'suspended'}"`})}${li({icon:'swap',title:'Demo: switch to a corper',sub:'See the app as a corps member',a:'demo'})}${li({icon:'logout',title:'Sign out',danger:true,a:'restart'})}</div></div></div>${bnav('bprofile')}`;};
INIT.bbiz=()=>{const b=S.biz;S.draft={ename:b.name,eabout:b.about,estate:b.state,eperson:b.contact==='Hiring team'?'Amina Bello':b.contact,ephone:b.phone||'0803 555 0100',eemail:b.email||'hiring@kanodigital.example',ereg:b.reg||'RC 1234567'};};
SC.bbiz=()=>`${tb('Edit business details')}
  <div class="scroll" style="padding-bottom:100px"><div class="pad stack" style="gap:16px">
    <div class="card" style="font-size:13px;color:var(--soft);background:transparent;border:1px dashed var(--line3)">Staff check changes again. Your jobs stay live while they do.</div>
    ${fld('ename','Business name')}${fld('eabout','What does your business do?',{area:true})}
    <div class="grid2">${fld('estate','State',{opts:STATES})}${fld('eperson','Contact person')}</div>
    <div class="grid2">${fld('ephone','Phone',{type:'tel',hint:'Kept private. For our team only.'})}${fld('eemail','Work email',{type:'email'})}</div>
    ${fld('ereg','CAC number or website')}
  </div></div><div class="bottombar"><button class="btn lime block" data-a="bbizSave">Save changes</button></div>`;
A.bbizSave=()=>{S.errors={};let ok=need('ename','Enter the business name.');ok=need('eabout','Tell corpers what you do.')&&ok;ok=need('eperson','Enter a contact person.')&&ok;ok=need('ephone','Enter a valid phone number.',x=>NGPHONE.test(x.replace(/\s/g,'')))&&ok;ok=need('eemail','Enter a valid email address.',x=>EMAIL.test(x))&&ok;ok=need('ereg','Enter a CAC number or website.')&&ok;
  if(!ok)return render();const b=S.biz;Object.assign(b,{name:v('ename'),about:v('eabout'),state:S.draft.estate,contact:v('eperson'),phone:v('ephone'),email:v('eemail'),reg:v('ereg'),review:true});
  Object.values(LISTINGS).filter(l=>l.owner===b.id).forEach(l=>{l.company=b.name;});back();toast('Saved. Staff will check the changes again.');};

// ---------- Hooks into the existing app ----------
// Jobs have their own tab now, so old links to the Explore jobs tab go there.
const _ne=A.navExplore;A.navExplore=function(d){if(d&&d.v==='Jobs'){tabTo('jobs');return;}return _ne.apply(this,arguments);};
const _ex=A.exTab;if(_ex)A.exTab=function(d){if(d&&d.v==='Jobs'){tabTo('jobs');return;}return _ex.apply(this,arguments);};
const _demo=A.demo;A.demo=function(){S.role='corper';S.biz=null;_demo.apply(this,arguments);};
render();

// ---------- Desktop right panel for business accounts (no social content) ----------
const _rail=renderRail;
renderRail=function(){
  if(S.role!=='business'||!S.biz)return _rail.apply(this,arguments);
  const r=document.getElementById('rail');if(!r)return;
  if(!document.querySelector('#view .nav')){r.innerHTML='';return;}
  const act=(ic,t,a,d='')=>`<button class="rl" data-a="${a}" ${d} style="display:flex;gap:10px;align-items:center;width:100%;padding:8px 0;text-align:left">${I(ic,18)}<span style="flex:1;font-weight:600">${t}</span></button>`;
  r.innerHTML=`<div class="card"><div class="hd" style="font-weight:700;font-size:17px;margin-bottom:10px">Your hiring</div>
    ${hiringStats()}</div>
  <div class="card"><div class="hd" style="font-weight:700;font-size:17px;margin-bottom:4px">Quick actions</div>
    ${act('plus','Post a job','bizPost')}${act('search','Find talent','tab','data-t="btalent"')}${act('file','Review applicants','tab','data-t="bapplicants"')}${act('comment','Open chats','tab','data-t="binbox"')}</div>
  <div class="card"><div class="hd" style="font-weight:700;font-size:17px;margin-bottom:6px">Hiring rules</div>
    <ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.6;color:var(--soft)"><li>Never ask applicants to pay. It gets the business suspended.</li><li>Chat starts from an applicant and stays between you two.</li><li>Staff read a chat only after someone reports it.</li></ul></div>`;
};
render();
