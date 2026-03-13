import './style.css'

// Services list from poster
const services = [
  "Birthday Parties", "Baby Shower", "Cradle Ceremony", "Engagement",
  "Haldi", "Sangeet", "Mehendi", "Wedding",
  "Reception", "Housewarming", "Corporate Events", "Kitty Parties",
  "Surprise Events", "Anniversaries", "Outdoor Events", "Team Parties"
];

// Populate Services Grid
const servicesGrid = document.querySelector('#services-grid');
if (servicesGrid) {
  services.forEach((service, index) => {
    const card = document.createElement('div');
    card.className = 'glass-card text-center flex flex-col items-center justify-center gap-4 reveal';
    card.style.transitionDelay = `${(index % 4) * 0.1}s`;
    
    card.innerHTML = `
      <div class="w-12 h-12 rounded-full glass flex items-center justify-center text-premium-accent mb-2">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 12 2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
      </div>
      <h3 class="text-lg font-bold tracking-wide">${service}</h3>
    `;
    servicesGrid.appendChild(card);
  });
}

// Sticky Navbar logic
const navbar = document.querySelector('#navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('glass', 'py-2');
    navbar.classList.remove('py-4');
  } else {
    navbar.classList.remove('glass', 'py-2');
    navbar.classList.add('py-4');
  }
});

// Reveal on Scroll logic
const reveals = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const elementVisible = 150;
    
    if (elementTop < windowHeight - elementVisible) {
      el.classList.add('active');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll); // Initial check

// Mobile Menu logic
const menuToggle = document.querySelector('#menu-toggle');
const menuClose = document.querySelector('#menu-close');
const mobileMenu = document.querySelector('#mobile-menu');
const mobileLinks = document.querySelectorAll('#mobile-menu a');

const toggleMenu = (show) => {
  mobileMenu.style.transform = show ? 'translateX(0)' : 'translateX(100%)';
  document.body.style.overflow = show ? 'hidden' : '';
};

menuToggle?.addEventListener('click', () => toggleMenu(true));
menuClose?.addEventListener('click', () => toggleMenu(false));
mobileLinks.forEach(link => link.addEventListener('click', () => toggleMenu(false)));

// Parallax Hero Effect
const heroBg = document.querySelector('#hero-bg');
window.addEventListener('scroll', () => {
    const speed = 0.5;
    const yPos = -(window.scrollY * speed);
    if (heroBg) {
        heroBg.style.backgroundPositionY = `${yPos}px`;
    }
});

// Lightbox logic
const lightbox = document.querySelector('#lightbox');
const lightboxImg = document.querySelector('#lightbox-img');
const lightboxClose = document.querySelector('#lightbox-close');
const galleryItems = document.querySelectorAll('.lightbox-trigger');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const imgSrc = item.getAttribute('data-image');
        if (lightbox && lightboxImg) {
            lightboxImg.src = imgSrc;
            lightbox.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    });
});

lightboxClose?.addEventListener('click', () => {
    lightbox?.classList.add('hidden');
    document.body.style.overflow = '';
});

lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.add('hidden');
        document.body.style.overflow = '';
    }
});

// Form Submission (Stark simulation)
const form = document.querySelector('form');
form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    const originalText = btn.innerText;
    
    btn.innerText = 'Sending...';
    btn.disabled = true;

    setTimeout(() => {
        btn.innerText = 'Enquiry Sent Successfully!';
        btn.classList.add('bg-green-600');
        form.reset();
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.classList.remove('bg-green-600');
            btn.disabled = false;
        }, 3000);
    }, 1500);
});
