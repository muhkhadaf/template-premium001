// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Story Progress Line and Card Animation
function updateStoryProgress() {
    const storySection = document.getElementById('story');
    const progressLine = document.getElementById('story-progress-line');
    const storyCards = document.querySelectorAll('.story-card');
    
    if (!storySection || !progressLine) return;
    
    const sectionTop = storySection.offsetTop;
    const sectionHeight = storySection.offsetHeight;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const windowHeight = window.innerHeight;
    
    // Calculate progress based on scroll position through the story section
    const sectionStart = sectionTop - windowHeight / 2;
    const sectionEnd = sectionTop + sectionHeight - windowHeight / 2;
    
    if (scrollTop >= sectionStart && scrollTop <= sectionEnd) {
        const progress = Math.min(100, Math.max(0, 
            ((scrollTop - sectionStart) / (sectionEnd - sectionStart)) * 100
        ));
        
        // Update the progress line height
        progressLine.style.height = progress + '%';
        
        // Animate connection points based on progress
        storyCards.forEach((card, index) => {
            const connectionPoint = card.querySelector('.absolute.left-1\\/2');
            if (connectionPoint) {
                const cardProgress = Math.max(0, Math.min(100, 
                    (progress - (index * 25)) / 25 * 100
                ));
                
                if (cardProgress > 50) {
                    connectionPoint.style.backgroundColor = '#f472b6'; // pink-400
                    connectionPoint.style.transform = 'translateX(-50%) translateY(-50%) scale(1.2)';
                } else {
                    connectionPoint.style.backgroundColor = '#d1d5db'; // gray-300
                    connectionPoint.style.transform = 'translateX(-50%) translateY(-50%) scale(1)';
                }
            }
        });
    }
}

function animateStoryCards() {
    const storyCards = document.querySelectorAll('.story-card');
    
    storyCards.forEach((card, index) => {
        const cardTop = card.offsetTop;
        const cardHeight = card.offsetHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const windowHeight = window.innerHeight;
        
        if (scrollTop + windowHeight > cardTop + cardHeight / 3) {
            card.classList.add('animate-in');
        }
    });
}

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Add scroll event listeners
window.addEventListener('scroll', throttle(() => {
    updateStoryProgress();
    animateStoryCards();
}, 16)); // ~60fps

// Initialize on page load
window.addEventListener('load', () => {
    updateStoryProgress();
    animateStoryCards();
});

// Invitation Opening Functionality
let invitationOpened = false;

// Lock scroll initially
document.body.classList.add('scroll-locked');

// Function to open invitation
function openInvitation() {
    if (invitationOpened) return;
    
    invitationOpened = true;
    const button = document.querySelector('.open-button');
    const coverSection = document.getElementById('cover');
    
    // Add click effect to button
    button.classList.add('clicked');
    
    // Add subtle shake effect to cover
    coverSection.style.animation = 'none';
    setTimeout(() => {
        coverSection.style.animation = 'coverShake 0.6s ease-in-out';
    }, 100);
    
    // Create ripple effect from button
    createRippleEffect(button);
    
    // After button animation, unlock scroll and show sections
    setTimeout(() => {
        // Remove scroll lock with smooth transition
        document.body.classList.remove('scroll-locked');
        document.body.classList.add('invitation-opened');
        
        // Hide button completely after fade
        setTimeout(() => {
            button.style.display = 'none';
        }, 400);
        
        // Add progressive reveal effect
        revealSectionsProgressively();
        
        // Smooth scroll to next section with enhanced timing
        setTimeout(() => {
            const greetingSection = document.getElementById('greeting');
            if (greetingSection) {
                // Add smooth scroll with custom easing
                smoothScrollToElement(greetingSection, 1500);
            }
        }, 1200);
        
    }, 400);
}

// Enhanced smooth scroll function
function smoothScrollToElement(element, duration = 1000) {
    const targetPosition = element.offsetTop;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function easeInOutCubic(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t * t + b;
        t -= 2;
        return c / 2 * (t * t * t + 2) + b;
    }

    requestAnimationFrame(animation);
}

// Create ripple effect from button click
function createRippleEffect(button) {
    const ripple = document.createElement('div');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(244, 114, 182, 0.3);
        transform: scale(0);
        animation: rippleAnimation 0.8s ease-out;
        left: ${rect.left + rect.width / 2 - size / 2}px;
        top: ${rect.top + rect.height / 2 - size / 2}px;
        width: ${size}px;
        height: ${size}px;
        pointer-events: none;
        z-index: 1000;
    `;
    
    document.body.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 800);
}

// Progressive section reveal
function revealSectionsProgressively() {
    const sections = document.querySelectorAll('.invitation-section');
    
    sections.forEach((section, index) => {
        setTimeout(() => {
            section.style.transform = 'translateY(0) scale(1)';
            section.style.opacity = '1';
            section.style.filter = 'blur(0px)';
            
            // Add subtle bounce effect for each section
            setTimeout(() => {
                section.style.transform = 'translateY(-5px) scale(1.02)';
                setTimeout(() => {
                    section.style.transform = 'translateY(0) scale(1)';
                }, 150);
            }, 100);
            
        }, index * 150);
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Music player functionality
let isPlaying = false;
let audio = null;

function toggleMusic() {
    const musicBtn = document.getElementById('musicBtn');
    const musicIcon = document.getElementById('musicIcon');
    
    if (!audio) {
        // Create audio element (you can replace with actual music file)
        audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT');
        audio.loop = true;
        audio.volume = 0.3;
    }
    
    if (!isPlaying) {
        audio.play().then(() => {
            isPlaying = true;
            musicBtn.classList.add('playing');
            musicIcon.className = 'fas fa-pause';
        }).catch(e => {
            console.log('Audio play failed:', e);
        });
    } else {
        audio.pause();
        isPlaying = false;
        musicBtn.classList.remove('playing');
        musicIcon.className = 'fas fa-play';
    }
}

// RSVP Form functionality
function selectRSVP(option) {
    // Remove active class from all options
    document.querySelectorAll('.rsvp-option').forEach(opt => {
        opt.classList.remove('active');
    });
    
    // Add active class to selected option
    event.target.closest('.rsvp-option').classList.add('active');
    
    // Set the radio button value
    document.getElementById('attendance').value = option;
}

function submitRSVP() {
    const form = document.getElementById('rsvpForm');
    const formData = new FormData(form);
    const submitBtn = document.getElementById('submitBtn');
    
    // Validate required fields
    const name = formData.get('name');
    const attendance = formData.get('attendance');
    
    if (!name || !attendance) {
        alert('Mohon lengkapi nama dan konfirmasi kehadiran');
        return;
    }
    
    // Show loading state
    submitBtn.innerHTML = '<span class="loading"></span> Mengirim...';
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual submission logic)
    setTimeout(() => {
        alert('Terima kasih! Konfirmasi kehadiran Anda telah diterima.');
        form.reset();
        
        // Reset RSVP options
        document.querySelectorAll('.rsvp-option').forEach(opt => {
            opt.classList.remove('active');
        });
        
        // Reset button
        submitBtn.innerHTML = 'Kirim Konfirmasi';
        submitBtn.disabled = false;
    }, 2000);
}

// Wishes form functionality
function submitWish() {
    const form = document.getElementById('wishForm');
    const formData = new FormData(form);
    const submitBtn = document.getElementById('submitWishBtn');
    
    // Validate required fields
    const name = formData.get('wishName');
    const message = formData.get('wishMessage');
    
    if (!name || !message) {
        alert('Mohon lengkapi nama dan pesan');
        return;
    }
    
    // Show loading state
    submitBtn.innerHTML = '<span class="loading"></span> Mengirim...';
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual submission logic)
    setTimeout(() => {
        alert('Terima kasih! Ucapan dan doa Anda telah diterima.');
        form.reset();
        
        // Reset button
        submitBtn.innerHTML = 'Kirim Ucapan';
        submitBtn.disabled = false;
    }, 2000);
}

// Gallery lightbox functionality
function openLightbox(imageSrc) {
    // Create lightbox overlay
    const lightbox = document.createElement('div');
    lightbox.className = 'fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4';
    lightbox.onclick = closeLightbox;
    
    // Create image container
    const imageContainer = document.createElement('div');
    imageContainer.className = 'relative max-w-4xl max-h-full';
    
    // Create image
    const image = document.createElement('img');
    image.src = imageSrc;
    image.className = 'max-w-full max-h-full object-contain rounded-lg';
    image.onclick = (e) => e.stopPropagation();
    
    // Create close button
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.className = 'absolute top-4 right-4 text-white text-2xl bg-black bg-opacity-50 w-10 h-10 rounded-full flex items-center justify-center hover:bg-opacity-75 transition-all';
    closeBtn.onclick = closeLightbox;
    
    imageContainer.appendChild(image);
    imageContainer.appendChild(closeBtn);
    lightbox.appendChild(imageContainer);
    document.body.appendChild(lightbox);
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.querySelector('.fixed.inset-0.bg-black.bg-opacity-90');
    if (lightbox) {
        lightbox.remove();
        document.body.style.overflow = 'auto';
    }
}

// Add click events to gallery images
document.addEventListener('DOMContentLoaded', function() {
    const galleryImages = document.querySelectorAll('.gallery-item img');
    galleryImages.forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => openLightbox(img.src));
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.parallax');
    if (parallax) {
        const speed = scrolled * 0.5;
        parallax.style.transform = `translateY(${speed}px)`;
    }
});

// Add floating animation to decorative elements
document.addEventListener('DOMContentLoaded', function() {
    // Add random delays to floating elements for more natural movement
    const floatingElements = document.querySelectorAll('.floating');
    floatingElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.5}s`;
    });
});

// Countdown timer (optional feature)
function updateCountdown() {
    const weddingDate = new Date('2024-12-31T10:00:00'); // Set your wedding date here
    const now = new Date();
    const difference = weddingDate - now;
    
    if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        
        // Update individual countdown elements
        const daysElement = document.getElementById('days');
        const hoursElement = document.getElementById('hours');
        const minutesElement = document.getElementById('minutes');
        const secondsElement = document.getElementById('seconds');
        
        if (daysElement) daysElement.textContent = String(days).padStart(2, '0');
        if (hoursElement) hoursElement.textContent = String(hours).padStart(2, '0');
        if (minutesElement) minutesElement.textContent = String(minutes).padStart(2, '0');
        if (secondsElement) secondsElement.textContent = String(seconds).padStart(2, '0');
        
        // Legacy countdown element (if exists)
        const countdownElement = document.getElementById('countdown');
        if (countdownElement && !daysElement) {
            countdownElement.innerHTML = `
                <div class="text-center">
                    <div class="grid grid-cols-4 gap-4 max-w-md mx-auto">
                        <div class="bg-white bg-opacity-20 rounded-lg p-3">
                            <div class="text-2xl font-bold">${days}</div>
                            <div class="text-sm">Hari</div>
                        </div>
                        <div class="bg-white bg-opacity-20 rounded-lg p-3">
                            <div class="text-2xl font-bold">${hours}</div>
                            <div class="text-sm">Jam</div>
                        </div>
                        <div class="bg-white bg-opacity-20 rounded-lg p-3">
                            <div class="text-2xl font-bold">${minutes}</div>
                            <div class="text-sm">Menit</div>
                        </div>
                        <div class="bg-white bg-opacity-20 rounded-lg p-3">
                            <div class="text-2xl font-bold">${seconds}</div>
                            <div class="text-sm">Detik</div>
                        </div>
                    </div>
                </div>
            `;
        }
    } else {
        // Wedding day has passed
        const daysElement = document.getElementById('days');
        const hoursElement = document.getElementById('hours');
        const minutesElement = document.getElementById('minutes');
        const secondsElement = document.getElementById('seconds');
        
        if (daysElement) daysElement.textContent = '00';
        if (hoursElement) hoursElement.textContent = '00';
        if (minutesElement) minutesElement.textContent = '00';
        if (secondsElement) secondsElement.textContent = '00';
    }
}

// Update countdown every second
setInterval(updateCountdown, 1000);

// Initialize countdown on page load
document.addEventListener('DOMContentLoaded', updateCountdown);

// Add scroll reveal animations
window.addEventListener('scroll', () => {
    const reveals = document.querySelectorAll('.reveal');
    
    reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const elementTop = reveal.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
        }
    });
});

// Copy text functionality for bank account
function copyToClipboard(text, button) {
    navigator.clipboard.writeText(text).then(() => {
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-check"></i> Tersalin!';
        button.classList.add('bg-green-500');
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.classList.remove('bg-green-500');
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy: ', err);
        alert('Gagal menyalin. Silakan salin manual: ' + text);
    });
}

// Add copy buttons to bank account numbers
document.addEventListener('DOMContentLoaded', function() {
    const bankNumbers = document.querySelectorAll('.bank-number');
    bankNumbers.forEach(bankNumber => {
        const copyBtn = document.createElement('button');
        copyBtn.innerHTML = '<i class="fas fa-copy"></i>';
        copyBtn.className = 'ml-2 px-2 py-1 bg-pink-500 text-white rounded text-sm hover:bg-pink-600 transition-colors';
        copyBtn.onclick = () => copyToClipboard(bankNumber.textContent, copyBtn);
        bankNumber.parentNode.appendChild(copyBtn);
    });
});

// Lazy loading for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// Add entrance animations to sections
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('section');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, {
        threshold: 0.1
    });
    
    sections.forEach(section => sectionObserver.observe(section));
});

// Bottom Navigation Functionality
document.addEventListener('DOMContentLoaded', function() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section');
    const bottomNav = document.getElementById('bottomNav');
    
    // Active section tracking
    function updateActiveNavItem() {
        const scrollPosition = window.scrollY + window.innerHeight / 2;
        
        sections.forEach((section, index) => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navItem = document.querySelector(`[data-section="${sectionId}"]`);
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                // Remove active class from all nav items
                navItems.forEach(item => item.classList.remove('active'));
                
                // Add active class to current nav item
                if (navItem) {
                    navItem.classList.add('active');
                    
                    // Auto-scroll navigation to show active item
                    scrollNavToActiveItem(navItem);
                }
            }
        });
    }
    
    // Auto-scroll navigation to show active item
    function scrollNavToActiveItem(activeItem) {
        const navContainer = bottomNav.querySelector('.overflow-x-auto');
        const containerWidth = navContainer.offsetWidth;
        const itemLeft = activeItem.offsetLeft;
        const itemWidth = activeItem.offsetWidth;
        const currentScroll = navContainer.scrollLeft;
        
        // Calculate if item is visible
        const itemRight = itemLeft + itemWidth;
        const visibleLeft = currentScroll;
        const visibleRight = currentScroll + containerWidth;
        
        // Scroll to center the active item
        if (itemLeft < visibleLeft || itemRight > visibleRight) {
            const scrollTo = itemLeft - (containerWidth / 2) + (itemWidth / 2);
            navContainer.scrollTo({
                left: Math.max(0, scrollTo),
                behavior: 'smooth'
            });
        }
    }
    
    // Smooth scrolling for navigation clicks
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Remove active class from all items
                navItems.forEach(navItem => navItem.classList.remove('active'));
                
                // Add active class to clicked item
                this.classList.add('active');
                
                // Smooth scroll to section
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Auto-scroll navigation
                setTimeout(() => {
                    scrollNavToActiveItem(this);
                }, 100);
            }
        });
    });
    
    // Update active nav item on scroll
    const throttledUpdateNav = throttle(updateActiveNavItem, 100);
    window.addEventListener('scroll', throttledUpdateNav);
    
    // Initial update
    updateActiveNavItem();
    
    // Show navigation after invitation is opened
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                if (document.body.classList.contains('invitation-opened')) {
                    setTimeout(() => {
                        updateActiveNavItem();
                    }, 1000);
                }
            }
        });
    });
    
    observer.observe(document.body, {
        attributes: true,
        attributeFilter: ['class']
    });
});