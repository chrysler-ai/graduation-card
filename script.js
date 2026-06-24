// Get elements
const celebrateBtn = document.getElementById('celebrateBtn');
const confettiContainer = document.getElementById('confettiContainer');
const giftBtn1 = document.getElementById('giftBtn1');
const giftBtn2 = document.getElementById('giftBtn2');
const giftContent1 = document.getElementById('giftContent1');
const giftContent2 = document.getElementById('giftContent2');

// Gift selection functionality
function switchGift(giftNumber) {
    if (giftNumber === 1) {
        giftBtn1.classList.add('active');
        giftBtn2.classList.remove('active');
        giftContent1.style.display = 'block';
        giftContent2.style.display = 'none';
    } else if (giftNumber === 2) {
        giftBtn2.classList.add('active');
        giftBtn1.classList.remove('active');
        giftContent1.style.display = 'none';
        giftContent2.style.display = 'block';
    }
}

// Add event listeners to gift buttons
giftBtn1.addEventListener('click', () => switchGift(1));
giftBtn2.addEventListener('click', () => switchGift(2));

// Confetti creation function
function createConfetti() {
    const colors = ['#667eea', '#764ba2', '#FF69B4', '#FFD700', '#FF6B6B'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // Random color
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        // Random position
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        
        // Random size
        const size = Math.random() * 10 + 5;
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        
        // Random rotation
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        // Random animation duration
        const duration = Math.random() * 2 + 2;
        confetti.style.animationDuration = duration + 's';
        
        // Random horizontal movement
        const xMove = (Math.random() - 0.5) * 200;
        confetti.style.setProperty('--x-move', xMove + 'px');
        
        confettiContainer.appendChild(confetti);
        
        // Remove confetti after animation
        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}

// Enhanced confetti with better animation
function createEnhancedConfetti() {
    const colors = ['#667eea', '#764ba2', '#FF69B4', '#FFD700', '#FF6B6B', '#00D4FF', '#FF1493'];
    const shapes = ['circle', 'square', 'triangle'];
    
    for (let i = 0; i < 80; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        const color = colors[Math.floor(Math.random() * colors.length)];
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        
        confetti.style.background = color;
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        
        const size = Math.random() * 12 + 4;
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        
        if (shape === 'circle') {
            confetti.style.borderRadius = '50%';
        } else if (shape === 'triangle') {
            confetti.style.clipPath = 'polygon(50% 0%, 0% 100%, 100% 100%)';
        }
        
        const duration = Math.random() * 3 + 2.5;
        confetti.style.animationDuration = duration + 's';
        
        confetti.style.opacity = Math.random() * 0.5 + 0.5;
        
        confettiContainer.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}

// Button click event
celebrateBtn.addEventListener('click', () => {
    // Create multiple confetti bursts
    createEnhancedConfetti();
    
    // Add button feedback
    celebrateBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        celebrateBtn.style.transform = 'scale(1)';
    }, 100);
    
    // Play a celebratory sound effect (optional - using Web Audio API)
    playSound();
});

// Simple sound effect function
function playSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const now = audioContext.currentTime;
        
        // Create oscillator for a celebratory tone
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        
        osc.connect(gain);
        gain.connect(audioContext.destination);
        
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.1);
        
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        
        osc.start(now);
        osc.stop(now + 0.1);
    } catch (e) {
        // Audio not supported or blocked
    }
}

// Add hover effect to card
const card = document.querySelector('.card');

card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-5px)';
});

card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0)';
});

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Initialize with entrance animation
window.addEventListener('load', () => {
    console.log('🎓 Graduation Card Loaded Successfully! 🎓');
});

// Double-click confetti effect
document.addEventListener('dblclick', (e) => {
    if (e.target.closest('.card')) {
        createConfetti();
    }
});
