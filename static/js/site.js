(function(){
  var b=document.querySelector('.theme-toggle'); if(!b) return;
  b.addEventListener('click',function(){
    var d=document.documentElement, t=d.dataset.theme==='dark'?'light':'dark';
    d.dataset.theme=t; try{localStorage.setItem('theme',t);}catch(e){}
  });
})();
