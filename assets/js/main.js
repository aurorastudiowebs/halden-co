/* Halden & Co. — site behaviour (vanilla JS, no build step)
   Bilingual (EN / RO) via window.I18N — every rendered string goes through t(). */
(function () {
  "use strict";
  const H = window.HALDEN;
  const I = window.I18N;
  const t = I.t;
  const tr = H.tr;
  const doc = document;
  const $ = (s, el = doc) => el.querySelector(s);
  const $$ = (s, el = doc) => Array.from(el.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const page = doc.body.dataset.page;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rerenders = [];
  const onLang = (fn) => rerenders.push(fn);
  doc.documentElement.classList.add("js");

  /* ---------- Icons (Lucide-style line icons, inline SVG sprite) ---------- */
  const ICONS = {
    arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    "arrow-ur": '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    bed: '<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 17h20"/>',
    bath: '<path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.7 3 4 3.7 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><path d="M2 12h20"/><path d="M7 19v2"/><path d="M17 19v2"/>',
    area: '<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    "check-circle": '<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    "chev-l": '<path d="m15 18-6-6 6-6"/>',
    "chev-r": '<path d="m9 18 6-6-6-6"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4"/><path d="m15.4 6.5-6.8 4"/>',
  };
  const sprite = doc.createElement("div");
  sprite.setAttribute("aria-hidden", "true");
  sprite.style.display = "none";
  sprite.innerHTML =
    '<svg xmlns="http://www.w3.org/2000/svg">' +
    Object.entries(ICONS).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join("") +
    "</svg>";
  doc.body.prepend(sprite);
  const icon = (name, cls = "") => `<svg class="icon ${cls}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;

  /* ---------- Language switcher ---------- */
  const langSwitch = (extra = "") => `
    <div class="lang-switch ${extra}" role="group" data-i18n-attr="aria-label:lang.label" aria-label="${t("lang.label")}">
      <button type="button" data-lang="en" lang="en" aria-label="English">EN</button>
      <span class="lang-switch__sep" aria-hidden="true"></span>
      <button type="button" data-lang="ro" lang="ro" aria-label="Română">RO</button>
    </div>`;
  const syncLangUI = () => {
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === I.lang)));
  };
  doc.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]");
    if (b) I.set(b.dataset.lang);
  });

  /* ---------- Shared header & footer ---------- */
  const NAV = [
    ["index.html", "nav.home", "home"],
    ["properties.html", "nav.properties", "properties"],
    ["index.html#philosophy", "nav.philosophy", "philosophy"],
    ["index.html#advisors", "nav.advisors", "advisors"],
    ["contact.html", "nav.contact", "contact"],
  ];
  const navActive = page === "property" ? "properties" : page;
  const brand = (labelled) => `
    <a class="brand" href="index.html"${labelled ? ` data-i18n-attr="aria-label:brand.home" aria-label="${t("brand.home")}"` : ""}>
      <span class="brand__name">Halden <em>&amp;</em> Co.</span>
      <span class="brand__tag" data-i18n="brand.tag">${t("brand.tag")}</span>
    </a>`;

  const header = $("#site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `
      <div class="container nav">
        ${brand(true)}
        <nav data-i18n-attr="aria-label:nav.primary" aria-label="${t("nav.primary")}">
          <ul class="nav__links">
            ${NAV.map(([href, key, id]) => `<li><a href="${href}" data-i18n="${key}"${id === navActive ? ' aria-current="page"' : ""}>${t(key)}</a></li>`).join("")}
          </ul>
        </nav>
        <div class="nav__actions">
          ${langSwitch("lang-switch--header")}
          <a class="nav__fav" href="properties.html?saved=1" data-i18n-attr="aria-label:nav.saved" aria-label="${t("nav.saved")}">
            ${icon("heart")}<span class="nav__fav-count" data-fav-count>0</span>
          </a>
          <a class="btn nav__cta" href="contact.html" data-i18n="nav.cta">${t("nav.cta")}</a>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="${t("nav.open")}">
            <span class="menu-toggle__lines"></span>
          </button>
        </div>
      </div>`;
    header.insertAdjacentHTML(
      "afterend",
      `<div class="mobile-menu" id="mobile-menu" aria-hidden="true">
        <ul>${NAV.map(([href, key]) => `<li><a href="${href}" data-i18n="${key}">${t(key)}</a></li>`).join("")}</ul>
        <div class="mobile-menu__foot">
          ${langSwitch("lang-switch--menu")}
          <span>Beverly Hills · Palm Beach · Aspen · New York</span>
          <a href="tel:+13105550142">+1 (310) 555-0142</a>
          <a href="mailto:private@halden.example">private@halden.example</a>
        </div>
      </div>`
    );
  }

  const footer = $("#site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container">
        <div class="footer__top">
          <div class="footer__intro">
            ${brand(false)}
            <p class="muted footer__about" data-i18n="footer.about">${t("footer.about")}</p>
            <form class="newsletter" data-newsletter novalidate>
              <label for="nl-email" class="sr-only" data-i18n="footer.emailLabel">${t("footer.emailLabel")}</label>
              <input id="nl-email" type="email" name="email" autocomplete="email" required
                     data-i18n-attr="placeholder:footer.emailPh" placeholder="${t("footer.emailPh")}" />
              <button type="submit" data-i18n-attr="aria-label:footer.subscribe" aria-label="${t("footer.subscribe")}">${icon("arrow")}</button>
            </form>
            <p class="newsletter-msg" role="status" aria-live="polite"></p>
          </div>
          <div>
            <h2 class="footer__title" data-i18n="footer.explore">${t("footer.explore")}</h2>
            <ul class="footer__list">
              <li><a href="properties.html" data-i18n="footer.all">${t("footer.all")}</a></li>
              <li><a href="properties.html?type=Estate" data-i18n="footer.estates">${t("footer.estates")}</a></li>
              <li><a href="properties.html?type=Penthouse" data-i18n="footer.penthouses">${t("footer.penthouses")}</a></li>
              <li><a href="properties.html?type=Beach%20House" data-i18n="footer.beach">${t("footer.beach")}</a></li>
              <li><a href="properties.html?saved=1" data-i18n="footer.saved">${t("footer.saved")}</a></li>
            </ul>
          </div>
          <div>
            <h2 class="footer__title" data-i18n="footer.offices">${t("footer.offices")}</h2>
            <ul class="footer__list">
              <li>Beverly Hills</li><li>Palm Beach</li><li>Aspen</li><li>New York</li>
            </ul>
          </div>
          <div>
            <h2 class="footer__title" data-i18n="footer.contact">${t("footer.contact")}</h2>
            <ul class="footer__list">
              <li><a href="tel:+13105550142">+1 (310) 555-0142</a></li>
              <li><a href="mailto:private@halden.example">private@halden.example</a></li>
              <li><a href="contact.html" data-i18n="nav.cta">${t("nav.cta")}</a></li>
            </ul>
          </div>
        </div>
        <div class="footer__word" aria-hidden="true">Halden</div>
        <div class="footer__bottom">
          <span data-i18n="footer.rights">${t("footer.rights", { year: new Date().getFullYear() })}</span>
          <span class="footer__concept" data-i18n="footer.concept">${t("footer.concept")}</span>
          <p class="credit" data-i18n="footer.credit">${t("footer.credit")}</p>
        </div>
      </div>`;
  }

  /* Translate everything now that shared chrome exists (static keys are captured first). */
  I.apply(doc);
  syncLangUI();

  /* ---------- Header behaviour ---------- */
  if (header) {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle("is-solid", y > 40 || doc.body.classList.contains("nav-solid"));
      header.classList.toggle("is-hidden", y > 500 && y > lastY && !doc.body.classList.contains("menu-open"));
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const toggle = $(".menu-toggle", header);
    const menu = $("#mobile-menu");
    const setMenu = (open) => {
      doc.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", t(open ? "nav.close" : "nav.open"));
      menu.setAttribute("aria-hidden", String(!open));
      if (open) setTimeout(() => $("a", menu).focus(), 300);
    };
    toggle.addEventListener("click", () => setMenu(!doc.body.classList.contains("menu-open")));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
    doc.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && doc.body.classList.contains("menu-open")) { setMenu(false); toggle.focus(); }
    });
    window.matchMedia("(min-width: 1100px)").addEventListener("change", (m) => { if (m.matches) setMenu(false); });
    onLang(() => toggle.setAttribute("aria-label", t(doc.body.classList.contains("menu-open") ? "nav.close" : "nav.open")));
  }

  /* ---------- Toast ---------- */
  const toast = doc.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  doc.body.append(toast);
  let toastTimer;
  const showToast = (msg) => {
    toast.innerHTML = `${icon("check-circle")}<span>${msg}</span>`;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  };

  /* ---------- Favourites ---------- */
  const FAV_KEY = "halden:saved";
  const readFavs = () => { try { return new Set(JSON.parse(localStorage.getItem(FAV_KEY) || "[]")); } catch { return new Set(); } };
  const favs = readFavs();
  const saveFavs = () => { try { localStorage.setItem(FAV_KEY, JSON.stringify([...favs])); } catch {} };
  const syncFavUI = () => {
    $$("[data-fav-count]").forEach((el) => { el.textContent = favs.size; el.classList.toggle("has-items", favs.size > 0); });
    $$("[data-fav]").forEach((btn) => {
      const on = favs.has(btn.dataset.fav);
      const p = H.properties.find((x) => x.id === btn.dataset.fav);
      btn.setAttribute("aria-pressed", String(on));
      if (p) btn.setAttribute("aria-label", t(on ? "fav.remove" : "fav.save", { title: p.title }));
    });
  };
  doc.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-fav]");
    if (!btn) return;
    e.preventDefault();
    const id = btn.dataset.fav;
    const p = H.properties.find((x) => x.id === id);
    if (!p) return;
    if (favs.has(id)) { favs.delete(id); showToast(t("toast.removed", { title: p.title })); }
    else { favs.add(id); showToast(t("toast.saved", { title: p.title })); }
    saveFavs();
    btn.classList.remove("pop"); void btn.offsetWidth; btn.classList.add("pop");
    syncFavUI();
    doc.dispatchEvent(new CustomEvent("favs:change"));
  });
  onLang(syncFavUI);

  /* ---------- Property card (adapted from 21st.dev Property Preview Card) ---------- */
  const cardHTML = (p, i = 0, opts = {}) => {
    const loc = tr(p, "location");
    return `
    <article class="p-card ${opts.entering ? "is-entering" : ""}" style="--i:${opts.reveal ? i % 3 : i}"${opts.reveal ? " data-reveal" : ""}>
      <div class="p-card__media">
        <img src="${H.img(p.images[0], 900, 675)}" srcset="${H.srcset(p.images[0], 0.75)}" sizes="(min-width: 900px) 45vw, 100vw"
             alt="${esc(`${p.title}, ${loc}`)}" loading="lazy" decoding="async" width="900" height="675" />
        <div class="p-card__badges">
          <span class="badge${p.status === "Off-Market" ? " badge--dark" : ""}">${t("status." + p.status)}</span>
        </div>
        <span class="p-card__go" aria-hidden="true">${icon("arrow-ur")}</span>
        <button class="fav-btn" type="button" data-fav="${p.id}" aria-pressed="false" aria-label="${esc(t("fav.save", { title: p.title }))}">${icon("heart")}</button>
      </div>
      <div class="p-card__body">
        <div class="p-card__head">
          <div>
            <p class="p-card__meta">${t("type." + p.type)} <span aria-hidden="true">·</span> ${p.year}</p>
            <h3 class="p-card__title"><a href="property.html?id=${p.id}">${p.title}</a></h3>
            <p class="p-card__loc">${icon("pin")}${loc}</p>
          </div>
          <span class="price-pill">${I.moneyShort(p.price)}</span>
        </div>
        <div class="p-card__stats">
          <div class="p-card__stat">${icon("bed")}<span>${t("card.beds", { n: p.beds })}</span></div>
          <div class="p-card__stat">${icon("bath")}<span>${t("card.baths", { n: p.baths })}</span></div>
          <div class="p-card__stat">${icon("area")}<span>${I.area(p.area)}</span></div>
        </div>
      </div>
    </article>`;
  };

  /* ---------- Reveal on scroll ---------- */
  let revealObserver;
  const observeReveals = (root = doc) => {
    const els = $$("[data-reveal]:not(.is-in)", root);
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add("is-in"); revealObserver.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    }
    els.forEach((el) => revealObserver.observe(el));
  };
  /* Re-rendered content that is already on screen should simply be shown. */
  const showNow = (root) => $$("[data-reveal]", root).forEach((el) => el.classList.add("is-in"));

  /* Word-by-word lighting for statements (re-split after each language change) */
  const wordBlocks = [];
  const splitWords = (el) => {
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = doc.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) frag.append(part);
            else { const s = doc.createElement("span"); s.className = "word"; s.textContent = part; frag.append(s); }
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains("word")) walk(n);
      });
    };
    walk(el);
    return $$(".word", el);
  };
  const updateWords = () => {
    const vh = window.innerHeight;
    wordBlocks.forEach((b) => {
      if (reduceMotion) { b.words.forEach((w) => w.classList.add("is-lit")); return; }
      const r = b.el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const n = Math.round(progress * b.words.length);
      b.words.forEach((w, i) => w.classList.toggle("is-lit", i < n));
    });
  };
  const initWords = () => {
    $$('[data-reveal="words"]').forEach((el) => wordBlocks.push({ el, words: splitWords(el) }));
    if (!wordBlocks.length) return;
    updateWords();
    window.addEventListener("scroll", updateWords, { passive: true });
    window.addEventListener("resize", updateWords);
    onLang(() => { wordBlocks.forEach((b) => { b.words = splitWords(b.el); }); updateWords(); });
  };

  /* Count-up numbers (locale-aware decimals) */
  const initCounters = () => {
    const io = "IntersectionObserver" in window
      ? new IntersectionObserver((entries) => {
          entries.forEach((en) => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
        }, { threshold: 0.6 })
      : null;
    function run(el) {
      const target = parseFloat(el.dataset.count);
      const dec = (el.dataset.count.split(".")[1] || "").length;
      if (reduceMotion) { el.textContent = I.num(target, dec); return; }
      const t0 = performance.now();
      const tick = (now) => {
        const k = Math.min(1, (now - t0) / 1800);
        el.textContent = I.num(target * (1 - Math.pow(1 - k, 4)), dec);
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    $$("[data-count]").forEach((el) => {
      if (!io) return run(el);
      if (!reduceMotion) el.textContent = I.num(0, (el.dataset.count.split(".")[1] || "").length);
      io.observe(el);
    });
  };

  /* Parallax */
  const initParallax = () => {
    const els = $$("[data-parallax]");
    if (!els.length || reduceMotion) return;
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      els.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const offset = (r.top + r.height / 2 - vh / 2) * -(parseFloat(el.dataset.parallax) || 0.1);
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  };

  /* ---------- Forms (demo: validated, stored locally, nothing is sent) ---------- */
  const validators = {
    required: (v) => v.trim().length > 0,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    phone: (v) => !v.trim() || /^[+()\d\s.-]{7,}$/.test(v.trim()),
  };
  const validateField = (input) => {
    const field = input.closest(".field");
    if (!field) return true;
    let ok = true;
    if (input.required) ok = input.type === "checkbox" ? input.checked : validators.required(input.value);
    if (ok && input.type === "email" && input.value) ok = validators.email(input.value);
    if (ok && input.type === "tel") ok = validators.phone(input.value);
    field.classList.toggle("has-error", !ok);
    input.setAttribute("aria-invalid", String(!ok));
    const err = $(".field__error", field);
    if (err) {
      if (!err.id) err.id = `${input.id || input.name}-error`;
      if (!ok) input.setAttribute("aria-describedby", err.id); else input.removeAttribute("aria-describedby");
    }
    return ok;
  };
  $$("form[data-validate]").forEach((form) => {
    $$("input, select, textarea", form).forEach((el) => {
      el.addEventListener("blur", () => { if (el.value && el.type !== "checkbox") validateField(el); });
      el.addEventListener("input", () => { if (el.closest(".field")?.classList.contains("has-error")) validateField(el); });
      el.addEventListener("change", () => { if (el.closest(".field")?.classList.contains("has-error")) validateField(el); });
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const inputs = $$("input, select, textarea", form).filter((el) => el.closest(".field"));
      const results = inputs.map(validateField);
      const firstBad = inputs[results.indexOf(false)];
      if (firstBad) { firstBad.focus(); return; }
      const btn = $('[type="submit"]', form);
      btn.disabled = true;
      btn.classList.add("is-busy");
      btn.innerHTML = `<span>${t("form.sending")}</span>`;
      const data = Object.fromEntries(new FormData(form).entries());
      try {
        const log = JSON.parse(localStorage.getItem("halden:enquiries") || "[]");
        log.push({ form: form.dataset.validate, lang: I.lang, at: new Date().toISOString(), ...data });
        localStorage.setItem("halden:enquiries", JSON.stringify(log.slice(-20)));
      } catch {}
      setTimeout(() => {
        form.classList.add("is-sent");
        const success = $(".form-success", form);
        if (success) { success.setAttribute("tabindex", "-1"); success.focus({ preventScroll: true }); }
      }, 700);
    });
  });

  $$("[data-newsletter]").forEach((form) => {
    const msg = form.nextElementSibling;
    let state = "";
    const show = () => { msg.textContent = state ? t(state) : ""; };
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("input", form);
      if (!validators.email(input.value)) { state = "newsletter.invalid"; show(); input.focus(); return; }
      state = "newsletter.ok"; show();
      form.reset();
    });
    onLang(show);
  });

  /* ---------- Page: Home ---------- */
  const initHome = () => {
    const featured = $("#featured-grid");
    const agentsEl = $("#agents");

    const render = (first) => {
      if (featured) {
        featured.innerHTML = H.properties.filter((p) => p.featured).slice(0, 4).map((p, i) => cardHTML(p, i, { reveal: true })).join("");
        if (!first) showNow(featured);
      }
      $$("[data-collection-count]").forEach((el) => {
        const key = el.dataset.collectionCount;
        el.textContent = t("count.collection", { n: H.properties.filter((p) => p.region === key).length });
      });
      if (agentsEl) {
        agentsEl.innerHTML = Object.values(H.agents).map((a, i) => `
          <article class="agent" data-reveal style="--i:${i}">
            <div class="agent__photo">
              <img src="${H.img(a.photo, 600, 750)}" alt="${esc(t("agent.portrait", { name: a.name }))}" loading="lazy" width="600" height="750" />
              <span class="badge agent__sold">${t("agent.sold", { v: I.moneyShort(a.soldValue) })}</span>
            </div>
            <div>
              <h3 class="agent__name">${a.name}</h3>
              <p class="agent__role">${tr(a, "role")} · ${tr(a, "region")}</p>
            </div>
            <div class="agent__links">
              <a class="icon-btn" href="tel:${a.phone.replace(/[^+\d]/g, "")}" aria-label="${esc(t("agent.call", { name: a.name }))}">${icon("phone")}</a>
              <a class="icon-btn" href="mailto:${a.email}" aria-label="${esc(t("agent.email", { name: a.name }))}">${icon("mail")}</a>
            </div>
          </article>`).join("");
        if (!first) showNow(agentsEl);
      }
      syncFavUI();
    };
    render(true);
    onLang(() => render(false));

    const heroSearch = $("#hero-search");
    if (heroSearch) {
      heroSearch.addEventListener("submit", (e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        new FormData(heroSearch).forEach((v, k) => { if (v) params.set(k, v); });
        window.location.href = `properties.html${params.toString() ? "?" + params : ""}`;
      });
    }

    // Testimonials
    const slides = $$(".quote__slide");
    const dots = $$(".quote__dot");
    if (slides.length) {
      let current = 0;
      let timer;
      const go = (n) => {
        current = (n + slides.length) % slides.length;
        slides.forEach((s, i) => { s.classList.toggle("is-active", i === current); s.setAttribute("aria-hidden", String(i !== current)); });
        dots.forEach((d, i) => d.setAttribute("aria-current", String(i === current)));
      };
      const start = () => { clearInterval(timer); if (!reduceMotion) timer = setInterval(() => go(current + 1), 7000); };
      dots.forEach((d, i) => d.addEventListener("click", () => { go(i); start(); }));
      const wrap = $(".quote");
      wrap.addEventListener("mouseenter", () => clearInterval(timer));
      wrap.addEventListener("mouseleave", start);
      wrap.addEventListener("focusin", () => clearInterval(timer));
      go(0);
      start();
    }
  };

  /* ---------- Page: Listings ---------- */
  const initListings = () => {
    const grid = $("#listing-grid");
    const form = $("#filters");
    const count = $("#results-count");
    const empty = $(".empty-state");
    const meta = $("#portfolio-meta");
    const params = new URLSearchParams(location.search);
    const regions = [...new Set(H.properties.map((p) => p.region))].sort();
    const types = [...new Set(H.properties.map((p) => p.type))].sort();

    const fillOptions = () => {
      [[form.region, regions, "region."], [form.type, types, "type."]].forEach(([sel, values, prefix]) => {
        const keep = sel.value;
        $$("option:not([value=''])", sel).forEach((o) => o.remove());
        values
          .map((v) => [v, t(prefix + v)])
          .sort((x, y) => x[1].localeCompare(y[1], I.locale()))
          .forEach(([v, label]) => sel.insertAdjacentHTML("beforeend", `<option value="${v}">${label}</option>`));
        sel.value = keep;
      });
    };
    fillOptions();

    ["q", "region", "type", "price", "beds", "sort"].forEach((k) => { if (params.has(k) && form[k]) form[k].value = params.get(k); });
    const savedToggle = $("#saved-only");
    savedToggle.checked = params.get("saved") === "1";

    const apply = (animate = true) => {
      const q = form.q.value.trim().toLowerCase();
      const region = form.region.value;
      const type = form.type.value;
      const [min, max] = (form.price.value || "0-Infinity").split("-").map(Number);
      const beds = Number(form.beds.value || 0);
      const savedOnly = savedToggle.checked;

      const haystack = (p) => [
        p.title, p.location, p.type, p.summary, p.features.join(" "),
        p.ro.location || "", p.ro.summary || "", (p.ro.features || []).join(" "),
        t("type." + p.type), t("region." + p.region),
      ].join(" ").toLowerCase();

      const list = H.properties.filter((p) =>
        (!q || haystack(p).includes(q)) &&
        (!region || p.region === region) &&
        (!type || p.type === type) &&
        p.price >= min && p.price <= (max || Infinity) &&
        p.beds >= beds &&
        (!savedOnly || favs.has(p.id))
      );
      const sort = form.sort.value;
      if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
      else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
      else if (sort === "size") list.sort((a, b) => b.area - a.area);
      else if (sort === "newest") list.sort((a, b) => b.year - a.year);

      grid.innerHTML = list.map((p, i) => cardHTML(p, i, { entering: animate && !reduceMotion })).join("");
      empty.classList.toggle("is-visible", list.length === 0);
      $("p", empty).textContent = t(savedOnly && favs.size === 0 ? "empty.saved" : "empty.none");
      count.innerHTML = t("count.results", { n: list.length, saved: savedOnly });
      if (meta) meta.textContent = t("count.portfolio", { n: H.properties.length, d: regions.length });
      syncFavUI();

      const next = new URLSearchParams();
      ["q", "region", "type", "price", "beds", "sort"].forEach((k) => { if (form[k].value) next.set(k, form[k].value); });
      if (savedOnly) next.set("saved", "1");
      history.replaceState(null, "", `${location.pathname}${next.toString() ? "?" + next : ""}`);
    };

    let debounce;
    form.addEventListener("input", (e) => {
      clearTimeout(debounce);
      debounce = setTimeout(apply, e.target.name === "q" ? 220 : 0);
    });
    form.addEventListener("submit", (e) => { e.preventDefault(); apply(); });
    savedToggle.addEventListener("change", () => apply());
    form.sort.addEventListener("change", () => apply());
    $$("[data-reset]").forEach((b) => b.addEventListener("click", () => { form.reset(); savedToggle.checked = false; apply(); }));
    doc.addEventListener("favs:change", () => { if (savedToggle.checked) apply(false); });
    onLang(() => { fillOptions(); apply(false); });
    apply(false);
  };

  /* ---------- Page: Property detail ---------- */
  const initProperty = () => {
    const id = new URLSearchParams(location.search).get("id");
    const p = H.properties.find((x) => x.id === id) || H.properties[0];
    const a = H.agents[p.agent];
    const gallery = $("#gallery");
    const calc = $("#calc");

    const render = (first) => {
      const loc = tr(p, "location");
      doc.title = t("prop.docTitle", { title: p.title, location: loc });
      const meta = $('meta[name="description"]');
      if (meta) meta.setAttribute("content", tr(p, "summary"));

      $("[data-p='crumb']").textContent = p.title;
      $("[data-p='status']").textContent = t("status." + p.status);
      $("[data-p='type']").textContent = t("type." + p.type);
      $("[data-p='title']").textContent = p.title;
      $("[data-p='location']").textContent = loc;
      $("[data-p='summary']").textContent = tr(p, "summary");
      $("[data-p='price']").textContent = I.money(p.price);
      $("[data-p='fav']").dataset.fav = p.id;

      gallery.innerHTML = p.images.slice(0, 3).map((imgId, i) => `
        <button class="gallery__item" type="button" data-open="${i}" aria-label="${esc(t("prop.openPhoto", { i: i + 1, n: p.images.length }))}">
          <img src="${H.img(imgId, i === 0 ? 1600 : 900)}" srcset="${H.srcset(imgId)}" sizes="${i === 0 ? "(min-width: 900px) 66vw, 100vw" : "33vw"}"
               alt="${esc(i === 0 ? t("prop.altExterior", { title: p.title }) : t("prop.altInterior", { title: p.title, i }))}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} />
          ${i === 0 ? `<span class="badge badge--dark gallery__more">${icon("grid")}&nbsp;${t("prop.viewAll", { n: p.images.length })}</span>` : ""}
        </button>`).join("");

      const lot = p.lotAcres == null ? t("prop.fullFloor")
        : t("prop.acres", { v: I.lang === "ro" ? I.num(p.lotAcres * 0.404686, 2) : I.num(p.lotAcres, 1) });
      $("#facts").innerHTML = [
        ["bed", "prop.bedrooms", p.beds],
        ["bath", "prop.bathrooms", p.baths],
        ["area", "prop.interior", I.area(p.area)],
        ["leaf", "prop.grounds", lot],
        ["calendar", "prop.completed", p.year],
      ].map(([ic, key, val]) => `<div class="fact"><div class="fact__label">${icon(ic)}${t(key)}</div><div class="fact__value">${val}</div></div>`).join("");

      $("#description").innerHTML = tr(p, "description").map((x) => `<p>${x}</p>`).join("");
      $("#features").innerHTML = tr(p, "features").map((f) => `<li>${icon("check")}${f}</li>`).join("");

      $("#agent-mini").innerHTML = `
        <img src="${H.img(a.photo, 160, 160)}" alt="${esc(t("agent.portrait", { name: a.name }))}" width="64" height="64" />
        <div><strong>${a.name}</strong><span>${tr(a, "role")}</span></div>`;
      $("#agent-call").href = `tel:${a.phone.replace(/[^+\d]/g, "")}`;
      $("#agent-call").setAttribute("aria-label", t("agent.call", { name: a.name }));
      $("#agent-mail").href = `mailto:${a.email}?subject=${encodeURIComponent(p.title)}`;
      $("#agent-mail").setAttribute("aria-label", t("agent.email", { name: a.name }));
      $("#enquiry-property").value = `${p.title}, ${p.location}`;
      $("#enquiry-success").textContent = t("prop.success", { agent: a.name.split(" ")[0] });

      const similar = H.properties
        .filter((x) => x.id !== p.id)
        .sort((x, y) => (y.region === p.region) - (x.region === p.region) || Math.abs(x.price - p.price) - Math.abs(y.price - p.price))
        .slice(0, 3);
      $("#similar").innerHTML = similar.map((x, i) => cardHTML(x, i, { reveal: true })).join("");
      if (!first) showNow($("#similar"));

      compute();
      syncFavUI();
      if (lb.open) show(idx);
      renderThumbs();
    };

    // Share
    $("#share-btn").addEventListener("click", async () => {
      const data = { title: p.title, text: tr(p, "summary"), url: location.href };
      try {
        if (navigator.share) await navigator.share(data);
        else { await navigator.clipboard.writeText(location.href); showToast(t("toast.link")); }
      } catch {}
    });

    // Mortgage calculator
    const updateRange = (r) => r.style.setProperty("--fill", `${((r.value - r.min) / (r.max - r.min)) * 100}%`);
    function compute() {
      const down = Number(calc.down.value) / 100;
      const rate = Number(calc.rate.value) / 100 / 12;
      const years = Number(calc.term.value);
      const principal = p.price * (1 - down);
      const n = years * 12;
      const pay = rate === 0 ? principal / n : (principal * rate) / (1 - Math.pow(1 + rate, -n));
      $("#out-down").textContent = `${calc.down.value}% · ${I.money(Math.round(p.price * down))}`;
      $("#out-rate").textContent = `${I.num(Number(calc.rate.value), 2)}%`;
      $("#out-term").textContent = t("prop.years", { n: years });
      $("#out-pay").textContent = t("prop.perMonth", { v: I.money(Math.round(pay)) });
      $$("input[type=range]", calc).forEach(updateRange);
    }
    calc.addEventListener("input", compute);

    // Lightbox
    const lb = $("#lightbox");
    const lbImg = $("#lb-img");
    const lbCount = $("#lb-count");
    const thumbs = $("#lb-thumbs");
    let idx = 0;
    function renderThumbs() {
      thumbs.innerHTML = p.images.map((imgId, i) => `<button type="button" data-thumb="${i}" aria-label="${esc(t("prop.showPhoto", { i: i + 1 }))}" aria-current="${i === idx}"><img src="${H.img(imgId, 160, 112)}" alt="" /></button>`).join("");
    }
    function show(n) {
      idx = (n + p.images.length) % p.images.length;
      lbImg.src = H.img(p.images[idx], 2000);
      lbImg.alt = t("prop.altPhoto", { title: p.title, i: idx + 1 });
      lbCount.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(p.images.length).padStart(2, "0")}`;
      $$("[data-thumb]", thumbs).forEach((b, i) => b.setAttribute("aria-current", String(i === idx)));
    }
    let opener;
    gallery.addEventListener("click", (e) => {
      const b = e.target.closest("[data-open]");
      if (!b) return;
      opener = b;
      show(Number(b.dataset.open));
      lb.showModal();
    });
    $("#lb-prev").addEventListener("click", () => show(idx - 1));
    $("#lb-next").addEventListener("click", () => show(idx + 1));
    $("#lb-close").addEventListener("click", () => lb.close());
    thumbs.addEventListener("click", (e) => { const b = e.target.closest("[data-thumb]"); if (b) show(Number(b.dataset.thumb)); });
    lb.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lightbox__stage")) lb.close(); });
    lb.addEventListener("close", () => opener && opener.isConnected && opener.focus());
    let touchX = null;
    lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
      touchX = null;
    });

    render(true);
    onLang(() => render(false));
  };

  /* ---------- Page: Contact ---------- */
  const initContact = () => {
    const topic = new URLSearchParams(location.search).get("topic");
    if (topic) { const r = $(`input[name="interest"][value="${CSS.escape(topic)}"]`); if (r) r.checked = true; }
  };

  /* ---------- Boot ---------- */
  if (page === "home") initHome();
  if (page === "properties") initListings();
  if (page === "property") initProperty();
  if (page === "contact") initContact();
  syncFavUI();
  initWords();
  observeReveals();
  initCounters();
  initParallax();

  doc.addEventListener("i18n:change", () => {
    syncLangUI();
    rerenders.forEach((fn) => fn());
    observeReveals();
  });
})();
