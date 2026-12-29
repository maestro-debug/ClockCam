(() => {
  const c = window.CLOCKCAM || {};
  const $ = id => document.getElementById(id);

  /* Config wiring */
  document.querySelectorAll("[data-cfg]").forEach(el => { const v = c[el.dataset.cfg]; if (v) el.textContent = v; });
  document.querySelectorAll("[data-mail]").forEach(el => { if (c.supportEmail) { el.href = "mailto:" + c.supportEmail; el.textContent = c.supportEmail; } });
  document.querySelectorAll("[data-app]").forEach(el => { if (c.appUrl) el.href = c.appUrl; });
  if ($("year")) $("year").textContent = new Date().getFullYear();

  /* Paddle checkout */
  const isPlaceholder = v => !v || /REPLACE_ME|PASTE_|x{6,}/i.test(v);
  let paddleReady = false;
  if (window.Paddle && !isPlaceholder(c.paddleToken)) {
    try {
      if (c.paddleEnv === "sandbox") Paddle.Environment.set("sandbox");
      Paddle.Initialize({
        token: c.paddleToken,
        checkout: { settings: { successUrl: location.origin + "/success.html" } }
      });
      paddleReady = true;
    } catch (err) {
      console.error("Paddle failed to initialise:", err);
    }
  }
  document.querySelectorAll("[data-buy]").forEach(el => {
    el.href = "#";
    el.addEventListener("click", e => {
      e.preventDefault();
      if (!paddleReady || isPlaceholder(c.paddlePriceId)) {
        alert("Checkout is not configured yet. Add your Paddle token and price ID in config.js.");
        return;
      }
      Paddle.Checkout.open({ items: [{ priceId: c.paddlePriceId, quantity: 1 }] });
    });
  });

  /* Hero clock */
  const h = $("hHand"), m = $("mHand"), s = $("sHand"), dig = $("heroTime");
  if (h) {
    const pad = n => String(n).padStart(2, "0");
    const tick = () => {
      const d = new Date(), sec = d.getSeconds(), min = d.getMinutes() + sec / 60, hr = d.getHours() % 12 + min / 60;
      s.setAttribute("transform", `rotate(${sec * 6} 50 50)`);
      m.setAttribute("transform", `rotate(${min * 6} 50 50)`);
      h.setAttribute("transform", `rotate(${hr * 30} 50 50)`);
      dig.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(sec)}`;
    };
    tick(); setInterval(tick, 1000);
  }

  /* Demo gallery */
  const wrap = $("demos"), lb = $("lightbox"), lbBody = $("lbBody");
  if (wrap && Array.isArray(c.demos)) {
    c.demos.slice(0, 5).forEach((d, i) => {
      const fig = document.createElement("figure"); fig.className = "slot";
      const frame = document.createElement("button"); frame.type = "button"; frame.className = "frame";
      frame.setAttribute("aria-label", "View demo " + (i + 1));
      const cap = document.createElement("figcaption"); cap.textContent = d.caption || "";
      const placeholder = () => {
        frame.innerHTML = ""; frame.disabled = true; frame.classList.add("empty");
        const p = document.createElement("div"); p.className = "ph";
        p.innerHTML = '<span aria-hidden="true">＋</span><b></b><small></small>';
        p.querySelector("b").textContent = "Demo " + (i + 1);
        p.querySelector("small").textContent = d.src || "media/demo" + (i + 1) + ".mp4";
        frame.appendChild(p);
      };
      const isVid = /\.(mp4|webm|mov|m4v)(\?|$)/i.test(d.src || "");
      if (!d.src) placeholder();
      else {
        const el = document.createElement(isVid ? "video" : "img");
        if (isVid) { Object.assign(el, { muted: true, loop: true, autoplay: true, playsInline: true, preload: "metadata" }); el.setAttribute("muted", ""); el.setAttribute("playsinline", ""); if (d.poster) el.poster = d.poster; }
        else { el.loading = "lazy"; el.alt = d.caption || "ClockCam demo " + (i + 1); }
        el.style.objectFit = d.fit === "contain" ? "contain" : "cover";
        el.addEventListener("error", placeholder, { once: true });
        el.src = d.src; frame.appendChild(el);
        frame.addEventListener("click", () => {
          if (!lb || frame.disabled) return;
          lbBody.innerHTML = "";
          const big = document.createElement(isVid ? "video" : "img");
          big.src = d.src;
          if (isVid) { big.controls = true; big.autoplay = true; big.playsInline = true; big.setAttribute("playsinline", ""); }
          else big.alt = d.caption || "";
          lbBody.appendChild(big);
          $("lbCap").textContent = d.caption || "";
          lb.showModal ? lb.showModal() : lb.setAttribute("open", "");
        });
      }
      fig.append(frame, cap); wrap.appendChild(fig);
    });
    const step = () => (wrap.querySelector(".slot")?.offsetWidth || 200) + 16;
    $("prev")?.addEventListener("click", () => wrap.scrollBy({ left: -step(), behavior: "smooth" }));
    $("next")?.addEventListener("click", () => wrap.scrollBy({ left: step(), behavior: "smooth" }));
  }
  if (lb) {
    const close = () => { lbBody.innerHTML = ""; lb.close ? lb.close() : lb.removeAttribute("open"); };
    $("lbClose").addEventListener("click", close);
    lb.addEventListener("click", e => { if (e.target === lb) close(); });
    lb.addEventListener("cancel", () => { lbBody.innerHTML = ""; });
  }
})();
