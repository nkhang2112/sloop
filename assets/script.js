// SLOOP simple interactions

(function () {
  const nav = document.querySelector(".nav");
  const burger = document.querySelector("#hamburger");
  if (burger && nav) {
    burger.addEventListener("click", () => {
      nav.classList.toggle("mobile-open");
    });
  }

  // optional: fake submit for demo (replace with real backend later)
  const form = document.querySelector("form[data-demo-submit='true']");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = form.querySelector("button[type='submit']");
      if (btn) {
        const old = btn.textContent;
        btn.textContent = "Submitted ✓";
        btn.disabled = true;
        setTimeout(() => {
          btn.textContent = old;
          btn.disabled = false;
          form.reset();
        }, 1600);
      }
    });
  }
})();
