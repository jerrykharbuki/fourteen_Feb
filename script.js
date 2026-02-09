// Smooth scrolling for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Fade-in on scroll for memory cards
function handleScrollAnimations() {
    // Memory cards fade-in
    const memoryCards = document.querySelectorAll('.fade-in-scroll');
    memoryCards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (cardTop < windowHeight - 100) {
            card.classList.add('visible');
        }
    });
    
    // Promise items fade-in
    const promiseItems = document.querySelectorAll('.promise-item');
    promiseItems.forEach((item, index) => {
        const itemTop = item.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (itemTop < windowHeight - 100) {
            setTimeout(() => {
                item.classList.add('visible');
            }, index * 200);
        }
    });
    
    // Final message text reveal
    const finalMessages = document.querySelectorAll('.final-message p');
    finalMessages.forEach((msg, index) => {
        const msgTop = msg.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (msgTop < windowHeight - 100) {
            setTimeout(() => {
                msg.classList.add('visible');
            }, index * 150);
        }
    });
}

// Text reveal effects for "Why You Matter" page
function initTextReveal() {
    const revealTexts = document.querySelectorAll('.reveal-text');
    if (revealTexts.length > 0) {
        revealTexts.forEach((text, index) => {
            setTimeout(() => {
                text.classList.add('revealed');
            }, index * 800);
        });
    }
}

// Gentle animations for "Hard Times" page
function initGentleAnimations() {
    const gentleTexts = document.querySelectorAll('.gentle-animation');
    if (gentleTexts.length > 0) {
        gentleTexts.forEach((text, index) => {
            setTimeout(() => {
                text.classList.add('animated');
            }, index * 600);
        });
    }
}

// Floating particles animation for "Promises" page
function initParticles() {
    const particlesContainer = document.getElementById('particles-container');
    if (particlesContainer) {
        const particleCount = 30;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random position
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            
            // Random size
            const size = Math.random() * 8 + 6;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            
            // Random animation delay and duration
            particle.style.animationDelay = Math.random() * 6 + 's';
            particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
            
            // Random color (soft pinks, purples, lavenders)
            const colors = ['#e91e63', '#8b5fbf', '#6b5b95', '#9c27b0', '#f06292'];
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            
            particlesContainer.appendChild(particle);
        }
    }
}

// Background music toggle functionality
function initMusicToggle() {
    const musicBtn = document.getElementById('musicBtn');
    const backgroundMusic = document.getElementById('backgroundMusic');
    
    if (musicBtn && backgroundMusic) {
        let isPlaying = false;
        
        musicBtn.addEventListener('click', () => {
            if (isPlaying) {
                backgroundMusic.pause();
                musicBtn.textContent = '🎵 Toggle Music';
            } else {
                backgroundMusic.play();
                musicBtn.textContent = '🔇 Pause Music';
            }
            isPlaying = !isPlaying;
        });
    }
}

// Initialize all animations and effects when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize based on current page
    const currentPage = window.location.pathname;
    
    if (currentPage.includes('why-you-matter')) {
        initTextReveal();
        initMusicToggle();
    } else if (currentPage.includes('hard-times')) {
        initGentleAnimations();
    } else if (currentPage.includes('promises')) {
        initParticles();
    }
    
    // Add scroll event listener for animations that depend on scrolling
    window.addEventListener('scroll', handleScrollAnimations);
    
    // Trigger scroll once to check initial positions
    handleScrollAnimations();
});

// Add a subtle parallax effect to background elements
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.background-overlay');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// Initialize parallax effect
document.addEventListener('DOMContentLoaded', initParallax);

// Add hover effect for navigation links
function initNavEffects() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        link.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });
}

// Dark Mode Toggle Functionality
function initDarkModeToggle() {
    // Create dark mode toggle button
    const darkModeToggle = document.createElement('button');
    darkModeToggle.className = 'dark-mode-toggle';
    darkModeToggle.innerHTML = '🌙';
    darkModeToggle.title = 'Toggle Dark Mode';
    
    // Check localStorage for saved dark mode preference
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '☀️';
    }
    
    // Add click event listener
    darkModeToggle.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark-mode');
        localStorage.setItem('darkMode', isDark);
        
        // Update button icon based on current mode
        darkModeToggle.innerHTML = isDark ? '☀️' : '🌙';
    });
    
    // Add button to the DOM
    document.body.appendChild(darkModeToggle);
}

// Initialize dark mode toggle
document.addEventListener('DOMContentLoaded', initDarkModeToggle);

// Initialize navigation effects
document.addEventListener('DOMContentLoaded', initNavEffects);