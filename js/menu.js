// ======================== МОБИЛЬНОЕ МЕНЮ ========================
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');
    
    if (!mobileMenuBtn) {
        console.log('Мобильное меню не найдено');
        return;
    }
    
    console.log('Мобильное меню инициализировано');
    
    mobileMenuBtn.addEventListener('click', function() {
        if (navLinks) {
            navLinks.classList.toggle('show');
        }
    });
    
    // Закрытие при клике вне
    document.addEventListener('click', function(e) {
        if (navLinks && navLinks.classList.contains('show')) {
            if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                navLinks.classList.remove('show');
            }
        }
    });
}