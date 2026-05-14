document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('selectstart', e => e.preventDefault());
document.addEventListener('keydown', e => {
    if (e.ctrlKey && (e.key === 'c' || e.key === 'x' || e.key === 'u')) {
        e.preventDefault();
    }
});

let clickCount = 0;
let clickTimes = [];
let cpsInterval;

const counterEl = document.getElementById('counter');
const cpsEl = document.getElementById('cps');
const clickBtn = document.getElementById('click-btn');

function loadClicker() {
    const saved = localStorage.getItem('clickCount');
    clickCount = saved ? parseInt(saved) : 0;
    counterEl.textContent = clickCount;
}

function saveClicker() {
    localStorage.setItem('clickCount', clickCount);
}

function updateCPS() {
    const now = Date.now();
    clickTimes = clickTimes.filter(t => now - t < 1000);
    const cps = clickTimes.length;
    cpsEl.textContent = cps.toFixed(2);
}

clickBtn.addEventListener('click', () => {
    clickCount++;
    counterEl.textContent = clickCount;
    clickTimes.push(Date.now());
    saveClicker();
    updateCPS();
});

function resetClicker() {
    if (confirm('Сбросить счётчик?')) {
        clickCount = 0;
        clickTimes = [];
        counterEl.textContent = 0;
        cpsEl.textContent = '0.00';
        saveClicker();
    }
}

loadClicker();
cpsInterval = setInterval(updateCPS, 200);

let display = document.getElementById('display');
let currentInput = '';

function appendToDisplay(value) {
    currentInput += value;
    display.value = currentInput;
}

function clearDisplay() {
    currentInput = '';
    display.value = '';
}

function calculate() {
    if (!currentInput) return;
    
    try {
        let result = eval(currentInput.replace('×', '*').replace('÷', '/'));
        result = parseFloat(result.toFixed(8));
        currentInput = result.toString();
        display.value = result;
    } catch (e) {
        display.value = 'Ошибка';
        setTimeout(() => clearDisplay(), 1500);
    }
}

document.addEventListener('keydown', e => {
    if (e.key === 'Enter') calculate();
    if (e.key === 'Escape') clearDisplay();
    
    if ('0123456789.+-*/()'.includes(e.key)) {
        appendToDisplay(e.key === '*' ? '×' : e.key === '/' ? '÷' : e.key);
    }
});