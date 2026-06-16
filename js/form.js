// ======================== ФОРМА ОБРАТНОЙ СВЯЗИ ========================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    if (!contactForm) {
        console.log('Форма обратной связи не найдена');
        return;
    }

    console.log('Форма обратной связи инициализирована');

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('clientName')?.value.trim();
        const phone = document.getElementById('clientPhone')?.value.trim();

        if (!name || !phone) {
            if (formFeedback) {
                formFeedback.innerHTML = '<div class="error-msg">❌ Пожалуйста, заполните имя и телефон</div>';
            }
            return;
        }

        if (formFeedback) {
            formFeedback.innerHTML = '<div class="success-msg">✅ Спасибо! Наш менеджер свяжется с вами в ближайшее время.</div>';
        }

        contactForm.reset();

        setTimeout(() => {
            if (formFeedback) formFeedback.innerHTML = '';
        }, 4000);
    });
}