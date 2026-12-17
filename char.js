
// cs2 career — профиль игрока (localStorage)
(function(){
  try{
    var raw = localStorage.getItem('cs2profile');
    if(!raw) return;
    var p = JSON.parse(raw);
    if(!p) return;
    document.querySelectorAll('.js-nick').forEach(function(e){ e.textContent = p.nick || 'Игрок'; });
    document.querySelectorAll('.js-ava').forEach(function(e){ e.textContent = p.ava || '🎮'; });
    if(p.avatar2) document.querySelectorAll('.js-ava2').forEach(function(e){ e.textContent = p.avatar2 || ''; });
  }catch(e){}
})();
