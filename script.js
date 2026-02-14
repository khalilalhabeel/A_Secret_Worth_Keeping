// script.js

// Display the cat.gif initially when page loads
displayCat();

// Setup envelope click handlers when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setupEnvelope('envelope-1', 'letter-1', 'next-page-btn-1');
    setupBookEnvelope('envelope-2', 'letter-2', 'next-page-btn-2');
});

// Function to setup regular envelope click behavior
function setupEnvelope(envelopeId, letterId, buttonId) {
    const envelope = document.getElementById(envelopeId);
    const letter = document.getElementById(letterId);
    const button = buttonId ? document.getElementById(buttonId) : null;
    
    if (envelope) {
        envelope.addEventListener('click', function() {
            envelope.classList.add('opened');
            setTimeout(function() {
                letter.classList.add('show');
                if (button) {
                    setTimeout(function() {
                        button.classList.add('show');
                    }, 500);
                }
            }, 800);
        });
    }
}

// Function to setup book-style envelope click behavior
function setupBookEnvelope(envelopeId, letterId, buttonId) {
    const envelope = document.getElementById(envelopeId);
    const letter = document.getElementById(letterId);
    const button = buttonId ? document.getElementById(buttonId) : null;
    
    if (envelope) {
        envelope.addEventListener('click', function() {
            envelope.classList.add('opened');
            setTimeout(function() {
                letter.classList.add('show');
                if (button) {
                    setTimeout(function() {
                        button.classList.add('show');
                    }, 500);
                }
            }, 1200); // Longer delay for book opening animation
        });
    }
}

// Function to handle button click events
function selectOption(option) {
    if (option === 'yes') {
        // Play yay sound starting at 1 second
        const yaySound = document.getElementById('yay-sound');
        yaySound.currentTime = 1; // Start at 1 second
        yaySound.play().catch(function(error) {
            console.log('Audio play failed:', error);
        });
        
        // Flash rainbow colors
        flashRainbowColors(function() {
            // Hide question section and show first letter
            const questionSection = document.getElementById('question-section');
            const letterSection1 = document.getElementById('letter-section-1');
            
            questionSection.style.opacity = '0';
            questionSection.style.transition = 'opacity 0.5s ease';
            
            setTimeout(function() {
                questionSection.classList.add('hidden');
                letterSection1.classList.add('active');
                
                // Start background music after transition
                setTimeout(function() {
                    const bgMusic = document.getElementById('background-music');
                    bgMusic.currentTime = 43; // Start at 43 seconds
                    bgMusic.volume = 0.4; // Set volume to 40%
                    bgMusic.play().catch(function(error) {
                        console.log('Background music play failed:', error);
                    });
                }, 500);
            }, 500);
        });
    } else if (option === 'no') {
        // Change text on the "No" button to "You sure?"
        const noButton = document.getElementById('no-button');
        noButton.innerText = 'You sure?';
        
        // Increase font size of "Yes" button
        const yesButton = document.getElementById('yes-button');
        const currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
        const newSize = parseFloat(currentFontSize) * 1.5;
        yesButton.style.fontSize = newSize + 'px';
        
        // Also grow the button padding
        const currentPadding = window.getComputedStyle(yesButton).getPropertyValue('padding');
        const paddingValues = currentPadding.split(' ');
        const newPaddingTop = parseFloat(paddingValues[0]) * 1.3;
        const newPaddingRight = parseFloat(paddingValues[1]) * 1.3;
        yesButton.style.padding = newPaddingTop + 'px ' + newPaddingRight + 'px';
        
        // Add a little shake animation to the No button
        noButton.style.animation = 'shake 0.5s';
        setTimeout(function() {
            noButton.style.animation = '';
        }, 500);
    }
}

// Function to go from letter page 1 to letter page 2
function goToLetterPage2() {
    const letterSection1 = document.getElementById('letter-section-1');
    const letterSection2 = document.getElementById('letter-section-2');
    
    letterSection1.style.opacity = '0';
    letterSection1.style.transition = 'opacity 0.5s ease';
    
    setTimeout(function() {
        letterSection1.classList.remove('active');
        letterSection2.classList.add('active');
    }, 500);
}

// Function to go to final love page
function goToFinalPage() {
    const letterSection2 = document.getElementById('letter-section-2');
    const finalPage = document.getElementById('final-page');
    
    letterSection2.style.opacity = '0';
    letterSection2.style.transition = 'opacity 0.5s ease';
    
    setTimeout(function() {
        letterSection2.classList.remove('active');
        finalPage.classList.add('active');
        createFloatingHearts();
    }, 500);
}

// Create floating hearts on final page
function createFloatingHearts() {
    const heartEmojis = ['💕', '💖', '💗', '💓', '💝', '❤️', '💞', '💘'];
    const container = document.querySelector('.floating-hearts-animation');
    
    setInterval(function() {
        const heart = document.createElement('div');
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.position = 'absolute';
        heart.style.fontSize = (Math.random() * 40 + 20) + 'px';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '-50px';
        heart.style.opacity = Math.random() * 0.5 + 0.3;
        heart.style.animation = `floatUpHearts ${Math.random() * 10 + 10}s ease-in-out forwards`;
        heart.style.pointerEvents = 'none';
        
        container.appendChild(heart);
        
        setTimeout(function() {
            heart.remove();
        }, 20000);
    }, 1000);
}

// Function to flash rainbow colors and then execute a callback function
function flashRainbowColors(callback) {
    const body = document.body;
    body.classList.add('rainbow-flash');
    
    // Create confetti effect
    createConfetti();
    
    setTimeout(function() {
        body.classList.remove('rainbow-flash');
        body.style.background = 'linear-gradient(135deg, var(--pink-light) 0%, var(--pink-medium) 50%, var(--pink-light) 100%)';
        if (callback) {
            callback();
        }
    }, 2000);
}

// Create confetti effect
function createConfetti() {
    const confettiCount = 50;
    const colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.opacity = '1';
        confetti.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
        confetti.style.transition = 'all 3s ease-out';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        confetti.style.borderRadius = '50%';
        
        document.body.appendChild(confetti);
        
        setTimeout(function() {
            confetti.style.top = '100vh';
            confetti.style.left = (parseFloat(confetti.style.left) + (Math.random() * 40 - 20)) + 'vw';
            confetti.style.opacity = '0';
            confetti.style.transform = 'rotate(' + (Math.random() * 720) + 'deg)';
        }, 10);
        
        setTimeout(function() {
            confetti.remove();
        }, 3000);
    }
}

// Function to display the cat.gif initially
function displayCat() {
    const imageContainer = document.getElementById('image-container');
    const catImage = new Image();
    catImage.src = 'cat.gif';
    catImage.alt = 'Cat';
    catImage.onload = function() {
        imageContainer.appendChild(catImage);
    };
}

// Add shake animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);
