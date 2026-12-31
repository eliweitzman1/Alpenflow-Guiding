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
