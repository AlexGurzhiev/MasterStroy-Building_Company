
















// БЭКАП ВСЕХ СКРИПТОВ В ЕДИНОМ ФАЙЛЕ //
// НЕ ИСПОЛЬЗУЕТСЯ //





















// ======================== ОБЩИЙ СКРИПТ ДЛЯ ВСЕГО САЙТА ========================

// Ждем полной загрузки страницы
document.addEventListener('DOMContentLoaded', function () {
    console.log('Сайт загружен, инициализация всех модулей...');

    // ======================== 1. КАЛЬКУЛЯТОР СМЕТЫ ========================
    initCalculator();

    // ======================== 2. ЧАТ-КОНСУЛЬТАНТ ========================
    initChat();

    // ======================== 3. МОБИЛЬНОЕ МЕНЮ ========================
    initMobileMenu();

    // ======================== 4. ФОРМА ОБРАТНОЙ СВЯЗИ ========================
    initContactForm();
});

// ======================== ФУНКЦИЯ КАЛЬКУЛЯТОРА ========================
function initCalculator() {
    // Получаем элементы калькулятора
    const objectType = document.getElementById('objectType');
    const areaInput = document.getElementById('area');
    const foundationSelect = document.getElementById('foundation');
    const finishingSelect = document.getElementById('finishing');
    const optRoof = document.getElementById('opt_roof');
    const optHeating = document.getElementById('opt_heating');
    const optLandscape = document.getElementById('opt_landscape');
    const calcBtn = document.getElementById('calcBtn');
    const totalSpan = document.getElementById('totalAmount');
    const detailDiv = document.getElementById('detailInfo');

    // Если калькулятора нет на странице - выходим
    if (!calcBtn) {
        console.log('Калькулятор не найден на этой странице');
        return;
    }

    console.log('Калькулятор найден, инициализация...');

    // Функция расчета сметы
    function calcEstimate() {
        let area = parseFloat(areaInput.value);
        if (isNaN(area) || area <= 0) area = 50;
        const objType = objectType.value;
        const foundation = foundationSelect.value;
        const finishing = finishingSelect.value;

        // Базовая ставка за м2
        let baseRate = 0;
        switch (objType) {
            case 'house': baseRate = 48000; break;
            case 'cottage': baseRate = 38000; break;
            case 'repair': baseRate = 15000; break;
            default: baseRate = 40000;
        }

        let total = baseRate * area;

        // Влияние фундамента
        let foundationAddPercent = 0;
        if (foundation === 'strip') foundationAddPercent = 0;
        else if (foundation === 'slab') foundationAddPercent = 0.12;
        else if (foundation === 'pile') foundationAddPercent = -0.05;

        total += total * foundationAddPercent;

        // Влияние отделки
        let finishMultiplier = 1;
        if (finishing === 'rough') finishMultiplier = 0.85;
        else if (finishing === 'standard') finishMultiplier = 1;
        else if (finishing === 'premium') finishMultiplier = 1.45;
        total = total * finishMultiplier;

        // Дополнительные опции
        let roofCost = optRoof && optRoof.checked ? area * 250 : 0;
        let heatingCost = optHeating && optHeating.checked ? area * 1800 : 0;
        let landscapeCost = optLandscape && optLandscape.checked ? 120000 : 0;

        let optionsTotal = roofCost + heatingCost + landscapeCost;
        let finalTotal = total + optionsTotal;
        finalTotal = Math.round(finalTotal);

        // Названия типов объектов
        const typeNames = {
            house: 'Жилой дом',
            cottage: 'Таунхаус/дача',
            repair: 'Капитальный ремонт'
        };

        // Фундамент текстом
        let foundationText = '';
        if (foundation === 'strip') foundationText = 'лента (0%)';
        else if (foundation === 'slab') foundationText = 'монолитная плита (+12%)';
        else foundationText = 'свайный (-5%)';

        // Отделка текстом
        let finishingText = '';
        if (finishing === 'rough') finishingText = 'черновая (-15%)';
        else if (finishing === 'standard') finishingText = 'стандарт';
        else finishingText = 'премиум (+45%)';

        // Детализация
        let detailHtml = `<strong>📐 Детализация сметы:</strong><br>
        • Тип объекта: ${typeNames[objType]}<br>
        • Базовый расчёт: ${baseRate.toLocaleString()} ₽/м² × ${area} м² = ${(baseRate * area).toLocaleString()} ₽<br>
        • Фундамент: ${foundationText} → ${Math.round(baseRate * area * foundationAddPercent).toLocaleString()} ₽<br>
        • Отделка: ${finishingText}<br>
        • Промежуточный итог: ${Math.round(total).toLocaleString()} ₽<br>
        • Дополнительные опции:<br>
        ${optRoof && optRoof.checked ? `  - Кровля: +${roofCost.toLocaleString()} ₽<br>` : ''}
        ${optHeating && optHeating.checked ? `  - Отопление: +${heatingCost.toLocaleString()} ₽<br>` : ''}
        ${optLandscape && optLandscape.checked ? `  - Ландшафтный дизайн: +${landscapeCost.toLocaleString()} ₽<br>` : ''}
        <strong style="font-size: 1.1rem;">✅ ИТОГО: ${finalTotal.toLocaleString()} ₽</strong>`;

        if (totalSpan) totalSpan.innerText = finalTotal.toLocaleString() + " ₽";
        if (detailDiv) detailDiv.innerHTML = detailHtml;

        console.log('Смета рассчитана:', finalTotal.toLocaleString(), '₽');
    }

    // Назначаем обработчики
    calcBtn.addEventListener('click', calcEstimate);

    // Автообновление при изменении параметров
    const elements = [objectType, areaInput, foundationSelect, finishingSelect, optRoof, optHeating, optLandscape];
    elements.forEach(el => {
        if (el) {
            const eventType = el.type === 'number' ? 'input' : 'change';
            el.addEventListener(eventType, calcEstimate);
        }
    });

    // Первый расчет
    calcEstimate();
    console.log('Калькулятор готов');
}

// ======================== ФУНКЦИЯ ЧАТА ========================
function initChat() {
    // Получаем элементы чата
    const chatButton = document.getElementById('chatButton');
    const chatModal = document.getElementById('chatModal');
    const chatClose = document.getElementById('chatClose');
    let chatInput = document.getElementById('chatInput');
    let chatSend = document.getElementById('chatSend');
    const chatMessages = document.getElementById('chatMessages');

    // Если чата нет на странице - выходим
    if (!chatButton) {
        console.log('Чат не найден на этой странице');
        return;
    }

    console.log('Чат найден, инициализация...');

    // Открытие чата
    chatButton.addEventListener('click', function (e) {
        e.stopPropagation();
        if (chatModal) {
            chatModal.style.display = 'block';
            chatModal.classList.add('show');
        }
    });

    // Закрытие чата
    if (chatClose) {
        chatClose.addEventListener('click', function () {
            if (chatModal) {
                chatModal.style.display = 'none';
                chatModal.classList.remove('show');
            }
        });
    }

    // Закрытие при клике вне
    document.addEventListener('click', function (e) {
        if (chatModal && chatModal.style.display === 'block') {
            if (!chatModal.contains(e.target) && !chatButton.contains(e.target)) {
                chatModal.style.display = 'none';
                chatModal.classList.remove('show');
            }
        }
    });

    // Функция добавления сообщения
    function addMessage(text, type) {
        if (!chatMessages) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;

        if (type === 'received') {
            messageDiv.innerHTML = `
                <div class="message-avatar">🤖</div>
                <div class="message-bubble">${text}</div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="message-avatar"></div>
                <div class="message-bubble">${text}</div>
            `;
        }

        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Функция ответа консультанта
    function getConsultantResponse(message) {
        const msg = message.toLowerCase();

        if (msg.includes('дом') || msg.includes('коттедж') || msg.includes('построить дом')) {
            return "Отличный выбор! 🏠 Мы строим дома под ключ. У нас есть проекты от 100 до 350 м². Какой бюджет вы рассматриваете?";
        }
        else if (msg.includes('ремонт') || msg.includes('отделка')) {
            return "🔨 Ремонт - наша специализация! Стоимость от 12 000 ₽/м². Хотите записаться на бесплатный замер?";
        }
        else if (msg.includes('цена') || msg.includes('стоимость') || msg.includes('рассчитать')) {
            return "💰 Стоимость зависит от площади и материалов. Можем сделать индивидуальный расчёт сметы за 24 часа!";
        }
        else if (msg.includes('проект') || msg.includes('заказать проект')) {
            return "📐 У нас есть более 50 готовых проектов домов. Посмотрите примеры в разделе 'Наши проекты'!";
        }
        else if (msg.includes('срок') || msg.includes('долго')) {
            return "⏱️ Строительство дома 150 м² занимает 6-8 месяцев. Ремонт квартиры - 1-2 месяца.";
        }
        else if (msg.includes('гарантия')) {
            return "✅ Мы даём гарантию 10 лет на все виды работ!";
        }
        else {
            return "Спасибо за обращение! 👍 Наш специалист свяжется с вами. Чем ещё могу помочь?";
        }
    }

    // Функция отправки сообщения
    function sendMessage(messageText) {
        let message = messageText;

        if (!message && chatInput) {
            message = chatInput.value.trim();
        }

        if (!message) return;

        // Добавляем сообщение пользователя
        addMessage(message, 'sent');

        // Очищаем поле ввода
        if (chatInput && !messageText) {
            chatInput.value = '';
        }

        // Показываем "печатает"
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message received';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-bubble">Консультант печатает<span class="typing-dots">...</span></div>
        `;
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Ответ через секунду
        setTimeout(() => {
            const indicator = document.getElementById('typingIndicator');
            if (indicator) indicator.remove();

            const response = getConsultantResponse(message);
            addMessage(response, 'received');
        }, 1000);
    }

    // Обновляем ссылки на элементы (на случай, если они были пересозданы)
    chatInput = document.getElementById('chatInput');
    chatSend = document.getElementById('chatSend');

    // Обработчик кнопки отправки
    if (chatSend) {
        // Удаляем старые обработчики
        const newSend = chatSend.cloneNode(true);
        chatSend.parentNode.replaceChild(newSend, chatSend);
        chatSend = newSend;

        chatSend.addEventListener('click', function (e) {
            e.preventDefault();
            sendMessage();
        });
    }

    // Обработчик поля ввода
    if (chatInput) {
        const newInput = chatInput.cloneNode(true);
        chatInput.parentNode.replaceChild(newInput, chatInput);
        chatInput = newInput;

        chatInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                sendMessage();
            }
        });
    }

    // Быстрые кнопки
    function setupQuickButtons() {
        const quickBtns = document.querySelectorAll('.quick-btn');

        quickBtns.forEach(btn => {
            // Удаляем старые обработчики
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);

            newBtn.addEventListener('click', function (e) {
                e.preventDefault();
                const question = this.getAttribute('data-question');
                if (question) {
                    sendMessage(question);
                }
            });
        });
    }

    setupQuickButtons();
    console.log('Чат готов к работе');
}

// ======================== ФУНКЦИЯ МОБИЛЬНОГО МЕНЮ ========================
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');

    if (!mobileMenuBtn) {
        console.log('Мобильное меню не найдено');
        return;
    }

    console.log('Мобильное меню инициализировано');

    mobileMenuBtn.addEventListener('click', function () {
        if (navLinks) {
            navLinks.classList.toggle('show');
        }
    });

    // Закрытие при клике вне
    document.addEventListener('click', function (e) {
        if (navLinks && navLinks.classList.contains('show')) {
            if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                navLinks.classList.remove('show');
            }
        }
    });
}

// ======================== ФУНКЦИЯ ФОРМЫ ОБРАТНОЙ СВЯЗИ ========================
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