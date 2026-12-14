// ===== Changes made in the app since the demo was locked =====

// Businesses have logos (drawn here: the demo has no uploaded files).
const LOGO_INK=['#0E3C2F','#22304D','#7A2E1A','#3B2A63','#14201A','#5A3A00'];
const LOGO_SHAPE=['<path d="M0 0h30L0 30z" fill="#FFFFFF" opacity=".2"/>','<path d="M0 50h64v14H0z" fill="#FFFFFF" opacity=".22"/>','<path d="M64 0v30L34 0z" fill="#FFFFFF" opacity=".22"/>','<circle cx="14" cy="52" r="20" fill="#FFFFFF" opacity=".16"/>'];
Object.values(BIZ).forEach((b,i)=>{b.photo='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${LOGO_INK[i%LOGO_INK.length]}"/>${LOGO_SHAPE[i%LOGO_SHAPE.length]}<text x="32" y="41" font-family="Arial,Helvetica,sans-serif" font-size="24" font-weight="700" fill="#FFFFFF" text-anchor="middle">${esc(b.initials)}</text></svg>`);});

// The bottom bar shows on the main screens only. Desktop keeps its sidebar everywhere.
const MAIN_SCREENS=['home','community','jobs','explore','profile','bjobs','bapplicants','btalent','binbox','bprofile'];
{const base=render;render=function(){base.apply(this,arguments);if(!MAIN_SCREENS.includes(topScreen().s))document.querySelector('#view .nav')?.classList.add('dxo');};}

// Pull to refresh on Home: the header logo dims as you pull, then is written over itself until the list is in.
let refreshing=false;
const homeHead=()=>document.querySelector('#view .hhead');
A.homeRefresh=()=>{
  if(refreshing||topScreen().s!=='home')return;refreshing=true;
  const sc=document.querySelector('#view .scroll');if(sc)sc.scrollTop=0;
  app().classList.remove('nav-hide');homeHead()?.classList.add('refreshing');
  setTimeout(()=>{refreshing=false;FEED.unshift(...FEED.splice(-3));S.scrollMem={};S.curKey=null;if(topScreen().s==='home')render();},2600);
};
{const base=A.tab;A.tab=function(d){if(d&&d.t==='home'&&topScreen().s==='home'&&S.stack.length===1)return A.homeRefresh();return base.apply(this,arguments);};}
{let y0=null,pull=0;
  const atTop=()=>topScreen().s==='home'&&!S.sheet&&(document.querySelector('#view .scroll')?.scrollTop||0)<=0;
  const dim=v=>{const m=homeHead()?.querySelector('.hm-rest');if(m)m.style.opacity=v;};
  const start=y=>{y0=atTop()?y:null;pull=0;};
  const move=y=>{if(y0==null||refreshing)return;pull=Math.max(0,y-y0);dim(pull?Math.max(.25,1-pull/110):'');};
  const end=()=>{if(y0==null)return;y0=null;dim('');if(pull>70)A.homeRefresh();};
  const inList=e=>e.target.closest&&e.target.closest('#view .scroll');
  document.addEventListener('touchstart',e=>{if(inList(e))start(e.touches[0].clientY);},{passive:true});
  document.addEventListener('touchmove',e=>move(e.touches[0].clientY),{passive:true});
  document.addEventListener('touchend',end,{passive:true});
}
