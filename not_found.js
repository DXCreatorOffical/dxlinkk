/* DX OFFICIAL — subtle particles, pointer glow, and back-button feedback */
(() => {
  "use strict";

  const canvas = document.getElementById("particleCanvas");
  const ctx = canvas?.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pointer = { x: -1000, y: -1000 };
  let particles = [];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let animationId = 0;

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const amount = Math.min(62, Math.max(22, Math.floor(width / 17)));
    particles = Array.from({ length: amount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + 0.45,
      speed: Math.random() * 0.22 + 0.06,
      drift: (Math.random() - 0.5) * 0.18,
      alpha: Math.random() * 0.48 + 0.12,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function drawParticles(time = 0) {
    if (!ctx || reducedMotion) return;
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      p.y -= p.speed;
      p.x += p.drift;
      if (p.y < -5) { p.y = height + 5; p.x = Math.random() * width; }
      if (p.x < -5) p.x = width + 5;
      if (p.x > width + 5) p.x = -5;

      const twinkle = 0.65 + Math.sin(time * 0.0012 + p.phase) * 0.35;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(210, 174, 255, ${p.alpha * twinkle})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = "rgba(174, 105, 255, .8)";
      ctx.fill();
    }
    ctx.shadowBlur = 0;
    animationId = requestAnimationFrame(drawParticles);
  }

  if (canvas && ctx) {
    resizeCanvas();
    if (!reducedMotion) animationId = requestAnimationFrame(drawParticles);
    window.addEventListener("resize", resizeCanvas, { passive: true });
  }

  // Subtle pointer light follows the user's cursor on devices that support it.
  if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      document.body.style.background = `
        radial-gradient(360px circle at ${pointer.x}px ${pointer.y}px, rgba(126, 73, 174, .10), transparent 72%),
        radial-gradient(ellipse at 50% 35%, rgba(91, 39, 143, .23), transparent 42%),
        linear-gradient(145deg, #10091b 0%, #0b0713 55%, #10091d 100%)`;
    }, { passive: true });
  }

  const backButton = document.getElementById("backButton");
  backButton?.addEventListener("click", () => {
    backButton.classList.add("is-loading");
    const label = backButton.querySelector("span:nth-child(2)");
    if (label) label.textContent = "Membuka beranda...";
  });

  // If this page is opened from another page, Escape also returns to the links page.
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") window.location.href = "../index.html";
  });

  window.addEventListener("pagehide", () => {
    if (animationId) cancelAnimationFrame(animationId);
  });
})();
