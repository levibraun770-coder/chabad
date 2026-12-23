/* Kosher Products request (new unlinked form page): product cards with - and +, Your selection box and bottom bar.
   Same look as js/kosher-meat.js. No prices: the visitor sends a request; payment and pickup are arranged afterwards.
   Runs only on a form that holds the note paragraph with class kp-note and a text box labelled "Products and quantities".
   The chosen items are written into that text box, so the native ChabadOne form sends them. Without this script the
   text box simply shows and people type their order. Draft 23 Dec 2026, not live until Levi approves. */
var KP_LIST=[
['Frozen & Refrigerated',['Pita, package of 5','Bagels, package of 6','Butter','Yogurt','Cream cheese','Salami']],
['Meat & Poultry',['Chicken breast, 1 kg','Pargiot, 1 kg','Ground meat, 1 kg','Brisket','Beef shin','Chuck tender','Goulash meat','Whole chicken']],
['Snacks & Sweets',['Assorted snacks, package of 5','Bamba','Bissli','Sour sticks','Lollipop','Torino chocolate',"Schmerling's chocolate"]],
['Pantry Products',['Croutons','Milk','Crackers','Pickles','Tuna can','Salmon in oil','Matzo meal','Coconut cream','Rice vinegar','Noodles','Vanilla pudding','Dark chocolate chips']],
['Wine & Grape Juice',['Cantina Cabernet','Saviano Merlot','Saviano Cabernet','Joyvin','Corona Rosé','Bartenura cans','Grape juice','Kedem Concord grape juice']]
];
var KP_MAX=20;
var KP_X='form.kp-form.kp-a.kp-b.kp-c.kp-d.kp-e';
var KP_CSS=[
'{--kp-w:#81293e;--kp-w2:#5b0017;--kp-o:#f28c28;--kp-l:#dfd0c0;--kp-p:#fffdf9;font-family:Muli,Arial,sans-serif}',
' .kp-note{background:#fff8ef;border-left:4px solid var(--kp-o);border-radius:10px;padding:14px 16px;margin:6px 0;font-size:15px;line-height:1.55}',
' .kp-h{margin:22px 0 8px;color:var(--kp-w);font:700 23px/1.2 Georgia,serif}',
' li.kp-hide{display:none!important}',
' .kp-cards{list-style:none;margin:0;padding:0}',
' .kp-card{display:flex;align-items:center;gap:12px;background:var(--kp-p);border:1px solid var(--kp-l);border-radius:14px;padding:11px 12px 11px 16px;margin:0 0 8px}',
' .kp-card.on{border-color:var(--kp-o);box-shadow:0 0 0 2px rgba(242,140,40,.25)}',
' .kp-n{flex:1;min-width:0}',
' .kp-n b{display:block;font-size:17px;color:#2e2526}',
' .kp-n small{display:block;color:#706568;font-size:14px}',
' .kp-n small:empty{display:none}',
' .kp-s{display:flex;align-items:center;gap:6px}',
' .kp-s button{width:44px;height:44px;border-radius:12px;border:1px solid var(--kp-l);background:#f7f4ef;color:var(--kp-w);font:700 22px/1 Arial,sans-serif;cursor:pointer;padding:0}',
' .kp-s button.kp-p{background:var(--kp-w);color:#fff;border-color:var(--kp-w)}',
' .kp-s button[disabled]{opacity:.35;cursor:default}',
' .kp-s output{width:34px;text-align:center;font-weight:700;font-size:16px;color:#2e2526}',
' .kp-sel{background:#fff;border:1px solid var(--kp-l);border-radius:15px;padding:18px;margin:8px 0 14px}',
' .kp-sel.kp-err{border-color:#b3261e;box-shadow:0 0 0 2px rgba(179,38,30,.15)}',
' .kp-sel ul{list-style:none;margin:0;padding:0}',
' .kp-sel li{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px dashed var(--kp-l);font-size:15px}',
' .kp-sel li.kp-e{color:#706568}',
' .kp-sel .kp-msg{margin:10px 0 0;color:#b3261e;font-weight:700;font-size:15px}',
' .kp-sel .kp-msg:empty{display:none}',
' .kp-sel .kp-t{margin:10px 0 0;color:#706568;font-size:14px;line-height:1.5}',
' .kp-bar{position:fixed;left:0;right:0;bottom:0;z-index:999;background:var(--kp-w2);color:#fff;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px;box-shadow:0 -6px 20px rgba(0,0,0,.15)}',
' .kp-bar small{display:block;color:#f6e9ec;font-size:13px}',
' .kp-bar strong{font:700 19px Georgia,serif}',
' .kp-bar a{background:var(--kp-o);color:#351c0c!important;text-decoration:none!important;font-weight:700;border-radius:10px;padding:11px 16px}'
].map(function(r){return KP_X+r;}).join('\n');
(function(){
function run(){
var me=document.querySelector('.kp-note');if(!me){return;}
var form=me.closest('form');if(!form||form.classList.contains('kp-form')){return;}
var box=null,row=null;
[].slice.call(form.querySelectorAll('li')).forEach(function(li){
if(row){return;}var lab=li.querySelector('label');var ta=li.querySelector('textarea');
if(lab&&ta&&/^\s*Products and quantities/i.test(lab.textContent)){row=li;box=ta;}
});
if(!row){return;}
form.classList.add('kp-form','kp-a','kp-b','kp-c','kp-d','kp-e');
var st=document.createElement('style');st.textContent=KP_CSS;document.head.appendChild(st);
row.classList.add('kp-hide');
var items=[];
var wrap=document.createElement('li');wrap.className='kp-wrap';wrap.style.listStyle='none';
KP_LIST.forEach(function(g){
var h=document.createElement('div');h.className='kp-h';h.textContent=g[0];wrap.appendChild(h);
var ul=document.createElement('div');ul.className='kp-cards';wrap.appendChild(ul);
g[1].forEach(function(full){
var k=full.indexOf(', ');
var it={full:full,name:k>0?full.slice(0,k):full,size:k>0?full.slice(k+2):'',q:0};
var card=document.createElement('div');card.className='kp-card';
card.innerHTML='<div class="kp-n"><b></b><small></small></div><div class="kp-s"><button type="button">−</button><output>0</output><button type="button" class="kp-p">+</button></div>';
card.querySelector('b').textContent=it.name;card.querySelector('small').textContent=it.size;
var bs=card.querySelectorAll('button');
bs[0].setAttribute('aria-label','Less '+full);bs[1].setAttribute('aria-label','More '+full);
bs[0].addEventListener('click',function(){set(it,it.q-1);});
bs[1].addEventListener('click',function(){set(it,it.q+1);});
it.card=card;ul.appendChild(card);items.push(it);
});
});
var sh=document.createElement('div');sh.className='kp-h';sh.textContent='Your selection';wrap.appendChild(sh);
var sel=document.createElement('div');sel.className='kp-sel';
sel.innerHTML='<ul></ul><p class="kp-msg"></p><p class="kp-t">No payment now. We will contact you to confirm prices, payment and a pickup time.</p>';
wrap.appendChild(sel);
row.parentNode.insertBefore(wrap,row);
var bar=document.createElement('div');bar.className='kp-bar';
bar.innerHTML='<div><small>Your request</small><strong>No products yet</strong></div><a href="#">Review</a>';
form.appendChild(bar);
bar.querySelector('a').addEventListener('click',function(e){e.preventDefault();e.stopPropagation();go(sh);},true);
function go(el){var y=el.getBoundingClientRect().top+window.pageYOffset-80;window.scrollTo({top:y,behavior:'smooth'});}
function set(it,n){if(n>KP_MAX){n=KP_MAX;}if(0>n){n=0;}it.q=n;draw();}
function draw(){
var lines=[],count=0;
var ul=sel.querySelector('ul');ul.innerHTML='';
items.forEach(function(it){
it.card.classList.toggle('on',it.q>0);
it.card.querySelector('output').textContent=it.q;
var bs=it.card.querySelectorAll('button');bs[0].disabled=!(it.q>0);bs[1].disabled=!(KP_MAX>it.q);
if(it.q>0){count+=it.q;lines.push(it.q+' x '+it.full);
var li=document.createElement('li');var a=document.createElement('span');a.textContent=it.full;var b=document.createElement('span');b.textContent=it.q;li.appendChild(a);li.appendChild(b);ul.appendChild(li);}
});
if(!lines.length){var e=document.createElement('li');e.className='kp-e';e.textContent='No products chosen yet.';ul.appendChild(e);}
else{sel.classList.remove('kp-err');sel.querySelector('.kp-msg').textContent='';}
box.value=lines.join('\n');
bar.querySelector('strong').textContent=lines.length?lines.length+(lines.length>1?' products':' product')+' · '+count+(count>1?' items':' item'):'No products yet';
}
function check(e){
if(items.some(function(it){return it.q>0;})){return;}
e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation){e.stopImmediatePropagation();}
sel.classList.add('kp-err');sel.querySelector('.kp-msg').textContent='Please choose at least one product with the + button.';go(sh);
}
form.addEventListener('submit',check,true);
var btn=form.querySelector('button[type=submit],input[type=submit]');if(btn){btn.addEventListener('click',check,true);}
draw();
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',run);}else{run();}
})();
