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
var CSS=P+' .form-header{font:700 24px/1.25 Muli,Arial,sans-serif!important;color:#741d36!important;letter-spacing:0!important}'+'#BodyContainer form :is(input,textarea)::placeholder{color:#8d8588!important;opacity:1!important}#BodyContainer form :is(input,textarea)::-webkit-input-placeholder{color:#8d8588!important;opacity:1!important}'+P+' .form-section>li.form-line{padding:16px 0!important}'+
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
function phone(li){if(!li||li.querySelector('.mo-cc'))return null;var inp=li.querySelector('input[type=text],input[type=tel]');if(!inp)return null;var s=document.createElement('select');s.className='form-dropdown cb-cc mo-cc';s.setAttribute('aria-label','Country code');CODES.forEach(function(c){var o=document.createElement('option');o.value=c[1]?'+'+c[1]:'';o.textContent=c[1]?c[0]+' +'+c[1]:c[0];s.appendChild(o);});/* Phone row like the camp and Friday Night Dinner forms: 'Country code *' and 'Mobile number *' above two boxes, no hint (Levi 24 Dec). */var ml=li.querySelector('.form-label,.form-label-top,.form-label-left');if(ml)imp(ml,{display:'none'});s.id='mo-cc-sel';var w=document.createElement('div');w.className='mo-cc-wrap';inp.parentNode.insertBefore(w,inp);function cell(t,c,n){var d=document.createElement('div');d.className='mo-cc-cell';var l=document.createElement('label');l.className='mo-cc-lab';if(c.id)l.htmlFor=c.id;l.appendChild(document.createTextNode(t+' '));var r=document.createElement('span');r.textContent='*';l.appendChild(r);d.appendChild(l);d.appendChild(c);imp(d,{display:'flex','flex-direction':'column',gap:'7px','min-width':'0','grid-column':String(n),'grid-row':'1'});imp(l,{font:'700 15px/1.4 Muli,Arial,sans-serif',color:'#333',margin:'0',padding:'0'});imp(r,{color:'#81293e'});return d;}w.appendChild(cell('Country code',s,1));w.appendChild(cell('Mobile number',inp,2));imp(w,{display:'grid','grid-template-columns':'minmax(0,43fr) minmax(0,57fr)',gap:'6px','align-items':'end',width:'100%'});[s,inp].forEach(function(e){imp(e,{width:'100%','min-width':'0','max-width':'100%','box-sizing':'border-box',margin:'0'});});inp.setAttribute('inputmode','tel');inp.removeAttribute('placeholder');Array.prototype.forEach.call(li.querySelectorAll('*'),function(x){if(!x.querySelector('select,input')&&/^\s*please include country code\s*$/i.test(x.textContent))x.style.display='none';});return {inp:inp,sel:s};}
/* Per-day ordering (preview only until Levi approves the wording: add "mopreview" to the page address).
   A calendar where Friday, Saturday and past days are greyed out; several days can be picked.
   Each picked day gets a box: Lunch or Dinner, Meat & Fish or Vegetarian, preferred dish, number of people.
   The total adds up every day. On submit the day-by-day order is written at the top of Notes, and the
   form's own fields are filled from it (first day's date and choices, all people, the grand total). */
var NICE=true;
var MAINS=[['Schnitzel',/schnitzel/i],['Salmon',/salmon/i],['Meatballs',/meatball/i],['Chicken leg',/chicken/i],['Pargiot',null]];
function unreq(li){if(!li)return;li.classList.remove('form-line-required','jf-required');Array.prototype.forEach.call(li.querySelectorAll('input,select,textarea'),function(i){i.removeAttribute('required');i.removeAttribute('aria-required');if(i.className)i.className=i.className.replace(/validate\[[^\]]*\]/g,'').replace(/\brequired\b/g,'');});}
var MULTI=true; /* live: Levi said "Live" 24 Dec 2026 17:31 UTC */
var MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
var WD=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
var MCSS=P+' .mo-cal{border:1px solid #e3d3bf;border-radius:14px;background:#fffdf9;padding:12px;margin-top:10px;box-sizing:border-box;width:100%}'+
 P+' .mo-cal-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;font:700 16px/1.3 Arial,sans-serif;color:#173b45}'+
 P+' .mo-cal-head button{width:40px;height:40px;border:1px solid #e3d3bf;border-radius:10px;background:#fff;font:700 18px Arial,sans-serif;color:#81293e;cursor:pointer}'+
 P+' .mo-cal-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px}'+
 P+' .mo-cal-grid .mo-wd{text-align:center;font:600 12px Arial,sans-serif;color:#6b7a80;padding:4px 0}'+
 P+' .mo-cal-grid button{height:40px;border:1px solid #e3d3bf;border-radius:10px;background:#fff;font:600 15px Arial,sans-serif;color:#173b45;cursor:pointer;padding:0}'+
 P+' .mo-cal-grid button[disabled]{background:#eeeae5;color:#b3aca4;border-color:#eeeae5;cursor:default}'+
 P+' .mo-cal-grid button.mo-on{background:#81293e;border-color:#81293e;color:#fff}'+
 P+' .mo-days{display:grid;gap:14px;margin-top:4px}'+
 P+' .mo-day{border:1px solid #e3d3bf;border-radius:14px;background:#fffdf9;padding:14px}'+
 P+' .mo-day-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;font:700 17px/1.3 Georgia,serif;color:#81293e}'+
 P+' .mo-day-head button{border:0;background:none;color:#81293e;font:600 14px Arial,sans-serif;text-decoration:underline;cursor:pointer;padding:6px}'+
 P+' .mo-q{font:700 14px/1.4 Arial,sans-serif;color:#173b45;margin:12px 0 6px}'+
 P+' .mo-seg{display:grid;grid-template-columns:1fr 1fr;gap:10px}'+
 P+' .mo-seg button{min-height:44px;border:1px solid #e3d3bf;border-radius:10px;background:#fff;font:600 15px Arial,sans-serif;color:#173b45;cursor:pointer}'+
 P+' .mo-seg button.mo-on{background:#81293e;border-color:#81293e;color:#fff}'+
 P+' .mo-day select,'+P+' .mo-day input{width:100%!important;min-height:44px!important;box-sizing:border-box!important;border:1px solid #e3d3bf!important;border-radius:10px!important;background:#fff!important;padding:0 12px!important;font:15px Arial,sans-serif!important;margin:0!important}'+
 P+' .mo-step{display:grid;grid-template-columns:48px minmax(0,1fr) 48px;gap:10px}'+P+' .mo-step button{min-height:44px;border:1px solid #e3d3bf;border-radius:10px;background:#fff;font:700 22px Arial,sans-serif;color:#81293e;cursor:pointer}'+P+' .mo-step input{text-align:center}'+
 P+' .mo-sel{background:#fcf2e7;border:1px solid #e8dbcc;border-radius:20px;padding:18px;margin:4px 0 0}'+P+' .mo-sel-h{font:700 22px/1.2 Georgia,serif;color:#212e43;margin:0 0 8px}'+P+' .mo-sel ul{list-style:none;margin:0;padding:0}'+P+' .mo-sel li{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:8px 0;border-bottom:1px dashed #e8dbcc;font:15px/1.4 Arial,sans-serif;color:#212e43}'+P+' .mo-sel li small{display:block;color:#434c59;font-size:13px}'+P+' .mo-sel li.mo-empty{color:#434c59}'+P+' .mo-sel-t{display:flex;justify-content:space-between;align-items:baseline;margin-top:10px;font:700 16px Arial,sans-serif;color:#212e43}'+P+' .mo-sel-t strong{font:700 27px Georgia,serif;color:#83293d}'+
 P+' .mo-pills{display:grid;grid-template-columns:1fr 1fr;gap:10px}'+P+' .mo-pills button{min-height:48px;border:1px solid #e3d3bf;border-radius:14px;background:#fff;font:600 15px Arial,sans-serif;color:#173b45;cursor:pointer;padding:8px 10px;text-align:left;position:relative}'+P+' .mo-pills button:before{content:"";display:inline-block;width:16px;height:16px;border:2px solid #c9b49b;border-radius:50%;margin-right:10px;vertical-align:-3px;box-sizing:border-box}'+P+' .mo-pills button.mo-on{border-color:#81293e;background:#fcf1f1;color:#81293e}'+P+' .mo-pills button.mo-on:before{border-color:#81293e;background:#81293e;box-shadow:inset 0 0 0 3px #fcf1f1}'+P+' .mo-note{font:italic 13px/1.4 Arial,sans-serif;color:#5b6670;margin:-2px 0 8px}'+
 P+' .mo-sub{margin-top:10px;font:600 14px Arial,sans-serif;color:#173b45}';
function key(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
function nice(k){var p=k.split('-'),d=new Date(+p[0],+p[1]-1,+p[2],12);return WD[d.getDay()]+', '+d.getDate()+' '+MONTHS[d.getMonth()];}
function opts(li){var o=[];if(li)Array.prototype.forEach.call(li.querySelectorAll('input[type=radio]'),function(r){var l=li.querySelector('label[for="'+r.id+'"]');o.push({v:r.value,t:(l?l.textContent:r.value).trim(),r:r});});return o;}
function seg(a,b,val,cb){var w=document.createElement('div');w.className='mo-seg';[a,b].forEach(function(x){var bt=document.createElement('button');bt.type='button';bt.textContent=x[1];bt.setAttribute('aria-pressed',val===x[0]);if(val===x[0])bt.className='mo-on';bt.onclick=function(){cb(x[0]);};w.appendChild(bt);});return w;}
function q(t){var d=document.createElement('div');d.className='mo-q';d.textContent=t;return d;}
function setRadio(li,re){if(!li)return;Array.prototype.forEach.call(li.querySelectorAll('input[type=radio]'),function(r){var l=li.querySelector('label[for="'+r.id+'"]');var t=r.value+' '+(l?l.textContent:'');if(re.test(t)&&!r.checked){r.checked=true;r.dispatchEvent(new Event('click',{bubbles:true}));r.dispatchEvent(new Event('change',{bubbles:true}));}});}
function setVal(i,v){if(!i||i.value===v)return;i.value=v;['input','keyup','change','blur'].forEach(function(e){i.dispatchEvent(new Event(e,{bubbles:true}));});}
function multi(f,o){
 var st=document.createElement('style');st.textContent=MCSS;document.head.appendChild(st);
 var dli=o.dli,typeLi=o.typeLi,mealLi=findLi(f,/lunch or dinner/i),peopleLi=o.peopleLi,meatLi=o.meatLi,vegLi=o.vegLi,notesLi=findLi(f,/^\s*notes/i),totIn=o.totIn,sum=o.sum;
 var DISH={meat:opts(meatLi),veg:opts(vegLi)};
 [typeLi,mealLi,peopleLi,meatLi,vegLi].forEach(function(li){if(li)li.classList.add('mo-hide','mo-keep');});
 [mealLi,meatLi,vegLi].forEach(unreq);
 var prefP=null;Array.prototype.forEach.call(f.querySelectorAll('p'),function(x){if(!prefP&&/your preference/i.test(x.textContent))prefP=x;});var PREF=prefP?prefP.textContent.trim():'';if(prefP)prefP.style.display='none';
 (function(){var pay=null;Array.prototype.forEach.call(f.querySelectorAll('li'),function(li){var l=lab(li);if(!pay&&l&&/^\s*payment/i.test(l.textContent))pay=li;});var ph=null;Array.prototype.forEach.call(f.querySelectorAll('li'),function(li){if(!ph&&/personal information/i.test(li.textContent)&&li.querySelector('h1,h2,h3'))ph=li;});if(!pay||!ph)return;var mv=[ph];var n=ph.nextElementSibling;while(n&&!(/my order/i.test(n.textContent)&&n.querySelector('h1,h2,h3'))){mv.push(n);n=n.nextElementSibling;}mv.forEach(function(x){pay.parentNode.insertBefore(x,pay);});})();
 var box=dli.querySelector('.mo-date-row');if(box)imp(box,{display:'none'});
 var pick=dli.querySelector('img');if(pick&&pick.closest('.mo-date-row')===null)imp(pick,{display:'none'});
 var cal=document.createElement('div');cal.className='mo-cal';dli.appendChild(cal);
 var dayLi=document.createElement('li');dayLi.className='form-line mo-days-li';var days=document.createElement('div');days.className='mo-days';dayLi.appendChild(days);dli.parentNode.insertBefore(dayLi,dli.nextSibling);
 var today=new Date();today.setHours(12,0,0,0);var view=new Date(today.getFullYear(),today.getMonth(),1,12);
 var sel={};var maxD=new Date(today);maxD.setMonth(maxD.getMonth()+1);
 function drawCal(){cal.innerHTML='';var h=document.createElement('div');h.className='mo-cal-head';var pv=document.createElement('button');pv.type='button';pv.textContent='\u2039';pv.setAttribute('aria-label','Previous month');var nx=document.createElement('button');nx.type='button';nx.textContent='\u203A';nx.setAttribute('aria-label','Next month');var t=document.createElement('span');t.textContent=MONTHS[view.getMonth()]+' '+view.getFullYear();var first=view.getFullYear()===today.getFullYear()&&view.getMonth()===today.getMonth();pv.disabled=first;if(first)pv.style.visibility='hidden';pv.onclick=function(){view.setMonth(view.getMonth()-1);drawCal();};if(new Date(view.getFullYear(),view.getMonth()+1,1,12)>maxD){nx.disabled=true;nx.style.visibility='hidden';}nx.onclick=function(){view.setMonth(view.getMonth()+1);drawCal();};h.appendChild(pv);h.appendChild(t);h.appendChild(nx);cal.appendChild(h);
  var g=document.createElement('div');g.className='mo-cal-grid';['S','M','T','W','T','F','S'].forEach(function(x){var s=document.createElement('div');s.className='mo-wd';s.textContent=x;g.appendChild(s);});
  var start=new Date(view);for(var i=0;i<start.getDay();i++)g.appendChild(document.createElement('span'));
  var d=new Date(view);while(d.getMonth()===view.getMonth()){(function(dd){var b=document.createElement('button');b.type='button';b.textContent=dd.getDate();var k=key(dd),wd=dd.getDay();if(wd===5||wd===6||dd<today||dd>maxD){b.disabled=true;}else{b.setAttribute('aria-pressed',!!sel[k]);if(sel[k])b.className='mo-on';b.onclick=function(){if(sel[k])delete sel[k];else sel[k]={kind:'',dish:'',n:''};drawCal();drawDays();};}b.setAttribute('aria-label',nice(k));g.appendChild(b);})(new Date(d));d.setDate(d.getDate()+1);}
  cal.appendChild(g);}
 function line(k){var s=sel[k],n=parseInt(s.n,10)||0;return s.kind&&n?n*PRICES[s.kind]:0;}
 function drawDays(){days.innerHTML='';Object.keys(sel).sort().forEach(function(k){var s=sel[k];var c=document.createElement('div');c.className='mo-day';c.setAttribute('data-day',k);
  var h=document.createElement('div');h.className='mo-day-head';var tt=document.createElement('span');tt.textContent=nice(k);var rm=document.createElement('button');rm.type='button';rm.textContent='Remove';rm.onclick=function(){delete sel[k];drawCal();drawDays();};h.appendChild(tt);h.appendChild(rm);c.appendChild(h);
  c.appendChild(q('Meat & Fish or Vegetarian?'));c.appendChild(seg(['meat','Meat & Fish ($55)'],['veg','Vegetarian ($40)'],s.kind,function(v){if(s.kind!==v)s.dish='';s.kind=v;drawDays();}));
  if(s.kind==='meat'){c.appendChild(q('Preferred main dish'));if(PREF){var nt=document.createElement('div');nt.className='mo-note';nt.textContent=PREF;c.appendChild(nt);}var pl=document.createElement('div');pl.className='mo-pills';MAINS.forEach(function(m){var b=document.createElement('button');b.type='button';b.textContent=m[0];b.setAttribute('aria-pressed',s.dish===m[0]);if(s.dish===m[0])b.className='mo-on';b.onclick=function(){s.dish=m[0];Array.prototype.forEach.call(pl.children,function(x){x.className=x===b?'mo-on':'';x.setAttribute('aria-pressed',x===b);});total();};pl.appendChild(b);});c.appendChild(pl);}
  c.appendChild(q('How many people?'));var ni=document.createElement('input');ni.type='number';ni.min='1';ni.max='99';ni.setAttribute('inputmode','numeric');ni.value=s.n;ni.oninput=function(){s.n=ni.value;sb.textContent=subt(k);total();};ni.onchange=ni.oninput;var stp=document.createElement('div');stp.className='mo-step';function bt(t,l,d){var b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-label',l);b.onclick=function(){var v=(parseInt(ni.value,10)||0)+d;if(v<1)v=d>0?1:'';if(v>99)v=99;ni.value=v;ni.oninput();};return b;}stp.appendChild(bt('\u2212','Fewer people',-1));stp.appendChild(ni);stp.appendChild(bt('+','More people',1));c.appendChild(stp);
  var sb=document.createElement('div');sb.className='mo-sub';sb.textContent=subt(k);c.appendChild(sb);
  days.appendChild(c);});
  dayLi.style.display=Object.keys(sel).length?'':'none';total();}
 function subt(k){var s=sel[k],n=parseInt(s.n,10)||0;return (s.kind&&n)?(n+(n===1?' person':' people')+' x $'+PRICES[s.kind]+' = $'+line(k)):'';}
 var busy=false;
 function total(){if(busy)return;busy=true;try{total2();}finally{busy=false;}}
 function total2(){var ks=Object.keys(sel),t=0;ks.forEach(function(k){t+=line(k);});
  if(totIn&&totIn.value!==(t?String(t):''))setVal(totIn,t?String(t):'');
  if(done())fill();
  if(NICE){drawSel(ks,t);return;}
  sum.textContent=t?('Total for '+ks.length+(ks.length===1?' day':' days')+': $'+t):'Pick your days above to see your total.';}
 var selBox=null;
 function drawSel(ks,t){if(!selBox){selBox=document.createElement('div');selBox.className='mo-sel';sum.parentNode.insertBefore(selBox,sum);sum.style.display='none';var tl=sum.parentNode;Array.prototype.forEach.call(tl.children,function(ch){if(ch!==selBox&&ch!==sum)imp(ch,{display:'none'});});}
  var h='<div class="mo-sel-h">Your selection</div><ul>';
  if(!ks.length)h+='<li class="mo-empty">Pick your days above to see your total.</li>';
  ks.sort().forEach(function(k){var x=sel[k],n=parseInt(x.n,10)||0,bits=[];if(x.kind)bits.push(x.kind==='veg'?'Vegetarian':'Meat & Fish');if(x.kind==='meat'&&x.dish)bits.push(x.dish);if(n)bits.push(n+(n===1?' person':' people'));h+='<li><span><b></b><small></small></span><strong></strong></li>';});
  h+='</ul><div class="mo-sel-t"><span>Total</span><strong>$'+t+'</strong></div>';selBox.innerHTML=h;
  var lis=selBox.querySelectorAll('li:not(.mo-empty)');ks.forEach(function(k,i){var x=sel[k],n=parseInt(x.n,10)||0,bits=[];if(x.kind)bits.push(x.kind==='veg'?'Vegetarian':'Meat & Fish');if(x.kind==='meat'&&x.dish)bits.push(x.dish);if(n)bits.push(n+(n===1?' person':' people'));lis[i].querySelector('b').textContent=nice(k);lis[i].querySelector('small').textContent=bits.join(', ');lis[i].querySelector('strong').textContent=line(k)?'$'+line(k):'';});}
 drawCal();drawDays();
 o.upd=total;
 o.check=function(){var ks=Object.keys(sel).sort();if(!ks.length){msg(dli,'Please pick at least one day.');return dli;}msg(dli,'');var bad=null;
  ks.forEach(function(k){var s=sel[k],c=days.querySelector('[data-day="'+k+'"]');var ok=s.kind&&(s.kind==='veg'||s.dish)&&(parseInt(s.n,10)>0);var m=c.querySelector('.mo-msg');if(!ok){if(!m){m=document.createElement('div');m.className='mo-msg';c.appendChild(m);}m.textContent=s.kind==='meat'&&!s.dish&&parseInt(s.n,10)>0?'Please choose a preferred main dish.':'Please choose Meat & Fish or Vegetarian and the number of people.';bad=bad||c;}else if(m)m.remove();});
  if(bad)return bad;
  fill(1);return null;};
 function done(){var ks=Object.keys(sel);return ks.length&&ks.every(function(k){var s=sel[k];return s.kind&&(s.kind==='veg'||s.dish)&&parseInt(s.n,10)>0;});}
 function fill(final){var ks=Object.keys(sel).sort();if(!ks.length)return;
  var k0=ks[0],s0=sel[k0],p=k0.split('-');
  setVal(dli.querySelector('input[id^="day_"]'),String(+p[2]));setVal(dli.querySelector('input[id^="month_"]'),String(+p[1]));setVal(dli.querySelector('input[id^="year_"]'),p[0]);
  setRadio(typeLi,s0.kind==='veg'?/vegetarian/i:/meat/i);
  var li0=s0.kind==='veg'?vegLi:meatLi;var mre=(MAINS.filter(function(m){return m[0]===s0.dish;})[0]||[])[1];DISH[s0.kind].forEach(function(x){if(mre&&s0.kind==='meat'&&mre.test(x.t)){if(!x.r.checked){x.r.checked=true;x.r.dispatchEvent(new Event('change',{bubbles:true}));}}});
  var all=0,t=0,lines=[];ks.forEach(function(k){var s=sel[k],n=parseInt(s.n,10);all+=n;t+=line(k);lines.push('- '+nice(k)+': '+(s.kind==='veg'?'Vegetarian':'Meat & Fish'+(s.dish?', '+s.dish:''))+', '+n+(n===1?' person':' people')+' ($'+line(k)+')');});
  setVal(peopleLi&&peopleLi.querySelector('input'),String(all));
  var na=notesLi&&notesLi.querySelector('textarea,input');if(na&&final){var own=na.value.replace(/^ORDER BY DAY[\s\S]*?\nTotal \$\d+\n*/,'');na.value='ORDER BY DAY\n'+lines.join('\n')+'\nTotal $'+t+'\n'+(own?'\n'+own:'');}
  setVal(totIn,String(t));}
}
function init(){
 var peopleLi=findLi(document,/how many people/i),totLi=findLi(document,/order total/i);if(!peopleLi||!totLi)return false;
 var f=peopleLi.closest('form')||peopleLi.closest('ul');if(!f||f.getAttribute('data-mo'))return true;f.setAttribute('data-mo','1');f.classList.add('mo-form');
 var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
 var dli=findLi(f,/what date/i),typeLi=findLi(f,/meat\s*&\s*fish or vegetarian/i),meatLi=findLi(f,/preferred dish\s*\(meat/i),vegLi=findLi(f,/preferred dish\s*\(vegetarian/i),phLi=findLi(f,/phone/i);
 var priceLi=textLi(f,/price per person/i);
 if(priceLi){var p=priceLi.querySelectorAll('p');var tgt=p.length?p[p.length-1]:priceLi;tgt.innerHTML='<strong>Price per person:</strong> Meat &amp; Fish $55, Vegetarian $40. Your total is worked out below.';}
 dateRow(dli);
 if(dli&&!MULTI){['change','input','keyup'].forEach(function(e){dli.addEventListener(e,function(){setTimeout(function(){checkDate(dli);},0);},true);});document.addEventListener('click',function(){setTimeout(function(){checkDate(dli);},50);});}
 var ph=phone(phLi);
 var totIn=totLi.querySelector('input[type=number],input[type=text]');
 if(totIn){totIn.readOnly=true;totIn.setAttribute('aria-readonly','true');totIn.style.background='#f6f1ea';}
 var sum=document.createElement('div');sum.className='mo-sum';totLi.appendChild(sum);
 function upd(){var k=kind(typeLi);
  [[meatLi,'meat'],[vegLi,'veg']].forEach(function(x){if(!x[0])return;var on=k===x[1];x[0].classList.toggle('mo-hide',!on);if(!on)Array.prototype.forEach.call(x[0].querySelectorAll('input[type=radio]:checked'),function(r){r.checked=false;});});
  var n=people(peopleLi),amt=(k&&n)?n*PRICES[k]:0;
  if(totIn&&totIn.value!==(amt?String(amt):'')){totIn.value=amt?String(amt):'';['input','keyup','change','blur'].forEach(function(e){totIn.dispatchEvent(new Event(e,{bubbles:true}));});}
  sum.textContent=amt?(n+(n===1?' person':' people')+' x $'+PRICES[k]+' = $'+amt):'Choose Meat & Fish or Vegetarian and the number of people to see your total.';}
 var O=null;if(MULTI&&dli){O={dli:dli,typeLi:typeLi,peopleLi:peopleLi,meatLi:meatLi,vegLi:vegLi,totIn:totIn,sum:sum};multi(f,O);upd=function(){O.upd();};}
 f.addEventListener('change',upd);f.addEventListener('input',function(e){if(e.target!==totIn)upd();});f.addEventListener('click',function(){setTimeout(upd,0);});upd();
 var sub=f.tagName==='FORM'?f:(f.closest('form')||f);
 sub.addEventListener('submit',function(e){var bad=null;
  if(O){bad=O.check();}else{
  if(dli&&!checkDate(dli))bad=dli;}
  var k=O?null:kind(typeLi),menuLi=k==='veg'?vegLi:meatLi;if(k&&menuLi&&!menuLi.querySelector('input[type=radio]:checked')){msg(menuLi,'Please choose a preferred dish.');bad=bad||menuLi;}else if(menuLi)msg(menuLi,'');
  if(bad){e.preventDefault();e.stopImmediatePropagation();bad.scrollIntoView({behavior:'smooth',block:'center'});return false;}
  if(!O)upd();
  if(ph){var v=ph.inp.value.trim();if(v&&v.charAt(0)!=='+'&&ph.sel.value)ph.inp.value=ph.sel.value+' '+v.replace(/^0+/,'');}
 },true);

 return true;}
var tries=0;(function go(){if(!init()&&++tries<40)setTimeout(go,250);})();
})();
