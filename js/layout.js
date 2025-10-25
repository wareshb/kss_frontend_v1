// layout.js
document.addEventListener('DOMContentLoaded', () => {
  console.log("layout.js loaded");

  // تحميل الهيدر
  fetch('header.html')
    .then(r => {
      console.log("Header status:", r.status);
      return r.text();
    })
    .then(d => {
      const h = document.getElementById('header');
      if (h) h.innerHTML = d;
    })
    .catch(e => console.error("Header error:", e));

  // // تحميل الفوتر
  // fetch('pages/footer.html')
  //   .then(r => {
  //     console.log("Footer status:", r.status);
  //     return r.text();
  //   })
  //   .then(d => {
  //     const f = document.getElementById('footer');
  //     if (f) f.innerHTML = d;
  //     console.log("Footer inserted!");

  //     // تفعيل AOS بعد الإدراج
  //     if (typeof AOS !== 'undefined') {
  //       setTimeout(() => AOS.refresh(), 300);
  //     }

  //     // ضمان الظهور
  //     const footerEl = document.querySelector('.site-footer');
  //     if (footerEl) {
  //       footerEl.style.display = 'block';
  //       footerEl.style.visibility = 'visible';
  //       footerEl.style.opacity = '1';
  //     }
  //   })
  //   .catch(e => console.error("Footer error:", e));
});
