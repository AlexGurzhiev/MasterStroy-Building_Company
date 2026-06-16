// ======================== ЧАТ-КОНСУЛЬТАНТ ========================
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
    chatButton.addEventListener('click', function(e) {
        e.stopPropagation();
        if (chatModal) {
            chatModal.style.display = 'block';
            chatModal.classList.add('show');
        }
    });
    
    // Закрытие чата
    if (chatClose) {
        chatClose.addEventListener('click', function() {
            if (chatModal) {
                chatModal.style.display = 'none';
                chatModal.classList.remove('show');
            }
        });
    }
    
    // Закрытие при клике вне
    document.addEventListener('click', function(e) {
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
    
    // Обновляем ссылки на элементы
    chatInput = document.getElementById('chatInput');
    chatSend = document.getElementById('chatSend');
    
    // Обработчик кнопки отправки
    if (chatSend) {
        const newSend = chatSend.cloneNode(true);
        chatSend.parentNode.replaceChild(newSend, chatSend);
        chatSend = newSend;
        
        chatSend.addEventListener('click', function(e) {
            e.preventDefault();
            sendMessage();
        });
    }
    
    // Обработчик поля ввода
    if (chatInput) {
        const newInput = chatInput.cloneNode(true);
        chatInput.parentNode.replaceChild(newInput, chatInput);
        chatInput = newInput;
        
        chatInput.addEventListener('keypress', function(e) {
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
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);
            
            newBtn.addEventListener('click', function(e) {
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