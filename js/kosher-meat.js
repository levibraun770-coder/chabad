/* Kosher Meat Order (chabadbologna.com/7779470): cut cards with - and +, selection box and total bar.
   Runs only on a form that holds the note block with class km-note. Native fields, prices and payment stay ChabadOne's.
   Added 23 Dec 2026, approved by Levi. */
var KM_CSS='form.km-form.km-a.km-b.km-c.km-d.km-e{--km-w:var(--bo-wine,#83293d);--km-w2:#702238;--km-o:#ed922f;--km-l:var(--bo-rule,#e8dbcc);--km-p:#fff;--km-i:var(--bo-ink,#212e43);--km-muted:var(--bo-muted,#434c59);--km-serif:var(--bo-serif,Georgia,serif);font-family:Muli,Arial,sans-serif}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-hero{position:relative;overflow:visible;background:transparent;color:var(--km-i);border:0;border-radius:0;padding:6px 2px 4px;margin:0 0 22px;box-shadow:none}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-hero:after{display:none;content:none}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-hero b{display:none}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-hero h2{margin:0;color:var(--km-i)!important;font:700 clamp(25px,2.4vw,29px)/1.2 var(--km-serif)!important;letter-spacing:-.45px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-hero p{margin:12px 0 0;color:var(--km-muted);font-size:clamp(16px,1.4vw,18px);line-height:1.55;max-width:74ch}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-pills{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-pills span{background:var(--bo-cream,#faf6ee);border:1px solid var(--km-l);color:var(--km-muted);border-radius:10px;padding:5px 10px;font-size:13px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-h{margin:22px 0 8px;color:var(--km-i);font:700 24px/1.2 var(--km-serif);letter-spacing:-.45px}\nform.km-form.km-a.km-b.km-c.km-d.km-e li.km-row{padding:0!important;margin:0 0 10px!important;list-style:none}\nform.km-form.km-a.km-b.km-c.km-d.km-e li.km-row>*:not(.km-card){display:none!important}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-card{display:flex;align-items:center;gap:12px;background:var(--km-p);border:1px solid var(--km-l);border-radius:20px;padding:14px 12px 14px 16px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-card.on{border-color:var(--km-o);box-shadow:0 0 0 2px rgba(242,140,40,.25)}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-n{flex:1;min-width:0}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-n b{display:block;font-size:17px;color:var(--km-i)}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-n small{color:var(--km-muted);font-size:14px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-s{display:flex;align-items:center;gap:6px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-s button{width:44px;height:44px;border-radius:12px;border:1px solid var(--km-l);background:var(--bo-cream,#faf6ee);color:var(--km-w);font:700 22px/1 Arial,sans-serif;cursor:pointer;padding:0}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-s button.km-p{background:var(--km-w);color:#fff;border-color:var(--km-w)}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-s button[disabled]{opacity:.35;cursor:default}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-s output{width:50px;text-align:center;font-weight:700;font-size:15px;color:var(--km-i)}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-sel{background:#fcf2e7;border:1px solid var(--km-l);border-radius:20px;padding:18px;margin:8px 0 14px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-sel ul{list-style:none;margin:0;padding:0}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-sel li{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px dashed var(--km-l);font-size:15px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-sel li.km-e{color:var(--km-muted)}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-t{display:flex;justify-content:space-between;align-items:baseline;margin-top:10px;font-weight:700}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-t strong{font:700 27px var(--km-serif);color:var(--km-w)}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-bar{position:fixed;left:0;right:0;bottom:0;z-index:999;background:#fff;color:var(--km-i);border-top:1px solid var(--km-l);display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px;box-shadow:0 -4px 16px rgba(33,46,67,.08)}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-bar small{display:block;color:var(--km-muted);font-size:13px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-bar strong{font:700 21px var(--km-serif);color:var(--km-w)}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-bar a{background:var(--km-w);color:#fff!important;text-decoration:none!important;font-weight:600;border-radius:11px;padding:13px 17px}\nform.km-form.km-a.km-b.km-c.km-d.km-e li.km-off{position:absolute!important;left:-9999px!important;width:1px!important;height:1px!important;overflow:hidden!important}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-local{background:#fff;border:1px solid var(--km-l);border-radius:20px;padding:14px 16px;margin:0 0 8px;font-size:15px;line-height:1.5;color:var(--km-muted)}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-local b{color:var(--km-i)}\nform.km-form.km-a.km-b.km-c.km-d.km-e li.km-code{list-style:none;margin:0 0 14px!important}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-cmsg{font-size:14px;color:var(--km-muted);margin-top:6px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-cmsg.ok{color:#2f7a3f;font-weight:600}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-sel li.km-d{color:#2f7a3f;font-weight:600}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-note{background:#fcf2e7;border-left:4px solid var(--km-o);border-radius:12px;padding:14px 16px;margin:6px 0;font-size:15px;line-height:1.55}';
(function(){
function run(){
var me=document.querySelector('.km-note');if(!me){return;}
var form=me.closest('form');if(!form){return;}
if(form.classList.contains('km-form')){return;}
form.classList.add('km-form','km-a','km-b','km-c','km-d','km-e');
var st=document.createElement('style');st.textContent=KM_CSS;document.head.appendChild(st);
var chicken=['Chicken breast','Chicken leg quarters','Pargiot – short','Pargiot – skinless'];
var rows=[].slice.call(form.querySelectorAll('li'));var cuts=[];
rows.forEach(function(li){
var sel=li.querySelector('select');if(!sel){return;}
var lab=li.querySelector('label');if(!lab){return;}
var t=lab.textContent.replace(/\s+/g,' ').trim();
var m=t.match(/^(.+?) · \$(\d+)( per kg)?$/);if(!m){return;}
var c={li:li,sel:sel,name:m[1],price:+m[2],kg:!!m[3],max:sel.options.length-1};
c.grp=chicken.indexOf(c.name)>-1?'Chicken':(c.kg?'Beef':'');
cuts.push(c);
});
if(!cuts.length){return;}
var first=cuts[0].li;
var hero=document.createElement('div');hero.className='km-hero';
hero.innerHTML='<b>Kosher food in Bologna</b><h2>Choose your cuts</h2><p>Choose your chicken and beef by the kilo. Pay online in US dollars and collect your order at Chabad of Bologna.</p><div class="km-pills"><span>Prices per kg</span><span>Pay by card, USD</span><span>Pickup only</span></div>';
first.parentNode.insertBefore(hero,first);
var last='';
cuts.forEach(function(c,i){
c.li.classList.add('km-row');
if(c.grp!==last){var h=document.createElement('div');h.className='km-h';h.textContent=c.grp||'Test payment';c.li.parentNode.insertBefore(h,c.li);last=c.grp;}
var card=document.createElement('div');card.className='km-card';
card.innerHTML='<div class="km-n"><b></b><small></small></div><div class="km-s"><button type="button" aria-label="Less">−</button><output></output><button type="button" class="km-p" aria-label="More">+</button></div>';
card.querySelector('b').textContent=c.name;
var bs=card.querySelectorAll('button');
bs[0].addEventListener('click',function(){set(c,c.sel.selectedIndex-1);});
bs[1].addEventListener('click',function(){set(c,c.sel.selectedIndex+1);});
c.card=card;c.li.appendChild(card);
c.sel.addEventListener('change',draw);
});
var after=cuts[cuts.length-1].li;
var sh=document.createElement('div');sh.className='km-h';sh.id='km-sum';sh.textContent='Your selection';
var box=document.createElement('div');box.className='km-sel';box.innerHTML='<ul></ul><div class="km-t"><span>Total</span><strong>$0.00</strong></div>';
after.parentNode.insertBefore(box,after.nextSibling);after.parentNode.insertBefore(sh,box);
var bar=document.createElement('div');bar.className='km-bar';bar.innerHTML='<div><small></small><strong>$0.00</strong></div><a href="#km-sum">Review</a>';
form.appendChild(bar);
bar.querySelector('a').addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var y=sh.getBoundingClientRect().top+window.pageYOffset-80;window.scrollTo({top:y,behavior:'smooth'});},true);
/* Promo code for Bologna Kosher Club members (added 24 Dec 2026, wording by Levi): ChabadOne shows the hidden "Promo discount" field only when the
   right code is typed (a form condition), and this script fills it with minus 20% of the cuts, so ChabadOne's own total drops by 20%.
   The code word lives only in the ChabadOne condition, not here; the box is uppercased with spaces removed, so the condition word has no spaces. */
var code=null,disc=null;
form.querySelectorAll('li').forEach(function(li){var lb=li.querySelector('label');if(!lb)return;var t=lb.textContent.replace(/\s+/g,' ').trim();
if(/^(Local community code|Promo code)/.test(t))code={li:li,inp:li.querySelector('input')};
if(/^(Local discount|Promo discount)/.test(t))disc={li:li,inp:li.querySelector('input')};});
var cmsg=null,dline=null,W={};
if(code&&code.inp&&disc&&disc.inp){
disc.li.classList.add('km-off');
var note=document.createElement('div');note.className='km-local';
W={note:'<b>Members of Bologna Kosher Club:</b> ask us for your promo code.',label:'Promo code (optional)',line:'Promo code',ok:'Promo code applied.',bad:'That promo code doesn\u2019t match. Please check it with us.'};
note.innerHTML=W.note;if(W.label){var cl=code.li.querySelector('label');if(cl)cl.textContent=W.label;}
code.li.classList.add('km-code');
box.parentNode.insertBefore(note,box.nextSibling);note.parentNode.insertBefore(code.li,note.nextSibling);
code.inp.setAttribute('autocomplete','off');code.inp.setAttribute('autocapitalize','characters');code.inp.setAttribute('placeholder','Enter your code');
cmsg=document.createElement('div');cmsg.className='km-cmsg';code.li.appendChild(cmsg);
dline=document.createElement('li');dline.className='km-d';
var later=function(){setTimeout(draw,60);setTimeout(draw,400);setTimeout(draw,1000);};
code.inp.addEventListener('input',function(){var v=code.inp.value.toUpperCase().replace(/\s+/g,'');if(v!==code.inp.value)code.inp.value=v;later();});
['keyup','change','blur'].forEach(function(ev){code.inp.addEventListener(ev,later);});
}
/* The code counts only when ChabadOne's own Total (the amount charged) is below the cuts total, so a wrong code never shows as applied. */
var cTot=null;form.querySelectorAll('li').forEach(function(li){if(cTot||li.closest('.km-sel'))return;var lb=li.querySelector('label');if(lb&&lb.textContent.replace(/\s+/g,' ').trim()==='Total')cTot=li;});
function chargeNow(){if(!cTot)return null;var m=cTot.textContent.replace(/,/g,'').match(/\$\s*(-?\d+(?:\.\d+)?)/);return m?parseFloat(m[1]):null;}
var curTot=0;
function localOn(){if(!(disc&&code&&code.inp.value&&curTot>0))return false;var c=chargeNow();return c!==null&&c<curTot-0.005;}
if(cTot&&code&&disc&&window.MutationObserver){new MutationObserver(function(){setTimeout(draw,30);}).observe(cTot,{childList:true,subtree:true,characterData:true});}
function fire(el){['input','keyup','change','blur'].forEach(function(ev){el.dispatchEvent(new Event(ev,{bubbles:true}));});}
function set(c,n){if(n>c.max){n=c.max;}if(0>n){n=0;}c.sel.selectedIndex=n;c.sel.dispatchEvent(new Event('change',{bubbles:true}));draw();}
function money(n){return '$'+n.toFixed(2);}
function draw(){
var tot=0,kg=0,items=[];
cuts.forEach(function(c){
var q=c.sel.selectedIndex;var unit=c.kg?' kg':'';
c.card.classList.toggle('on',q>0);
c.card.querySelector('output').textContent=q+unit;
c.card.querySelector('small').textContent='$'+c.price+(c.kg?' per kg':'')+(q>0?' · '+money(q*c.price):'');
var bs=c.card.querySelectorAll('button');bs[0].disabled=!(q>0);bs[1].disabled=!(c.max>q);
if(q>0){tot+=q*c.price;if(c.kg){kg+=q;}items.push([c.name+(c.kg?' · '+q+' kg':''),money(q*c.price)]);}
});
var ul=box.querySelector('ul');ul.innerHTML='';
if(!items.length){var e=document.createElement('li');e.className='km-e';e.textContent='No cuts selected yet.';ul.appendChild(e);}
items.forEach(function(x){var li=document.createElement('li');var a=document.createElement('span');a.textContent=x[0];var b=document.createElement('span');b.textContent=x[1];li.appendChild(a);li.appendChild(b);ul.appendChild(li);});
var off=0;curTot=tot;
if(disc&&disc.inp){var d=Math.round(tot*20)/100;var want=d?'-'+d.toFixed(2):'0';if(disc.inp.value!==want){disc.inp.value=want;fire(disc.inp);}
if(localOn()&&d>0){off=d;dline.innerHTML='';var a=document.createElement('span');a.textContent=W.line;var b=document.createElement('span');b.textContent='−'+money(d);dline.appendChild(a);dline.appendChild(b);ul.appendChild(dline);}
if(cmsg){cmsg.className='km-cmsg';cmsg.textContent='';if(code.inp.value){if(localOn()){cmsg.textContent=W.ok;cmsg.className='km-cmsg ok';}else{cmsg.textContent=W.bad;}}}}
box.querySelector('strong').textContent=money(tot-off);bar.querySelector('strong').textContent=money(tot-off);
bar.querySelector('small').textContent=items.length?items.length+(items.length>1?' items':' item')+(kg?' · '+kg+' kg':''):'No cuts selected';
}
draw();
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',run);}else{run();}
})();

/* Kosher Products request page (chabadbologna.com/7783678 only: the form whose heading is "Choose your products"). Added 24 Dec 2026, asked by Levi:
   bottom bar counts items, no print icon, news checkbox and Submit look like the Friday Dinner page,
   and the spam-trap field and the repeated pickup paragraph stay hidden. Notes (optional) sits right under Phone Number,
   and the form's own news checkbox sits plainly just above Submit (the extra copy is hidden). Fields stay in the form.
   Matches the page whatever its "... confirmed by Chabad" wording says (the start check broke when that wording changed). Lives here because this file already loads
   on every page from the ChabadOne footer. Remove this block to roll back. */
(function(){
var tries=0;
function start(){
var f=null;
if(document.body){document.querySelectorAll('form').forEach(function(x){if(f)return;var h=x.querySelector('h2');if(h&&h.textContent.trim()==='Choose your products'&&/confirmed by Chabad/.test(x.textContent))f=x;});}
if(!f||!f.querySelector('button')){if(++tries<80)setTimeout(start,500);return;}
var busy=false;
function nativeBox(){var r=null;f.querySelectorAll('input[type=checkbox]').forEach(function(cb){if(r||cb.id==='kp4-cb'||cb.id==='kp-news-cb')return;var row=cb.closest('li');if(row&&row.textContent.indexOf('receive news')>-1)r=cb;});return r;}
function isPrint(el){
if(el.children.length)return false;
var t=(el.textContent||'').trim();
if(t.length===1&&t.charCodeAt(0)===0xF02F)return true;
if(/print/i.test(el.className||''))return true;
try{var c=getComputedStyle(el,'::before').content||'';if(c.indexOf('\uF02F')>-1)return true;}catch(e){}
return false;
}
function fix(){
if(busy)return;busy=true;
try{
var total=0;
f.querySelectorAll('button').forEach(function(b){if(b.textContent.trim()==='+'){var s=b.previousElementSibling;var v=s?parseInt(s.textContent,10):0;if(v>0)total+=v;}});
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,list=[];
while((n=w.nextNode()))list.push(n);
list.forEach(function(t){var v=t.nodeValue,o=v;
v=v.replace('No products selected yet.','No items selected yet.');
if(/\d+ product\(s\) selected/.test(v)||v.trim()==='No products selected')v=total?total+(total===1?' item':' items'):'No items selected';
if(v!==o)t.nodeValue=v;});
f.querySelectorAll('span,i,div,a,em').forEach(function(el){if(el.style.display!=='none'&&isPrint(el))el.style.setProperty('display','none','important');});
f.querySelectorAll('li').forEach(function(li){if(li.style.display==='none')return;var t=li.textContent;if(t.indexOf('Should be Empty')>-1&&!li.querySelector('button'))li.style.setProperty('display','none','important');});
f.querySelectorAll('p,div').forEach(function(el){if(el.style.display==='none'||el.querySelector('div,ul,li,button'))return;var t=el.textContent;if(t.indexOf('Orders must be collected')>-1&&t.length<300)el.style.setProperty('display','none','important');});
f.querySelectorAll('button[type=submit],input[type=submit]').forEach(function(b){
if(b.tagName==='BUTTON'){if(b.textContent.trim()==='SUBMIT')b.textContent='Submit';}else if(b.value==='SUBMIT'){b.value='Submit';}
b.style.setProperty('text-transform','none','important');});
var btn=f.querySelector('button[type=submit],input[type=submit]');
var bottom=btn?btn.closest('li'):null;
function kid(li,el){while(el&&el.parentElement!==li)el=el.parentElement;return el;}
var phoneLi=null;
f.querySelectorAll('li').forEach(function(li){if(!phoneLi&&li.id!=='kp-notes-li'&&!li.querySelector('button,textarea')&&li.querySelector('input')&&li.textContent.indexOf('Phone Number')>-1)phoneLi=li;});
var ta=null;
f.querySelectorAll('textarea').forEach(function(x){if(ta)return;var lb=x.labels&&x.labels[0]?x.labels[0].textContent:'';var li=x.closest('li');if(/Notes/.test(lb)||(li&&/^\s*Notes/.test(li.textContent)))ta=x;});
if(ta&&phoneLi){
var nli=document.getElementById('kp-notes-li');
if(!nli||!nli.contains(ta)){
var src=ta.closest('li');
var lab=(ta.labels&&ta.labels[0])?ta.labels[0]:null;
if(!lab&&src){src.querySelectorAll('label,div,span').forEach(function(el){if(!lab&&el.children.length===0&&el.textContent.trim()==='Notes')lab=el;});}
if(!nli){nli=document.createElement('li');nli.id='kp-notes-li';nli.className=src?src.className:'form-line';}
var parts=[];
if(src){var kl=lab?kid(src,lab):null,kt=kid(src,ta);
if(kl&&!kl.querySelector('button')&&parts.indexOf(kl)<0)parts.push(kl);else if(lab)parts.push(lab);
if(kt&&!kt.querySelector('button')){if(parts.indexOf(kt)<0)parts.push(kt);}else parts.push(ta);}
else{if(lab)parts.push(lab);parts.push(ta);}
parts.forEach(function(el){nli.appendChild(el);});
}
if(phoneLi.nextElementSibling!==nli)phoneLi.parentNode.insertBefore(nli,phoneLi.nextSibling);
var lw=document.createTreeWalker(nli,NodeFilter.SHOW_TEXT),ln;
while((ln=lw.nextNode())){if(ln.nodeValue.trim()==='Notes'){ln.nodeValue=ln.nodeValue.replace('Notes','Notes (optional)');break;}}
}
var nat=nativeBox();
if(nat&&bottom&&btn){
var row=document.getElementById('kp-news-row');
if(!row||!row.contains(nat)){var nli2=nat.closest('li');row=nli2&&nli2!==bottom?kid(nli2,nat):nat.parentElement;if(row)row.id='kp-news-row';if(nli2&&nli2!==bottom)nli2.dataset.kpEmpty='1';}
if(row){
var bw=kid(bottom,btn);
if(row.parentElement!==bottom||row.nextElementSibling!==bw)bottom.insertBefore(row,bw);
[row].concat([].slice.call(row.querySelectorAll('*'))).forEach(function(el){if(el.tagName==='INPUT')return;el.style.setProperty('background','none','important');el.style.setProperty('border','0','important');el.style.setProperty('box-shadow','none','important');});
row.style.setProperty('display','block','important');row.style.setProperty('padding','4px 0 0','important');row.style.setProperty('margin','0 0 14px','important');
nat.style.setProperty('accent-color','var(--bo-wine,#83293d)','important');
f.querySelectorAll('li').forEach(function(li){if(li===bottom||li.id==='kp-notes-li')return;if(li.dataset.kpEmpty){if(!li.querySelector('input,textarea,select,button')&&li.style.display!=='none')li.style.setProperty('display','none','important');
if(!li.dataset.kpWatch){li.dataset.kpWatch='1';new MutationObserver(function(){if(li.style.display!=='none')setTimeout(fix,0);}).observe(li,{attributes:true,attributeFilter:['style']});}}});
}
var kn=document.getElementById('kp-news');
if(kn)Array.prototype.forEach.call(kn.children,function(ch){if(ch.tagName!=='BUTTON'&&!ch.querySelector('button')&&ch.style.display!=='none'&&!ch.contains(nat))ch.style.setProperty('display','none','important');});
}
}catch(e){}finally{busy=false;}
}
fix();
var tq=0;new MutationObserver(function(){if(tq)return;tq=setTimeout(function(){tq=0;fix();},120);}).observe(document.body,{childList:true,subtree:true,characterData:true});
/* Phones: the fixed bottom bar (item count and Review) jumps around while the keyboard is open, so it is hidden while a box is being typed in. */
function bar(){var a=document.querySelector('a[href="#kp-summary"]');var el=a;while(el&&el!==document.body){if(getComputedStyle(el).position==='fixed')return el;el=el.parentElement;}return null;}
function typing(t){return t&&f.contains(t)&&(t.tagName==='TEXTAREA'||t.tagName==='SELECT'||(t.tagName==='INPUT'&&!/checkbox|radio|submit|button|hidden/.test(t.type)));}
document.addEventListener('focusin',function(e){if(!typing(e.target))return;var b=bar();if(b){b.dataset.kpHid='1';b.style.setProperty('visibility','hidden','important');}});
document.addEventListener('focusout',function(){setTimeout(function(){if(typing(document.activeElement))return;var b=bar();if(b&&b.dataset.kpHid){b.style.removeProperty('visibility');delete b.dataset.kpHid;}},150);});
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',start);}else{start();}
})();

/* Country code picker for the phone number (Levi, 24 Dec 2026: "all phone numbers should be country code like gan yisroel").
   Every ChabadOne form with an Area Code box (meat order, Kosher Products, Seder RSVP and any new form; not camp or Friday, which have their own list): the Area Code box is replaced on screen by a
   country code list like the Gan Yisroel form (Italy +39 first choice). The chosen code (for example +39) is written into
   the form's own Area Code field, so it is sent with the order. Remove this block to roll back. */
(function(){
var CC="Afghanistan +93|Åland Islands +358|Albania +355|Algeria +213|American Samoa +1|Andorra +376|Angola +244|Anguilla +1|Antigua & Barbuda +1|Argentina +54|Armenia +374|Aruba +297|Ascension Island +247|Australia +61|Austria +43|Azerbaijan +994|Bahamas +1|Bahrain +973|Bangladesh +880|Barbados +1|Belarus +375|Belgium +32|Belize +501|Benin +229|Bermuda +1|Bhutan +975|Bolivia +591|Bosnia & Herzegovina +387|Botswana +267|Brazil +55|British Indian Ocean Territory +246|British Virgin Islands +1|Brunei +673|Bulgaria +359|Burkina Faso +226|Burundi +257|Cambodia +855|Cameroon +237|Canada +1|Cape Verde +238|Caribbean Netherlands +599|Cayman Islands +1|Central African Republic +236|Chad +235|Chile +56|China +86|Christmas Island +61|Cocos (Keeling) Islands +61|Colombia +57|Comoros +269|Congo - Brazzaville +242|Congo - Kinshasa +243|Cook Islands +682|Costa Rica +506|Côte d’Ivoire +225|Croatia +385|Cuba +53|Curaçao +599|Cyprus +357|Czechia +420|Denmark +45|Djibouti +253|Dominica +1|Dominican Republic +1|Ecuador +593|Egypt +20|El Salvador +503|Equatorial Guinea +240|Eritrea +291|Estonia +372|Eswatini +268|Ethiopia +251|Falkland Islands +500|Faroe Islands +298|Fiji +679|Finland +358|France +33|French Guiana +594|French Polynesia +689|Gabon +241|Gambia +220|Georgia +995|Germany +49|Ghana +233|Gibraltar +350|Greece +30|Greenland +299|Grenada +1|Guadeloupe +590|Guam +1|Guatemala +502|Guernsey +44|Guinea +224|Guinea-Bissau +245|Guyana +592|Haiti +509|Honduras +504|Hong Kong SAR China +852|Hungary +36|Iceland +354|India +91|Indonesia +62|Iran +98|Iraq +964|Ireland +353|Isle of Man +44|Israel +972|Italy +39|Jamaica +1|Japan +81|Jersey +44|Jordan +962|Kazakhstan +7|Kenya +254|Kiribati +686|Kosovo +383|Kuwait +965|Kyrgyzstan +996|Laos +856|Latvia +371|Lebanon +961|Lesotho +266|Liberia +231|Libya +218|Liechtenstein +423|Lithuania +370|Luxembourg +352|Macao SAR China +853|Madagascar +261|Malawi +265|Malaysia +60|Maldives +960|Mali +223|Malta +356|Marshall Islands +692|Martinique +596|Mauritania +222|Mauritius +230|Mayotte +262|Mexico +52|Micronesia +691|Moldova +373|Monaco +377|Mongolia +976|Montenegro +382|Montserrat +1|Morocco +212|Mozambique +258|Myanmar (Burma) +95|Namibia +264|Nauru +674|Nepal +977|Netherlands +31|New Caledonia +687|New Zealand +64|Nicaragua +505|Niger +227|Nigeria +234|Niue +683|Norfolk Island +672|North Korea +850|North Macedonia +389|Northern Mariana Islands +1|Norway +47|Oman +968|Pakistan +92|Palau +680|Palestinian Territories +970|Panama +507|Papua New Guinea +675|Paraguay +595|Peru +51|Philippines +63|Poland +48|Portugal +351|Puerto Rico +1|Qatar +974|Réunion +262|Romania +40|Russia +7|Rwanda +250|Samoa +685|San Marino +378|São Tomé & Príncipe +239|Saudi Arabia +966|Senegal +221|Serbia +381|Seychelles +248|Sierra Leone +232|Singapore +65|Sint Maarten +1|Slovakia +421|Slovenia +386|Solomon Islands +677|Somalia +252|South Africa +27|South Korea +82|South Sudan +211|Spain +34|Sri Lanka +94|St. Barthélemy +590|St. Helena +290|St. Kitts & Nevis +1|St. Lucia +1|St. Martin +590|St. Pierre & Miquelon +508|St. Vincent & Grenadines +1|Sudan +249|Suriname +597|Svalbard & Jan Mayen +47|Sweden +46|Switzerland +41|Syria +963|Taiwan +886|Tajikistan +992|Tanzania +255|Thailand +66|Timor-Leste +670|Togo +228|Tokelau +690|Tonga +676|Trinidad & Tobago +1|Tristan da Cunha +290|Tunisia +216|Türkiye +90|Turkmenistan +993|Turks & Caicos Islands +1|Tuvalu +688|U.S. Virgin Islands +1|Uganda +256|Ukraine +380|United Arab Emirates +971|United Kingdom +44|United States +1|Uruguay +598|Uzbekistan +998|Vanuatu +678|Vatican City +39|Venezuela +58|Vietnam +84|Wallis & Futuna +681|Western Sahara +212|Yemen +967|Zambia +260|Zimbabwe +263".split('|');
var tries=0;
function forms(){var r=[];document.querySelectorAll('form.userform-form').forEach(function(x){if(x.id==='7741737'||x.id==='7418288'||x.hasAttribute('data-cb-form'))return;if(x.querySelector('input[id$="_area"]')&&!x.querySelector('input[id$="_country"]'))r.push(x);});return r;}
function sub(el,txt){var c=el.closest('.form-sub-label-container')||el.parentElement;if(!c)return;var l=c.querySelector('label.form-sub-label,.form-sub-label');if(l&&l.textContent!==txt)l.textContent=txt;}
function fit(f){
var a=f.querySelector('input[id$="_area"]');if(!a)return false;
var s=f.querySelector('select.cb-cc');
if(!s){
s=document.createElement('select');s.className='form-dropdown cb-cc';s.setAttribute('aria-label','Country code');
CC.forEach(function(t){var o=document.createElement('option');o.textContent=t;o.value=t.slice(t.lastIndexOf('+'));if(t==='Italy +39')o.selected=true;s.appendChild(o);});
var cur=(a.value||'').replace(/\s/g,'');
if(cur){var want=cur.charAt(0)==='+'?cur:'+'+cur;for(var i=0;i<s.options.length;i++){if(s.options[i].value===want){s.selectedIndex=i;break;}}}
a.parentNode.insertBefore(s,a);
s.addEventListener('change',function(){a.value=s.value;a.dispatchEvent(new Event('input',{bubbles:true}));a.dispatchEvent(new Event('change',{bubbles:true}));});
}
a.value=s.value;
a.style.setProperty('display','none','important');a.tabIndex=-1;
sub(a,'Country code');
var p=f.querySelector('input[id$="_phone"]');if(p){sub(p,'Mobile number');p.setAttribute('inputmode','tel');
/* Phone autofill (Levi, 24 Dec: Android filled only the last digits, the area code went into the hidden Area Code box):
   the visible box asks for the whole number, the list for the country code, the hidden box for nothing. A number that
   arrives with +39 / 0039 in front sets the list and keeps the rest in the box. */
p.setAttribute('autocomplete','tel-national');p.removeAttribute('maxlength');s.setAttribute('autocomplete','tel-country-code');a.setAttribute('autocomplete','off');
if(!p.dataset.cbTel){p.dataset.cbTel='1';var split=function(){var v=(p.value||'').trim(),m=v.match(/^(?:\+|00)\s*(\d+)(.*)$/);if(!m)return;var d=(m[1]+m[2]).replace(/\D/g,'');for(var n=3;n>0;n--){var c='+'+d.slice(0,n),idx=-1;for(var i=0;i<s.options.length;i++){if(s.options[i].value===c){if(idx<0||s.options[i].textContent==='Italy +39'||s.options[i].textContent==='United States +1')idx=i;}}if(idx>-1){s.selectedIndex=idx;a.value=c;p.value=d.slice(n);return;}}};p.addEventListener('input',split);p.addEventListener('change',split);p.addEventListener('blur',split);}}
return true;
}
function run(){var fs=forms(),ok=false;fs.forEach(function(f){if(fit(f))ok=true;});if(!ok&&++tries<60)setTimeout(run,500);}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',run);}else{run();}
})();

/* Friday Night Dinner (form 7418288), Levi 24 Dec 2026 ("Yes, make it live"): the "Your partnership is more than a donation..."
   text sits right above "Co-Sponsor Opportunities" instead of below the choices. Only moves the existing block on screen;
   the form itself is not changed. Remove this block to roll back. */
(function(){
var tries=0;
function li(f,txt){var r=null;f.querySelectorAll('li').forEach(function(x){if(!r&&x.textContent.indexOf(txt)>-1&&!x.querySelector('li'))r=x;});return r;}
function fix(){
var f=document.getElementById('7418288');if(!f||f.tagName!=='FORM')return false;
var p=li(f,'Your partnership is more than a donation'),s=li(f,'Co-Sponsor Opportunities');
if(!p||!s)return false;
if(p===s||p.contains(s)||s.contains(p))return true;
if(p.nextElementSibling!==s&&p.parentNode===s.parentNode)s.parentNode.insertBefore(p,s);
return true;
}
function run(){if(!fix()&&++tries<60)setTimeout(run,500);}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',run);}else{run();}
})();

/* Header jump on phones (Levi, 24 Dec 2026: "As I'm scrolling down the page starts jumping"). The site theme pins the
   top bar (#header gets the class "on-scroll", which makes it position:fixed) once you scroll on a phone. A fixed bar
   no longer takes up room, so the whole page slid up by the bar's height, and back down when the class went away.
   While the bar is pinned, the same room is kept at the top of the page, so nothing moves. Remove this block to roll back. */
(function(){
var tries=0;
function run(){
var h=document.getElementById('header');
if(!h){if(++tries<40)setTimeout(run,250);return;}
var last=0,on=false;
function sync(){
var pinned=h.classList.contains('on-scroll')&&getComputedStyle(h).position==='fixed';
if(!pinned){last=h.offsetHeight||last;}
if(pinned&&!on){on=true;document.body.style.setProperty('padding-top',(last||h.offsetHeight)+'px','important');}
else if(!pinned&&on){on=false;document.body.style.removeProperty('padding-top');}
}
last=h.offsetHeight;sync();
new MutationObserver(sync).observe(h,{attributes:true,attributeFilter:['class','style']});
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',run);}else{run();}
})();
