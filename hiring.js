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
const who=t=>t==='me'?{id:'me',name:S.me.name,initials:S.me.initials,color:S.me.color,photo:S.me.photo,degree:S.me.degree||'Not added yet',school:S.me.school||'Not added yet',skills:S.me.skills||[],state:S.me.state,city:'',batch:S.me.batch,status:S.me.status}:TALENT.find(x=>x.id===t);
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

Object.assign(S,{role:'corper',biz:null,jobType:S.jobType||'All',bizFilter:'All',talentQ:{deg:'',school:'',skill:'',where:''},invited:new Set()});
Object.assign(S.me,{degree:'',school:'',skills:[],availability:'Available now',open:false});

// The business avatar uses the same circle as people. A small tag says it is a business.
const bizTag='<span class="tag lime" style="font-size:10px">Approved business</span>';
function bizAv(b,sz=46){return av(b,sz);}
function adsRow(l){return `<span style="display:block;font-size:12px;color:var(--soft)">${esc(l.company)}</span>`;}

// ---------- Business navigation ----------
function bnav(active){
  const b=(t,ic,l)=>`<button class="${active===t?'on':''}" data-a="tab" data-t="${t}" aria-label="${l}" ${active===t?'aria-current="page"':''}>${I(ic,active===t?22:24)}<span class="lb">${l}</span></button>`;
  return `<nav class="nav" aria-label="Main">${b('bjobs','briefcase','My jobs')}${b('bapplicants','file','Applicants')}${b('btalent','search','Find talent')}${b('binbox','comment','Chat')}${b('bprofile','user','Business')}</nav>`;
}

// ---------- Corper: Jobs tab ----------
SC.jobs=()=>{
  const l=Object.values(LISTINGS).filter(x=>x.kind==='job'&&!x.deleted&&(S.jobType==='All'||x.jobType===S.jobType));
  const mine=APPS.filter(a=>a.t==='me').length;
  return `${tb('Jobs',{back:false,right:`<button class="ib" data-a="go" data-s="inbox" aria-label="Messages${unreadChats()?', '+unreadChats()+' unread':''}">${I('comment')}${badge(unreadChats())}</button><button class="ib" data-a="go" data-s="myApps" aria-label="My applications${mine?`, ${mine}`:''}">${I('file')}</button>`})}
  <div class="scroll"><div class="pad stack">
    <div class="card row" style="gap:12px;align-items:center">
      <span style="flex:1;min-width:0"><b style="display:block;font-size:15px">Open to work</b><span class="hint">${S.me.open?'Businesses can find you by degree, school, skills and place.':hasHiring()?'Off. Turn it on so businesses can find you.':'Add your degree, school and skills to turn it on.'}</span></span>
      ${sw(S.me.open,'x','Open to work').replace('data-a="toggleSet" data-k="x"','data-a="toggleOpen"')}
    </div>
    ${li({icon:'edit',title:hasHiring()?'Edit my hiring profile':'Set up my hiring profile',sub:hasHiring()?`${esc(S.me.degree)} · ${esc(S.me.school)}`:'Degree, school and skills. Needed to apply.',a:'go',data:'data-s="hiringProfile"',right:chev})}
    ${chips(['All','Full-time','Part-time','Contract','Internship','Gig'],S.jobType,'jobFilter')}
    <div class="hint">Jobs come from approved businesses. Never pay to get a job.</div>
    ${l.length?l.map(jobCard).join(''):empty('No jobs here yet','Try another type.')}
  </div></div>${nav('jobs')}`;
};
function jobCard(l){
  const b=bizOf(l),mine=myApp(l.id);
  return `<button class="card" data-a="openListing" data-id="${l.id}" style="display:flex;gap:12px;align-items:center;text-align:left;width:100%;padding:12px">
    ${bizAv(b,56)}
    <span style="min-width:0;flex:1;display:block">
      <span style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><span class="tag orange">${esc(l.jobType)}</span>${l.status!=='Available'?statusPill(l.status,'job'):''}${mine?appTag(mine.status):''}</span>
      <span style="display:block;font-weight:600;font-size:15px;margin-top:3px">${esc(l.title)}</span>
      <span style="display:block;font-size:12px;color:var(--soft)">${esc(l.company)} · ${esc(l.area)}, ${esc(l.state)}</span>
      <span class="hd" style="display:block;font-weight:700;font-size:17px;color:var(--accent-text)">${naira(l.price)}<span style="font-family:Inter;font-weight:500;font-size:12px;color:var(--muted)"> ${l.unit||''}</span></span>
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
  <div class="ph" style="margin:12px;height:150px;border-radius:28px;background:${l.color};color:rgba(242,244,239,.3)" role="img" aria-label="Job banner">${I('briefcase',56)}
    <div style="position:absolute;top:12px;left:12px;right:12px;display:flex;justify-content:space-between"><button class="ib" style="background:rgba(15,18,17,.75);color:var(--on-dark)" data-a="back" aria-label="Back">${I('back')}</button>
    <button class="ib" style="${l.saved?'background:#C8F169;color:var(--ink)':'background:rgba(15,18,17,.75);color:var(--on-dark)'}" data-a="saveListing" data-id="${l.id}" aria-pressed="${l.saved}" aria-label="Save job">${I('bookmark',20,l.saved?'style="fill:currentColor"':'')}</button></div></div>
  <div style="padding:4px 18px 0" class="stack">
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
  <div class="card" style="padding:12px;background:var(--raised)"><div class="row" style="gap:10px">${av(S.me,40)}<span style="flex:1;min-width:0"><b style="display:block">${esc(S.me.name)}</b><span class="hint">${esc(S.me.degree)} · ${esc(S.me.school)}</span></span><button class="btn sm dark" data-a="go" data-s="hiringProfile" data-id="${s.id}" data-t="apply">Edit</button></div>
  <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:10px">${S.me.skills.map(k=>`<span class="tag line">${esc(k)}</span>`).join('')}</div></div>
  <div class="hint" style="margin:10px 2px">The business sees this profile, your state and your batch. It does not see your phone number or email.</div>
  ${fld('applyMsg','Short message',{area:true,opt:true,ph:'Why you are a good fit, in a sentence or two.',attrs:'maxlength="300"'})}
  <button class="btn lime block" data-a="sendApply" data-id="${s.id}">Send application</button><button class="btn block" style="color:var(--muted);margin-top:6px" data-a="closeSheet">Cancel</button>`;};
A.sendApply=d=>{APPS.unshift({id:uid('a'),job:d.id,t:'me',status:'New',when:'Just now',msg:v('applyMsg')});closeSheet();toast('Application sent. You will be notified when the business responds.');};

// ---------- Corper: hiring profile ----------
INIT.hiringProfile=p=>{S.draft={degree:S.me.degree,school:S.me.school,skills:(S.me.skills||[]).join(', '),availability:S.me.availability,from:p.t||'',jobId:p.id||''};};
SC.hiringProfile=t=>`${tb('Hiring profile')}
  <div class="scroll" style="padding-bottom:100px"><div class="pad stack" style="gap:16px">
    <div class="hint">Businesses see this when you apply, or when you turn on “Open to work”. Your phone number and email are never shown.</div>
    ${fld('degree','Degree or course',{ph:'e.g. Chemical Engineering'})}
    ${fld('school','School',{ph:'e.g. Covenant University'})}
    ${fld('skills','Skills',{ph:'e.g. Data analysis, MCing, Design',hint:'Separate with commas. Add up to 8.'})}
    ${fld('availability','Available',{opts:['Available now','After my service year','Weekends only']})}
  </div></div><div class="bottombar"><button class="btn lime block" data-a="saveHiring">Save${t.t==='apply'?' and continue':''}</button></div>`;
A.saveHiring=()=>{S.errors={};let ok=need('degree','Add your degree or course.');ok=need('school','Add your school.')&&ok;ok=need('skills','Add at least one skill.')&&ok;if(!ok)return render();
  const from=S.draft.from,job=S.draft.jobId;
  Object.assign(S.me,{degree:v('degree'),school:v('school'),skills:v('skills').split(',').map(x=>x.trim()).filter(Boolean).slice(0,8),availability:S.draft.availability||'Available now'});
  back();toast('Hiring profile saved');
  if(from==='apply'&&job){S.draft.applyMsg='';sheet({type:'apply',id:job});}
  if(from==='open'){S.me.open=true;render();toast('You are open to work');}
};

// ---------- Corper: my applications ----------
SC.myApps=()=>{const a=APPS.filter(x=>x.t==='me');
  return `${tb('My applications')}<div class="scroll"><div class="pad stack">
  ${a.length?a.map(x=>{const l=LISTINGS[x.job],b=bizOf(l),th=THREADS.find(h=>h.who==='me'&&h.job===x.job);
    return `<div class="card stack" style="gap:10px;padding:12px"><button class="row" data-a="openListing" data-id="${l.id}" style="gap:12px;text-align:left;width:100%">${bizAv(b,44)}<span style="flex:1;min-width:0"><b style="display:block;font-size:15px">${esc(l.title)}</b><span class="hint">${esc(b.name)} · ${esc(x.when)}</span></span>${appTag(x.status)}</button>
    <div class="row" style="gap:8px">${th?`<button class="btn sm lime" data-a="go" data-s="chat" data-id="${th.id}">${I('comment',16)}Open chat${th.unread?' · new':''}</button>`:'<span class="hint" style="flex:1">If the business wants to talk, it will message you here.</span>'}${x.status==='Hired'||x.status==='Not selected'?'':`<button class="btn sm dark" data-a="withdrawAsk" data-id="${x.id}">Withdraw</button>`}</div></div>`;}).join(''):empty('No applications yet','Find a job and tap Apply.',`<button class="btn sm lime" data-a="tab" data-t="jobs">See jobs</button>`)}
  </div></div>`;};
A.withdrawAsk=d=>sheet({type:'withdraw',id:d.id});
SH.withdraw=s=>`<h2>Withdraw this application?</h2><p style="color:var(--soft);font-size:14px;margin:0 0 14px">The business will no longer see it. You can apply again while the job is open.</p>
  <button class="btn danger block" data-a="withdrawDo" data-id="${s.id}">Withdraw</button><button class="btn block" style="color:var(--muted);margin-top:6px" data-a="closeSheet">Keep it</button>`;
A.withdrawDo=d=>{const i=APPS.findIndex(a=>a.id===d.id);if(i>-1)APPS.splice(i,1);closeSheet();toast('Application withdrawn');};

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
    return `<button class="card row" data-a="go" data-s="chat" data-id="${h.id}" style="gap:12px;text-align:left;width:100%;padding:12px">${av(other,46)}<span style="flex:1;min-width:0"><b style="display:flex;gap:6px;align-items:center">${esc(other.name)}${!biz&&h.unread?'<span class="dot" style="position:static"></span>':''}</b><span class="hint" style="display:block">${esc(l.title)}</span><span style="display:block;font-size:13px;color:var(--soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(last.t)}</span></span></button>`;}).join('')
    :empty('No messages yet',biz?'Open an applicant and tap Message to start a chat.':'When a business you applied to messages you, it shows here.')}
  </div></div>${biz?bnav('binbox'):''}`;};
SC.chat=t=>{const h=THREADS.find(x=>x.id===t.id),biz=S.role==='business';if(!h)return unavailable('chat');
  const l=LISTINGS[h.job],other=biz?who(h.who):BIZ[h.biz];if(!biz)h.unread=false;
  const mineSide=biz?'biz':'corper';
  return `${tb(esc(other.name),{right:`<button class="ib" data-a="chatMenu" aria-label="Report or block">${I('flag')}</button>`})}
  <div class="scroll" style="padding-bottom:90px"><div class="pad stack" style="gap:10px">
    <div class="card" style="font-size:13px;color:var(--soft);background:transparent;border:1px dashed var(--line3)">Chat about <b>${esc(l.title)}</b>. It is only between you and ${biz?'this applicant':'this business'}. ${biz?'':'Businesses start chats. You can reply.'}</div>
    ${h.msgs.map(m=>`<div style="display:flex;justify-content:${m.f===mineSide?'flex-end':'flex-start'}"><div style="max-width:80%;padding:10px 14px;border-radius:18px;font-size:14px;line-height:1.45;${m.f===mineSide?'background:#C8F169;color:var(--ink)':'background:var(--raised)'}">${esc(m.t)}<div style="font-size:11px;opacity:.6;margin-top:4px">${esc(m.time)}</div></div></div>`).join('')}
  </div></div>
  <div class="bottombar"><div class="row" style="gap:8px"><label for="f-chatMsg" class="vh">Message</label><input class="inp" id="f-chatMsg" data-k="chatMsg" value="${esc(S.draft.chatMsg||'')}" placeholder="Write a message" data-enter="sendChat" data-id="${h.id}" style="flex:1"><button class="btn lime" data-a="sendChat" data-id="${h.id}" aria-label="Send">${I('send',18)}</button></div></div>`;};
A.sendChat=d=>{const h=THREADS.find(x=>x.id===d.id),m=(S.draft.chatMsg||'').trim();if(!h||!m)return;
  h.msgs.push({f:S.role==='business'?'biz':'corper',t:m,time:'Now'});S.draft.chatMsg='';S.focus='f-chatMsg';render();};
A.chatMenu=()=>sheet({type:'chatMenu'});
SH.chatMenu=()=>`<div class="list">${li({icon:'flag',title:'Report this chat',sub:'Staff can read a reported chat. This is recorded.',a:'chatReport'})}${li({icon:'ban',title:'Block',sub:'They can no longer message you.',a:'chatBlock'})}</div>`;
A.chatReport=()=>{closeSheet();toast('Reported. Thank you. Staff will review it.');};
A.chatBlock=()=>{closeSheet();toast('Blocked (prototype)');};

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
  if(!ok)return render();go('bizPending');};
SC.bizPending=()=>`<div class="scroll nonav" style="padding:40px 20px"><div class="stack" style="gap:16px;align-items:center;text-align:center">
  <span class="av" style="width:64px;height:64px;border-radius:20px;background:#C8F169">${I('clock',30)}</span>
  <h1 class="hd" style="margin:0;font-size:28px">We are checking your business</h1>
  <p class="muted" style="margin:0;line-height:1.5">${esc(S.draft.bname||'Your business')} is in review. You will get an email when it is approved. Until then you cannot post jobs.</p>
  <div class="list" style="width:100%;text-align:left">${li({icon:'check',title:'Submitted',sub:'Just now'})}${li({icon:'clock',title:'In review',sub:'Usually 1 to 2 working days'})}${li({icon:'shield',title:'Approved',sub:'Then you can post jobs and find talent'})}</div>
  <button class="btn lime block" data-a="bizDemo">Demo: skip ahead, I was approved</button>
  <button class="btn block" style="color:var(--muted)" data-a="restart">Back to start</button></div></div>`;
A.bizDemo=()=>{S.role='business';S.biz=BIZ[MYBIZ];S.stack=[{s:'bjobs'}];S.sheet=null;render();toast('Welcome, Kano Digital Hub. Everything here is sample data.');};
A.restart=()=>{S.role='corper';S.biz=null;S.stack=[{s:'welcome'}];S.sheet=null;render();};

// ---------- Business: my jobs ----------
SC.bjobs=()=>{const jobs=bizJobs(),open=openBizJobs().length,full=open>=FREE_JOBS;
  return `${tb('My jobs',{back:false})}<div class="scroll"><div class="pad stack">
  <div class="card row" style="gap:12px;align-items:center"><span style="flex:1"><b style="display:block">${open} of ${FREE_JOBS} free open jobs used</b><span class="hint">${full?'Close a job to post another.':'Jobs go live straight away. Scam phrases are checked.'}</span></span><button class="btn lime sm" data-a="bizPost" ${full?'disabled':''}>${I('plus',16)}Post a job</button></div>
  ${jobs.length?jobs.map(l=>`<button class="card stack" data-a="go" data-s="bjob" data-id="${l.id}" style="gap:6px;text-align:left;width:100%;padding:12px"><span class="row" style="gap:6px"><span class="tag orange">${esc(l.jobType)}</span><span class="tag ${l.status==='Available'?'lime':'line'}">${l.status==='Available'?'Open':l.status}</span></span><b style="font-size:16px">${esc(l.title)}</b><span class="hint">${naira(l.price)} ${esc(l.unit||'')} · ${esc(l.area)}, ${esc(l.state)} · ${esc(l.closes||'')}</span><span style="font-size:13px;color:var(--accent-text);font-weight:600">${appsFor(l.id).length} applicant${appsFor(l.id).length===1?'':'s'}</span></button>`).join(''):empty('No jobs yet','Post your first job. Corpers can apply straight away.')}
  </div></div>${bnav('bjobs')}`;};
A.bizPost=()=>go('bpost');

INIT.bpost=()=>{S.draft={title:'',jobType:'Full-time',price:'',period:'/ month',state:S.biz?.state||'Kano',area:'',closes:'',desc:''};};
SC.bpost=()=>`${tb('Post a job',{close:true})}
  <div class="scroll" style="padding-bottom:100px"><div class="pad stack" style="gap:16px">
    <div class="card row" style="gap:10px;align-items:center">${bizAv(S.biz,40)}<span><b>${esc(S.biz.name)}</b><span class="hint" style="display:block">Posting as an approved business</span></span></div>
    ${fld('title','Job title',{ph:'e.g. Junior accountant',attrs:'maxlength="60"'})}
    ${fld('jobType','Type',{opts:['Full-time','Part-time','Contract','Internship','Gig']})}
    <div class="grid2">${fld('price','Pay',{type:'number',prefix:'₦',prefixW:30,ph:'0',attrs:'inputmode="numeric" min="0"',hint:'Required, so corpers know what to expect.'})}${fld('period','Paid',{opts:['/ month','/ week','/ day','/ event']})}</div>
    <div class="grid2">${fld('state','State',{opts:STATES})}${fld('area','Area or town',{ph:'e.g. Lokoja'})}</div>
    ${fld('closes','Applications close',{type:'date',hint:'The job closes by itself on this date.'})}
    ${fld('desc','Description',{area:true,ph:'What the work is, hours, what you need from a corper.'})}
    <div class="card row" style="background:transparent;border:1px solid #FF8A3D;font-size:13px;align-items:flex-start">${I('shield',18,'style="color:var(--orange-text);margin-top:1px"')}<span>Never ask applicants to pay. Jobs that charge fees to apply are removed, and the business can be suspended.</span></div>
  </div></div><div class="bottombar"><button class="btn lime block" data-a="bizPublish">Publish job</button></div>`;
A.bizPublish=()=>{S.errors={};let ok=need('title','Enter a job title.');ok=need('price','Enter the pay.',x=>Number(x)>0)&&ok;ok=need('area','Enter the area or town.')&&ok;ok=need('closes','Pick a closing date.')&&ok;ok=need('desc','Describe the job.',x=>x.length>=20)&&ok;
  if(/(registration|application|processing)\s+fee|pay to apply|send deposit/i.test(v('title')+' '+v('desc'))){S.errors.desc='This looks like it asks applicants to pay. Remove that and try again.';ok=false;}
  if(!ok)return render();
  const id=uid('job');LISTINGS[id]={id,kind:'job',status:'Available',likes:0,saved:false,liked:false,color:'#2B343B',fees:[],contact:{wa:false,call:false},title:v('title'),company:S.biz.name,jobType:S.draft.jobType,price:Number(v('price')),unit:S.draft.period,area:v('area'),state:S.draft.state,owner:S.biz.id,date:'Just now',closes:'Closes '+v('closes'),desc:v('desc')};
  back();toast('Job published. Corpers can apply now.');};

// ---------- Business: one job and its applicants ----------
function applicantCard(a,showJob){const p=who(a.t),l=LISTINGS[a.job];
  return `<div class="card stack" style="gap:10px;padding:12px"><div class="row" style="gap:12px;align-items:center">${av(p,46)}<span style="flex:1;min-width:0"><b style="display:flex;gap:5px;align-items:center">${esc(p.name)}</b><span class="hint">${esc(p.degree)} · ${esc(p.school)}</span>${showJob?`<span class="hint" style="display:block">For: ${esc(l.title)}</span>`:''}</span>${appTag(a.status)}</div>
    <div class="row" style="gap:6px;flex-wrap:wrap">${p.skills.map(k=>`<span class="tag line">${esc(k)}</span>`).join('')}<span class="tag grey">${esc(p.state)}</span><span class="tag grey">${esc(shortBatch(p.batch))}</span></div>
    ${a.msg?`<p style="margin:0;font-size:14px;line-height:1.45;color:var(--soft)">“${esc(a.msg)}”</p>`:''}
    <div class="row" style="gap:6px;flex-wrap:wrap">${STATUSES_APP.filter(x=>x!=='New').map(x=>`<button class="btn sm ${a.status===x?'lime':'dark'}" data-a="setAppStatus" data-id="${a.id}" data-v="${x}" aria-pressed="${a.status===x}">${x==='Not selected'?'Not selected':x}</button>`).join('')}<button class="btn sm outline" data-a="bizMessage" data-id="${a.id}">${I('comment',16)}Message</button></div>
    <span class="hint">Applied ${esc(a.when)}</span></div>`;
}
SC.bjob=t=>{const l=LISTINGS[t.id],a=appsFor(l.id);
  return `${tb('Job')}<div class="scroll"><div class="pad stack">
  <div class="card stack" style="gap:6px"><span class="row" style="gap:6px"><span class="tag orange">${esc(l.jobType)}</span><span class="tag ${l.status==='Available'?'lime':'line'}">${l.status==='Available'?'Open':l.status}</span></span><b class="hd" style="font-size:22px">${esc(l.title)}</b><span class="hint">${naira(l.price)} ${esc(l.unit||'')} · ${esc(l.area)}, ${esc(l.state)} · ${esc(l.closes||'')}</span>
    <div class="row" style="gap:8px;margin-top:6px"><button class="btn sm dark" data-a="openListing" data-id="${l.id}">View as corpers see it</button><button class="btn sm outline" data-a="bizToggleJob" data-id="${l.id}">${l.status==='Available'?'Close job':'Reopen job'}</button></div></div>
  <div class="sec">Applicants · ${a.length}</div>${a.length?a.map(x=>applicantCard(x,false)).join(''):empty('No applicants yet','They show here as corpers apply.')}</div></div>`;};
A.bizToggleJob=d=>{const l=LISTINGS[d.id];if(l.status==='Available'){l.status='Closed';toast('Job closed. No new applications.');}else if(openBizJobs().length>=FREE_JOBS){toast('You already have 3 open jobs. Close one first.');return;}else{l.status='Available';toast('Job reopened');}render();};
SC.bapplicants=()=>{const mine=new Set(bizJobs().map(l=>l.id)),all=APPS.filter(a=>mine.has(a.job)),f=S.bizFilter,list=f==='All'?all:all.filter(a=>a.status===f);
  return `${tb('Applicants',{back:false})}<div class="scroll"><div class="pad stack" style="padding-bottom:6px">${chips(['All',...STATUSES_APP],f,'bizFilter')}</div><div class="pad stack">${list.length?list.map(a=>applicantCard(a,true)).join(''):empty('Nobody here','Applicants show up as corpers apply to your jobs.')}</div></div>${bnav('bapplicants')}`;};
A.bizFilter=d=>{S.bizFilter=d.v;render();};
A.setAppStatus=d=>{const a=APPS.find(x=>x.id===d.id);if(!a)return;a.status=d.v;render();toast(`Marked ${d.v.toLowerCase()}. The corper is notified.`);};
A.bizMessage=d=>{const a=APPS.find(x=>x.id===d.id);let h=THREADS.find(x=>x.biz===S.biz.id&&x.who===a.t&&x.job===a.job);
  if(!h){h={id:uid('th'),biz:S.biz.id,who:a.t,job:a.job,unread:true,msgs:[]};THREADS.push(h);}go('chat',{id:h.id});};

// ---------- Business: find talent ----------
INIT.btalent=()=>{S.draft={tdeg:S.talentQ.deg,tschool:S.talentQ.school,tskill:S.talentQ.skill,twhere:S.talentQ.where};};
function talentMatches(){const q=S.talentQ,has=(s,x)=>!x||String(s).toLowerCase().includes(x.toLowerCase());
  return TALENT.filter(t=>t.open&&has(t.degree,q.deg)&&has(t.school,q.school)&&t.skills.join(' ').toLowerCase().includes((q.skill||'').toLowerCase())&&has(`${t.city} ${t.state}`,q.where));}
SC.btalent=()=>{const r=talentMatches();
  return `${tb('Find talent',{back:false})}<div class="scroll"><div class="pad stack">
  <div class="card stack" style="gap:10px;padding:14px">
    <div class="grid2">${fld('tdeg','Degree',{ph:'e.g. Chemical Engineering'})}${fld('twhere','Place',{ph:'e.g. Lokoja or Rivers'})}</div>
    <div class="grid2">${fld('tskill','Skill',{ph:'e.g. Data analysis, MCing'})}${fld('tschool','School',{ph:'e.g. Covenant University'})}</div>
    <div class="row" style="gap:8px"><button class="btn lime" style="flex:1" data-a="talentSearch">${I('search',18)}Search</button><button class="btn dark" data-a="talentClear">Clear</button></div></div>
  <div class="hint">Only corpers who turned on “Open to work” appear. You see limited details. Invite them to apply, and you can chat once they do.</div>
  <div class="sec">${r.length} corper${r.length===1?'':'s'} found</div>
  ${r.length?r.map(talentCard).join(''):empty('No match','Try fewer words, or a nearby place.')}</div></div>${bnav('btalent')}`;};
function talentCard(t){return `<button class="card stack" data-a="talentView" data-id="${t.id}" style="gap:8px;text-align:left;width:100%;padding:12px"><span class="row" style="gap:12px;align-items:center">${av(t,46)}<span style="flex:1;min-width:0"><b style="display:block">${esc(lastInitial(t.name))}</b><span class="hint">${esc(t.degree)} · ${esc(t.school)}</span></span>${S.invited.has(t.id)?'<span class="tag lime">Invited</span>':''}</span><span class="row" style="gap:6px;flex-wrap:wrap">${t.skills.map(k=>`<span class="tag line">${esc(k)}</span>`).join('')}<span class="tag grey">${esc(t.city)}, ${esc(t.state)}</span></span></button>`;}
A.talentSearch=()=>{S.talentQ={deg:v('tdeg'),school:v('tschool'),skill:v('tskill'),where:v('twhere')};render();};
A.talentClear=()=>{S.talentQ={deg:'',school:'',skill:'',where:''};INIT.btalent();render();};
A.talentView=d=>sheet({type:'talentView',id:d.id});
SH.talentView=s=>{const t=TALENT.find(x=>x.id===s.id),inv=S.invited.has(t.id);
  return `<div class="row" style="gap:12px;align-items:center">${av(t,56)}<span><b class="hd" style="font-size:20px;display:block">${esc(lastInitial(t.name))}</b><span class="hint">${esc(t.city)}, ${esc(t.state)} · ${esc(shortBatch(t.batch))}</span></span></div>
  <div class="list" style="margin-top:12px">${li({icon:'book',title:esc(t.degree),sub:'Degree'})}${li({icon:'building',title:esc(t.school),sub:'School'})}</div>
  <div class="row" style="gap:6px;flex-wrap:wrap;margin:12px 0">${t.skills.map(k=>`<span class="tag line">${esc(k)}</span>`).join('')}</div>
  <div class="hint" style="margin-bottom:12px">Full name and chat open after they apply to one of your jobs.</div>
  <button class="btn lime block" data-a="inviteOpen" data-id="${t.id}" ${inv?'disabled':''}>${inv?'Invitation sent':'Invite to apply'}</button><button class="btn block" style="color:var(--muted);margin-top:6px" data-a="closeSheet">Close</button>`;};
A.inviteOpen=d=>{const jobs=openBizJobs();if(!jobs.length){toast('Post a job first, then invite people to it.');return;}sheet({type:'invite',id:d.id});};
SH.invite=s=>`<h2>Invite to which job?</h2><div class="list">${openBizJobs().map(l=>li({icon:'briefcase',title:esc(l.title),sub:esc(l.jobType)+' · '+esc(l.area),a:'sendInvite',data:`data-id="${s.id}" data-j="${l.id}"`,right:chev})).join('')}</div>`;
A.sendInvite=d=>{S.invited.add(d.id);closeSheet();render();toast('Invitation sent. If they apply, you can chat.');};

// ---------- Business: profile ----------
SC.bprofile=()=>{const b=S.biz;
  return `${tb('Business',{back:false})}<div class="scroll"><div class="pad stack">
  <div class="card stack" style="align-items:center;text-align:center;gap:8px;padding:20px">${bizAv(b,72)}<b class="hd" style="font-size:22px">${esc(b.name)}</b>${bizTag}<span class="hint">${esc(b.state)}</span><p style="margin:6px 0 0;font-size:14px;line-height:1.5;color:var(--soft)">${esc(b.about)}</p></div>
  <div class="list">${li({icon:'user',title:esc(b.contact),sub:'Contact person'})}${li({icon:'edit',title:'Edit business details',sub:'Changes are checked again',a:'bizEditToast',right:chev})}${li({icon:'eye',title:'See my page as corpers do',a:'go',data:`data-s="bizView" data-id="${b.id}"`,right:chev})}${li({icon:'shield',title:'Safety tips',a:'go',data:'data-s="safety"',right:chev})}</div>
  <div class="list">${li({icon:'swap',title:'Demo: switch to a corper',sub:'See the app as a corps member',a:'demo'})}${li({icon:'logout',title:'Sign out',danger:true,a:'restart'})}</div></div></div>${bnav('bprofile')}`;};
A.bizEditToast=()=>toast('Editing is not part of this prototype');

// ---------- Hooks into the existing app ----------
// Jobs have their own tab now, so old links to the Explore jobs tab go there.
const _ne=A.navExplore;A.navExplore=function(d){if(d&&d.v==='Jobs'){tabTo('jobs');return;}return _ne.apply(this,arguments);};
const _ex=A.exTab;if(_ex)A.exTab=function(d){if(d&&d.v==='Jobs'){tabTo('jobs');return;}return _ex.apply(this,arguments);};
const _demo=A.demo;A.demo=function(){S.role='corper';S.biz=null;_demo.apply(this,arguments);};
render();
