(() => {
  const modal = document.getElementById('login-modal');
  const identity = document.getElementById('identity');
  const password = document.getElementById('password');
  const note = document.getElementById('form-note');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');

  function openLogin(event) {
    if (event) event.preventDefault();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => identity.focus(), 80);
  }
  function closeLogin() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-login]').forEach(el => el.addEventListener('click', openLogin));
  document.querySelectorAll('[data-close-login]').forEach(el => el.addEventListener('click', closeLogin));
  modal.addEventListener('click', event => { if (event.target === modal) closeLogin(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal.classList.contains('open')) closeLogin(); });

  document.getElementById('toggle-password').addEventListener('click', event => {
    const visible = password.type === 'password';
    password.type = visible ? 'text' : 'password';
    event.currentTarget.textContent = visible ? 'Ẩn' : 'Hiện';
    event.currentTarget.setAttribute('aria-label', visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu');
  });

  document.getElementById('login-form').addEventListener('submit', event => {
    event.preventDefault();
    note.textContent = 'Giao diện đã sẵn sàng. Kết nối xác thực Supabase sẽ được triển khai ở bước tiếp theo; hiện tại chưa có đăng nhập thật.';
    note.style.color = '#5369cf';
  });

  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('show', !expanded);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('show');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
  document.getElementById('year').textContent = new Date().getFullYear();
})();