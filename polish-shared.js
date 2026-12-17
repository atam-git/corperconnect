/* Shared form polish for the admin console and public pages: length limits and the right keyboards. The member app does this in polish.js. */
(function(){
  function fix(root){
    root.querySelectorAll('input,textarea').forEach(function(el){
      var t=(el.getAttribute('type')||'text').toLowerCase();
      if(t==='email'){if(!el.hasAttribute('maxlength'))el.setAttribute('maxlength','254');el.setAttribute('autocapitalize','off');el.setAttribute('autocorrect','off');el.setAttribute('spellcheck','false');if(!el.hasAttribute('inputmode'))el.setAttribute('inputmode','email');}
      else if(t==='password'){el.setAttribute('autocapitalize','off');el.setAttribute('autocorrect','off');el.setAttribute('spellcheck','false');}
      else if(t==='tel'){if(!el.hasAttribute('maxlength'))el.setAttribute('maxlength','16');if(!el.hasAttribute('inputmode'))el.setAttribute('inputmode','tel');}
      else if(t==='url'){if(!el.hasAttribute('maxlength'))el.setAttribute('maxlength','200');el.setAttribute('autocapitalize','off');}
      else if(t==='search'){el.setAttribute('enterkeyhint','search');}
      else if((t==='text'||el.tagName==='TEXTAREA')&&!el.hasAttribute('maxlength')){
        if(/^(gs|q|search)$/i.test(el.id||''))return;
        el.setAttribute('maxlength',el.tagName==='TEXTAREA'?'2000':'120');
      }
    });
  }
  var queued=false;
  function run(){queued=false;fix(document);}
  new MutationObserver(function(){if(!queued){queued=true;requestAnimationFrame(run);}}).observe(document.documentElement,{childList:true,subtree:true});
  if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run);
})();
