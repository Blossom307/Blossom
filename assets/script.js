/**
 * ==========================================================================
 * BLOSSOM OLUSEGUN: EDITORIAL ENGINEER INTERACTIVITY
 * Architecture: Pure Vanilla JavaScript
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
    initCustomCursor();
    initScrollReveals();
    initTerminalLogic();
    initMagneticLinks();
});

/**
 * 1. THE CUSTOM CURSOR (Desktop Only)
 * Creates the high-end inverted trailing dot.
 */
function initCustomCursor() {
    // Disable on mobile/touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const cursor = document.createElement("div");
    cursor.classList.add("editorial-cursor");
    document.body.appendChild(cursor);

    // Styling the cursor purely in JS to keep CSS strictly structural
    Object.assign(cursor.style, {
        position: "fixed",
        top: "0",
        left: "0",
        width: "12px",
        height: "12px",
        backgroundColor: "var(--clr-accent)",
        borderRadius: "50%",
        pointerEvents: "none",
        zIndex: "9999",
        transform: "translate(-50%, -50%)",
        transition: "width 0.2s, height 0.2s, background-color 0.2s",
        mixBlendMode: "difference" // This creates the high-end color inversion
    });

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth trailing animation loop
    function render() {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
        requestAnimationFrame(render);
    }
    requestAnimationFrame(render);

    // Expand cursor on clickable elements
    const interactables = document.querySelectorAll("a, input, button, .project-card");
    interactables.forEach(el => {
        el.addEventListener("mouseenter", () => {
            cursor.style.width = "40px";
            cursor.style.height = "40px";
            cursor.style.backgroundColor = "var(--clr-alabaster)";
        });
        el.addEventListener("mouseleave", () => {
            cursor.style.width = "12px";
            cursor.style.height = "12px";
            cursor.style.backgroundColor = "var(--clr-accent)";
        });
    });
}

/**
 * 2. SCROLL REVEALS (Intersection Observer)
 * Fades elements up smoothly as they enter the screen.
 */
function initScrollReveals() {
    const hiddenElements = document.querySelectorAll(".project-card, .ethos-quote");

    // Initial hidden state
    hiddenElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(40px)";
        el.style.transition = "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        threshold: 0.15, // Trigger when 15% visible
        rootMargin: "0px 0px -50px 0px"
    });

    hiddenElements.forEach(el => observer.observe(el));
}

/**
 * 3. TERMINAL LOGIC
 * Brings the desktop sticky terminal to life.
 */
function initTerminalLogic() {
    const terminalInput = document.getElementById("terminal-input");
    if (!terminalInput) return;

    terminalInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            const command = terminalInput.value.toLowerCase().trim();
            executeCommand(command);
            terminalInput.value = ""; // Clear input
        }
    });

    function executeCommand(cmd) {
        const actions = {
            "projects": () => {
                document.getElementById("selected-works").scrollIntoView({ behavior: "smooth" });
            },
            "ethos": () => {
                document.getElementById("ethos").scrollIntoView({ behavior: "smooth" });
            },
            "contact": () => {
                window.location.href = "mailto:hello@yourdomain.com";
            },
            "help": () => {
                alert("AVAILABLE COMMANDS:\n- projects\n- ethos\n- contact");
            }
        };

        if (actions[cmd]) {
            actions[cmd]();
        } else if (cmd !== "") {
            // Flash red on error
            terminalInput.style.color = "red";
            setTimeout(() => terminalInput.style.color = "var(--clr-obsidian)", 500);
        }
    }
}

/**
 * 4. MAGNETIC LINKS
 * Footer links literally pull towards the mouse.
 */
function initMagneticLinks() {
    const magnets = document.querySelectorAll(".social-link");

    magnets.forEach(magnet => {
        magnet.addEventListener("mousemove", (e) => {
            const position = magnet.getBoundingClientRect();
            const x = e.clientX - position.left - position.width / 2;
            const y = e.clientY - position.top - position.height / 2;
            
            // Subtle 30% pull towards cursor
            magnet.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            magnet.style.transition = "none"; // Remove transition while dragging
        });

        magnet.addEventListener("mouseleave", () => {
            magnet.style.transform = "translate(0px, 0px)";
            magnet.style.transition = "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)";
        });
    });
}



document.addEventListener("DOMContentLoaded", () => {
    // Keep your other inits here...
    initCustomCursor();
    initScrollReveals();
    initTerminalLogic();
    initMagneticLinks();
    
    // Initialize the new Mobile Menu
    initMobileMenu();
});

function initMobileMenu() {
    const hamburgerBtn = document.querySelector('.hamburger-btn');
    const mobileMenu = document.querySelector('.mobile-menu-overlay');
    const menuLinks = document.querySelectorAll('.mobile-link');
    const lines = document.querySelectorAll('.hamburger-btn .line');

    if (!hamburgerBtn) return;

    let isMenuOpen = false;

    function toggleMenu() {
        isMenuOpen = !isMenuOpen;
        
        if (isMenuOpen) {
            mobileMenu.classList.add('active');
            // Animate hamburger to 'X'
            lines[0].style.transform = 'translateY(4px) rotate(45deg)';
            lines[1].style.transform = 'translateY(-4px) rotate(-45deg)';
        } else {
            mobileMenu.classList.remove('active');
            // Reset hamburger
            lines[0].style.transform = 'none';
            lines[1].style.transform = 'none';
        }
    }

    hamburgerBtn.addEventListener('click', toggleMenu);

    // Close menu when a link is clicked
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (isMenuOpen) toggleMenu();
        });
    });
}