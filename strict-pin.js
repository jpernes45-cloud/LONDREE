(function(){
  function hasPin(){
    try{
      var raw = localStorage.getItem('londree_pin');
      if(!raw) return false;
      var p = JSON.parse(raw);
      return p && typeof p.lat === 'number' && typeof p.lng === 'number';
    }catch(e){ return false; }
  }
  function showMsg(msg){
    try{ if (typeof toast === 'function') toast(msg); else alert(msg); }
    catch(e){ alert(msg); }
  }
  function handler(e){
    if(!hasPin()){
      e.preventDefault(); e.stopImmediatePropagation();
      var pinArea = document.getElementById('pinArea');
      if(pinArea && pinArea.classList && typeof pinArea.classList.remove === 'function'){
        pinArea.classList.remove('hidden');
      }
      showMsg('Please set your pin location before logging in.');
      return false;
    }
  }
  function attach(){
    var btn = document.getElementById('loginBtn');
    if(btn){ btn.addEventListener('click', handler, true); }
    var form = document.querySelector('#login form');
    if(form){ form.addEventListener('submit', handler, true); }
  }
  if(document.readyState === 'loading'){ document.addEventListener('DOMContentLoaded', attach); }
  else { attach(); }
})();