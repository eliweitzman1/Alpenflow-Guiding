// Sends the contact form without leaving the site and shows a thank-you message.
(function(){
  var form=document.querySelector('.contact-form'),status=document.querySelector('.form-status'),button=form.querySelector('button');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    button.disabled=true;button.textContent='Sending…';status.textContent='';
    fetch(form.action,{method:'POST',headers:{Accept:'application/json'},body:new FormData(form)})
      .then(function(r){return r.json()})
      .then(function(d){
        if(!d.success)throw new Error();
        form.reset();
        status.textContent='Thanks! Your message is on its way. We’ll be in touch soon.';
      })
      .catch(function(){status.textContent='Sorry, your message didn’t send. Please try again or email us directly.'})
      .then(function(){button.disabled=false;button.textContent='Send message'});
  });
})();
