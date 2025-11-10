function startReveal() {
    const intro = document.getElementById('intro');
    const reveal = document.getElementById('reveal');
    
    // Fade out intro
    intro.style.opacity = '0';
    intro.style.transform = 'translateY(-50px)';
    intro.style.transition = 'all 1s ease-out';
    
    setTimeout(() => {
        intro.style.display = 'none';
        reveal.classList.remove('hidden');
        reveal.style.opacity = '0';
        reveal.style.transform = 'translateY(50px)';
        
        // Fade in reveal
        setTimeout(() => {
            reveal.style.transition = 'all 1s ease-out';
            reveal.style.opacity = '1';
            reveal.style.transform = 'translateY(0)';
            
            // Animate cards one by one
            animateCards();
            createFloatingHearts();
        }, 100);
    }, 1000);
}

function animateCards() {
    const cards = document.querySelectorAll('.invite-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease-out';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

function createFloatingHearts() {
    const heartsContainer = document.querySelector('.floating-hearts');
    const hearts = ['❤️', '💖', '💕', '💗', '🎓', '✨', '🌟', '💝', '🥰', '😭', '🤗'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'absolute';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = '100%';
        heart.style.fontSize = Math.random() * 25 + 15 + 'px';
        heart.style.opacity = '0.8';
        heart.style.pointerEvents = 'none';
        heart.style.animation = 'floatUp 5s linear forwards';
        heart.style.textShadow = '0 0 10px rgba(255, 255, 255, 0.5)';
        
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 5000);
    }, 600);
}

// Add floating animation for hearts
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.7;
        }
        50% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add click effects to cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.invite-card');
    
    cards.forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(1.05) translateY(-10px)';
            this.style.background = 'rgba(255, 255, 255, 0.3)';
            
            setTimeout(() => {
                this.style.transform = 'translateY(-10px)';
                this.style.background = 'rgba(255, 255, 255, 0.2)';
            }, 200);
        });
    });
});

// Add sparkle effect on mouse move
document.addEventListener('mousemove', function(e) {
    if (Math.random() > 0.9) {
        createSparkle(e.clientX, e.clientY);
    }
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.fontSize = '12px';
    sparkle.style.zIndex = '1000';
    sparkle.style.animation = 'sparkleAnimation 1s ease-out forwards';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 1000);
}

// Add sparkle animation
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkleAnimation {
        0% {
            opacity: 1;
            transform: scale(0) rotate(0deg);
        }
        50% {
            opacity: 1;
            transform: scale(1) rotate(180deg);
        }
        100% {
            opacity: 0;
            transform: scale(0) rotate(360deg);
        }
    }
`;
document.head.appendChild(sparkleStyle);

// Function to show final surprise
function showSurprise() {
    const surprise = document.getElementById('final-surprise');
    const btn = document.querySelector('.surprise-btn');
    
    btn.style.display = 'none';
    surprise.classList.remove('hidden');
    surprise.style.opacity = '0';
    surprise.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        surprise.style.transition = 'all 0.8s ease-out';
        surprise.style.opacity = '1';
        surprise.style.transform = 'translateY(0)';
        
        // Create celebration effect
        createCelebration();
    }, 100);
}

// Create celebration effect
function createCelebration() {
    const emojis = ['🎉', '🎊', '🥳', '🎈', '🎁', '💖', '✨', '🌟'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const emoji = document.createElement('div');
            emoji.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
            emoji.style.position = 'fixed';
            emoji.style.left = Math.random() * 100 + '%';
            emoji.style.top = '-50px';
            emoji.style.fontSize = Math.random() * 30 + 20 + 'px';
            emoji.style.pointerEvents = 'none';
            emoji.style.zIndex = '1000';
            emoji.style.animation = 'celebration 3s ease-out forwards';
            
            document.body.appendChild(emoji);
            
            setTimeout(() => {
                emoji.remove();
            }, 3000);
        }, i * 100);
    }
}

// Add celebration animation
const celebrationStyle = document.createElement('style');
celebrationStyle.textContent = `
    @keyframes celebration {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(celebrationStyle);

// Add emotional music trigger (optional)
function playEmotionalSound() {
    // You can add audio here if desired
    // const audio = new Audio('path-to-emotional-music.mp3');
    // audio.play();
}