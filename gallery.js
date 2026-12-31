// Shows every photo in the images/gallery folder of the GitHub repo.
// If GitHub can't be reached, the "Photos coming soon" note stays on screen.
(function(){
  var grid=document.querySelector('.gallery');
  var folder='images/gallery';
  fetch('https://api.github.com/repos/eliweitzman1/Alpenflow-Guiding/contents/'+folder)
    .then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
    .then(function(files){
      var photos=files.filter(function(f){return f.type==='file'&&/\.(jpe?g|png|webp|gif)$/i.test(f.name)})
        .sort(function(a,b){return a.name.localeCompare(b.name,undefined,{numeric:true})});
      if(!photos.length)return;
      grid.textContent='';
      photos.forEach(function(f,i){
        var url=folder+'/'+encodeURIComponent(f.name);
        var link=document.createElement('a'),img=document.createElement('img');
        link.href=url;
        img.src=url;
        img.alt='Alpenflow Guiding photo '+(i+1);
        img.loading='lazy';
        link.appendChild(img);
        grid.appendChild(link);
      });
    })
    .catch(function(){});
})();

// Enlarged view: arrows move between photos, clicking the black space closes it.
(function(){
  var grid=document.querySelector('.gallery'),root=document.documentElement,i=0,startX=null,opener=null;
  var box=document.createElement('div');
  box.className='lightbox';box.hidden=true;
  box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Enlarged photo');
  box.innerHTML='<button type="button" class="lb-prev" aria-label="Previous photo">&#8249;</button><img alt=""><button type="button" class="lb-next" aria-label="Next photo">&#8250;</button>';
  document.body.appendChild(box);
  var img=box.querySelector('img');
  function links(){return grid.querySelectorAll('a')}
  function show(n){
    var all=links();i=(n+all.length)%all.length;
    img.src=all[i].href;img.alt=all[i].querySelector('img').alt;
  }
  function open(n){
    opener=links()[n];show(n);box.hidden=false;root.style.overflow='hidden';
    var one=links().length<2;
    box.querySelector('.lb-prev').hidden=box.querySelector('.lb-next').hidden=one;
    box.querySelector(one?'img':'.lb-next').focus();
  }
  function close(){box.hidden=true;root.style.overflow='';if(opener)opener.focus()}
  grid.addEventListener('click',function(e){
    var a=e.target.closest('a');
    if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;
    e.preventDefault();
    open(Array.prototype.indexOf.call(links(),a));
  });
  box.addEventListener('click',function(e){
    if(e.target.closest('.lb-prev'))show(i-1);
    else if(e.target.closest('.lb-next'))show(i+1);
    else if(e.target!==img)close();
  });
  document.addEventListener('keydown',function(e){
    if(box.hidden)return;
    if(e.key==='Escape')close();
    if(e.key==='ArrowLeft')show(i-1);
    if(e.key==='ArrowRight')show(i+1);
  });
  box.addEventListener('touchstart',function(e){startX=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
  box.addEventListener('touchend',function(e){
    if(startX===null)return;
    var d=e.changedTouches[0].clientX-startX;startX=null;
    if(Math.abs(d)>50)show(d<0?i+1:i-1);
  });
})();
