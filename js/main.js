// ======================== ГЛАВНЫЙ ФАЙЛ - ОБЪЕДИНЯЕТ ВСЕ МОДУЛИ ========================

// Ждем полной загрузки страницы
document.addEventListener('DOMContentLoaded', function () {
    console.log('Сайт загружен, инициализация всех модулей...');

    // Инициализация калькулятора
    if (typeof initCalculator === 'function') {
        initCalculator();
    }

    // Инициализация чата
    if (typeof initChat === 'function') {
        initChat();
    }

    // Инициализация мобильного меню
    if (typeof initMobileMenu === 'function') {
        initMobileMenu();
    }

    // Инициализация формы обратной связи
    if (typeof initContactForm === 'function') {
        initContactForm();
    }

    console.log('Все модули успешно загружены!');
});