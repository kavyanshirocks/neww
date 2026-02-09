// ---------- MOBILE MENU ----------
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
  });
}

// ---------- NAVBAR SCROLL ----------
const navbar = document.getElementById('navbar');

if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ---------- COPY COMMAND ----------
function copyCommand() {
  const command = 'npx create-payload-app';

  if (!navigator.clipboard) {
    alert(command);
    return;
  }

  navigator.clipboard.writeText(command)
    .then(() => alert('Command copied!'))
    .catch(() => alert(command));
}

// ---------- TABS ----------
function switchTab(index) {
  const triggers = document.querySelectorAll('.tab-trigger');
  const panels = document.querySelectorAll('.tab-panel');

  if (!triggers.length || !panels.length) return;

  triggers.forEach(t => t.classList.remove('active'));
  panels.forEach(p => p.classList.remove('active'));

  if (triggers[index]) triggers[index].classList.add('active');
  if (panels[index]) panels[index].classList.add('active');
}

// ---------- FEATURES ----------
function selectFeature(index, imageName) {
  const cards = document.querySelectorAll('.feature-card');
  const imageText = document.querySelector('#featureImage span');

  if (!cards.length) return;

  cards.forEach(c => c.classList.remove('active'));
  if (cards[index]) cards[index].classList.add('active');

  if (imageText) imageText.textContent = imageName;
}

// ---------- SMOOTH SCROLL ----------
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });

    if (mobileMenu) mobileMenu.classList.remove('active');
  });
});

// ---------- INIT ----------
window.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.tab-trigger')) {
    switchTab(0);
  }

  if (document.querySelector('.feature-card')) {
    selectFeature(0, 'folder-structure');
  }

  console.log('Payload Clone loaded (no JS errors)');
});
