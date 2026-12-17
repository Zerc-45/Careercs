// Карта аватаров с URL-адресами
const AVATARS = {
    "player": "https://img-cdn.hltv.org/playerbodyshot/JFOeo3DP-Jj6p6KbhW7Je2.png?ixlib=java-2.1.0&s=37509b0d6fb01ac0131147e15fafeb4c",
    "player2": "https://img-cdn.hltv.org/playerbodyshot/x9Gb7sY1Z1RGubuce0h-be.png?ixlib=java-2.1.0&w=400&s=3f15a57f8de2fafdfc1f2eca97345797",
    "player3": "https://img-cdn.hltv.org/playerbodyshot/_s6UUQ4E92xw1uSWWCafsK.png?bg=3e4c54&h=800&ixlib=java-2.1.0&rect=121%2C4%2C467%2C467&w=800&s=1090c9b5f9659309bc2a00a5ae226dac"
};

// Обработчик выбора аватара
document.querySelectorAll('.avaopt').forEach(el => {
    el.addEventListener('click', () => {
        // Сохраняем выбранный ключ аватара
        localStorage.setItem('userAva', el.dataset.ava);
        
        // Обновляем отображение во всех слотах
        updateAvatarDisplay();
    });
});

// Функция обновления отображения аватара
function updateAvatarDisplay() {
    const avaKey =
