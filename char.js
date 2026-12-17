// Карта аватаров
const AVATARS = {
  "player":  "img/ava1.png",
  "player2": "img/ava2.png",
  "player3": "img/ava3.png"
};
// Если картинки ещё не скачал в папку img — поставь вместо img/ava1.png
// свои ссылки с HLTV, заработает и так.

// Клик по аватару: сохранить и вернуться в игру
document.querySelectorAll('.avaopt').forEach(el => {
  el.addEventListener('click', () => {
    localStorage.setItem('userAva', el.dataset.ava);
    window.location.href = 'index.html'; // ← это и было потеряно
  });
});

// Подстановка аватара на всех страницах
const avaKey = localStorage.getItem('userAva');
const avaUrl = AVATARS[avaKey];

document.querySelectorAll('.profile-avatar img, #user-avatar').forEach(img => {
  if (avaUrl) img.src = avaUrl;
});
