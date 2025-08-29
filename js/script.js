(() => {
// Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.getElementById('site-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    siteNav.addEventListener('click', (e) => {
      if (e.target.tagName === 'A' && siteNav.classList.contains('open')) {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

// Greeting
(() => {
  const KEY = 'xbdream_visitor_name';
  const overlay = document.getElementById('introOverlay');
  const introForm = document.getElementById('introForm');
  const introInput = document.getElementById('introName');
  const greetingTitle = document.getElementById('greeting-title');
  const greetingProfile = document.getElementById('greeting-profile');

  const applyName = (name) => {
    const safe = String(name || 'Tamu').trim() || 'Tamu';
    if (greetingTitle) greetingTitle.textContent = `Hi, ${safe}!`;
    if (greetingProfile) greetingProfile.textContent = `Hi, ${safe}!`;
  };

  const saved = localStorage.getItem(KEY);
  if (saved) {
    applyName(saved);
    if (overlay) overlay.style.display = 'none';
  }

  if (introForm && introInput) {
    introForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = introInput.value.trim();
      if (!name) {
        introInput.setAttribute('aria-invalid', 'true');
        introInput.focus();
        return;
      }
      localStorage.setItem(KEY, name);
      applyName(name);
      if (overlay) overlay.style.display = 'none';
    });
  }
})();


// Contact Form Validation
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  const showError = (id, msg) => {
    const el = document.querySelector(`.error[data-error-for="${id}"]`);
    const field = document.getElementById(id);
    if (el) el.textContent = msg || '';
    if (field) {
      if (msg) field.setAttribute('aria-invalid', 'true');
      else field.removeAttribute('aria-invalid');
    }
  };

  const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const isPhone = (v) => v.trim() === '' || /^0\d{9,13}$/.test(v.replace(/[^\d]/g, ''));

  contactForm.addEventListener('blur', (e) => {
    const t = e.target;
    if (!t.id) return;
    if (t.id === 'name') {
      const v = t.value.trim();
      showError('name', v ? '' : 'Nama wajib diisi.');
    }
    if (t.id === 'email') {
      const v = t.value.trim();
      showError('email', v ? (isEmail(v) ? '' : 'Format email tidak valid.') : 'Email wajib diisi.');
    }
    if (t.name === 'gender') {
      const checked = contactForm.querySelector('input[name="gender"]:checked');
      showError('gender', checked ? '' : 'Jenis kelamin wajib dipilih.');
    }
    if (t.id === 'phone') {
      const v = t.value.trim();
      showError('phone', isPhone(v) ? '' : 'Nomor HP harus diawali 0, 10–14 digit.');
    }
    if (t.id === 'message') {
      const v = t.value.trim();
      showError('message', v ? '' : 'Pesan wajib diisi.');
    }
  }, true);

// Submit handler
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(contactForm);
    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const genderRadio = contactForm.querySelector('input[name="gender"]:checked');
    const gender = genderRadio ? genderRadio.value : '';
    const phone = String(fd.get('phone') || '').trim();
    const message = String(fd.get('message') || '').trim();

    let valid = true;
    if (!name) { showError('name', 'Nama wajib diisi.'); valid = false; } else showError('name', '');
    if (!email) { showError('email', 'Email wajib diisi.'); valid = false; } else if (!isEmail(email)) { showError('email', 'Format email tidak valid.'); valid = false; } else showError('email', '');
    if (!gender) { showError('gender', 'Jenis kelamin wajib dipilih.'); valid = false; } else { showError('gender', ''); }
    if (!isPhone(phone)) { showError('phone', 'Nomor HP harus diawali 0, 10–14 digit.'); valid = false; } else showError('phone', '');
    if (!message) { showError('message', 'Pesan wajib diisi.'); valid = false; } else showError('message', '');
    if (!valid) return;

// Show submission result in HTML
    const rName = document.getElementById('rName');
    const rEmail = document.getElementById('rEmail');
    const rGender = document.getElementById('rGender');
    const rPhone = document.getElementById('rPhone');
    const rMessage = document.getElementById('rMessage');
    if (rName) rName.textContent = name;
    if (rEmail) rEmail.textContent = email;
    if (rGender) rGender.textContent = gender || '—';
    if (rPhone) rPhone.textContent = phone || '—';
    if (rMessage) rMessage.textContent = message;

    const resultBox = document.getElementById('submissionResult');
    if (resultBox) {
      resultBox.classList.remove('hidden');
      resultBox.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });

  // Reset handler
  contactForm.addEventListener('reset', () => {
    ['name','email','gender','phone','message'].forEach(id => showError(id, ''));
    const resultBox = document.getElementById('submissionResult');
    if (resultBox) resultBox.classList.add('hidden');
  });

})();
