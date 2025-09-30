// Anniversary Lock JavaScript - Self-contained version

// Configuration
const CORRECT_PIN = "1009"; // Change this to your anniversary date (MMDD format)
let currentPin = "";
let attempts = 0;
const maxAttempts = 3;

// DOM Elements
let pinInputs, hintElement, lockScreen, successScreen, memoriesPage, loveLetterPage, bouquetPage;

// Immediately define all global functions
window.enterNumber = function(number) {
    console.log('Entering number:', number, 'Current PIN length:', currentPin.length);
    
    if (currentPin.length < 4) {
        currentPin += number;
        updatePinDisplay();
        
        if (currentPin.length === 4) {
            setTimeout(checkPin, 500);
        }
    }
};

window.clearPins = function() {
    currentPin = "";
    updatePinDisplay();
    if (hintElement) {
        hintElement.style.color = "#e91e63";
    }
    console.log('PIN cleared');
};

window.resetLock = function() {
    currentPin = "";
    attempts = 0;
    updatePinDisplay();
    showHint();
    if (successScreen) successScreen.classList.add('hidden');
    if (memoriesPage) memoriesPage.classList.add('hidden');
    if (loveLetterPage) loveLetterPage.classList.add('hidden');
    if (bouquetPage) bouquetPage.classList.add('hidden');
    if (lockScreen) lockScreen.classList.remove('hidden');
    enableKeypad();
};

window.showMemoriesPage = function() {
    if (successScreen) successScreen.classList.add('hidden');
    if (memoriesPage) memoriesPage.classList.remove('hidden');
};

window.hideMemoriesPage = function() {
    if (memoriesPage) memoriesPage.classList.add('hidden');
    if (successScreen) successScreen.classList.remove('hidden');
};

window.showLoveLetter = function() {
    if (successScreen) successScreen.classList.add('hidden');
    if (loveLetterPage) loveLetterPage.classList.remove('hidden');
    animateLetterContent();
};

window.hideLoveLetter = function() {
    if (loveLetterPage) loveLetterPage.classList.add('hidden');
    if (successScreen) successScreen.classList.remove('hidden');
};

window.showBouquet = function() {
    if (successScreen) successScreen.classList.add('hidden');
    if (bouquetPage) bouquetPage.classList.remove('hidden');
    startPetalAnimation();
};

window.hideBouquet = function() {
    if (bouquetPage) bouquetPage.classList.add('hidden');
    if (successScreen) successScreen.classList.remove('hidden');
};

// Also create regular function declarations for compatibility
function enterNumber(number) {
    window.enterNumber(number);
}

function clearPins() {
    window.clearPins();
}

function resetLock() {
    window.resetLock();
}

function showMemoriesPage() {
    window.showMemoriesPage();
}

function hideMemoriesPage() {
    window.hideMemoriesPage();
}

function showLoveLetter() {
    window.showLoveLetter();
}

function hideLoveLetter() {
    window.hideLoveLetter();
}

function showBouquet() {
    window.showBouquet();
}

function hideBouquet() {
    window.hideBouquet();
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('Anniversary Lock loaded!');
    
    // Initialize DOM elements
    pinInputs = document.querySelectorAll('.pin-input');
    hintElement = document.getElementById('hint');
    lockScreen = document.getElementById('lockScreen');
    successScreen = document.getElementById('successScreen');
    memoriesPage = document.getElementById('memoriesPage');
    loveLetterPage = document.getElementById('loveLetterPage');
    bouquetPage = document.getElementById('bouquetPage');
    
    console.log('DOM elements found:', {
        pinInputs: pinInputs.length,
        hintElement: !!hintElement,
        lockScreen: !!lockScreen,
        successScreen: !!successScreen
    });
    
    showHint();
    createFloatingHearts();
    createFloatingPetals();
    
    // Test that functions are available
    console.log('Functions available:', {
        enterNumber: typeof window.enterNumber,
        clearPins: typeof window.clearPins
    });
});

// Show hint based on attempts
function showHint() {
    const hints = [
        "💝 Enter the month and date (MMDD)",
        "💕 Think about our special beginning...",
        "💖 The day our love story started..."
    ];
    
    if (hintElement) {
        if (attempts < hints.length) {
            hintElement.textContent = hints[attempts];
        } else {
            hintElement.textContent = "💔 Too many attempts. Try again later.";
        }
    }
}

// Update PIN display
function updatePinDisplay() {
    if (!pinInputs) return;
    
    pinInputs.forEach((input, index) => {
        if (index < currentPin.length) {
            input.value = '●';
            input.classList.add('filled');
        } else {
            input.value = '';
            input.classList.remove('filled');
        }
    });
    
    console.log('PIN display updated, current PIN:', currentPin);
}

// Check if PIN is correct
function checkPin() {
    console.log('Checking PIN:', currentPin, 'vs', CORRECT_PIN);
    
    if (currentPin === CORRECT_PIN) {
        // Correct PIN - show success screen
        if (lockScreen) lockScreen.classList.add('hidden');
        if (successScreen) successScreen.classList.remove('hidden');
        startHeartAnimation();
        console.log('PIN correct! Showing success screen');
    } else {
        // Incorrect PIN
        attempts++;
        currentPin = "";
        updatePinDisplay();
        
        if (attempts >= maxAttempts) {
            if (hintElement) {
                hintElement.textContent = "💔 Too many attempts. Please wait...";
                hintElement.style.color = "#ff6b6b";
            }
            disableKeypad();
            setTimeout(enableKeypad, 30000); // 30 seconds timeout
        } else {
            if (hintElement) {
                hintElement.textContent = `💔 Incorrect. ${maxAttempts - attempts} attempts remaining.`;
                hintElement.style.color = "#ff6b6b";
            }
            setTimeout(() => {
                showHint();
            }, 2000);
        }
        console.log('PIN incorrect, attempts:', attempts);
    }
}

// Disable keypad
function disableKeypad() {
    const buttons = document.querySelectorAll('.key-button');
    buttons.forEach(button => {
        button.disabled = true;
        button.style.opacity = '0.5';
    });
}

// Enable keypad
function enableKeypad() {
    const buttons = document.querySelectorAll('.key-button');
    buttons.forEach(button => {
        button.disabled = false;
        button.style.opacity = '1';
    });
    attempts = 0;
    showHint();
}

// Animate letter content
function animateLetterContent() {
    const letterContent = document.querySelector('.letter-content');
    if (letterContent) {
        letterContent.style.opacity = '0';
        letterContent.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            letterContent.style.transition = 'all 1.5s ease';
            letterContent.style.opacity = '1';
            letterContent.style.transform = 'translateY(0)';
            
            // Add gentle glow effect to the letter
            setTimeout(() => {
                letterContent.style.boxShadow = 'inset 0 0 30px rgba(212, 175, 55, 0.2), 0 0 20px rgba(212, 175, 55, 0.1)';
            }, 1500);
        }, 300);
    }
}

// Create floating hearts animation
function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    if (!container) return;
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        
        container.appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 5000);
    }, 1000);
}

// Start heart animation on success
function startHeartAnimation() {
    createFloatingHearts();
}


// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Check if we're on the lock screen
    if (lockScreen && !lockScreen.classList.contains('hidden')) {
        if (key >= '0' && key <= '9') {
            window.enterNumber(key);
        } else if (key === 'Backspace' || key === 'Delete') {
            window.clearPins();
        } else if (key === 'Enter') {
            if (currentPin.length === 4) {
                checkPin();
            }
        }
    }
    
    // Escape key to go back
    if (key === 'Escape') {
        if (memoriesPage && !memoriesPage.classList.contains('hidden')) {
            window.hideMemoriesPage();
        } else if (loveLetterPage && !loveLetterPage.classList.contains('hidden')) {
            window.hideLoveLetter();
        } else if (bouquetPage && !bouquetPage.classList.contains('hidden')) {
            window.hideBouquet();
        }
    }
});

// Console Easter Egg
console.log(`
💕 Anniversary Lock 💕
Created with love for a special someone
Enter the correct date to unlock your surprise!

Hint: The date format is MMDD
Current PIN set to: ${CORRECT_PIN}
`);