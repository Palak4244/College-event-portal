/* ABES FEST 2026 - all website functionality (Vanilla JavaScript, ES6). */
"use strict";

/* ========== 1. CONTENT (edit here) ========== */
const FEST_START = "2026-12-28T09:00:00+05:30";
const FEST_END = "2026-12-30T20:00:00+05:30";

const EVENTS = [
  { id: "coding", name: "Coding Competition", category: "Technical", date: "2026-12-28", start: "10:00 AM", end: "12:00 PM", venue: "Computer Lab 1", team: "Individual", image: "coding.svg",
    desc: "Solve algorithm problems against the clock.", rules: ["Use C, C++, Java or Python.", "No internet access during the round.", "Ties are broken by submission time."] },
  { id: "hackathon", name: "Hackathon", category: "Technical", date: "2026-12-29", start: "9:00 AM", end: "5:00 PM", venue: "Innovation Lab", team: "2 to 4 members", image: "hackathon.svg",
    desc: "Build a working prototype in one day.", rules: ["The theme is revealed at the start.", "Bring your own laptops.", "Each team presents a live demo."] },
  { id: "dance", name: "Dance Competition", category: "Cultural", date: "2026-12-28", start: "3:00 PM", end: "6:00 PM", venue: "Main Auditorium", team: "Solo or group", image: "dance.svg",
    desc: "Show your moves in classical, folk or western style.", rules: ["Time limit is 5 minutes.", "Submit your music before the event.", "No fire or water props."] },
  { id: "singing", name: "Singing Competition", category: "Cultural", date: "2026-12-29", start: "2:00 PM", end: "4:30 PM", venue: "Seminar Hall", team: "Solo or duet", image: "singing.svg",
    desc: "Take the stage and let your voice shine.", rules: ["Time limit is 4 minutes.", "Karaoke tracks are allowed.", "Lyrics must be suitable for all audiences."] },
  { id: "photography", name: "Photography Competition", category: "Creative", date: "2026-12-28", start: "11:00 AM", end: "1:00 PM", venue: "Central Lawn", team: "Individual", image: "photography.svg",
    desc: "Capture the colours and energy of the fest.", rules: ["Photos must be taken during the fest.", "Submit up to 3 photos.", "Only basic colour correction is allowed."] },
  { id: "quiz", name: "Quiz Competition", category: "Literary", date: "2026-12-30", start: "10:00 AM", end: "12:00 PM", venue: "Seminar Hall", team: "2 members", image: "quiz.svg",
    desc: "Test your general and technical knowledge.", rules: ["A written round selects the finalists.", "Phones are not allowed.", "The quizmaster's decision is final."] },
  { id: "debate", name: "Debate Competition", category: "Literary", date: "2026-12-30", start: "1:00 PM", end: "3:00 PM", venue: "Conference Room", team: "Individual", image: "debate.svg",
    desc: "Argue your side with logic and confidence.", rules: ["Topics are given 30 minutes before.", "Each speaker gets 3 minutes.", "Speak in Hindi or English."] },
  { id: "gaming", name: "Gaming Tournament", category: "Gaming", date: "2026-12-30", start: "11:00 AM", end: "4:00 PM", venue: "Computer Lab 3", team: "Squad of 4", image: "gaming.svg",
    desc: "Battle it out in a knockout e-sports contest.", rules: ["Matches follow a knockout format.", "Cheats or mods lead to disqualification.", "Report 30 minutes early."] }
];

const ANNOUNCEMENTS = [
  { type: "Registration deadline", text: "Online registration closes on 24 December 2026 at 11:59 PM." },
  { type: "Event update", text: "The Hackathon runs for the full day on 29 December." },
  { type: "Venue change", text: "The Singing Competition has moved to the Seminar Hall." },
  { type: "Important instructions", text: "Carry your college ID card and reach the venue 30 minutes early." }
];

/* ========== 2. HELPERS ========== */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

/* Creates an element. textContent keeps user input safe (no innerHTML). */
const create = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

const formatDate = iso => new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
const findEvent = id => EVENTS.find(event => event.id === id);

let toastTimer;
const notify = (message, isError = false) => {
  $(".toast")?.remove();
  const toast = create("div", { className: `toast${isError ? " error-toast" : ""}`, textContent: message });
  toast.setAttribute("role", isError ? "alert" : "status");
  document.body.append(toast);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.remove(), 4000);
};

/* ========== 3. NAVIGATION ========== */
const menuToggle = $(".menu-toggle");
const navLinks = $(".nav-links");
const setMenu = open => {
  navLinks.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", open);
};
menuToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks.addEventListener("click", event => event.target.closest("a") && setMenu(false));
/* Smooth scrolling for in-page links is handled by "scroll-behavior: smooth" in CSS. */

/* ========== 4. COUNTDOWN ========== */
const countdown = $("#countdown");
if (countdown) {
  const update = () => {
    const now = Date.now();
    const left = new Date(FEST_START).getTime() - now;
    if (left <= 0) {
      countdown.hidden = true;
      $("#countdown-message").textContent = now < new Date(FEST_END).getTime() ? "The fest is live now!" : "The fest has concluded. See you next year!";
      return;
    }
    const seconds = Math.floor(left / 1000);
    const units = { Days: Math.floor(seconds / 86400), Hours: Math.floor(seconds / 3600) % 24, Minutes: Math.floor(seconds / 60) % 60, Seconds: seconds % 60 };
    countdown.replaceChildren(...Object.entries(units).map(([label, value]) =>
      create("div", {}, create("strong", { textContent: String(value).padStart(2, "0") }), create("span", { textContent: label }))));
  };
  update();
  setInterval(update, 1000);
}

/* ========== 5. ANNOUNCEMENTS ========== */
$("#announcement-list")?.append(...ANNOUNCEMENTS.map(item =>
  create("article", { className: "notice" },
    create("h3", { textContent: item.type }),
    create("p", { textContent: item.text }))));

/* ========== 6. EVENT CARDS AND DETAILS POPUP ========== */
const detailItems = event => [
  `📅 ${formatDate(event.date)}`,
  `⏰ ${event.start} to ${event.end}`,
  `📍 ${event.venue}`
].map(text => create("li", { textContent: text }));

const registerLink = event => create("a", { className: "btn", href: `register.html?event=${event.id}`, textContent: "Register" });

const openDetails = event => {
  const dialog = $("#event-dialog");
  const close = create("button", { type: "button", className: "btn btn-outline", textContent: "Close" });
  close.addEventListener("click", () => dialog.close());
  dialog.replaceChildren(create("div", { className: "dialog-body" },
    create("span", { className: "badge", textContent: event.category }),
    create("h2", { id: "dialog-title", textContent: event.name }),
    create("p", { textContent: event.desc }),
    create("ul", { className: "details" }, ...detailItems(event), create("li", { textContent: `👥 ${event.team}` })),
    create("h3", { textContent: "Rules" }),
    create("ul", {}, ...event.rules.map(rule => create("li", { textContent: rule }))),
    create("div", { className: "actions" }, registerLink(event), close)));
  dialog.showModal();
};

const eventCard = event => {
  const more = create("button", { type: "button", className: "btn btn-outline", textContent: "View Details" });
  more.addEventListener("click", () => openDetails(event));
  return create("article", { className: "card animate" },
    create("img", { src: `assets/images/${event.image}`, alt: `${event.name} illustration`, width: 800, height: 500, loading: "lazy" }),
    create("div", { className: "card-body" },
      create("span", { className: "badge", textContent: event.category }),
      create("h3", { textContent: event.name }),
      create("p", { textContent: event.desc }),
      create("ul", { className: "details" }, ...detailItems(event)),
      create("div", { className: "actions" }, registerLink(event), more)));
};

$("#featured-events")?.append(...["hackathon", "dance", "gaming"].map(id => eventCard(findEvent(id))));

/* Category filtering */
const eventList = $("#event-list");
if (eventList) {
  const showCategory = category => {
    eventList.replaceChildren(...EVENTS.filter(e => category === "All" || e.category === category).map(eventCard));
    $$("#category-filters button").forEach(button => button.setAttribute("aria-pressed", button.textContent === category));
  };
  ["All", ...new Set(EVENTS.map(e => e.category))].forEach(category => {
    const button = create("button", { type: "button", className: "chip", textContent: category });
    button.addEventListener("click", () => showCategory(category));
    $("#category-filters").append(button);
  });
  showCategory("All");
}

/* ========== 7. SCHEDULE ========== */
const scheduleBody = $("#schedule-body");
if (scheduleBody) {
  const to24 = time => {
    const [, hour, minute, period] = time.match(/(\d+):(\d+) (AM|PM)/);
    return `${String((hour % 12) + (period === "PM" ? 12 : 0)).padStart(2, "0")}:${minute}`;
  };
  const sorted = [...EVENTS].sort((a, b) => `${a.date} ${to24(a.start)}`.localeCompare(`${b.date} ${to24(b.start)}`));
  scheduleBody.append(...sorted.map(e => {
    const cells = { Event: e.name, Date: formatDate(e.date), Starts: e.start, Ends: e.end, Venue: e.venue };
    return create("tr", {}, ...Object.entries(cells).map(([label, value]) => {
      const cell = create("td", { textContent: value });
      cell.dataset.label = label;
      return cell;
    }));
  }));
}

/* ========== 8. FORM VALIDATION ========== */
const isName = v => /^[\p{L}\p{M} .'-]{3,50}$/u.test(v);
const RULES = {
  fullName: v => isName(v) || "Enter your full name (3 to 50 letters).",
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || "Enter a valid email address.",
  enrollment: v => /^[A-Za-z0-9/-]{6,20}$/.test(v) || "Enter 6 to 20 letters or digits.",
  branch: v => v !== "" || "Select your branch.",
  year: v => v !== "" || "Select your year.",
  phone: v => /^[6-9]\d{9}$/.test(v) || "Enter a 10-digit number starting with 6, 7, 8 or 9.",
  event: v => v !== "" || "Select an event.",
  message: v => v.length >= 10 || "Write at least 10 characters.",
  terms: (v, input) => input.checked || "Please accept the terms and conditions."
};

const validate = input => {
  const rule = RULES[input.name];
  if (!rule) return true; /* optional field */
  const result = rule(input.value.trim(), input);
  $(`#${input.id}-error`).textContent = result === true ? "" : result;
  input.setAttribute("aria-invalid", result !== true);
  return result === true;
};

/* Shared by both forms. onValid returns false to keep the typed values. */
const setupForm = (form, onValid) => {
  if (!form) return;
  form.noValidate = true;
  const fields = $$("input, select, textarea", form);
  fields.forEach(field => {
    field.addEventListener("blur", () => validate(field));
    ["input", "change"].forEach(type => field.addEventListener(type, () => field.getAttribute("aria-invalid") === "true" && validate(field)));
  });
  form.addEventListener("submit", submitEvent => {
    submitEvent.preventDefault();
    const invalid = fields.filter(field => !validate(field));
    if (invalid.length) {
      notify("Please correct the highlighted fields.", true);
      invalid[0].focus();
      return;
    }
    const data = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));
    if (onValid(data) !== false) {
      form.reset();
      fields.forEach(field => field.removeAttribute("aria-invalid"));
    }
  });
};

/* ========== 9. REGISTRATION AND localStorage ========== */
const STORAGE_KEY = "abesFestRegistrations";
const loadRegistrations = () => {
  try {
    const list = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(list) ? list : [];
  } catch { return []; }
};
const saveRegistrations = list => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); return true; }
  catch { return false; }
};
const generateId = () => `ABES26-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6).padEnd(4, "0")}`.toUpperCase();

const registerForm = $("#register-form");
if (registerForm) {
  const eventSelect = $("#event");
  eventSelect.append(...EVENTS.map(e => create("option", { value: e.id, textContent: e.name })));
  const preselected = new URLSearchParams(location.search).get("event");
  if (findEvent(preselected)) eventSelect.value = preselected;

  const renderRegistrations = () => {
    const list = loadRegistrations();
    $("#no-registrations").hidden = list.length > 0;
    $("#registration-list").replaceChildren(...list.map(item => {
      const remove = create("button", { type: "button", className: "chip", textContent: "Remove" });
      remove.addEventListener("click", () => {
        saveRegistrations(loadRegistrations().filter(r => r.id !== item.id));
        renderRegistrations();
        notify("Registration removed from this browser.");
      });
      return create("article", { className: "notice" },
        create("h3", { textContent: findEvent(item.event)?.name ?? "Event" }),
        create("p", { textContent: `${item.fullName} | ${item.id}` }),
        remove);
    }));
  };

  setupForm(registerForm, data => {
    const list = loadRegistrations();
    if (list.some(r => r.event === data.event && r.enrollment?.toLowerCase() === data.enrollment.toLowerCase())) {
      notify("This enrollment number is already registered for that event.", true);
      return false;
    }
    const id = generateId();
    const saved = saveRegistrations([...list, { ...data, id }]);
    $("#success-name").textContent = data.fullName;
    $("#success-event").textContent = findEvent(data.event).name;
    $("#success-id").textContent = id;
    $("#success-storage").textContent = saved ? "Saved in this browser's localStorage." : "Your browser blocked storage. Please note down this ID.";
    $("#success-dialog").showModal();
    renderRegistrations();
  });
  $("#success-close").addEventListener("click", () => $("#success-dialog").close());
  renderRegistrations();
}

/* ========== 10. CONTACT FORM AND SOCIAL PLACEHOLDERS ========== */
setupForm($("#contact-form"), data =>
  notify(`Thank you, ${data.fullName}! Message checked. (Demo: it is not sent anywhere.)`));

$$("[data-social]").forEach(button => button.addEventListener("click", () =>
  notify(`${button.dataset.social} link is a placeholder. Add the official page URL.`)));

/* ========== 11. GALLERY LIGHTBOX ========== */
const lightbox = $("#lightbox");
if (lightbox) {
  const items = $$(".gallery-item");
  let current = 0;
  const show = index => {
    current = (index + items.length) % items.length; /* wraps around at both ends */
    const image = $("img", items[current]);
    $("#lightbox-image").src = image.src;
    $("#lightbox-image").alt = image.alt;
    $("#lightbox-caption").textContent = `${image.alt} (${current + 1} of ${items.length})`;
  };
  items.forEach((item, index) => item.addEventListener("click", () => { show(index); lightbox.showModal(); }));
  $("#lightbox-prev").addEventListener("click", () => show(current - 1));
  $("#lightbox-next").addEventListener("click", () => show(current + 1));
  $("#lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
}

/* Clicking the dark area outside any popup closes it. */
$$("dialog").forEach(dialog => dialog.addEventListener("click", e => e.target === dialog && dialog.close()));
