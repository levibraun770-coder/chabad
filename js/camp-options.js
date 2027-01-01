/* Gan Yisroel Winter Camp (form 7741737): week 1 asks Main Camp or Kiddie Camp first, then Full week or Choose days.
   Week 2 stays one camp for all ages: Full week or Choose days.
   Asked by Levi, 27 Dec 2026. Loaded from js/meal-order.js. Changes the layout only: every choice is still the form's own
   checkbox, so prices and the total come from the form. Works with the old options (shared days) and the new ones
   (separate "Kiddie Camp · <day>" options). Reacts only to page load and taps. */
(function(){
  var KIDS=[5,28,33,38];
  var W2=/Week 2|\b[456] Jan\b/;
  /* Children not yet added stay hidden whatever the form's own code does on load (it sometimes showed their Attendance rows). */
  (function(){if(document.getElementById('gy3-hide'))return;var s=document.createElement('style');s.id='gy3-hide';
    s.textContent='form[id="7741737"] li.gy-inactive{display:none!important}';(document.head||document.documentElement).appendChild(s);})();
  function q(x){return x.closest('.form-checkbox-item');}
  function lab(x){var r=q(x);return r&&r.querySelector('label');}
  function price(x){var m=(x&&x.value||'').match(/\$\s?(\d+)/);return m?'$'+m[1]:'';}
  function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
  function css(){
    if(document.getElementById('gy3-css'))return;
    var s=el('style');s.id='gy3-css';
    var P='form[id="7741737"]:has(#gywinter) :is(#cid_5,#cid_28,#cid_33,#cid_38) .gy3';
    s.textContent=
      P+'{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:8px!important;width:100%!important;max-width:none!important}'+
      P+' .gy3-pick[hidden]{display:none!important}'+
      P+' .gy3-title{margin:8px 0 0;color:#81293e;font:600 17px/1.35 Georgia,serif}'+
      P+' .gy3-title~.gy3-title{margin-top:18px;padding-top:20px;border-top:1px solid #dfd0c0}'+
      P+' .gy3-camps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}'+
      P+' .gy3-camp{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:58px;box-sizing:border-box;width:100%;margin:0;padding:10px 8px;border:1px solid #dfd0c0;border-radius:12px;background:#fffdf9;color:#173b45;font:650 15px/1.3 Arial,sans-serif;text-align:center;cursor:pointer}'+
      P+' .gy3-camp small{display:block;margin-top:3px;font:400 13px/1.3 Arial,sans-serif;color:#5b6b70}'+
      P+' .gy3-camp[aria-pressed="true"]{border:2px solid #81293e;background:#fcf1f1;color:#81293e}'+
      P+' .gy3-camp:focus-visible,'+P+' .gy3-pick:focus-visible{outline:2px solid #81293e;outline-offset:2px}'+
      P+'>.form-checkbox-item{display:block!important;position:relative;grid-column:1/-1;margin:0!important;float:none!important;border:1px solid #dfd0c0!important;border-radius:12px;background:#fffdf9!important;box-sizing:border-box}'+
      P+' .form-checkbox-item.gy3-week{background:#fcf1e4!important;border-color:#e3c9b3!important}'+
      P+' .form-checkbox-item.gy3-day{margin-inline-start:13px!important;font-weight:400!important}'+
      P+' .form-checkbox-item.gy3-week{font-weight:650!important}'+
      P+' .form-checkbox-item.gy3-off{display:none!important}'+
      P+' .form-checkbox-item:has(input:checked){border-color:#81293e!important;background:#f9edf0!important}'+
      P+' .form-checkbox-item label{display:flex!important;align-items:center;min-height:44px;margin:0!important;padding:9px 12px 9px 40px!important;box-sizing:border-box;width:100%!important;font-size:14px!important;white-space:normal!important;cursor:pointer}'+
      P+' .form-checkbox-item input{position:absolute;inset-inline-start:12px;top:50%;transform:translateY(-50%);width:16px!important;height:16px!important;margin:0!important;accent-color:#81293e}'+
      P+' .gy3-pick{min-height:46px;width:100%;box-sizing:border-box;padding:10px 14px;border:1px solid #d6cbbf;border-radius:12px;background:#fffdf9;color:#74263c;font:650 14px/1.4 Arial,sans-serif;text-align:start;cursor:pointer}'+
      P+' .gy3-pick[aria-expanded="true"]{border-color:#81293e}'+
      P+' .gy3-msg{margin:0;color:#81293e;font:600 14px/1.4 Arial,sans-serif}'+
      P+' .gy3-msg[hidden]{display:none!important}'+
      '@media(max-width:340px){'+P+' .gy3-camps{grid-template-columns:minmax(0,1fr)}}';
    document.head.appendChild(s);
  }
  function setup(f,n){
    var cid=f.querySelector('#cid_'+n);if(!cid)return false;
    if(cid.querySelector('.gy3'))return true;
    var all=[].slice.call(cid.querySelectorAll('input[type="checkbox"]'));
    if(!all.length||all.some(function(x){return !q(x)||!lab(x);}))return false;
    var w2=all.filter(function(x){return W2.test(x.value);}),w1=all.filter(function(x){return w2.indexOf(x)<0;});
    var full=function(list,re){return list.filter(function(x){return /Full week/.test(x.value)&&(!re||re.test(x.value));})[0];};
    var mainFull=full(w1,/Main Camp/),kidFull=full(w1,/Kiddie Camp/),w2full=full(w2);
    var w1days=w1.filter(function(x){return !/Full week/.test(x.value);});
    var kidDays=w1days.filter(function(x){return /Kiddie/.test(x.value);});
    var mainDays=w1days.filter(function(x){return kidDays.indexOf(x)<0;});
    var shared=!kidDays.length;if(shared)kidDays=mainDays;
    var w2days=w2.filter(function(x){return x!==w2full;});
    if(!mainFull||!kidFull||!mainDays.length||!w2full||!w2days.length)return false;
    var g=q(all[0]).parentElement;if(!g)return false;
    css();
    /* Short labels on screen; the submitted value stays the form's own. */
    lab(mainFull).textContent='Full week · '+price(mainFull);
    lab(kidFull).textContent='Full week · '+price(kidFull);
    kidDays.forEach(function(x){if(!shared)lab(x).textContent=x.value.replace(/^\s*Kiddie Camp\s*·\s*/,'');});
    /* The form prices each tick by its place in the list, so the form's own rows never change order here:
       titles and buttons go between them, and rows are only shown or hidden. */
    var box=el('div','gy3');
    var t1=el('div','gy3-title','Week 1 · 28 December – 1 January');
    var camps=el('div','gy3-camps');
    function campBtn(name,small){var b=el('button','gy3-camp',name);b.type='button';b.appendChild(el('small','',small));b.setAttribute('aria-pressed','false');camps.appendChild(b);return b;}
    var bMain=campBtn('Main Camp','ages 3–7'),bKid=campBtn('Kiddie Camp','ages 1–2');
    function pickBtn(text){var b=el('button','gy3-pick',text);b.type='button';b.setAttribute('aria-expanded','false');return b;}
    var sMain={p:pickBtn('Choose days · '+price(mainDays[0])+'/day'),full:mainFull,days:mainDays};
    var sKid={p:pickBtn('Choose days · '+price(kidDays[0])+'/day'),full:kidFull,days:kidDays};
    var msg=el('p','gy3-msg','Please choose Main Camp or Kiddie Camp, or week 2 days.');msg.hidden=true;msg.setAttribute('aria-live','polite');
    var t2=el('div','gy3-title','Week 2 · 4–6 January, until 12:30');
    var p2=pickBtn('Choose days, week 2 · '+price(w2days[0])+'/day');
    all.forEach(function(x){q(x).classList.remove('gy2-week','gy2-day','gy2-hide');});
    [mainFull,kidFull,w2full].forEach(function(x){q(x).classList.add('gy3-week');});
    w1days.concat(w2days).forEach(function(x){q(x).classList.add('gy3-day');});
    box.append(t1,camps);
    all.forEach(function(x){
      if(x===w2full)box.append(msg,t2);
      box.appendChild(q(x));
      if(x===kidFull)box.append(sMain.p,sKid.p);
      if(x===w2full)box.appendChild(p2);
    });
    if(all.some(function(x,i){return box.querySelectorAll('input[type="checkbox"]')[i]!==x;}))return false;
    g.parentElement.insertBefore(box,g);g.style.setProperty('display','none','important');
    var camp=null,open={main:false,kid:false,w2:false},busy=false;
    function S(c){return c==='main'?sMain:sKid;}
    function clear(list){busy=true;try{list.forEach(function(x){if(x.checked){x.checked=false;x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}));}});}finally{busy=false;}}
    function show(x,on){q(x).classList.toggle('gy3-off',!on);}
    function paint(){
      bMain.setAttribute('aria-pressed',String(camp==='main'));bKid.setAttribute('aria-pressed',String(camp==='kid'));
      show(mainFull,camp==='main');show(kidFull,camp==='kid');
      sMain.p.hidden=camp!=='main';sKid.p.hidden=camp!=='kid';
      sMain.p.setAttribute('aria-expanded',String(camp==='main'&&open.main));sKid.p.setAttribute('aria-expanded',String(camp==='kid'&&open.kid));
      mainDays.forEach(function(x){show(x,shared?(!!camp&&open[camp]):(camp==='main'&&open.main));});
      if(!shared)kidDays.forEach(function(x){show(x,camp==='kid'&&open.kid);});
      w2days.forEach(function(x){show(x,open.w2);});p2.setAttribute('aria-expanded',String(open.w2));
    }
    function any(list){return list.some(function(x){return x.checked;});}
    function guess(){
      camp=(kidFull.checked||(!shared&&any(kidDays)))?'kid':(mainFull.checked||any(mainDays))?'main':camp;
      if(camp)open[camp]=any(S(camp).days)&&!S(camp).full.checked;
      open.w2=any(w2days)&&!w2full.checked;
    }
    function choose(c){if(camp===c)return;clear(w1);camp=c;open.main=open.kid=false;msg.hidden=true;paint();}
    bMain.addEventListener('click',function(){choose('main');});
    bKid.addEventListener('click',function(){choose('kid');});
    [['main',sMain],['kid',sKid]].forEach(function(a){a[1].p.addEventListener('click',function(){var c=a[0];if(open[c]&&any(a[1].days))return;open[c]=!open[c];paint();});});
    p2.addEventListener('click',function(){if(open.w2&&any(w2days))return;open.w2=!open.w2;paint();});
    box.addEventListener('change',function(e){
      var x=e.target;if(busy||!x||x.type!=='checkbox')return;msg.hidden=true;if(!x.checked)return;
      if(x===w2full){clear(w2days);open.w2=false;}
      else if(w2days.indexOf(x)>=0){clear([w2full]);open.w2=true;}
      else if(camp){var s=S(camp),other=w1.filter(function(y){return y!==s.full&&s.days.indexOf(y)<0;});
        clear(other);
        if(x===s.full){clear(s.days);open[camp]=false;}else{clear([s.full]);open[camp]=true;}}
      paint();
    },true);
    f.addEventListener('reset',function(){setTimeout(function(){camp=null;guess();paint();},0);});
    guess();paint();
    cid._gy3={all:all,msg:msg,box:box};
    return true;
  }
  function active(f,n){var li=f.querySelector('#id_'+n);return li&&!li.classList.contains('gy-inactive')&&li.style.display!=='none';}
  function check(e){
    var f=document.getElementById('7741737');if(!f)return;
    var t=e.type==='submit'?e.target:(e.target&&e.target.closest&&e.target.closest('#input_2,button[type="submit"],input[type="submit"]'));
    if(!t||(e.type==='submit'&&t!==f)||(e.type!=='submit'&&!f.contains(t)))return;
    for(var i=0;i<KIDS.length;i++){
      var cid=f.querySelector('#cid_'+KIDS[i]),st=cid&&cid._gy3;
      if(!st||!active(f,KIDS[i]))continue;
      if(!st.all.some(function(x){return x.checked;})){e.preventDefault();e.stopImmediatePropagation();st.msg.hidden=false;st.box.scrollIntoView({block:'center'});return;}
    }
  }
  /* Keep the rows of children not yet added hidden: a tap can make the form show their Attendance row again. */
  function rehide(){var f=document.getElementById('7741737');if(!f)return;f.querySelectorAll('li.gy-inactive').forEach(function(li){if(li.style.display!=='none'||li.style.getPropertyPriority('display')!=='important')li.style.setProperty('display','none','important');});}
  function tap(e){var f=document.getElementById('7741737');if(f&&e.target&&f.contains(e.target)){setTimeout(rehide,0);setTimeout(rehide,300);}}
  function run(){
    var f=document.getElementById('7741737');if(!f||f.tagName!=='FORM'||!f.querySelector('#gywinter'))return;
    var ok=KIDS.map(function(n){return setup(f,n);});
    if(ok.some(Boolean)&&!document.documentElement.dataset.gy3){document.documentElement.dataset.gy3='1';document.addEventListener('click',check,true);document.addEventListener('submit',check,true);document.addEventListener('click',tap,false);document.addEventListener('change',tap,false);}rehide();
  }
  /* Debug only (address has "gydebug"): shows who changes the rows of children not yet added. Visitors never see it. */
  if(/gydebug/i.test(location.href)){
    var LOG=[];
    var watch=function(){var f=document.getElementById('7741737');if(!f)return;[26,27,28,29,30,31,32,33,34,35,36,37,38,39,40].forEach(function(id){var li=f.querySelector('#id_'+id);if(!li||li._gyw)return;li._gyw=1;var st=li.style,proto=Object.getPrototypeOf(st);
      var d=Object.getOwnPropertyDescriptor(proto,'display')||Object.getOwnPropertyDescriptor(CSSStyleDeclaration.prototype,'display');
      try{Object.defineProperty(st,'display',{configurable:true,get:function(){return d.get.call(st);},set:function(v){LOG.push('#id_'+id+' display="'+v+'" '+(new Error().stack||'').split('\n').slice(2,6).join(' | '));d.set.call(st,v);}});}catch(e){LOG.push('nowatch '+e);}
      var rp=st.removeProperty;st.removeProperty=function(k){if(k==='display'&&!(new Error().stack||'').match(/paint/))LOG.push('#id_'+id+' removeProperty '+(new Error().stack||'').split('\n').slice(2,6).join(' | '));return rp.apply(st,arguments);};
    });};
    watch();document.addEventListener('DOMContentLoaded',watch);
    setTimeout(function(){var f=document.getElementById('7741737');if(!f)return;var pre=document.createElement('pre');pre.style.cssText='white-space:pre-wrap;font:11px monospace;background:#fff;border:1px solid #999;padding:6px;max-height:none';
      var out=[];[28,33,38].forEach(function(n){var li=f.querySelector('#id_'+n);if(li)out.push('#id_'+n+' class='+li.className+' style='+li.style.cssText+' computed='+getComputedStyle(li).display);});
      pre.textContent=out.concat(LOG).join('\n');var c=f.querySelector('#cid_5');if(c)c.appendChild(pre);},4000);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){run();setTimeout(run,400);},{once:true});
  else{run();setTimeout(run,400);}
  /* A child's Attendance row shows only when that child's other rows show (their Date of birth row sits just above it).
     The page's own camp code sometimes shows rows 2 to 4 of Attendance on load; this puts them back. */
  function sync(){var f=document.getElementById('7741737');if(!f)return;[28,33,38].forEach(function(n){
    var li=f.querySelector('#id_'+n),p=li&&li.previousElementSibling;if(!p)return;
    if(getComputedStyle(p).display==='none'){if(!(li.style.display==='none'&&li.style.getPropertyPriority('display')==='important'))li.style.setProperty('display','none','important');li.setAttribute('data-gy3off','1');}
    else if(li.hasAttribute('data-gy3off')){li.removeAttribute('data-gy3off');if(!li.classList.contains('gy-inactive'))li.style.removeProperty('display');}
  });}
  function watch(){var f=document.getElementById('7741737');if(!f||f._gy3watch)return;f._gy3watch=1;sync();
    new MutationObserver(sync).observe(f,{attributes:true,attributeFilter:['style','class'],subtree:true,childList:true});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch,{once:true});else watch();
  setTimeout(function(){watch();sync();},1500);
  setTimeout(rehide,1500);
})();
