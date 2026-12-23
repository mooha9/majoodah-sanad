(function(){
 var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
 var pages=$('[data-page]'),first=true,last='';
 function show(){
  var h=location.hash.slice(1).split('/');
  if(h[0]==='main')return;
  var page=pages.filter(function(p){return p.dataset.page===h[0]})[0]||pages[0],name=page.dataset.page;
  pages.forEach(function(p){p.hidden=p!==page});
  $('.tabs a').forEach(function(a){
   var on=a.hash==='#'+name;
   if(on){a.setAttribute('aria-current','page');var t=a.parentNode,d=a.getBoundingClientRect(),b=t.getBoundingClientRect();t.scrollLeft+=(d.left+d.width/2)-(b.left+b.width/2)}
   else a.removeAttribute('aria-current');
  });
  var subs=$('[data-sub]',page);
  if(subs.length){
   var cur=subs.filter(function(s){return s.dataset.sub===h[1]})[0]||subs[0];
   subs.forEach(function(s){s.hidden=s!==cur});
   $('.subs a',page).forEach(function(a){a.hash==='#'+name+'/'+cur.dataset.sub?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
  }
  if(!first&&last!==name){window.scrollTo({top:0,behavior:'instant'});var t=page.querySelector('h2');if(t)t.focus({preventScroll:true})}
  first=false;last=name;
 }
 window.addEventListener('hashchange',show);show();
 $('.cols button').forEach(function(b){
  function on(){$('.cols button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});document.querySelector('#s-docs-stats .say').textContent=b.dataset.say}
  b.addEventListener('click',on);b.addEventListener('mouseenter',on);b.addEventListener('focus',on);
 });
 var d=document.querySelector('dialog');
 $('.pic').forEach(function(b){b.addEventListener('click',function(){
  d.querySelector('img').src=b.dataset.full;d.querySelector('img').alt=d.querySelector('p').textContent=b.querySelector('span').textContent;d.showModal()})});
 d.addEventListener('click',function(e){if(e.target===d||e.target.tagName==='BUTTON')d.close()});
 window.addEventListener('beforeprint',function(){$('details').forEach(function(x){x.open=true})});
 var tw=document.querySelector('.tweet');
 if(tw){var dd=tw.closest('details'),go=function(){if(window.twttr||document.getElementById('twjs'))return;var sc=document.createElement('script');sc.id='twjs';sc.async=true;sc.src='https://platform.twitter.com/widgets.js';document.body.appendChild(sc)};dd?dd.addEventListener('toggle',function(){if(dd.open)go()}):go()}
})();
