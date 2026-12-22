/* GenZ Edu homepage interactions. Authentication is intentionally not simulated. */
(() => {
  "use strict";
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-navigation");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }));
  }
  const quotes = [
    ["Thiện căn ở tại lòng ta,<br>Chữ tâm kia mới bằng ba chữ tài.", "Nguyễn Du · Truyện Kiều"],
    ["Người buồn cảnh có vui đâu bao giờ.", "Nguyễn Du · Truyện Kiều"],
    ["Việc nhân nghĩa cốt ở yên dân.", "Nguyễn Trãi · Bình Ngô đại cáo"],
    ["Đem đại nghĩa để thắng hung tàn,<br>Lấy chí nhân để thay cường bạo.", "Nguyễn Trãi · Bình Ngô đại cáo"],
    ["Nam quốc sơn hà Nam đế cư,<br>Tiệt nhiên định phận tại thiên thư.", "Tương truyền Lý Thường Kiệt · Nam quốc sơn hà"],
    ["Đau đớn thay phận đàn bà,<br>Lời rằng bạc mệnh cũng là lời chung.", "Nguyễn Du · Truyện Kiều"],
    ["Sống đã rồi hãy viết, hãy hòa mình vào cuộc sống vĩ đại của nhân dân.", "Nam Cao · Quan niệm sáng tác"]
  ];
  let quoteIndex = 0;
  const quote = document.getElementById("literature-quote");
  const source = document.getElementById("literature-source");
  const next = document.getElementById("literature-next");
  function showQuote() {
    if (quote && source) {
      quote.innerHTML = quotes[quoteIndex][0];
      source.textContent = quotes[quoteIndex][1];
    }
  }
  if (next) next.addEventListener("click", () => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    showQuote();
  });
  showQuote();

  const modal = document.getElementById("login-modal");
  const identity = document.getElementById("identity");
  const password = document.getElementById("password");
  const note = document.getElementById("form-note");
  function openLogin(event) {
    event?.preventDefault();
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    window.setTimeout(() => identity?.focus(), 60);
  }
  function closeLogin() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  document.querySelectorAll("[data-open-login]").forEach(el => el.addEventListener("click", openLogin));
  document.querySelectorAll("[data-close-login]").forEach(el => el.addEventListener("click", closeLogin));
  if (modal) modal.addEventListener("click", event => { if (event.target === modal) closeLogin(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeLogin(); });
  const togglePassword = document.getElementById("toggle-password");
  if (togglePassword && password) togglePassword.addEventListener("click", event => {
    const visible = password.type === "password";
    password.type = visible ? "text" : "password";
    event.currentTarget.textContent = visible ? "Ẩn" : "Hiện";
  });
  const form = document.getElementById("login-form");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    if (note) note.textContent = "Chức năng đăng nhập sẽ được kết nối với hệ thống xác thực ở bước triển khai tiếp theo.";
  });
  const year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();