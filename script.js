// --- 1. СМАРТ СУММА ---
function calculateSmartSum() {
    let val = document.getElementById('sumInput').value;
    let parts = val.split(" ");
    let numbers = [];
    parts.forEach(p => {
        let n = parseFloat(p);
        if (!isNaN(n)) numbers.push(n);
    });
    let sum = numbers.reduce((a, b) => a + b, 0);
    let avg = numbers.length ? sum / numbers.length : 0;
    document.getElementById('sumResult').innerText = `Сумма: ${sum} | Кол-во: ${numbers.length} | Среднее: ${avg.toFixed(2)}`;
}

// --- 3. RLE СЖАТИЕ ---
function compressRLE() {
    let str = document.getElementById('rleInput').value;
    let result = "";
    let count = 1;
    for (let i = 0; i < str.length; i++) {
        if (str[i] === str[i + 1]) {
            count++;
        } else {
            result += str[i] + (count > 0 ? count : "");
            count = 1;
        }
    }
    document.getElementById('rleResult').innerText = "Результат: " + result;
}

// --- 5. ПАРОЛЬ ---
function generatePass() {
    let len = document.getElementById('passLen').value;
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%";
    let password = "";
    for (let i = 0; i < len; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    let strength = len > 12 ? "Сильный" : (len > 7 ? "Нормальный" : "Слабый");
    document.getElementById('passResult').innerText = `Пароль: ${password} (${strength})`;
}

// --- 7. ТАЙМЕР ---
let timer;
function startTimeCountdown() {
    clearInterval(timer);
    let parts = document.getElementById('timeInput').value.split(':');
    let totalSeconds = (parseInt(parts[0]) * 3600) + (parseInt(parts[1]) * 60);
    if (totalSeconds <= 0) return alert("Введите время!");

    updateDisplay(totalSeconds);
    timer = setInterval(() => {
        totalSeconds--;
        updateDisplay(totalSeconds);
        if (totalSeconds === 300) alert('Осталось 5 минут');
        if (totalSeconds <= 0) { clearInterval(timer); alert("Время вышло!"); }
    }, 1000);
}
function updateDisplay(s) {
    let h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    document.getElementById('display').innerText = [h, m, sec].map(v => String(v).padStart(2, '0')).join(':');
}
function stopTimer() { clearInterval(timer); }
function resetTimer() { clearInterval(timer); document.getElementById('display').innerText = "00:00:00"; }

// --- 8. ПОИСК ---
function searchText() {
    let query = document.getElementById('searchInput').value;
    let area = document.getElementById('searchArea');
    if (!query) { area.innerHTML = area.innerText; return; }
    let re = new RegExp(`(${query})`, "gi");
    area.innerHTML = area.innerText.replace(re, '<mark>$1</mark>');
}

// --- 9. КАЛЬКУЛЯТОР ---
function addToScreen(v) { document.getElementById('screen').value += v; }
function clearScreen() { document.getElementById('screen').value = ''; }
function calculate() {
    const s = document.getElementById('screen');
    try { s.value = Function('"use strict";return (' + s.value + ')')(); } 
    catch { s.value = "Ошибка"; setTimeout(clearScreen, 1000); }
}

// --- 10. FIZZBUZZ В ИНТЕРФЕЙС ---
function runFizzBuzz() {
    let limit = document.getElementById('fbLimit').value;
    let res = [];
    for (let i = 1; i <= limit; i++) {
        let s = (i % 3 ? '' : 'Fizz') + (i % 5 ? '' : 'Buzz') + (i % 7 ? '' : 'Bazz');
        res.push(s || i);
    }
    document.getElementById('fbResult').innerText = res.join(', ');
}

// --- 10. ТАБЛИЦА (Inline Edit) ---
document.querySelectorAll('.grade').forEach(cell => {
    cell.ondblclick = function() {
        let old = this.innerText;
        this.innerHTML = `<input type="number" value="${old}" style="width:40px">`;
        let input = this.firstChild;
        input.focus();
        input.onblur = () => { this.innerText = input.value || 0; updateAvg(); };
        input.onkeydown = e => { if(e.key === 'Enter') input.blur(); };
    };
});
function updateAvg() {
    document.querySelectorAll('#gradesTable tr').forEach((row, i) => {
        if (i === 0) return;
        let gs = row.querySelectorAll('.grade'), sum = 0;
        gs.forEach(g => sum += parseFloat(g.innerText) || 0);
        row.querySelector('.avg').innerText = (sum / gs.length).toFixed(1);
    });
}
updateAvg();

// --- 11. DRAG & DROP ---
const dList = document.getElementById('dragList');
dList.addEventListener('dragstart', e => e.target.classList.add('dragging'));
dList.addEventListener('dragover', e => {
    e.preventDefault();
    const dragging = document.querySelector('.dragging');
    dList.appendChild(dragging);
});
dList.addEventListener('dragend', e => {
    e.target.classList.remove('dragging');
    localStorage.setItem('mySort', dList.innerHTML);
});

// --- 12. МОДАЛКА ---
let targetRow;
function confirmDelete(btn) {
    targetRow = btn.closest('tr');
    document.getElementById('deleteModal').style.display = 'block';
}
function closeModal() { document.getElementById('deleteModal').style.display = 'none'; }
document.getElementById('btnYes').onclick = () => { targetRow.remove(); closeModal(); };
window.onkeydown = e => { if(e.key === 'Escape') closeModal(); };