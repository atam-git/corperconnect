// ===== My work: photos, videos and a portfolio link that businesses see in Find talent =====
const WORK_MAX=8;
const art=n=>`media/work/${n}.svg`;
const clip=n=>`media/vid/v${n}.mp4`;
const WORK={
  t1:{link:'',items:[{src:art('plant-dashboard'),title:'Plant downtime dashboard'},{src:art('safety-poster'),title:'Process safety poster'}]},
  t2:{link:'drive.google.com/chiamaka-reports',items:[{src:art('water-report'),title:'Water quality report'}]},
  t3:{link:'github.com/tundeadeyemi',items:[{src:art('delivery-app'),title:'Mammy Market delivery app'},{src:art('fees-dashboard'),title:'School fees dashboard'},{src:art('design-system'),title:'Component library'}]},
  t4:{link:'',items:[{src:clip(6),title:'Cultural Day, hosted by me'},{src:art('carnival-poster'),title:'Camp carnival running order'}]},
  t5:{link:'',items:[]},
  t6:{link:'youtube.com/@seunframes',items:[{src:clip(8),title:'Durbar highlights reel'},{src:clip(13),title:'Dance night edit'},{src:art('content-calendar'),title:'Social content calendar'}]},
  t7:{link:'ngozieze.design',items:[{src:art('adun-brand'),title:'Adun Foods brand identity'},{src:art('market-poster'),title:'Market day poster'},{src:art('harmattan-art'),title:'Harmattan illustration'}]}
};
const DEMO_WORKS=()=>[{src:art('attendance-app'),title:'CDS attendance app'},{src:art('camp-map'),title:'Camp map web page'}];
S.me.works=S.me.works||[];
S.me.link=S.me.link||'';

const workOf=id=>id==='me'?{items:S.me.works,link:S.me.link}:(WORK[id]||{items:[],link:''});
const isClip=src=>/\.(mp4|webm)$/i.test(src)||/^blob:.*#video$/.test(src);
const poster=src=>src.startsWith('media/')?src.replace('.mp4','.jpg'):'';
const plural=(n,one)=>`${n} ${one}${n===1?'':'s'}`;

// ---------- Pieces shared by cards and sheets ----------
function workMedia(w,play){
  if(!isClip(w.src))return `<img src="${w.src}" alt="${esc(w.title||'Work sample')}" loading="lazy">`;
  const moving=play&&S.settings.autoplay&&!(S.settings.dataSaver);
  return (moving?`<video data-auto src="${w.src}" poster="${poster(w.src)}" muted loop playsinline preload="none" aria-hidden="true"></video>`
    :poster(w.src)?`<img src="${poster(w.src)}" alt="${esc(w.title||'Video')}" loading="lazy">`:`<video src="${w.src}" muted preload="metadata" aria-hidden="true"></video>`)
    +`<span class="wplay" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>`;
}
function workTile(id,w,i,play=true){
  return `<div class="wt">${workMedia(w,play)}${w.title?`<span class="wcap">${esc(w.title)}</span>`:''}<button class="whit" data-a="workOpen" data-id="${id}" data-i="${i}" aria-label="Open ${esc(w.title||'work sample')}"></button></div>`;
}
// Sideways strip. One item fills the card, so a single piece of work is still large enough to judge.
function workStrip(id,size=''){
  const l=workOf(id).items;if(!l.length)return '';
  return `<div class="wstrip ${size} ${l.length===1&&!size?'solo':''}" role="group" aria-label="${plural(l.length,'work sample')}">${l.map((w,i)=>workTile(id,w,i)).join('')}</div>`;
}
function workGrid(id){
  const l=workOf(id).items;
  return l.length?`<div class="wgrid">${l.map((w,i)=>workTile(id,w,i,false)).join('')}</div>`:'';
}
const linkIcon='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>';
function workLink(id){
  const u=workOf(id).link;
  return u?`<button class="wlink" data-a="workLink" data-v="${esc(u)}">${linkIcon}<span>${esc(u)}</span></button>`:'';
}
function workSection(id){
  const w=workOf(id);if(!w.items.length&&!w.link)return '';
  return `<div class="sec" style="padding:6px 0 8px">Work${w.items.length?' · '+w.items.length:''}</div>${workGrid(id)}${w.link?`<div style="margin:10px 0 12px">${workLink(id)}</div>`:'<div style="height:12px"></div>'}`;
}
const hasWork=id=>{const w=workOf(id);return !!(w.items.length||w.link);};

// ---------- Full-screen viewer ----------
function workViewer(){
  const {id,i}=S.wv,l=workOf(id).items,w=l[i];if(!w){S.wv=null;return '';}
  const who_=id==='me'?S.me.name:lastInitial(findTalent(id).name);
  return `<div data-theme="dark" style="color:var(--text);position:absolute;inset:0;z-index:70;background:rgba(0,0,0,.96);display:flex;flex-direction:column" role="dialog" aria-modal="true" aria-label="Work viewer">
    <div class="row" style="padding:14px;justify-content:space-between"><span class="tag" style="background:var(--raised)">${i+1} / ${l.length}</span><button class="ib" data-a="workClose" aria-label="Close">${I('x')}</button></div>
    <div style="flex:1;display:flex;align-items:center;justify-content:center;min-height:0;padding:0 8px">${isClip(w.src)?`<video src="${w.src}" poster="${poster(w.src)}" controls autoplay playsinline style="max-width:100%;max-height:100%"></video>`:`<img src="${w.src}" alt="${esc(w.title||'Work sample')}" style="max-width:100%;max-height:100%;object-fit:contain">`}</div>
    <div class="row" style="padding:14px 16px 18px;gap:12px;align-items:center">${l.length>1?`<button class="ib" data-a="workStep" data-d="-1" aria-label="Previous">${I('back')}</button>`:''}<span style="flex:1;min-width:0;text-align:center"><b style="display:block">${esc(w.title||'Untitled')}</b><span class="hint">${esc(who_)}</span>${topScreen().s==='btalent'&&!S.sheet?`<button class="btn sm lime" style="display:flex;margin:8px auto 0" data-a="workProfile" data-id="${id}">View profile</button>`:''}</span>${l.length>1?`<button class="ib" data-a="workStep" data-d="1" aria-label="Next">${I('chevR')}</button>`:''}</div></div>`;
}
{const base=render;render=function(){base.apply(this,arguments);if(S.wv){document.querySelectorAll('#view video').forEach(x=>x.pause());document.getElementById('sheet').insertAdjacentHTML('beforeend',workViewer());}};}
A.workOpen=d=>{S.wv={id:d.id,i:+d.i};render();};
A.workClose=()=>{S.wv=null;render();};
A.workProfile=d=>{S.wv=null;A.talentView(d);};
A.workStep=d=>{const n=workOf(S.wv.id).items.length;S.wv.i=(S.wv.i+ +d.d+n)%n;render();};

// ---------- Outside links ----------
A.workLink=d=>sheet({type:'workLink',url:d.v});
SH.workLink=s=>`<h2>Leave Corpers Connect?</h2><p style="margin:0 0 6px;word-break:break-all;font-weight:700">${esc(s.url)}</p><p class="hint" style="margin:0 0 14px">This link was added by a corper. We have not checked it. Never pay anyone or share a password.</p>
  <button class="btn lime block" data-a="workLinkGo" data-v="${esc(s.url)}">Open link</button><button class="btn block" style="color:var(--muted);margin-top:6px" data-a="closeSheet">Cancel</button>`;
A.workLinkGo=d=>{closeSheet();toast('Demo: this would open '+d.v);};

// ---------- Corper: add and manage work ----------
INIT.works=()=>{S.draft={link:S.me.link};};
SC.works=()=>{
  const l=S.me.works,visible=S.me.open&&hasHiring();
  return `${tb('My work')}<div class="scroll"><div class="pad stack" style="gap:14px">
    <p class="hint" style="margin:0;line-height:1.5">Show what you can do. Businesses see this in “Find talent” and on your applications.</p>
    ${visible?`<div class="card row" style="gap:10px;padding:10px 14px;font-size:13px">${openDot(true)}<span style="flex:1">Open to work is on. Businesses can see your work.</span></div>`
      :`<button class="card row" data-a="go" data-s="hiringProfile" style="gap:10px;padding:12px 14px;text-align:left;border:1px solid #FF8A3D;background:transparent">${I('eye',20,'style="color:var(--orange-text)"')}<span style="flex:1;font-size:13px;line-height:1.45"><b style="display:block">Not in search yet</b>Finish your hiring profile and turn on Open to work.</span>${I('chevR',18)}</button>`}
    <div class="row" style="justify-content:space-between"><div class="sec" style="padding:0">Photos and videos · ${l.length}/${WORK_MAX}</div></div>
    <div class="wgrid">${l.map((w,i)=>`<div class="wt">${workMedia(w,false)}<span class="wcap">${esc(w.title||'Add a title')}</span><button class="whit" data-a="workEdit" data-i="${i}" aria-label="Edit ${esc(w.title||'work sample')}"></button>${w.up?'<span class="wring" role="status" aria-label="Uploading"></span>':''}</div>`).join('')}
      ${l.length<WORK_MAX?`<label for="wfile" class="wadd">${I('plus',26)}<b>Add photo or video</b><span>Designs, apps, reports, events</span></label>`:''}</div>
    <input type="file" id="wfile" accept="image/*,video/*" multiple class="vh" data-file="workFiles">
    ${fld('link','Portfolio link',{opt:true,ph:'e.g. github.com/yourname',hint:'Behance, GitHub, Google Drive, YouTube or your own site.',attrs:'autocapitalize="off" autocomplete="url"'})}
    <button class="btn lime block" data-a="workSaveLink">Save link</button>
    <button class="btn dark block" data-a="workPreview">${I('eye',18)}See what businesses see</button>
    <p class="hint" style="margin:0 0 8px">Only share work you made. Leave out other people’s phone numbers, IDs and private files.</p>
  </div></div>`;
};
FILES.workFiles=files=>{
  const room=WORK_MAX-S.me.works.length,list=[...files].filter(f=>/^(image|video)\//.test(f.type));
  if(list.length>room)toast(`You can add up to ${WORK_MAX}. The rest were left out.`);
  list.slice(0,room).forEach(f=>{const w={src:URL.createObjectURL(f)+(f.type.startsWith('video/')?'#video':''),title:'',up:true};S.me.works.push(w);setTimeout(()=>{w.up=false;render();},1600);});
  render();
};
A.workEdit=d=>{const w=S.me.works[+d.i];S.draft.wtitle=w.title;sheet({type:'workEdit',i:+d.i});};
SH.workEdit=s=>{const w=S.me.works[s.i];
  return `<h2>Edit work</h2><div class="wt" style="width:160px;margin:0 auto 12px">${workMedia(w,false)}<button class="whit" data-a="workOpen" data-id="me" data-i="${s.i}" aria-label="View full screen"></button></div>
    ${fld('wtitle','Title',{ph:'What is this?',attrs:'maxlength="60"'})}
    <button class="btn lime block" style="margin-top:12px" data-a="workSave" data-i="${s.i}">Save</button>
    <div class="row" style="gap:8px;margin-top:8px">${s.i?`<button class="btn dark" style="flex:1" data-a="workFirst" data-i="${s.i}">Show first</button>`:''}<button class="btn danger" style="flex:1" data-a="workRemove" data-i="${s.i}">Remove</button></div>`;};
A.workSave=d=>{S.me.works[+d.i].title=v('wtitle');closeSheet();toast('Saved');};
A.workFirst=d=>{S.me.works.unshift(...S.me.works.splice(+d.i,1));closeSheet();toast('Moved to the front');};
A.workRemove=d=>{S.me.works.splice(+d.i,1);closeSheet();toast('Removed');};
A.workSaveLink=()=>{
  const raw=v('link').trim().replace(/^https?:\/\//i,'').replace(/\/$/,'');
  S.errors={};
  if(raw&&!/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(raw)){S.errors.link='Enter a web address, like github.com/yourname';return render();}
  S.me.link=raw;S.draft.link=raw;render();toast(raw?'Link saved':'Link removed');
};
A.workPreview=()=>sheet({type:'workPreview'});
SH.workPreview=()=>`<h2>In “Find talent”</h2><p class="hint" style="margin:0 0 10px">This is your card as a business sees it.</p>${talentCard(meTalent(),true)}<button class="btn block" style="color:var(--muted);margin-top:8px" data-a="closeSheet">Close</button>`;

// Entry row used on the profile and on the hiring profile.
function workRow(){
  const n=S.me.works.length,sub=hasWork('me')?[n?plural(n,'sample'):'',S.me.link?'portfolio link':''].filter(Boolean).join(' · '):'Photos, videos or a portfolio link';
  return li({icon:'image',title:'My work',sub,a:'go',data:'data-s="works"',right:chev});
}

// The demo corper starts with two samples so the business side has something to show.
{const base=A.demo;A.demo=function(){if(!S.me.works.length&&!S.me.link){S.me.works=DEMO_WORKS();S.me.link='github.com/chidiokeke';}base.apply(this,arguments);};}
{const base=A.bizDemo;if(base)A.bizDemo=function(){if(!S.me.works.length&&!S.me.link){S.me.works=DEMO_WORKS();S.me.link='github.com/chidiokeke';}base.apply(this,arguments);};}
