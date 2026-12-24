/* Private weekday meal order form (ChabadOne form 7419841), full version on top of the simple form.
   Approved by Levi 24 Dec 2026. Loaded from the ChabadOne Custom Footer Code; does nothing on other pages.
   Prices: Meat & Fish $55, Vegetarian $40 per person.
   - More space between the boxes (this form only).
   - Phone: country code list in front of the phone box (Italy +39 first), joined to the number on submit.
   - Date: Friday and Saturday are refused with a message. The 72-hour notice stays text only (Levi).
   - Menu: only the chosen menu shows; the dish is a preference, not a guarantee.
   - Total: people x price is written into "Order total" for the customer.
   Roll back: remove the footer line, or empty this file. */
(function(){
'use strict';
var PRICES={meat:55,veg:40};
var CODES=[['Italy',39],['Israel',972],['United States / Canada',1],['United Kingdom',44],['France',33],['Germany',49],['Switzerland',41],['Spain',34],['Netherlands',31],['Belgium',32],['Austria',43],['Argentina',54],['Brazil',55],['Mexico',52],['Australia',61],['South Africa',27],['Russia',7],['Ukraine',380],['Other',0]];
var P='html body form.userform-form.mo-form.mo-form.mo-form.mo-form[id="7419841"][id][id]';
var CSS=P+' .form-section>li.form-line{padding:16px 0!important}'+
 P+' .form-section>li.form-line.mo-hide{display:none!important}'+
 P+' .form-radio-item,'+P+' .form-checkbox-item{margin-bottom:12px!important}'+
 P+' .mo-date-row{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1.3fr) auto!important;gap:10px!important;align-items:start!important;width:100%!important}'+
 P+' .mo-date-row>*{min-width:0!important;width:auto!important;margin:0!important;float:none!important;display:block!important}'+P+' .mo-date-row input{width:100%!important;box-sizing:border-box!important}'+
 '.mo-msg{margin:10px 0 0;padding:9px 12px;border-radius:10px;background:#fcf1f1;color:#81293e;font:600 14px/1.4 Arial,sans-serif}'+
 P+' .mo-cc-wrap{display:grid!important;grid-template-columns:minmax(120px,40%) minmax(0,1fr)!important;gap:10px!important;width:100%!important}'+P+' .mo-cc-wrap>select,'+P+' .mo-cc-wrap>input{width:100%!important;max-width:none!important;box-sizing:border-box!important;min-height:44px!important;margin:0!important}'+
 '.mo-sum{margin:10px 0 0;padding:12px 14px;border-radius:12px;background:#fcf2e7;font:600 15px/1.5 Arial,sans-serif;color:#173b45}';
function imp(el,o){if(!el)return;for(var k in o)el.style.setProperty(k,o[k],'important');}
function lab(li){var l=li.querySelector('.form-label,label');if(!l)return null;if(/form-sub-label/.test(l.className)||l.closest('.form-sub-label-container'))return null;return l;}
function findLi(root,re){var out=null;Array.prototype.forEach.call(root.querySelectorAll('li'),function(li){if(out)return;var l=lab(li);if(l&&re.test(l.textContent))out=li;});return out;}
function textLi(root,re){var out=null;Array.prototype.forEach.call(root.querySelectorAll('li'),function(li){if(!out&&!li.querySelector('input,textarea,select')&&re.test(li.textContent))out=li;});return out;}
function msg(li,t){if(!li)return;var m=li.querySelector('.mo-msg');if(!m){m=document.createElement('div');m.className='mo-msg';li.appendChild(m);}m.textContent=t;m.style.display=t?'block':'none';}
function dateOf(li){var d=li.querySelector('input[id^="day_"]'),m=li.querySelector('input[id^="month_"]'),y=li.querySelector('input[id^="year_"]');if(!d||!m||!y)return null;var dd=+d.value,mm=+m.value,yy=+y.value;if(!dd||!mm||!yy)return null;return new Date(yy,mm-1,dd,12,0,0);}
function checkDate(li){var dt=dateOf(li);if(!dt){msg(li,'');return true;}var wd=dt.getDay();if(wd===5||wd===6){msg(li,'We prepare meals Sunday to Thursday only. Please pick another day.');return false;}msg(li,'');return true;}
function kind(li){if(!li)return null;var x=li.querySelector('input[type=radio]:checked');if(!x)return null;var t=(x.value||'')+' '+((x.parentNode||{}).textContent||'');return /vegetarian/i.test(t)?'veg':'meat';}
function people(li){var i=li&&li.querySelector('input');var n=i?parseInt(i.value,10):0;return n>0&&n<100?n:0;}
function dateRow(li){var d=li&&li.querySelector('input[id^="day_"]');if(!d)return;var p=d.closest('.form-sub-label-container')||d;while(p.parentNode&&p.parentNode!==li&&!p.parentNode.querySelector('input[id^="year_"]'))p=p.parentNode;if(p.parentNode&&p.parentNode!==li){var row=p.parentNode;row.classList.add('mo-date-row');var a=row.parentNode;while(a&&a!==li){imp(a,{width:'100%','max-width':'100%','min-width':'0','box-sizing':'border-box'});a=a.parentNode;}imp(row,{display:'grid','grid-template-columns':'minmax(0,1fr) minmax(0,1fr) minmax(0,1.3fr) auto',gap:'10px',width:'100%','max-width':'100%','box-sizing':'border-box'});Array.prototype.forEach.call(row.children,function(c){imp(c,{width:'auto','min-width':'0',margin:'0',float:'none'});});Array.prototype.forEach.call(row.querySelectorAll('input'),function(i){imp(i,{width:'100%','min-width':'0','box-sizing':'border-box'});});}}
function phone(li){if(!li||li.querySelector('.mo-cc'))return null;var inp=li.querySelector('input[type=text],input[type=tel]');if(!inp)return null;var s=document.createElement('select');s.className='form-dropdown cb-cc mo-cc';s.setAttribute('aria-label','Country code');CODES.forEach(function(c){var o=document.createElement('option');o.value=c[1]?'+'+c[1]:'';o.textContent=c[1]?c[0]+' +'+c[1]:c[0];s.appendChild(o);});var w=document.createElement('div');w.className='mo-cc-wrap';inp.parentNode.insertBefore(w,inp);w.appendChild(s);w.appendChild(inp);imp(w,{display:'grid','grid-template-columns':'minmax(118px,38%) minmax(0,1fr)',gap:'10px',width:'100%'});[s,inp].forEach(function(e){imp(e,{width:'100%','min-width':'0','max-width':'100%','box-sizing':'border-box',margin:'0'});});inp.setAttribute('inputmode','tel');inp.setAttribute('placeholder','Phone number');Array.prototype.forEach.call(li.querySelectorAll('.form-sub-label,.form-description'),function(x){if(/country code/i.test(x.textContent))x.style.display='none';});return {inp:inp,sel:s};}
function init(){
 var peopleLi=findLi(document,/how many people/i),totLi=findLi(document,/order total/i);if(!peopleLi||!totLi)return false;
 var f=peopleLi.closest('form')||peopleLi.closest('ul');if(!f||f.getAttribute('data-mo'))return true;f.setAttribute('data-mo','1');f.classList.add('mo-form');
 var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
 var dli=findLi(f,/what date/i),typeLi=findLi(f,/meat\s*&\s*fish or vegetarian/i),meatLi=findLi(f,/preferred dish\s*\(meat/i),vegLi=findLi(f,/preferred dish\s*\(vegetarian/i),phLi=findLi(f,/phone/i);
 var priceLi=textLi(f,/price per person/i);
 if(priceLi){var p=priceLi.querySelectorAll('p');var tgt=p.length?p[p.length-1]:priceLi;tgt.innerHTML='<strong>Price per person:</strong> Meat &amp; Fish $55, Vegetarian $40. Your total is worked out below.';}
 dateRow(dli);
 if(dli){['change','input','keyup'].forEach(function(e){dli.addEventListener(e,function(){setTimeout(function(){checkDate(dli);},0);},true);});document.addEventListener('click',function(){setTimeout(function(){checkDate(dli);},50);});}
 var ph=phone(phLi);
 var totIn=totLi.querySelector('input[type=number],input[type=text]');
 if(totIn){totIn.readOnly=true;totIn.setAttribute('aria-readonly','true');totIn.style.background='#f6f1ea';}
 var sum=document.createElement('div');sum.className='mo-sum';totLi.appendChild(sum);
 function upd(){var k=kind(typeLi);
  [[meatLi,'meat'],[vegLi,'veg']].forEach(function(x){if(!x[0])return;var on=k===x[1];x[0].classList.toggle('mo-hide',!on);if(!on)Array.prototype.forEach.call(x[0].querySelectorAll('input[type=radio]:checked'),function(r){r.checked=false;});});
  var n=people(peopleLi),amt=(k&&n)?n*PRICES[k]:0;
  if(totIn&&totIn.value!==(amt?String(amt):'')){totIn.value=amt?String(amt):'';['input','keyup','change','blur'].forEach(function(e){totIn.dispatchEvent(new Event(e,{bubbles:true}));});}
  sum.textContent=amt?(n+(n===1?' person':' people')+' x $'+PRICES[k]+' = $'+amt):'Choose Meat & Fish or Vegetarian and the number of people to see your total.';}
 f.addEventListener('change',upd);f.addEventListener('input',function(e){if(e.target!==totIn)upd();});f.addEventListener('click',function(){setTimeout(upd,0);});upd();
 var sub=f.tagName==='FORM'?f:(f.closest('form')||f);
 sub.addEventListener('submit',function(e){var bad=null;
  if(dli&&!checkDate(dli))bad=dli;
  var k=kind(typeLi),menuLi=k==='veg'?vegLi:meatLi;if(k&&menuLi&&!menuLi.querySelector('input[type=radio]:checked')){msg(menuLi,'Please choose a preferred dish.');bad=bad||menuLi;}else if(menuLi)msg(menuLi,'');
  if(bad){e.preventDefault();e.stopImmediatePropagation();bad.scrollIntoView({behavior:'smooth',block:'center'});return false;}
  upd();
  if(ph){var v=ph.inp.value.trim();if(v&&v.charAt(0)!=='+'&&ph.sel.value)ph.inp.value=ph.sel.value+' '+v.replace(/^0+/,'');}
 },true);

 if(/modebug/.test(location.href)){try{var pre=document.createElement('pre');pre.style.cssText='white-space:pre-wrap;font:11px monospace;background:#fff;border:1px solid #999;padding:6px';var w=f.querySelector('.mo-cc-wrap'),dr=f.querySelector('.mo-date-row');var cs=function(e){if(!e)return 'none';var c=getComputedStyle(e);return e.tagName+'.'+e.className+' display='+c.display+' gtc='+c.gridTemplateColumns+' width='+c.width;};var out='v3 form#'+f.id+' cls='+f.className+'\nwrap: '+cs(w)+'\nsel: '+cs(w&&w.firstChild)+'\ninp: '+cs(w&&w.lastChild)+'\nwrapParent: '+cs(w&&w.parentNode)+'\ndateRow: '+cs(dr)+'\n';var dl=f.querySelector('input[id^="day_"]');var e=dl;var chain='';while(e&&e!==f){chain=e.tagName+'#'+e.id+'.'+e.className+' ['+getComputedStyle(e).display+' w='+getComputedStyle(e).width+']\n'+chain;e=e.parentElement;if(e&&e.tagName==='LI')break;}out+='date chain:\n'+chain;out+='\nphone li html:\n'+(phLi?phLi.innerHTML.slice(0,1500):'');pre.textContent=out;f.parentNode.insertBefore(pre,f);}catch(x){}}
 return true;}
var tries=0;(function go(){if(!init()&&++tries<40)setTimeout(go,250);})();
})();
