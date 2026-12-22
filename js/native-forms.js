/* Native forms | v2 Gan Yisroel reference. Registers only explicitly verified forms.
   Never intercepts submissions, changes prices, touches card data or adds fields. */
(function(){
  'use strict';
  var forms=[
    {id:'7418288',key:'friday-dinner',rows:{id_38:'date',id_45:'choices',id_10:'number',id_46:'number',id_48:'number',id_37:'section',id_1:'name',id_3:'text',id_50:'phone-country',id_51:'phone-mobile',id_20:'name',id_21:'name',id_22:'name',id_16:'name',id_49:'name',id_28:'upload',id_47:'upload',id_4:'checkbox',id_2:'submit'},date:null}
  ];
  function dateTiles(form,select){
    if(!select || select.tagName!=='SELECT' || select.classList.contains('cb-date-enhanced')) return;
    var options=Array.from(select.options).filter(function(o){return o.value!=='';});
    if(!options.length) return;
    var grid=document.createElement('div');
    grid.className='cb-date-grid';
    grid.setAttribute('role','group');
    grid.setAttribute('aria-labelledby','label_38');
    var buttons=options.map(function(option){
      var b=document.createElement('button');
      b.type='button';
      b.className='cb-date';
      b.textContent=option.textContent.trim();
      b.addEventListener('click',function(){
        if(select.disabled || option.disabled) return;
        select.value=option.value;
        select.dispatchEvent(new Event('input',{bubbles:true}));
        select.dispatchEvent(new Event('change',{bubbles:true}));
        sync();
      });
      grid.appendChild(b);
      return b;
    });
    function sync(){
      buttons.forEach(function(b,i){
        b.disabled=select.disabled||options[i].disabled;
        b.setAttribute('aria-pressed',String(select.value===options[i].value));
      });
    }
    select.after(grid);
    select.classList.add('cb-date-enhanced');
    select.addEventListener('change',sync);
    select.addEventListener('input',sync);
    form.addEventListener('reset',function(){setTimeout(sync,0);});
    sync();
  }
  function init(){
    forms.forEach(function(config){
      var f=document.getElementById(config.id);
      if(!f || f.tagName!=='FORM') return;
      f.setAttribute('data-cb-form',config.key);
      Object.keys(config.rows).forEach(function(id){
        var row=f.querySelector('#'+id);
        if(row)row.setAttribute('data-cb-row',config.rows[id]);
      });
      if(config.date)dateTiles(f,f.querySelector('#'+config.date));
      var eventSelect=f.querySelector('#input_38');
      if(config.key==='friday-dinner' && eventSelect && eventSelect.tagName==='SELECT')eventSelect.classList.add('cb-event-date');
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
