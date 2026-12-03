// Mobile nav
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle) toggle.addEventListener('click', () => links.classList.toggle('open'));

// Scroll reveal (content stays visible if IntersectionObserver is unavailable)
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } });
  }, { threshold: 0.05 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  // safety net: never leave content hidden
  setTimeout(() => document.querySelectorAll('.reveal').forEach((el) => el.classList.add('show')), 2500);
}

// Lightbox (work page)
const lb = document.querySelector('.lightbox');
if (lb) {
  const lbImg = lb.querySelector('img');
  let group = [];
  let idx = 0;
  const show = (i) => { idx = (i + group.length) % group.length; lbImg.src = group[idx]; lbImg.alt = ''; };
  document.querySelectorAll('.gallery').forEach((g) => {
    const btns = [...g.querySelectorAll('button')];
    btns.forEach((b, i) => b.addEventListener('click', () => {
      group = btns.map((x) => x.dataset.full);
      show(i);
      lb.classList.add('open');
    }));
  });
  const close = () => lb.classList.remove('open');
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', (e) => { e.stopPropagation(); show(idx - 1); });
  lb.querySelector('.lb-next').addEventListener('click', (e) => { e.stopPropagation(); show(idx + 1); });
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
}

// Contact form (front-end only demo)
const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.querySelector('.form-msg').textContent = '메시지가 준비되었습니다. 실제 전송은 이메일 주소 설정 후 연결됩니다.';
    form.reset();
  });
}
