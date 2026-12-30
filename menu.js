(function(){
  var b=document.getElementById('menu-btn'),m=document.getElementById('menu'),h=document.documentElement;
  function set(open){
    h.classList.toggle('menu-open',open);
    b.setAttribute('aria-expanded',open);
    b.setAttribute('aria-label',open?'Close menu':'Open menu');
  }
  b.addEventListener('click',function(){set(!h.classList.contains('menu-open'))});
  m.addEventListener('click',function(e){if(e.target.tagName==='A')set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('menu-open')){set(false);b.focus()}});
})();
(function(){
  var header=document.querySelector('header.site');
  function update(){header.classList.toggle('scrolled',window.scrollY>10)}
  window.addEventListener('scroll',update,{passive:true});
  update();
})();
