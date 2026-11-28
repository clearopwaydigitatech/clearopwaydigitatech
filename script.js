// 1. Dynamic Footer Year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// 2. Light / Dark Mode Toggle (Persists across pages)
const htmlEl = document.documentElement;
const themeToggleBtns = document.querySelectorAll('.theme-toggle');
const sunIcons = document.querySelectorAll('.sun-icon');
const moonIcons = document.querySelectorAll('.moon-icon');
const themeLabels = document.querySelectorAll('.theme-label');

function applyTheme(isDark) {
  if (isDark) {
    htmlEl.classList.add('dark');
    sunIcons.forEach((icon) => icon.classList.remove('hidden'));
    moonIcons.forEach((icon) => icon.classList.add('hidden'));
    themeLabels.forEach((label) => {
      label.textContent = 'Light';
    });
  } else {
    htmlEl.classList.remove('dark');
    sunIcons.forEach((icon) => icon.classList.add('hidden'));
    moonIcons.forEach((icon) => icon.classList.remove('hidden'));
    themeLabels.forEach((label) => {
      label.textContent = 'Dark';
    });
  }

  try {
    localStorage.setItem('clearopway-theme', isDark ? 'dark' : 'light');
  } catch (e) {}
}

try {
  const savedTheme = localStorage.getItem('clearopway-theme');
  applyTheme(savedTheme !== 'light');
} catch (e) {
  applyTheme(true);
}

themeToggleBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    applyTheme(!htmlEl.classList.contains('dark'));
  });
});

// 3. Mobile Navigation Toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const iconOpen = document.getElementById('menu-icon-open');
const iconClose = document.getElementById('menu-icon-close');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    iconOpen.classList.toggle('hidden');
    iconClose.classList.toggle('hidden');
  });
}

// 4. FAQ Accordion (Runs on faq.html)
document.querySelectorAll('.faq-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const answer = btn.nextElementSibling;
    const icon = btn.querySelector('.faq-icon');
    const isOpen = !answer.classList.contains('hidden');

    answer.classList.toggle('hidden');
    icon.textContent = isOpen ? '+' : '−';
  });
});

// 5. Contact Form & Waitlist Pre-selection (Runs on contact.html)
const inquiryForm = document.getElementById('inquiry-form');
if (inquiryForm) {
  const WHATSAPP_NUMBER = '2347045973114';
  const BUSINESS_EMAIL = 'timothyokuwobi6@gmail.com';

  const params = new URLSearchParams(window.location.search);
  if (params.get('interest') === 'waitlist') {
    const serviceSelect = document.getElementById('service-type');
    if (serviceSelect) {
      serviceSelect.value = 'Opway Shop 2027 Early Access Waitlist';
    }
  }

  function buildInquiryText() {
    const name = document.getElementById('sender-name').value.trim();
    const business = document.getElementById('business-name').value.trim();
    const service = document.getElementById('service-type').value;
    const message = document.getElementById('sender-message').value.trim();

    return (
      'Hello Clear Opway Digita Tech,\n\n' +
      'Name: ' + name + '\n' +
      (business ? 'Business/Brand: ' + business + '\n' : '') +
      'Inquiry Type: ' + service + '\n' +
      'Details: ' + message
    );
  }

  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = encodeURIComponent(buildInquiryText());
    const feedback = document.getElementById('form-feedback');
    feedback.textContent = 'Opening WhatsApp with your message...';
    feedback.classList.remove('hidden');
    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + text, '_blank');
  });

  const emailBtn = document.getElementById('email-send-btn');
  if (emailBtn) {
    emailBtn.addEventListener('click', () => {
      if (!inquiryForm.reportValidity()) return;

      const service = document.getElementById('service-type').value;
      const subject = encodeURIComponent('Inquiry: ' + service);
      const body = encodeURIComponent(buildInquiryText());
      window.location.href = 'mailto:' + BUSINESS_EMAIL + '?subject=' + subject + '&body=' + body;
    });
  }
}

// 6. Live Typing Headline Animation (Runs on index.html)
const typingEl = document.getElementById('typing-text');
if (typingEl) {
  const phrases = [
    'websites & digital tools',
    'custom web applications',
    'retail tracking systems',
    'Opway Shop software'
  ];

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = true;

  function typeLoop() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
      typingEl.textContent = currentPhrase.substring(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeLoop, 350);
        return;
      }
      setTimeout(typeLoop, 45);
    } else {
      charIndex++;
      typingEl.textContent = currentPhrase.substring(0, charIndex);

      if (charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
      setTimeout(typeLoop, 85);
    }
  }

  setTimeout(typeLoop, 1800);
}
  
