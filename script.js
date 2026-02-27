const qs = (s, el = document) => el.querySelector(s);
const qsa = (s, el = document) => Array.from(el.querySelectorAll(s));

/** ===========
 *  NAV (mobile)
 *  =========== */
function setNav(open) {
  const toggle = qs("#navToggle");
  const menu = qs("#navMenu");
  if (!toggle || !menu) return;
  toggle.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("open", open);
}

(function nav() {
  const toggle = qs("#navToggle");
  const menu = qs("#navMenu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setNav(!isOpen);
  });

  qsa(".nav-link", menu).forEach((a) => a.addEventListener("click", () => setNav(false)));

  document.addEventListener("click", (e) => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    if (!isOpen) return;
    if (menu.contains(e.target) || toggle.contains(e.target)) return;
    setNav(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setNav(false);
  });
})();

/** ======================
 *  WHATSAPP + MESSENGER
 *  ====================== */
const BUSINESS_PHONE_E164 = "+12267820045"; // WhatsApp uses international format
const WHATSAPP_TEXT = "Hi Windsor Proof — I need help with: ";
const whatsappUrl = `https://wa.me/${BUSINESS_PHONE_E164.replace("+", "")}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;

// Messenger: you gave only “Windsor Proof” (no page URL). Put your real page link here when you have it.
const MESSENGER_PLACEHOLDER = "https://m.me/"; // TODO: replace with your page username, e.g. https://m.me/windsorproof
const messengerUrl = MESSENGER_PLACEHOLDER;

function bindLink(id, href) {
  const el = qs(id);
  if (el) el.href = href;
}

bindLink("#waHero", whatsappUrl);
bindLink("#waContact", whatsappUrl);
bindLink("#waBtn", whatsappUrl);
bindLink("#waInline", whatsappUrl);
bindLink("#waMobile", whatsappUrl);

bindLink("#msgHero", messengerUrl);
bindLink("#msgContact", messengerUrl);
bindLink("#msgBtn", messengerUrl);
bindLink("#msgInline", messengerUrl);

(function messengerWarn() {
  // If Messenger link hasn't been configured, add a subtle alert on click.
  const links = ["#msgHero", "#msgContact", "#msgBtn", "#msgInline"]
    .map(qs)
    .filter(Boolean);

  const isPlaceholder = messengerUrl.trim() === "https://m.me/";
  if (!isPlaceholder) return;

  links.forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      alert("Add your Messenger page link in script.js (messengerUrl) to enable this button.");
    });
  });
})();

/** ===========
 *  FORMS
 *  =========== */
function validatePhone(val) {
  const digits = (val || "").replace(/\D/g, "");
  return digits.length >= 10;
}

function setError(key, msg, form) {
  const el = qs(`[data-error-for="${key}"]`, form);
  if (el) el.textContent = msg || "";
}

function clearErrors(form) {
  qsa(".field-error", form).forEach((e) => (e.textContent = ""));
}

function fakeSubmit(form, successEl, successText) {
  // Replace this with your real submit (email API, backend, Formspree, etc.)
  const data = Object.fromEntries(new FormData(form).entries());
  console.log("Form submitted:", data);

  if (successEl) successEl.textContent = successText;
  form.reset();
}

(function leadForm() {
  const form = qs("#leadForm");
  const success = qs("#formSuccess");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors(form);
    if (success) success.textContent = "";

    const name = qs("#name", form);
    const phone = qs("#phone", form);
    const issue = qs("#issue", form);
    const urgency = qs("#urgency", form);

    let ok = true;
    if (!name.value.trim()) { setError("name", "Name is required.", form); ok = false; }
    if (!validatePhone(phone.value)) { setError("phone", "Enter a valid phone number.", form); ok = false; }
    if (!issue.value) { setError("issue", "Select an issue.", form); ok = false; }
    if (!urgency.value) { setError("urgency", "Select urgency.", form); ok = false; }

    if (!ok) return;

    fakeSubmit(form, success, "Submitted. We’ll contact you shortly. If urgent, please call now.");
  });
})();

(function contactForm() {
  const form = qs("#contactForm");
  const success = qs("#contactSuccess");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors(form);
    if (success) success.textContent = "";

    const name = qs("#cname", form);
    const phone = qs("#cphone", form);
    const issue = qs("#cissue", form);

    let ok = true;
    if (!name.value.trim()) { setError("cname", "Name is required.", form); ok = false; }
    if (!validatePhone(phone.value)) { setError("cphone", "Enter a valid phone number.", form); ok = false; }
    if (!issue.value) { setError("cissue", "Select an issue.", form); ok = false; }

    if (!ok) return;

    fakeSubmit(form, success, "Thanks — we received your request. If urgent, call (226) 782-0045.");
  });
})();

/** ===========
 *  REVIEWS SLIDER
 *  =========== */
(function reviewSlider() {
  const track = qs("#reviewTrack");
  const prev = qs("#revPrev");
  const next = qs("#revNext");
  if (!track || !prev || !next) return;

  const cards = () => qsa(".review-card", track);
  let index = 0;

  function cardWidth() {
    const first = cards()[0];
    if (!first) return 0;
    const styles = getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || "0") || 14;
    return first.getBoundingClientRect().width + gap;
  }

  function clamp(i) {
    const max = Math.max(0, cards().length - 1);
    return Math.max(0, Math.min(i, max));
  }

  function render() {
    const w = cardWidth();
    track.style.transform = `translateX(${-index * w}px)`;
  }

  prev.addEventListener("click", () => { index = clamp(index - 1); render(); });
  next.addEventListener("click", () => { index = clamp(index + 1); render(); });
  window.addEventListener("resize", () => render());

  render();
})();