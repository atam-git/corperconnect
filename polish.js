/* Polish pass: pop on like/save/repost, screen slide, tap active tab to scroll up,
   drag-to-dismiss sheets, picture fade-in, light haptics. Loaded last. Delete this file and its
   <script> tag to remove the behaviour; premium.css still works on its own. */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  document.documentElement.classList.add('js-img');

  /* ---- Haptics (Android browsers; ignored elsewhere) ---- */
  function buzz(ms){try{if(!reduce&&navigator.vibrate)navigator.vibrate(ms)}catch(_){}}

  /* ---- Pending pop and navigation direction, read by the render wrapper ---- */
  var pop=null,dir=null;
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('[data-a]'); if(!t)return;
    var a=t.getAttribute('data-a');
    if(a==='like'||a==='save'||a==='repost'){pop={a:a,id:t.getAttribute('data-id')};buzz(10);}
    else if(a==='follow'){buzz(10);}
  },true);

  /* ---- Wrap navigation helpers so the next render knows how to enter ---- */
  function wrap(name,d){var f=window[name];if(typeof f!=='function')return;window[name]=function(){dir=d;return f.apply(this,arguments);};}
  wrap('go','fwd');wrap('replace','tab');wrap('back','back');wrap('tabTo','tab');

  /* ---- Picture fade-in: mark loaded pictures at once so re-renders never flash ---- */
  var seen=new Set();
  function marks(root){
    root.querySelectorAll('.ph img,.mi img,.wt img').forEach(function(im){
      if(im.classList.contains('ld'))return;
      if(im.complete&&im.naturalWidth){im.classList.add('ld');return;}
      if(seen.has(im.currentSrc||im.src)){im.classList.add('ld');return;}
      im.addEventListener('load',function(){seen.add(im.currentSrc||im.src);im.classList.add('ld');},{once:true});
      im.addEventListener('error',function(){im.classList.add('ld');},{once:true});
    });
  }

  /* ---- Render wrapper ---- */
  var base=window.render;
  window.render=function(){
    var d=dir;dir=null;
    var r=base.apply(this,arguments);
    var view=document.getElementById('view');
    if(view){
      marks(view);
      if(d&&!reduce){
        view.classList.remove('nv-fwd','nv-back','nv-tab');
        void view.offsetWidth;
        view.classList.add('nv-'+d);
        clearTimeout(view._nv);view._nv=setTimeout(function(){view.classList.remove('nv-fwd','nv-back','nv-tab')},340);
      }
    }
    edge(view&&view.querySelector('.scroll'));more();
    if(view){enhance(view);badFocus();}
    var shEl=document.getElementById('sheet');if(shEl)enhance(shEl);
    marks(document.getElementById('sheet')||document);
    if(pop){
      var p=pop;pop=null;
      var b=document.querySelector('[data-a="'+p.a+'"][data-id="'+(window.CSS&&CSS.escape?CSS.escape(p.id):p.id)+'"]');
      if(b&&b.getAttribute('aria-pressed')==='true'&&!reduce){b.classList.add('pop');setTimeout(function(){b.classList.remove('pop')},520);}
    }
    return r;
  };

  /* ---- Drag a sheet down to close (phone) ---- */
  var drag=null;
  document.addEventListener('pointerdown',function(e){
    if(innerWidth>=640||e.button>0)return;
    var sh=e.target.closest&&e.target.closest('.sheet'); if(!sh)return;
    var r=sh.getBoundingClientRect();
    var onGrab=!!e.target.closest('.grab'),inTop=e.clientY-r.top<44&&sh.scrollTop<=0;
    if(!onGrab&&!inTop)return;
    drag={sh:sh,y0:e.clientY,t0:performance.now(),dy:0,id:e.pointerId};
    sh.classList.add('drag');
  },true);
  document.addEventListener('pointermove',function(e){
    if(!drag||e.pointerId!==drag.id)return;
    drag.dy=Math.max(0,e.clientY-drag.y0);
    drag.sh.style.transform='translateY('+drag.dy+'px)';
    var w=drag.sh.parentNode;if(w)w.style.background='rgba(0,0,0,'+(.5*(1-Math.min(1,drag.dy/420)))+')';
  },true);
  function endDrag(e){
    if(!drag||(e&&e.pointerId!==drag.id))return;
    var s=drag,dt=Math.max(1,performance.now()-s.t0),v=s.dy/dt;drag=null;
    s.sh.classList.remove('drag');
    if(s.dy>110||(v>.6&&s.dy>30)){
      s.sh.classList.add('snap');s.sh.style.transform='translateY(110%)';buzz(8);
      setTimeout(function(){if(typeof closeSheet==='function')closeSheet();},200);
    }else{
      s.sh.classList.add('snap');s.sh.style.transform='';
      var w=s.sh.parentNode;if(w)w.style.background='';
      setTimeout(function(){s.sh.classList.remove('snap')},320);
    }
  }
  document.addEventListener('pointerup',endDrag,true);
  document.addEventListener('pointercancel',endDrag,true);

  /* ---- Home feed draws 12 posts, then 12 more as the end nears (one render stays fast) ---- */
  var io=null;
  function more(){
    if(io){io.disconnect();io=null;}
    var m=document.querySelector('[data-more="home"]');if(!m||!('IntersectionObserver' in window))return;
    io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();io=null;S.homeCount=(S.homeCount||12)+12;render();}},{root:document.querySelector('#view .scroll'),rootMargin:'0px 0px 900px 0px'});
    io.observe(m);
  }

  /* ---- Header hairline appears once the page scrolls ---- */
  function edge(sc){var v=document.getElementById('view');if(v&&sc)v.classList.toggle('scrolled',sc.scrollTop>4);}
  document.addEventListener('scroll',function(e){var t=e.target;if(t&&t.classList&&t.classList.contains('scroll'))edge(t);},true);

  /* ---- Forms: right keyboard, right autofill, counters, and focus on the first mistake ---- */
  /* Every text control gets a sensible length limit, so nothing is unbounded. Fields that already set one keep it. */
  var LIMITS=[[/^(name|bname|bperson|ename)$/,80],[/^username$/,24],[/^bio$/,160],[/^(text|etext)$/,2000],[/^(loc|area|city|lga|breg)$/,60],[/^avail$/,40],[/^fee\d+l$/,30],[/^(callup)$/,30],[/^(degree|school)$/,80],[/^skills$/,200],[/^(rules|crules|mwhy|mexp)$/,500],[/^mw$/,40]];
  function limitFor(el){
    var k=(el.getAttribute('data-k')||el.id||'').replace(/^f-/,'');
    for(var i=0;i<LIMITS.length;i++)if(LIMITS[i][0].test(k))return LIMITS[i][1];
    return el.tagName==='TEXTAREA'?1000:100;
  }
  function enhance(root){
    root.querySelectorAll('textarea,input[type=text],input:not([type])').forEach(function(el){
      if(el.hasAttribute('maxlength')||el.type==='search'||el.type==='file')return;
      if(/^(f-)?(q|jobQ|guideQ|exploreQ|commQ|cq|gq)$/i.test(el.id||''))return;
      el.setAttribute('maxlength',limitFor(el));
    });
    root.querySelectorAll('input,textarea').forEach(function(el){
      var t=(el.getAttribute('type')||'text').toLowerCase();
      if(t==='email'){if(!el.hasAttribute('maxlength'))el.setAttribute('maxlength','254');el.setAttribute('autocapitalize','off');el.setAttribute('autocorrect','off');el.setAttribute('spellcheck','false');if(!el.hasAttribute('inputmode'))el.setAttribute('inputmode','email');if(!el.hasAttribute('autocomplete'))el.setAttribute('autocomplete','email');}
      else if(t==='password'){el.setAttribute('autocapitalize','off');el.setAttribute('autocorrect','off');el.setAttribute('spellcheck','false');}
      else if(t==='tel'){if(!el.hasAttribute('maxlength'))el.setAttribute('maxlength','16');if(!el.hasAttribute('inputmode'))el.setAttribute('inputmode','tel');if(!el.hasAttribute('autocomplete'))el.setAttribute('autocomplete','tel-national');}
      else if(t==='url'){if(!el.hasAttribute('maxlength'))el.setAttribute('maxlength','200');el.setAttribute('autocapitalize','off');el.setAttribute('autocorrect','off');if(!el.hasAttribute('inputmode'))el.setAttribute('inputmode','url');}
      else if(t==='number'){if(!el.hasAttribute('inputmode'))el.setAttribute('inputmode','decimal');}
      else if(t==='search'){el.setAttribute('enterkeyhint','search');}
      if(el.hasAttribute('data-enter')&&t!=='search')el.setAttribute('enterkeyhint','send');
      else if(!el.hasAttribute('enterkeyhint')&&el.tagName==='INPUT'&&t!=='file'&&t!=='search')el.setAttribute('enterkeyhint','next');
      var k=el.getAttribute('data-k')||'';
      if(/^(username|handle)$/.test(k)){el.setAttribute('autocapitalize','off');el.setAttribute('autocorrect','off');el.setAttribute('spellcheck','false');}
    });
    root.querySelectorAll('.field [maxlength]').forEach(function(el){if(el.classList.contains('otp'))return;count(el);});
  }
  function count(el){
    var max=+el.getAttribute('maxlength');if(!max)return;
    var f=el.closest('.field');if(!f)return;
    var c=f.querySelector('.cnt');
    var n=el.value.length;
    if(n<max*.7){if(c)c.remove();return;}
    if(!c){c=document.createElement('span');c.className='cnt';c.setAttribute('aria-hidden','true');f.appendChild(c);}
    c.textContent=n+'/'+max;c.classList.toggle('hot',n>=max*.95);
  }
  document.addEventListener('input',function(e){var el=e.target;if(el&&el.matches&&el.matches('.field [maxlength]')&&!el.classList.contains('otp'))count(el);},true);
  var lastBad='';
  function badFocus(){
    var bad=document.querySelectorAll('#view .inp.bad');
    var key=[].map.call(bad,function(b){return b.id}).join(',');
    if(key&&key!==lastBad){var el=bad[0];try{el.scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'});el.focus({preventScroll:true});}catch(_){}}
    else if(!key){
      /* A mistake with no text box (a missing photo): bring its message into view */
      var er=document.querySelector('#view .err');var ek=er?er.textContent:'';
      if(ek&&ek!==lastBad){try{er.scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'});}catch(_){}}
      key=ek;
    }
    lastBad=key;
  }

  /* First paint of what is already on screen */
  marks(document);
})();
