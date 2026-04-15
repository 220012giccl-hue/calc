/**
 * Pro Calculator Logic
 * Handles mode switching, UI interactions, and API communication.
 */

const display = document.getElementById('display');
const sidebar = document.getElementById('sidebar');
const appContainer = document.getElementById('app-container');
const calcCard = document.getElementById('calc-card');
const menuTrigger = document.getElementById('menu-trigger');

/**
 * Toggle the retractable sidebar
 */
function toggleSidebar() {
    sidebar.classList.toggle('active');
    appContainer.classList.toggle('pushed');
    menuTrigger.classList.toggle('active');
}

/**
 * Switch between Standard and Scientific modes
 * @param {string} mode - 'standard' or 'scientific'
 */
function switchMode(mode) {
    const stdBtn = document.getElementById('mode-std');
    const sciBtn = document.getElementById('mode-sci');

    if (mode === 'scientific') {
        calcCard.classList.add('scientific');
        sciBtn.classList.add('active');
        stdBtn.classList.remove('active');
    } else {
        calcCard.classList.remove('scientific');
        stdBtn.classList.add('active');
        sciBtn.classList.remove('active');
    }
    
    // Always close sidebar after selection
    toggleSidebar();
}

/**
 * Append value to the display
 * @param {string} val 
 */
function append(val) {
    if (display.value === 'Error') display.value = '';
    
    // Prevent multiple leading zeros
    if (display.value === '0' && !isNaN(val)) {
        display.value = val;
    } else {
        display.value += val;
    }
    
    // Auto-scroll to the right
    display.scrollLeft = display.scrollWidth;
}

/**
 * Clear the display
 */
function clr() {
    display.value = '';
}

/**
 * Send the expression to the backend for calculation
 */
async function solve() {
    const expression = display.value;
    if (!expression) return;

    // Visual feedback
    display.style.opacity = '0.5';

    try {
        const response = await fetch('/calculate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ expression: expression })
        });
        
        if (!response.ok) throw new Error('Backend error');
        
        const data = await response.json();
        display.value = data.result;
    } catch (error) {
        console.error('Calculation Error:', error);
        display.value = 'Error';
    } finally {
        display.style.opacity = '1';
    }
}

/**
 * Keyboard shortcuts
 */
document.addEventListener('keydown', (e) => {
    // Number keys
    if (!isNaN(e.key)) append(e.key);
    
    // Operators
    if (['+', '-', '*', '/', '(', ')', '^'].includes(e.key)) append(e.key);
    
    // Actions
    if (e.key === 'Enter') {
        e.preventDefault();
        solve();
    }
    if (e.key === 'Escape') clr();
    if (e.key === 'Backspace') {
        display.value = display.value.slice(0, -1);
    }
});
