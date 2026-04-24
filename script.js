// Typing Effect
const typedSpan = document.getElementById("typed");
const toType = ["beautiful websites.", "interactive apps.", "digital experiences."];

const typeDelay = 100;
const eraseDelay = 50;
const newTextDelay = 2000;
let textArrayIndex = 0;
let charIndex = 0;

function type() {
  if (charIndex < toType[textArrayIndex].length) {
    if(!typedSpan.classList.contains("typing")) typedSpan.classList.add("typing");
    typedSpan.textContent += toType[textArrayIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, typeDelay);
  } else {
    typedSpan.classList.remove("typing");
    setTimeout(erase, newTextDelay);
  }
}

function erase() {
  if (charIndex > 0) {
    if(!typedSpan.classList.contains("typing")) typedSpan.classList.add("typing");
    typedSpan.textContent = toType[textArrayIndex].substring(0, charIndex-1);
    charIndex--;
    setTimeout(erase, eraseDelay);
  } else {
    typedSpan.classList.remove("typing");
    textArrayIndex++;
    if(textArrayIndex >= toType.length) textArrayIndex = 0;
    setTimeout(type, typeDelay + 1100);
  }
}

document.addEventListener("DOMContentLoaded", function() {
  if(toType.length) setTimeout(type, newTextDelay + 250);
});

// Scroll Animations (Intersection Observer)
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        } else {
            entry.target.classList.remove('show');
        }
    });
}, {
    threshold: 0.1
});

const revealElements = document.querySelectorAll('.reveal');
revealElements.forEach((el) => observer.observe(el));

// Form Submission Handling
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Change button text to show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Simulate network request
        setTimeout(() => {
            // Show success message
            formMessage.textContent = "Thank you for reaching out! I'll get back to you soon.";
            formMessage.className = 'form-message success';
            
            // Reset form
            contactForm.reset();
            
            // Restore button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Hide message after a few seconds
            setTimeout(() => {
                formMessage.style.opacity = '0';
                setTimeout(() => {
                    formMessage.className = 'form-message';
                    formMessage.style.opacity = '';
                    formMessage.textContent = '';
                }, 300);
            }, 5000);
        }, 1500);
    });
}

// Custom Cursor Logic
const cursorDot = document.getElementById("cursor-dot");
const cursorOutline = document.getElementById("cursor-outline");

window.addEventListener("mousemove", function(e) {
    const posX = e.clientX;
    const posY = e.clientY;

    if (cursorDot) {
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
    }
    
    if (cursorOutline) {
        // Use a slight delay for the outline (smooth trailing effect)
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    }
});

// Add hover effect for clickable elements
const interactables = document.querySelectorAll('a, button, input, textarea');
interactables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        if(cursorOutline) cursorOutline.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
        if(cursorOutline) cursorOutline.classList.remove('hover');
    });
});
