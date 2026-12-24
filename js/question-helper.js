/* Question helper: chat bubble with fixed questions and answers approved by Rabbi Levi Braun (Dec 2026).
   No AI, no outside service. Loaded on every page by js/meal-order.js (which the ChabadOne Custom Footer Code loads).
   To change a question or answer, edit the QA list below. To remove the helper, delete the question-helper line in js/meal-order.js. */
(function(){
  if (window.__cbQH) return; window.__cbQH = true;
  var B = 'https://www.chabadbologna.com';
  var QA = [
    {q:'When is Friday night dinner?', a:'Kabbalat Shabbat is at 19:00 and dinner is at 19:30 at the Chabad House. Please reserve by Tuesday night.', l:[['Reserve Friday dinner', B+'/templates/articlecco_cdo/aid/7418288/jewish/Friday-Night-Dinner.htm']]},
    {q:'Where are Shabbat morning services?', a:'Usually at the historic Synagogue of Bologna, Via Mario Finzi 2. Shacharit is at 09:15 and lunch is at 12:00.', l:[['Shabbat info', B+'/templates/articlecco_cdo/aid/7459103/jewish/Shabbat-Info.htm']]},
    {q:'Is there a minyan?', a:'We don\u2019t have a regular minyan, including on Shabbat. Feel free to reach out on WhatsApp.', l:[['WhatsApp us', 'https://wa.me/393498347528']]},
    {q:'When does Shabbat start?', a:'Candle lighting and other times for Bologna are on our Zmanim page.', l:[['See times', B+'/calendar/zmanim_cdo/aid/143790/jewish/Zmanim-Halachic-Times.htm']]},
    {q:'Where is Chabad of Bologna?', a:'In the Cirenaica neighborhood, about a 10 minute walk from Porta San Vitale.', l:[['Neighborhood map', 'https://maps.app.goo.gl/uakN2onifroC4yFQ6?g_st=ac']]},
    {q:'Can I visit the Chabad House?', a:'We\u2019d love to meet you! Send us a message before you come, so we can make sure we\u2019re here and share our exact location.', l:[['WhatsApp us', 'https://wa.me/393498347528']]},
    {q:'Can I order kosher meals?', a:'You can order weekday meals for pickup at Chabad at 19:00. Please order at least 3 days ahead, and we\u2019ll confirm your order on WhatsApp. The Shabbat package isn\u2019t available right now.', l:[['Kosher meals', B+'/templates/articlecco_cdo/aid/7429470/jewish/Kosher-Meals.htm']]},
    {q:'Can I buy kosher products?', a:'Choose your items on the Kosher Products page and send the order. We\u2019ll confirm prices, availability and a pickup time. You don\u2019t pay online, and you pick up your order at Chabad.', l:[['Kosher products', B+'/templates/articlecco_cdo/aid/7783678/jewish/Kosher-Products.htm']]},
    {q:'Are there kosher restaurants in Bologna?', a:'There are no kosher restaurants in Bologna. You can order kosher meals and kosher products from us. Please order meals at least 3 days ahead.', l:[['Kosher meals', B+'/templates/articlecco_cdo/aid/7429470/jewish/Kosher-Meals.htm'], ['Kosher products', B+'/templates/articlecco_cdo/aid/7783678/jewish/Kosher-Products.htm']]},
    {q:'Is there a mikvah?', a:'Yes, by appointment. Please contact Mrs. Menucha Braun at least three days ahead.', l:[['Arrange', 'https://wa.me/393803958911']]},
    {q:'Where can I stay?', a:'We suggest areas within walking distance.', l:[['Plan your stay', B+'/templates/articlecco_cdo/aid/7430156/jewish/Accommodations-in-Bologna.htm']]},
    {q:'How do I contact you?', a:'Send us a WhatsApp message, or contact us online.', l:[['WhatsApp us', 'https://wa.me/393498347528'], ['contact us', B+'/tools/feedback.asp']]}
  ];
  var css = ''
  + '#cbqh,#cbqh *{box-sizing:border-box}'
  + '#cbqh{position:fixed;right:16px;bottom:16px;z-index:2147483000;font-family:inherit;color:#1f2a44}'
  + '#cbqh .qh-row{display:flex;align-items:center;gap:10px}'
  + '#cbqh .qh-open{display:flex;align-items:center;background:none;border:0;padding:0;cursor:pointer}'
  + '#cbqh .qh-tagwrap{display:flex;align-items:center;background:#fffdf9;border:1px solid #ceb3a6;border-radius:999px;box-shadow:0 2px 6px rgba(31,42,68,.12)}'
  + '#cbqh .qh-tagx{background:none;border:0;color:#6e6464;font-size:18px;line-height:1;padding:6px 4px 6px 10px;cursor:pointer}'
  + '#cbqh.qh-notag .qh-tagwrap{display:none}'
  + '#cbqh .qh-tag{background:none;border:0;padding:8px 14px 8px 4px;color:#83293d;font-weight:700;font-size:14px;line-height:1.2;cursor:pointer;font-family:inherit}'
  + '#cbqh .qh-dot{width:56px;height:56px;border-radius:50%;background:#83293d;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(31,42,68,.28)}'
  + '#cbqh .qh-dot svg{width:28px;height:28px}'
  + '#cbqh .qh-open:hover .qh-dot,#cbqh .qh-open:focus-visible .qh-dot{background:#6a2030}'
  + '#cbqh .qh-panel{display:none;position:fixed;right:16px;bottom:84px;width:380px;max-width:calc(100vw - 24px);max-height:calc(100vh - 110px);max-height:calc(100dvh - 110px);background:#fffdf9;border-radius:18px;box-shadow:0 10px 30px rgba(31,42,68,.3);overflow:hidden;flex-direction:column}'
  + '#cbqh.qh-on .qh-panel{display:flex}'
  + '#cbqh.qh-on .qh-tagwrap{display:none}'
  + '#cbqh .qh-head{background:#83293d;color:#fff;padding:14px 48px 12px 18px;border-bottom:3px solid #e89a52;position:relative}'
  + '#cbqh .qh-title{font-family:"Playfair Display",Georgia,serif;font-weight:700;font-size:20px;line-height:1.2;margin:0;color:#fff}'
  + '#cbqh .qh-sub{font-size:13px;margin:4px 0 0;color:#f0dcd7}'
  + '#cbqh .qh-x{position:absolute;right:8px;top:8px;width:36px;height:36px;border:0;background:none;color:#fff;font-size:26px;line-height:1;cursor:pointer}'
  + '#cbqh .qh-list{overflow-y:auto;padding:12px 14px;flex:1 1 auto}'
  + '#cbqh .qh-q{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;text-align:left;background:#fffdf9;border:1px solid #ceb3a6;border-radius:12px;padding:11px 14px;margin:0 0 8px;font:inherit;font-size:15px;color:#1f2a44;cursor:pointer}'
  + '#cbqh .qh-q:after{content:"+";color:#83293d;font-weight:700;font-size:18px}'
  + '#cbqh .qh-q[aria-expanded="true"]{background:#fcf1f1;border:2px solid #83293d;color:#83293d;font-weight:700}'
  + '#cbqh .qh-q[aria-expanded="true"]:after{content:"\\2013"}'
  + '#cbqh .qh-a{display:none;background:#f8f3ec;border-radius:12px;padding:12px 14px;margin:0 0 10px;font-size:15px;line-height:1.5}'
  + '#cbqh .qh-a.qh-show{display:block}'
  + '#cbqh .qh-a p{margin:0 0 10px;color:#1f2a44}'
  + '#cbqh .qh-btn{display:inline-block;background:#83293d;color:#fff!important;text-decoration:none!important;border-radius:999px;padding:8px 16px;font-weight:700;font-size:14px;margin:0 6px 4px 0}'
  + '#cbqh .qh-btn:hover{background:#6a2030}'
  + '#cbqh .qh-foot{display:flex;justify-content:space-between;align-items:center;gap:8px;border-top:1px solid #ceb3a6;padding:10px 14px}'
  + '#cbqh .qh-foot span{color:#6e6464;font-size:14px}'
  + '#cbqh .qh-wa{border:2px solid #83293d;color:#83293d!important;text-decoration:none!important;border-radius:999px;padding:6px 12px;font-weight:700;font-size:13px;white-space:nowrap}'
  + '@media (max-width:600px){#cbqh .qh-panel{right:10px;left:10px;width:auto;max-width:none;bottom:80px;max-height:calc(100vh - 140px);max-height:calc(100dvh - 100px)}#cbqh .qh-head{padding:10px 44px 8px 14px}#cbqh .qh-title{font-size:18px}#cbqh .qh-tag{font-size:13px;padding:7px 12px 7px 2px}}'
  + '@media print{#cbqh{display:none}}';
  function el(t,c,txt){var e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e;}
  function build(){
    if (document.getElementById('cbqh')) return;
    var st=el('style');st.textContent=css;document.head.appendChild(st);
    var root=el('div');root.id='cbqh';
    var panel=el('div','qh-panel');panel.id='cbqh-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Common questions');
    var head=el('div','qh-head');head.appendChild(el('p','qh-title','Common questions'));head.appendChild(el('p','qh-sub','Tap a question to see the answer'));
    var x=el('button','qh-x','\u00d7');x.type='button';x.setAttribute('aria-label','Close');head.appendChild(x);
    var list=el('div','qh-list');
    QA.forEach(function(it,i){
      var q=el('button','qh-q',it.q);q.type='button';q.setAttribute('aria-expanded','false');q.setAttribute('aria-controls','cbqh-a'+i);
      var a=el('div','qh-a');a.id='cbqh-a'+i;a.appendChild(el('p',null,it.a));
      it.l.forEach(function(L){var b=el('a','qh-btn',L[0]+' \u2192');b.href=L[1];if(!/chabadbologna\.com/.test(L[1])){b.target='_blank';b.rel='noopener';}a.appendChild(b);});
      q.addEventListener('click',function(){
        var open=q.getAttribute('aria-expanded')==='true';
        list.querySelectorAll('.qh-q').forEach(function(o){o.setAttribute('aria-expanded','false');});
        list.querySelectorAll('.qh-a').forEach(function(o){o.classList.remove('qh-show');});
        if(!open){q.setAttribute('aria-expanded','true');a.classList.add('qh-show');}
      });
      list.appendChild(q);list.appendChild(a);
    });
    var foot=el('div','qh-foot');foot.appendChild(el('span',null,'can\u2019t find your answer?'));
    var wa=el('a','qh-wa','Message us on WhatsApp');wa.href='https://wa.me/393498347528';wa.target='_blank';wa.rel='noopener';foot.appendChild(wa);
    panel.appendChild(head);panel.appendChild(list);panel.appendChild(foot);
    var open=el('button','qh-open');open.type='button';open.setAttribute('aria-controls','cbqh-panel');open.setAttribute('aria-expanded','false');open.setAttribute('aria-label','Questions? Ask here');
    var tw=el('div','qh-tagwrap');var tx=el('button','qh-tagx','\u00d7');tx.type='button';tx.setAttribute('aria-label','Hide this label');
    var tg=el('button','qh-tag','Questions? Ask here');tg.type='button';tw.appendChild(tx);tw.appendChild(tg);
    try{if(localStorage.getItem('cbqhNoTag')==='1')root.classList.add('qh-notag');}catch(e){}
    var dot=el('span','qh-dot');dot.innerHTML='<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M4 6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H11l-6 5v-5a3 3 0 0 1-1-2z" fill="#fff"/><text x="14" y="15.5" text-anchor="middle" font-size="12" font-weight="700" font-family="Arial,sans-serif" fill="#83293d">?</text></svg>';
    open.appendChild(dot);
    function toggle(on){root.classList.toggle('qh-on',on);open.setAttribute('aria-expanded',on?'true':'false');}
    open.addEventListener('click',function(){toggle(!root.classList.contains('qh-on'));});
    x.addEventListener('click',function(){toggle(false);});
    tg.addEventListener('click',function(){toggle(true);});
    tx.addEventListener('click',function(){root.classList.add('qh-notag');try{localStorage.setItem('cbqhNoTag','1');}catch(e){}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')toggle(false);});
    var row=el('div','qh-row');row.appendChild(tw);row.appendChild(open);
    root.appendChild(panel);root.appendChild(row);document.body.appendChild(root);
    /* Lift above a bar fixed to the bottom of the screen (e.g. Kosher Products Review bar). PREVIEW ONLY while "qhpreview" is in the address. */
    var LIFT=/qhpreview/i.test(location.href);
    function barHeight(){
      var vh=window.innerHeight,h=0,xs=[window.innerWidth*0.3,window.innerWidth*0.6,window.innerWidth-40];
      xs.forEach(function(x){
        var st=document.elementsFromPoint?document.elementsFromPoint(x,vh-3):[];
        for(var i=0;i<st.length;i++){
          var e=st[i];if(root.contains(e))continue;
          for(var n=e;n&&n!==document.body&&n!==document.documentElement;n=n.parentElement){
            var cs=getComputedStyle(n);
            if(cs.position==='fixed'||cs.position==='sticky'){var r=n.getBoundingClientRect();if(r.bottom>=vh-4&&r.width>window.innerWidth*0.5&&r.height<vh*0.4)h=Math.max(h,vh-r.top);break;}
          }
        }
      });
      return Math.round(h);
    }
    var lastH=-1;
    function lift(){
      if(!LIFT)return;var h=barHeight();if(h===lastH)return;lastH=h;
      root.style.bottom=(16+h)+'px';
      var pb=(window.innerWidth<=600?80:84)+h;panel.style.bottom=pb+'px';
      panel.style.maxHeight='calc(100vh - '+(pb+20)+'px)';
    }
    if(LIFT){lift();setInterval(lift,1500);window.addEventListener('resize',lift);window.addEventListener('scroll',function(){setTimeout(lift,150);},{passive:true});}
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',build); else build();
})();
