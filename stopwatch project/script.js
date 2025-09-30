// Stopwatch variables
let time = 0; // Time in milliseconds
let running = false;
let interval = null;
let laps = [];

// DOM elements
const display = document.getElementById('display');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');
const lapBtn = document.getElementById('lap');
const lapsContainer = document.getElementById('laps');
const themeToggle = document.getElementById('theme-toggle');

// Format time to HH:MM:SS.mmm
function formatTime(ms) {
    const hours = Math.floor(ms / (1000 * 60 * 60));
    const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((ms % (1000 * 60)) / 1000);
    const milliseconds = ms % 1000;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(milliseconds).padStart(3, '0')}`;
}

// Update display
function updateDisplay() {
    display.textContent = formatTime(time);
}

// Start timer
startBtn.addEventListener('click', () => {
    if (!running) {
        running = true;
        interval = setInterval(() => {
            time += 10; // Update every 10ms for smoother milliseconds
            updateDisplay();
        }, 10);
    }
});

// Stop timer
stopBtn.addEventListener('click', () => {
    if (running) {
        running = false;
        clearInterval(interval);
    }
});

// Reset timer
resetBtn.addEventListener('click', () => {
    running = false;
    clearInterval(interval);
    time = 0;
    laps = [];
    updateDisplay();
    lapsContainer.innerHTML = '';
});

// Record lap
lapBtn.addEventListener('click', () => {
    if (running) {
        laps.push(formatTime(time));
        const lapElement = document.createElement('div');
        lapElement.classList.add('lap');
        lapElement.textContent = `Lap ${laps.length}: ${formatTime(time)}`;
        lapsContainer.appendChild(lapElement);
    }
});

// Theme toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
});

// Initialize display
updateDisplay();