/* Kosher Meat Order (chabadbologna.com/7779470): cut cards with - and +, selection box and total bar.
   Runs only on a form that holds the note block with class km-note. Native fields, prices and payment stay ChabadOne's.
   Added 23 Dec 2026, approved by Levi. */
var KM_CSS='form.km-form.km-a.km-b.km-c.km-d.km-e{--km-w:var(--bo-wine,#83293d);--km-w2:#702238;--km-o:#ed922f;--km-l:var(--bo-rule,#e8dbcc);--km-p:#fff;--km-i:var(--bo-ink,#212e43);--km-muted:var(--bo-muted,#434c59);--km-serif:var(--bo-serif,Georgia,serif);font-family:Muli,Arial,sans-serif}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-hero{position:relative;overflow:visible;background:transparent;color:var(--km-i);border:0;border-radius:0;padding:6px 2px 4px;margin:0 0 22px;box-shadow:none}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-hero:after{display:none;content:none}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-hero b{display:none}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-hero h2{margin:0;color:var(--km-i)!important;font:700 clamp(25px,2.4vw,29px)/1.2 var(--km-serif)!important;letter-spacing:-.45px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-hero p{margin:12px 0 0;color:var(--km-muted);font-size:clamp(16px,1.4vw,18px);line-height:1.55;max-width:74ch}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-pills{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-pills span{background:var(--bo-cream,#faf6ee);border:1px solid var(--km-l);color:var(--km-muted);border-radius:10px;padding:5px 10px;font-size:13px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-h{margin:22px 0 8px;color:var(--km-i);font:700 24px/1.2 var(--km-serif);letter-spacing:-.45px}\nform.km-form.km-a.km-b.km-c.km-d.km-e li.km-row{padding:0!important;margin:0 0 10px!important;list-style:none}\nform.km-form.km-a.km-b.km-c.km-d.km-e li.km-row>*:not(.km-card){display:none!important}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-card{display:flex;align-items:center;gap:12px;background:var(--km-p);border:1px solid var(--km-l);border-radius:20px;padding:14px 12px 14px 16px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-card.on{border-color:var(--km-o);box-shadow:0 0 0 2px rgba(242,140,40,.25)}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-n{flex:1;min-width:0}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-n b{display:block;font-size:17px;color:var(--km-i)}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-n small{color:var(--km-muted);font-size:14px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-s{display:flex;align-items:center;gap:6px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-s button{width:44px;height:44px;border-radius:12px;border:1px solid var(--km-l);background:var(--bo-cream,#faf6ee);color:var(--km-w);font:700 22px/1 Arial,sans-serif;cursor:pointer;padding:0}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-s button.km-p{background:var(--km-w);color:#fff;border-color:var(--km-w)}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-s button[disabled]{opacity:.35;cursor:default}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-s output{width:50px;text-align:center;font-weight:700;font-size:15px;color:var(--km-i)}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-sel{background:#fcf2e7;border:1px solid var(--km-l);border-radius:20px;padding:18px;margin:8px 0 14px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-sel ul{list-style:none;margin:0;padding:0}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-sel li{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px dashed var(--km-l);font-size:15px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-sel li.km-e{color:var(--km-muted)}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-t{display:flex;justify-content:space-between;align-items:baseline;margin-top:10px;font-weight:700}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-t strong{font:700 27px var(--km-serif);color:var(--km-w)}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-bar{position:fixed;left:0;right:0;bottom:0;z-index:999;background:#fff;color:var(--km-i);border-top:1px solid var(--km-l);display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px;box-shadow:0 -4px 16px rgba(33,46,67,.08)}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-bar small{display:block;color:var(--km-muted);font-size:13px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-bar strong{font:700 21px var(--km-serif);color:var(--km-w)}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-bar a{background:var(--km-w);color:#fff!important;text-decoration:none!important;font-weight:600;border-radius:11px;padding:13px 17px}\nform.km-form.km-a.km-b.km-c.km-d.km-e .km-note{background:#fcf2e7;border-left:4px solid var(--km-o);border-radius:12px;padding:14px 16px;margin:6px 0;font-size:15px;line-height:1.55}';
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
box.querySelector('strong').textContent=money(tot);bar.querySelector('strong').textContent=money(tot);
bar.querySelector('small').textContent=items.length?items.length+(items.length>1?' items':' item')+(kg?' · '+kg+' kg':''):'No cuts selected';
}
draw();
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',run);}else{run();}
})();

/* Kosher Products request page (chabadbologna.com/7783678 only: the form whose heading is "Choose your products"). Added 24 Dec 2026, asked by Levi:
   bottom bar counts items, no print icon, news checkbox and Submit look like the Friday Dinner page,
   and the spam-trap field, the second news checkbox and the repeated pickup paragraph stay hidden (fields stay in the form).
   Wording stays as Levi approved ("confirm prices and availability"). Lives here because this file already loads
   on every page from the ChabadOne footer. Remove this block to roll back. */
(function(){
var tries=0;
function start(){
var f=null;
if(document.body){document.querySelectorAll('form').forEach(function(x){if(f)return;var h=x.querySelector('h2');if(h&&h.textContent.trim()==='Choose your products'&&x.textContent.indexOf('Prices confirmed by Chabad')>-1)f=x;});}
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
f.querySelectorAll('li').forEach(function(li){if(li.style.display==='none')return;var t=li.textContent;if(t.indexOf('Should be Empty')>-1&&!li.querySelector('button'))li.style.setProperty('display','none','important');else if(t.indexOf('receive news')>-1&&!li.querySelector('#kp-news')&&!li.querySelector('button')&&li.querySelector('input[type=checkbox]'))li.style.setProperty('display','none','important');});
f.querySelectorAll('p,div').forEach(function(el){if(el.style.display==='none'||el.querySelector('div,ul,li,button'))return;var t=el.textContent;if(t.indexOf('Orders must be collected')>-1&&t.length<300)el.style.setProperty('display','none','important');});
f.querySelectorAll('button[type=submit],input[type=submit]').forEach(function(b){
if(b.tagName==='BUTTON'){if(b.textContent.trim()==='SUBMIT')b.textContent='Submit';}else if(b.value==='SUBMIT'){b.value='Submit';}
b.style.setProperty('text-transform','none','important');});
var kn=document.getElementById('kp-news');
if(kn&&!document.getElementById('kp4-cb')){
var nat=nativeBox(),old=kn.querySelector('input[type=checkbox]');
Array.prototype.forEach.call(kn.children,function(ch){if(!ch.querySelector('button')&&ch.tagName!=='BUTTON')ch.style.setProperty('display','none','important');});
kn.style.setProperty('background','none','important');kn.style.setProperty('border','0','important');kn.style.setProperty('padding','0','important');kn.style.setProperty('text-align','left','important');
var l=document.createElement('label');
l.style.cssText='display:flex!important;align-items:center!important;gap:8px!important;margin:14px 0!important;padding:0!important;cursor:pointer;font-size:15px;color:var(--bo-ink,#212e43);text-align:left!important';
var i=document.createElement('input');i.type='checkbox';i.id='kp4-cb';
i.checked=nat?nat.checked:(old?old.checked:true);
i.style.cssText='position:static!important;margin:0!important;width:16px;height:16px;accent-color:var(--bo-wine,#83293d);flex:0 0 auto';
var s=document.createElement('span');s.textContent='I would like to receive news and updates by email';
s.style.cssText='position:static!important;transform:none!important;margin:0!important';
l.appendChild(i);l.appendChild(s);kn.insertBefore(l,kn.firstChild);
var sync=function(){var nb=nativeBox();if(nb)nb.checked=i.checked;var ob=kn.querySelector('input[type=checkbox]:not(#kp4-cb)');if(ob&&ob.checked!==i.checked){ob.checked=i.checked;}};
i.addEventListener('change',sync);sync();
}
}catch(e){}finally{busy=false;}
}
fix();
new MutationObserver(function(){setTimeout(fix,0);}).observe(document.body,{childList:true,subtree:true,characterData:true});
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',start);}else{start();}
})();
