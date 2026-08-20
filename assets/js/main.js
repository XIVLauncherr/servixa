/**
 * Servixa Lifetime Hosting - Progressive Enhancements
 * Vanilla JavaScript (Zero External Dependencies)
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initFaqAccordion();
  initCouponCopy();
  initContactForm();
});

/**
 * Mobile Navigation Toggle
 */
function initMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navDrawer = document.querySelector('.mobile-nav-drawer');

  if (!menuBtn || !navDrawer) return;

  menuBtn.addEventListener('click', () => {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', !isExpanded);
    navDrawer.classList.toggle('active');
  });

  // Close menu when clicking outside
  document.addEventListener('click', (event) => {
    if (!menuBtn.contains(event.target) && !navDrawer.contains(event.target)) {
      menuBtn.setAttribute('aria-expanded', 'false');
      navDrawer.classList.remove('active');
    }
  });

  // Close menu on Escape key press
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navDrawer.classList.contains('active')) {
      menuBtn.setAttribute('aria-expanded', 'false');
      navDrawer.classList.remove('active');
      menuBtn.focus();
    }
  });
}

/**
 * Accessible FAQ Accordion Enhancement
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        // Optional: close other open accordions for a cleaner reading experience
        faqItems.forEach((otherItem) => {
          if (otherItem !== item && otherItem.open) {
            otherItem.removeAttribute('open');
          }
        });
      }
    });
  });
}

/**
 * Coupon Code Copy Button with Visual Feedback
 */
function initCouponCopy() {
  const copyButtons = document.querySelectorAll('[data-copy-code]');
  
  copyButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      const code = button.getAttribute('data-code') || 'LIFETIME20';
      try {
        await navigator.clipboard.writeText(code);
        const originalText = button.textContent;
        button.textContent = 'Copied!';
        button.classList.add('copied');
        
        setTimeout(() => {
          button.textContent = originalText;
          button.classList.remove('copied');
        }, 2000);
      } catch (err) {
        // Fallback for older browsers
        const tempInput = document.createElement('input');
        tempInput.value = code;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        
        const originalText = button.textContent;
        button.textContent = 'Copied!';
        setTimeout(() => {
          button.textContent = originalText;
        }, 2000);
      }
    });
  });
}

/**
 * Static Contact Form Feedback Handler
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  
  if (!form || !statusEl) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    statusEl.className = 'form-status info';
    statusEl.innerHTML = '<strong>Message Received (Demo Mode):</strong> Thank you for reaching out! In this static build, contact submissions are displayed on the front-end. For live inquiries, please connect your active support endpoint or email us directly.';
    form.reset();
  });
}
