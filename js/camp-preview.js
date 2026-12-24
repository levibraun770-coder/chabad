/* PREVIEW ONLY (Levi said yes, 24 Dec 2026): shows the Gan Yisroel camp form (7741737) in the shared form style.
   Runs only when the address contains "cbpreview". Visitors never load it. Changes looks only: no fields, prices or submit. */
(function(){
  if(!/cbpreview/i.test(location.href))return;
  function run(){
    var f=document.getElementById('7741737');
    if(!f||f.tagName!=='FORM')return;
    phoneUnder(f);
    if(!document.getElementById('cb-camp-preview')){
      var st=document.createElement('style');st.id='cb-camp-preview';
      st.textContent='#BodyContainer form[id="7741737"] :is(input,textarea)::placeholder{color:#8d8588!important;opacity:1!important}'+
        '#BodyContainer form[id="7741737"] :is(input,textarea)::-webkit-input-placeholder{color:#8d8588!important;opacity:1!important}'+
        '#BodyContainer form[id="7741737"] .form-address-table .form-sub-label-container{display:flex!important;flex-direction:column-reverse!important;gap:4px!important}'+
        '#BodyContainer form[id="7741737"] .form-address-table .form-sub-label{font:400 12px/1.5 Muli,Arial,sans-serif!important;color:#656266!important}';
      document.head.appendChild(st);
    }
    f.querySelectorAll('*').forEach(function(el){
      var cs=getComputedStyle(el),m=cs.backgroundColor.match(/[\d.]+/g);
      if(m&&m.length>=3&&(m.length<4||+m[3]>0)){
        var r=+m[0],g=+m[1],b=+m[2];
        if(r>=249&&g>=245&&g<=249&&b>=233&&b<=241&&el.closest('table')&&el.querySelector('input')){
          el.style.setProperty('background-color','transparent','important');
          el.style.setProperty('border','0','important');
          el.style.setProperty('padding','0','important');
          el.style.setProperty('box-shadow','none','important');
        }
        if(r>=245&&g>=232&&g<=246&&b>=215&&b<=236&&r-b>=14){
          el.style.setProperty('background-color','#fffdf9','important');
          el.style.setProperty('border-color','#dfd0c0','important');
        }
      }
      var t=(el.textContent||'').trim();
      if(el.children.length===0&&/^Week \d/.test(t)&&/serif/i.test(cs.fontFamily)&&!/sans-serif/i.test(cs.fontFamily)){
        el.style.setProperty('font-family','Muli,Arial,sans-serif','important');
        el.style.setProperty('font-size','15px','important');
        el.style.setProperty('font-weight','700','important');
        el.style.setProperty('color','#333','important');
      }
    });
  }
  function phoneUnder(f){
    if(f.querySelector('.cbpv-phone-title'))return;
    var labs=[].slice.call(f.querySelectorAll('label')).filter(function(l){return /^(Country code|Mobile number)\s*\*?$/i.test((l.textContent||'').trim());});
    if(labs.length<2)return;
    labs.forEach(function(l){
      var li=l.closest('li');if(!li)return;
      li.style.setProperty('display','flex','important');
      li.style.setProperty('flex-direction','column-reverse','important');
      li.style.setProperty('justify-content','flex-end','important');
      l.style.setProperty('font','400 12px/1.5 Muli,Arial,sans-serif','important');
      l.style.setProperty('color','#656266','important');
      l.style.setProperty('margin','4px 0 0','important');
      [].slice.call(l.querySelectorAll('*')).forEach(function(x){if(/^\*$/.test((x.textContent||'').trim()))x.style.setProperty('display','none','important');});
      if(l.lastChild&&l.lastChild.nodeType===3)l.lastChild.nodeValue=l.lastChild.nodeValue.replace(/\s*\*\s*$/,'');
    });
    var first=labs[0].closest('li');
    var t=document.createElement('div');t.className='cbpv-phone-title';
    t.innerHTML='Phone <span style="color:#81293e">*</span>';
    t.style.cssText='font:700 15px/1.4 Muli,Arial,sans-serif;color:#333;margin:18px 0 8px;width:100%;flex-basis:100%;grid-column:1/-1';
    first.parentNode.insertBefore(t,first);
  }
  function go(){run();setTimeout(run,800);setTimeout(run,2000);f2();}
  function f2(){document.addEventListener('click',function(){setTimeout(run,50);},true);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go,{once:true});else go();
})();
