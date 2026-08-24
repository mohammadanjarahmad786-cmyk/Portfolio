// =========================================================
// NAVBAR: scroll shrink + active link highlight + mobile menu
// =========================================================
const navbar   = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
const navLinkEls = document.querySelectorAll('.nav-link');
const sections  = document.querySelectorAll('main section[id]');

function onScroll(){
  navbar.classList.toggle('scrolled', window.scrollY > 30);
  updateActiveLink();
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinkEls.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

function updateActiveLink(){
  let currentId = sections[0] ? sections[0].id : '';
  const offset = 120;
  sections.forEach(section => {
    const top = section.offsetTop - offset;
    if (window.scrollY >= top) currentId = section.id;
  });
  navLinkEls.forEach(link => {
    link.classList.toggle('active', link.dataset.section === currentId);
  });
}

// =========================================================
// SCROLL REVEAL (IntersectionObserver)
// =========================================================
const revealEls = document.querySelectorAll('.reveal');
const timelineItems = document.querySelectorAll('.timeline-item');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));
timelineItems.forEach(el => revealObserver.observe(el));

// give timeline items their own class toggle (used by CSS dot animation)
const timelineObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add('in-view');
    }
  });
}, { threshold: 0.3 });
timelineItems.forEach(el => timelineObserver.observe(el));

// =========================================================
// CONTACT FORM: client-side validation + mailto fallback
// =========================================================
const form = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

function setError(fieldId, message){
  const errorEl = document.getElementById(fieldId + 'Error');
  const row = document.getElementById(fieldId).closest('.form-row');
  if (errorEl) errorEl.textContent = message;
  if (row) row.classList.toggle('invalid', Boolean(message));
}

function isValidEmail(value){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  let valid = true;

  if (!name){ setError('name', 'Please enter your name.'); valid = false; }
  else setError('name', '');

  if (!email){ setError('email', 'Please enter your email.'); valid = false; }
  else if (!isValidEmail(email)){ setError('email', 'Please enter a valid email address.'); valid = false; }
  else setError('email', '');

  if (!message){ setError('message', 'Please write a short message.'); valid = false; }
  else setError('message', '');

  if (!valid){
    formNote.textContent = '';
    return;
  }

  // No backend is connected to this site, so the message can't be sent
  // automatically. Open the user's email client with the details pre-filled.
  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:mohammadanjarahmad786@gmail.com?subject=${subject}&body=${body}`;

  formNote.textContent = "This site has no backend — your email app should now open with the message ready to send.";
  form.reset();
});