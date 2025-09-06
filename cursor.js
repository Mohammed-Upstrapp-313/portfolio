// Smooth Custom Cursor Implementation
(function() {
    // Cursor elements
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    // Mouse position
    let mouseX = 0;
    let mouseY = 0;
    
    // Cursor position
    let cursorX = 0;
    let cursorY = 0;
    
    // Outline position
    let outlineX = 0;
    let outlineY = 0;

    // Track mouse movement
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth cursor animation using requestAnimationFrame
    function animate() {
        // Cursor dot follows mouse instantly
        cursorX = mouseX;
        cursorY = mouseY;
        
        // Outline follows with a slight delay for smooth effect
        const dx = mouseX - outlineX;
        const dy = mouseY - outlineY;
        
        outlineX += dx * 0.15;
        outlineY += dy * 0.15;
        
        // Apply positions
        cursorDot.style.left = cursorX + 'px';
        cursorDot.style.top = cursorY + 'px';
        
        cursorOutline.style.left = outlineX + 'px';
        cursorOutline.style.top = outlineY + 'px';
        
        requestAnimationFrame(animate);
    }
    animate();

    // Click animations
    document.addEventListener('mousedown', () => {
        cursorDot.classList.add('cursor-dot-expand');
        cursorOutline.classList.add('cursor-outline-expand');
    });

    document.addEventListener('mouseup', () => {
        cursorDot.classList.remove('cursor-dot-expand');
        cursorOutline.classList.remove('cursor-outline-expand');
    });

    // Link hover effects
    const links = document.querySelectorAll('a, button, .btn, input, textarea, .nav-link, .project-card, .skill-item');
    
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursorDot.classList.add('link-grow');
            cursorOutline.classList.add('link-grow-outline');
        });
        
        link.addEventListener('mouseleave', () => {
            cursorDot.classList.remove('link-grow');
            cursorOutline.classList.remove('link-grow-outline');
        });
    });

    // Hide cursor when it leaves the window
    document.addEventListener('mouseout', (e) => {
        if (!e.relatedTarget) {
            cursorDot.style.opacity = '0';
            cursorOutline.style.opacity = '0';
        }
    });

    document.addEventListener('mouseover', () => {
        cursorDot.style.opacity = '1';
        cursorOutline.style.opacity = '0.5';
    });

    // Create trailing effect with multiple dots
    const trail = [];
    const trailLength = 8;
    
    // Create trail elements
    for (let i = 0; i < trailLength; i++) {
        const dot = document.createElement('div');
        dot.className = 'cursor-trail';
        dot.style.cssText = `
            position: fixed;
            width: ${6 - i * 0.5}px;
            height: ${6 - i * 0.5}px;
            background: rgba(0, 212, 255, ${0.5 - i * 0.05});
            border-radius: 50%;
            pointer-events: none;
            z-index: 9998;
            transform: translate(-50%, -50%);
            transition: opacity 0.3s ease;
        `;
        document.body.appendChild(dot);
        trail.push({
            element: dot,
            x: 0,
            y: 0
        });
    }
    
    // Update trail positions
    let trailIndex = 0;
    setInterval(() => {
        trail[trailIndex].x = mouseX;
        trail[trailIndex].y = mouseY;
        trail[trailIndex].element.style.left = mouseX + 'px';
        trail[trailIndex].element.style.top = mouseY + 'px';
        trailIndex = (trailIndex + 1) % trailLength;
    }, 30);

    // Add glow effect on hover
    const glowElements = document.querySelectorAll('.btn, .social-links a');
    glowElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorDot.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.8)';
            cursorOutline.style.boxShadow = '0 0 30px rgba(0, 212, 255, 0.5)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursorDot.style.boxShadow = 'none';
            cursorOutline.style.boxShadow = 'none';
        });
    });

})();