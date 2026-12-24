/* Private weekday meal order form (ChabadOne form 7419841), simple version. Approved by Levi 24 Dec 2026.
   Loaded only by the form's own HTML block. Prices: meat or fish $55, vegetarian $40 per person.
   - Adds "Lunch or dinner?" (firm) and "How many people?" and writes both, with the total, at the top of Notes on submit.
   - Date: Friday, Saturday and dates less than 72 hours ahead are refused with a message.
   - Menu: only the chosen menu shows; the dish is a preference, not a guarantee.
   - Total: people x price goes into the "Order total" amount box (Other), so ChabadOne charges it.
   - Phone: a country code list in front of the phone box (Italy +39 first), added to the number on submit.
   Remove the <script> line from the form's HTML block to roll back. */
(function(){
'use strict';
var PRICES={meat:55,veg:40};
var CODES=[['Italy',39],['Israel',972],['United States / Canada',1],['United Kingdom',44],['France',33],['Germany',49],['Switzerland',41],['Spain',34],['Netherlands',31],['Belgium',32],['Austria',43],['Argentina',54],['Brazil',55],['Mexico',52],['Australia',61],['South Africa',27],['Russia',7],['Ukraine',380],['Other',0]];
var MSG='margin:8px 0 0;padding:8px 12px;border-radius:10px;background:#fcf1f1;color:#81293e;font:600 14px/1.4 Arial,sans-serif';
function form(){var f=document.getElementById('7419841');if(f)return f;var a=document.querySelector('.mo-anchor');return a?(a.closest('form')||a.closest('ul')&&a.closest('ul').parentNode||null):null;}
function rows(f){return Array.prototype.slice.call(f.querySelectorAll('li'));}
function lab(li){var l=li.querySelector('label.form-label,label.form-label-left,label.form-label-top,.form-label');if(l)return l;l=li.querySelector('label');return (l&&!l.closest('.form-sub-label-container')&&!/form-sub-label/.test(l.className))?l:null;}
function line(f,re){var r=null;rows(f).forEach(function(li){if(r)return;var l=lab(li);if(l&&re.test(l.textContent))r=li;});return r;}
function textRow(f,re){var r=null;rows(f).forEach(function(li){if(!r&&!lab(li)&&re.test(li.textContent))r=li;});return r;}
function msg(li,text){if(!li)return;var m=li.querySelector('.mo-msg');if(!m){m=document.createElement('div');m.className='mo-msg';m.style.cssText=MSG;li.appendChild(m);}m.textContent=text;m.style.display=text?'block':'none';}
function setLabel(li,t){var l=li&&lab(li);if(!l)return;var star=l.querySelector('.form-required');l.textContent=t+' ';if(star)l.appendChild(star);}
function setSub(li,t){var s=li&&li.querySelector('.form-sub-label,.form-description,.form-sub-label-container span');if(s)s.textContent=t;}
function dateOf(li){var d=li.querySelector('input[id^="day_"]'),m=li.querySelector('input[id^="month_"]'),y=li.querySelector('input[id^="year_"]');if(!d||!m||!y)return null;var dd=+d.value,mm=+m.value,yy=+y.value;if(!dd||!mm||!yy)return null;return new Date(yy,mm-1,dd,12,0,0);}
function checkDate(li){var dt=dateOf(li);if(!dt){msg(li,'');return false;}var wd=dt.getDay();if(wd===5||wd===6){msg(li,'We prepare meals Sunday to Thursday only. Please pick another day.');return false;}var earliest=new Date();earliest.setHours(0,0,0,0);earliest.setDate(earliest.getDate()+3);var day=new Date(dt);day.setHours(0,0,0,0);if(day<earliest){msg(li,'Please order at least 72 hours ahead. Pick a later day.');return false;}msg(li,'');return true;}
function kind(typeLi){if(!typeLi)return null;var x=typeLi.querySelector('input[type=radio]:checked');if(!x)return null;var t=(x.value||'')+' '+((x.closest('span,div,label')||{}).textContent||'');return /vegetarian/i.test(t)?'veg':'meat';}
function newRow(ref,html){var li=document.createElement('li');li.className=(ref&&ref.className)||'form-line';li.classList.add('mo-row');li.innerHTML=html;ref.parentNode.insertBefore(li,ref.nextSibling);return li;}
function pill(name,val){return '<label class="mo-pill" style="display:inline-flex;align-items:center;gap:8px;margin:0 16px 8px 0;font:15px Arial,sans-serif;cursor:pointer"><input type="radio" name="'+name+'" value="'+val+'"> '+val+'</label>';}
function addFields(f,typeLi){if(f.querySelector('#mo-meal'))return;var labCls=(lab(typeLi)&&lab(typeLi).className)||'form-label form-label-left';
 var meal=newRow(typeLi,'<label class="'+labCls+'">Lunch or dinner? <span class="form-required">*</span></label><div class="form-input" id="mo-meal">'+pill('mo_meal','Lunch')+pill('mo_meal','Dinner')+'</div>');
 newRow(meal,'<label class="'+labCls+'" for="mo-people">How many people? <span class="form-required">*</span></label><div class="form-input"><input type="number" id="mo-people" min="1" max="40" step="1" inputmode="numeric" class="form-textbox" style="max-width:140px"></div>');}
function mealOf(f){var x=f.querySelector('input[name=mo_meal]:checked');return x?x.value:'';}
function people(f){var i=f.querySelector('#mo-people');var n=i?parseInt(i.value,10):0;return n>0?n:0;}
function menus(f,typeLi,meatLi,vegLi){var k=kind(typeLi);[[meatLi,'meat'],[vegLi,'veg']].forEach(function(p){if(!p[0])return;var on=k===p[1];p[0].style.display=on?'':'none';if(!on)p[0].querySelectorAll('input[type=radio]:checked').forEach(function(r){r.checked=false;});});}
function totalLi(f){return line(f,/order total/i);}
function setTotal(f,typeLi){var li=totalLi(f);var k=kind(typeLi),n=people(f);var amt=(k&&n)?n*PRICES[k]:0;if(li){var oth=li.querySelector('input[type=number],.form-radio-other-input,input[type=text]');var rads=li.querySelectorAll('input[type=radio]');var rad=rads.length?rads[rads.length-1]:null;if(rad&&amt&&!rad.checked){rad.checked=true;rad.dispatchEvent(new Event('click',{bubbles:true}));rad.dispatchEvent(new Event('change',{bubbles:true}));}if(oth){oth.disabled=false;oth.value=amt?String(amt):'';['input','keyup','change'].forEach(function(e){oth.dispatchEvent(new Event(e,{bubbles:true}));});}li.style.display='none';}
 var s=f.querySelector('#mo-sum');var anchor=f.querySelector('#mo-people');if(!s&&anchor){s=document.createElement('div');s.id='mo-sum';s.style.cssText='margin:10px 0 0;padding:12px 14px;border-radius:12px;background:#fcf2e7;font:600 15px/1.5 Arial,sans-serif;color:#173b45';anchor.parentNode.appendChild(s);}if(s)s.textContent=amt?(n+(n===1?' person':' people')+' x $'+PRICES[k]+' = $'+amt+' total'):'Pick meat and fish or vegetarian, and the number of people, to see the total.';return amt;}
function phone(f){var li=line(f,/phone/i);if(!li||li.querySelector('.mo-cc'))return;var inp=li.querySelector('input[type=text],input[type=tel]');if(!inp)return;var s=document.createElement('select');s.className='form-dropdown mo-cc';s.setAttribute('aria-label','Country code');CODES.forEach(function(c){var o=document.createElement('option');o.value=c[1]?'+'+c[1]:'';o.textContent=c[1]?c[0]+' +'+c[1]:c[0];s.appendChild(o);});var w=document.createElement('div');w.style.cssText='display:grid;grid-template-columns:minmax(96px,35%) minmax(0,1fr);gap:10px';inp.parentNode.insertBefore(w,inp);w.appendChild(s);w.appendChild(inp);var sub=li.querySelector('.form-sub-label');if(sub&&/country code/i.test(sub.textContent))sub.style.display='none';return {inp:inp,sel:s};}
function init(){var f=form();if(!f||f.getAttribute('data-mo'))return false;f.setAttribute('data-mo','1');
 var dli=line(f,/which day|what date/i),typeLi=line(f,/select an option|meat.*vegetarian/i),meatLi=line(f,/meat\s*&\s*fish menu/i),vegLi=line(f,/vegetarian menu/i),notesLi=line(f,/notes/i);
 [textRow(f,/we hope you enjoy/i),textRow(f,/your partnership is more/i)].forEach(function(li){if(li)li.style.display='none';});
 if(typeLi){setLabel(typeLi,'Meat and fish, or vegetarian?');addFields(f,typeLi);}
 if(meatLi){setLabel(meatLi,'Preferred dish');setSub(meatLi,'$55 per person. We will do our best to make this dish, but it is not guaranteed.');}
 if(vegLi){setLabel(vegLi,'Preferred dish');setSub(vegLi,'$40 per person. We will do our best to make this dish, but it is not guaranteed.');}
 if(dli){setSub(dli,'Sunday to Thursday only, at least 72 hours ahead.');['day_','month_','year_'].forEach(function(p){var i=dli.querySelector('input[id^="'+p+'"]');if(i)i.value='';});dli.addEventListener('change',function(){checkDate(dli);},true);dli.addEventListener('input',function(){checkDate(dli);},true);}
 var ph=phone(f);
 var upd=function(){menus(f,typeLi,meatLi,vegLi);setTotal(f,typeLi);};f.addEventListener('change',upd);f.addEventListener('input',upd);f.addEventListener('click',function(){setTimeout(upd,0);});upd();
 (f.tagName==='FORM'?f:(f.querySelector('form')||f)).addEventListener('submit',function(e){var bad=null;
  if(dli&&!checkDate(dli)){if(!dateOf(dli))msg(dli,'Please pick a day.');bad=bad||dli;}
  var mealRow=f.querySelector('#mo-meal');mealRow=mealRow&&mealRow.closest('li');if(!mealOf(f)){msg(mealRow,'Please choose lunch or dinner.');bad=bad||mealRow;}else msg(mealRow,'');
  var pRow=f.querySelector('#mo-people');pRow=pRow&&pRow.closest('li');if(!people(f)){msg(pRow,'Please enter the number of people.');bad=bad||pRow;}else msg(pRow,'');
  var k=kind(typeLi),menuLi=k==='veg'?vegLi:meatLi;if(k&&menuLi&&!menuLi.querySelector('input[type=radio]:checked')){msg(menuLi,'Please choose a preferred dish.');bad=bad||menuLi;}else if(menuLi)msg(menuLi,'');
  if(bad){e.preventDefault();e.stopImmediatePropagation();bad.scrollIntoView({behavior:'smooth',block:'center'});return false;}
  var amt=setTotal(f,typeLi);
  if(ph){var v=ph.inp.value.trim();if(v&&v.charAt(0)!=='+'&&ph.sel.value)ph.inp.value=ph.sel.value+' '+v.replace(/^0+/,'');}
  var ta=notesLi&&notesLi.querySelector('textarea');if(ta&&!/^ORDER:/.test(ta.value)){var n=people(f);ta.value='ORDER: '+mealOf(f)+', '+n+(n===1?' person':' people')+', '+(k==='veg'?'vegetarian':'meat and fish')+', total $'+amt+(ta.value.trim()?'\n'+ta.value:'');}
 },true);return true;}
var tries=0;(function go(){if(!init()&&++tries<40)setTimeout(go,250);})();
})();
