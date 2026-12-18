/**
 * ============================================================================
 * PUSAT KONFIGURASI WEBSITE (EDIT DATA PROFIL & URL TOMBOL DI SINI)
 * ============================================================================
 */
const SITE_CONFIG = {
  profile: {
    name: "DX CREATOR",
    bio: "Content Creator • Digital Artist • Gamer",
    avatarUrl: "assets/avatar.png",
    footer: "© 2026 DX OFFICIAL • MADE WITH PASSION"
  },

  qris: {
    imageUrl: "assets/qris.png",
    merchantName: "DX OFFICIAL STORE"
  },

  // Daftar Tombol Utama Vertikal
  // type: "modal" akan membuka popup QRIS, type: "link" akan membuka URL
  links: [
    {
      title: "Donasi Via QRIS",
      subtitle: "Dukung kreator & operasional konten",
      type: "modal",
      icon: "qris",
      featured: true
    },
    {
      title: "Follow On TikTok",
      subtitle: "Follow On Tiktok For The Updates",
      url: "https://www.tiktok.com/@dxcreatoroffc",
      type: "link",
      icon: "tiktok"
    },
    {
      title: "YouTube Channel",
      subtitle: "Subscribe untuk video & live stream",
      url: "pages/not_found.html",
      type: "link",
      icon: "youtube"
    },
    {
      title: "Saluran WhatsApp",
      subtitle: "Bergabung ke saluran WhatsApp",
      url: "https://whatsapp.com/channel/0029VbFHDiw6xCSYDcvImH1D",
      type: "link",
      icon: "whatsapp"
    },
    {
      title: "Telegram",
      subtitle: "Komunitas & Info Update Terbaru",
      url: "pages/not_found.html",
      type: "link",
      icon: "telegram"
    }
  ],

  // Ikon Media Sosial Tambahan di Bagian Bawah
  socials: [
    { name: "Instagram", url: "https://www.instagram.com/dxcreatoroffc", icon: "instagram" },
    { name: "Discord", url: "pages/not_found.html", icon: "discord" },
    { name: "X / Twitter", url: "pages/not_found.html", icon: "x" }
  ]
};

/**
 * ============================================================================
 * KOLEKSI IKON SVG PROFESIONAL
 * ============================================================================
 */
const ICONS = {
  qris: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect><path d="M14 14h3v3h-3z"></path><path d="M20 14v3h-3"></path><path d="M14 20h7"></path></svg>`,
  tiktok: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>`,
  youtube: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.14.48.22.55.34.07.12.07.69-.17 1.37z"/></svg>`,
  telegram: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
  discord: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>`
};

/**
 * ============================================================================
 * INISIALISASI DOM & RENDER KONTEN
 * ============================================================================
 */
document.addEventListener("DOMContentLoaded", () => {
  initProfile();
  renderLinks();
  renderSocials();
  initModalAndActions();
  initStarfield();
});

function initProfile() {
  document.getElementById("profileName").textContent = SITE_CONFIG.profile.name;
  document.getElementById("profileBio").textContent = SITE_CONFIG.profile.bio;
  document.getElementById("profileAvatar").src = SITE_CONFIG.profile.avatarUrl;
  document.getElementById("footerText").textContent = SITE_CONFIG.profile.footer;
  document.getElementById("qrisImage").src = SITE_CONFIG.qris.imageUrl;
  document.getElementById("downloadQrisBtn").href = SITE_CONFIG.qris.imageUrl;
}

function renderLinks() {
  const container = document.getElementById("linksContainer");
  container.innerHTML = "";

  SITE_CONFIG.links.forEach((item, index) => {
    const isModal = item.type === "modal";
    const el = document.createElement(isModal ? "button" : "a");

    el.className = `link-btn ${item.featured ? "featured" : ""}`;
    el.style.animationDelay = `${0.12 * (index + 1)}s`;

    if (isModal) {
      el.type = "button";
      el.addEventListener("click", (e) => {
        createRipple(e, el);
        openQrisModal();
      });
    } else {
      el.href = item.url;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
      el.addEventListener("click", (e) => createRipple(e, el));
    }

    el.innerHTML = `
      <span class="btn-left">
        <span class="btn-icon-box">${ICONS[item.icon] || ICONS.arrow}</span>
        <span class="btn-text-group">
          <span>${escapeHTML(item.title)}</span>
          ${item.subtitle ? `<span class="btn-subtext">${escapeHTML(item.subtitle)}</span>` : ""}
        </span>
      </span>
      <span class="btn-arrow">${ICONS.arrow}</span>
    `;

    container.appendChild(el);
  });
}

function renderSocials() {
  const bar = document.getElementById("socialMiniBar");
  bar.innerHTML = "";

  SITE_CONFIG.socials.forEach((soc) => {
    const a = document.createElement("a");
    a.className = "mini-social-link";
    a.href = soc.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.title = soc.name;
    a.setAttribute("aria-label", soc.name);
    a.innerHTML = ICONS[soc.icon] || "";
    bar.appendChild(a);
  });
}

/**
 * ============================================================================
 * EFEK RIPPLE, MODAL QRIS & TOAST NOTIFICATION
 * ============================================================================
 */
function createRipple(event, button) {
  const circle = document.createElement("span");
  const diameter = Math.max(button.clientWidth, button.clientHeight);
  const radius = diameter / 2;
  const rect = button.getBoundingClientRect();

  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${event.clientX - rect.left - radius}px`;
  circle.style.top = `${event.clientY - rect.top - radius}px`;
  circle.classList.add("ripple");

  const existingRipple = button.querySelector(".ripple");
  if (existingRipple) existingRipple.remove();

  button.appendChild(circle);
}

const qrisModal = document.getElementById("qrisModal");

function openQrisModal() {
  qrisModal.classList.add("active");
}

function closeQrisModal() {
  qrisModal.classList.remove("active");
}

function initModalAndActions() {
  document.getElementById("closeModalBtn").addEventListener("click", closeQrisModal);

  qrisModal.addEventListener("click", (e) => {
    if (e.target === qrisModal) closeQrisModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && qrisModal.classList.contains("active")) {
      closeQrisModal();
    }
  });

  // Salin nama merchant QRIS
  document.getElementById("copyMerchantBtn").addEventListener("click", () => {
    copyToClipboard(SITE_CONFIG.qris.merchantName, `Merchant "${SITE_CONFIG.qris.merchantName}" disalin!`);
  });

  // Bagikan URL Profil
  document.getElementById("shareProfileBtn").addEventListener("click", async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: SITE_CONFIG.profile.name,
          text: SITE_CONFIG.profile.bio,
          url: shareUrl
        });
        return;
      } catch (_) {
        // Fallback ke clipboard jika dibatalkan
      }
    }
    copyToClipboard(shareUrl, "Link profil berhasil disalin!");
  });
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  document.getElementById("toastMessage").textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

function copyToClipboard(text, successMessage) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => showToast(successMessage));
  } else {
    const input = document.createElement("input");
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    document.body.removeChild(input);
    showToast(successMessage);
  }
}

function escapeHTML(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[m]);
}

/**
 * ============================================================================
 * ANIMASI PARTIKEL BINTANG & KOSMOS (HTML5 CANVAS)
 * ============================================================================
 */
function initStarfield() {
  const canvas = document.getElementById("starfield");
  const ctx = canvas.getContext("2d");

  let width, height, particles;
  const colors = ["#ffffff", "#e9d5ff", "#c084fc", "#38bdf8", "#f0abfc"];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    createParticles();
  }

  function createParticles() {
    const count = Math.min(Math.floor((width * height) / 11000), 110);
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.7 + 0.4,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22 - 0.08,
      alpha: Math.random() * 0.7 + 0.2,
      pulseSpeed: Math.random() * 0.02 + 0.005
    }));
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.alpha += Math.sin(Date.now() * p.pulseSpeed) * 0.008;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0.15, Math.min(0.95, p.alpha));
      ctx.fill();
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", resize);
  resize();
  animate();
}