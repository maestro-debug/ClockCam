(() => {
  const c = window.CLOCKCAM || {};
  document.querySelectorAll("[data-cfg]").forEach(el => { const v = c[el.dataset.cfg]; if (v) el.textContent = v; });
  document.querySelectorAll("[data-mail]").forEach(el => { if (c.supportEmail) { el.href = "mailto:" + c.supportEmail; el.textContent = c.supportEmail; } });
  document.querySelectorAll("[data-app]").forEach(el => { if (c.appUrl) el.href = c.appUrl; });
  document.querySelectorAll("[data-buy]").forEach(el => {
    el.href = c.paymentLink || "#";
    el.addEventListener("click", e => {
      if (!c.paymentLink || c.paymentLink.includes("REPLACE_ME")) {
        e.preventDefault();
        alert("Checkout is not configured yet. Add your payment link in config.js.");
      }
    });
  });
  const y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
})();
