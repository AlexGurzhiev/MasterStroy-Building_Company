// ======================== КАЛЬКУЛЯТОР СМЕТЫ ========================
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
        switch(objType) {
            case 'house': baseRate = 48000; break;
            case 'cottage': baseRate = 38000; break;
            case 'repair': baseRate = 15000; break;
            default: baseRate = 40000;
        }
        
        let total = baseRate * area;
        
        // Влияние фундамента
        let foundationAddPercent = 0;
        if(foundation === 'strip') foundationAddPercent = 0;
        else if(foundation === 'slab') foundationAddPercent = 0.12;
        else if(foundation === 'pile') foundationAddPercent = -0.05;
        
        total += total * foundationAddPercent;
        
        // Влияние отделки
        let finishMultiplier = 1;
        if(finishing === 'rough') finishMultiplier = 0.85;
        else if(finishing === 'standard') finishMultiplier = 1;
        else if(finishing === 'premium') finishMultiplier = 1.45;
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
        
        // Детализация
        let detailHtml = `<strong>📐 Детализация сметы:</strong><br>
        • Тип объекта: ${typeNames[objType]}<br>
        • Базовый расчёт: ${baseRate.toLocaleString()} ₽/м² × ${area} м² = ${(baseRate*area).toLocaleString()} ₽<br>
        • Фундамент: ${foundation === 'strip' ? 'лента (0%)' : foundation === 'slab' ? 'монолитная плита (+12%)' : 'свайный (-5%)'}<br>
        • Отделка: ${finishing === 'rough' ? 'черновая (-15%)' : finishing === 'standard' ? 'стандарт' : 'премиум (+45%)'}<br>
        • Промежуточный итог: ${Math.round(total).toLocaleString()} ₽<br>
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