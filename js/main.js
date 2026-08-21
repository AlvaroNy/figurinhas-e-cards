/* =============================================================
   main.js — Figurinhas e Cards
   Lê o CONFIG (js/config.js) e liga toda a interface.
   ============================================================= */
(function () {
  "use strict";

  const CFG = window.CONFIG || {};
  const PLACEHOLDER = "COLE_AQUI_O_LINK_DO_WHATSAPP";
  const whatsappOk = CFG.whatsappLink && CFG.whatsappLink !== PLACEHOLDER;

  /* -----------------------------------------------------------
     ANALYTICS — estrutura pronta para o futuro.
     Basta plugar Google Analytics / Meta Pixel aqui depois.
     ----------------------------------------------------------- */
  function trackEvent(name, params) {
    params = params || {};
    // Google Analytics (gtag) — descomente ao configurar:
    // if (typeof gtag === "function") gtag("event", name, params);
    // Meta Pixel — descomente ao configurar:
    // if (typeof fbq === "function") fbq("trackCustom", name, params);
    if (window.console && console.debug) console.debug("[track]", name, params);
  }
  window.trackEvent = trackEvent;

  /* -----------------------------------------------------------
     TOAST — aviso simples quando o link não está configurado
     ----------------------------------------------------------- */
  let toastTimer;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 4200);
  }

  /* -----------------------------------------------------------
     LINKS DO WHATSAPP
     ----------------------------------------------------------- */
  const whatsappEls = document.querySelectorAll(".js-whatsapp");
  whatsappEls.forEach(function (el) {
    if (whatsappOk) {
      el.setAttribute("href", CFG.whatsappLink);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
    el.addEventListener("click", function (e) {
      const origem = el.getAttribute("data-track") || "desconhecido";
      trackEvent("click_whatsapp", { origem: origem });
      if (!whatsappOk) {
        e.preventDefault();
        showToast("O link do grupo ainda não foi configurado. Edite js/config.js (whatsappLink).");
      }
    });
  });

  /* LINKS DO INSTAGRAM */
  const instaEls = document.querySelectorAll(".js-instagram");
  instaEls.forEach(function (el) {
    if (CFG.instagramLink) el.setAttribute("href", CFG.instagramLink);
    el.addEventListener("click", function () {
      trackEvent("click_instagram", {});
    });
  });

  /* -----------------------------------------------------------
     TEXTOS DINÂMICOS (a partir do CONFIG)
     ----------------------------------------------------------- */
  const yearEl = document.getElementById("footerYear");
  if (yearEl) yearEl.textContent = CFG.year || new Date().getFullYear();

  const heroNote = document.getElementById("heroNote");
  if (heroNote && CFG.auctionTime) {
    heroNote.innerHTML =
      "Leilões frequentes • <strong>" + CFG.auctionTime + "</strong> • Comunidade de colecionadores";
  }

  /* -----------------------------------------------------------
     HEADER — muda de estilo ao rolar
     ----------------------------------------------------------- */
  const header = document.getElementById("siteHeader");
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 24) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* -----------------------------------------------------------
     REVEAL — anima elementos ao entrar na viewport
     ----------------------------------------------------------- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* -----------------------------------------------------------
     PARALLAX suave nos cards do hero (leve, opcional)
     ----------------------------------------------------------- */
  if (!prefersReduced) {
    const stack = document.querySelector(".cards-stack");
    const hero = document.querySelector(".hero");
    if (stack && hero && window.matchMedia("(pointer: fine)").matches) {
      hero.addEventListener("mousemove", function (e) {
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        stack.style.transform =
          "rotateY(" + (x * 8) + "deg) rotateX(" + (-y * 8) + "deg)";
      });
      hero.addEventListener("mouseleave", function () {
        stack.style.transform = "";
      });
    }
  }
})();
