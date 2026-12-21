const members = [
  {
    name: "Зінченко Юрій",
    role: "Голова студентської ради",
    bio: "Керує діяльністю студентської ради, координує роботу її відділів та представляє інтереси студентів.",
    specialty:
      "G7 Автоматизація, комп’ютерно-інтегровані технології та робототехніка",
    photo: "golova",
    email: "zinchenko.yurii1625@vu.cdu.edu.ua",
  },
  {
    name: "Гордієнко Олександр",
    role: "Виборний представник",
    bio: "Представляє інтереси студентів, бере участь у роботі студентської ради та підтримує студентські ініціативи.",
    specialty: "F6 Інформаційні системи та технології",
    photo: "viborniy",
    email: "hordiienko.oleksandr1623@vu.cdu.edu.ua",
  },
  {
    name: "Кошельник Дар’я",
    role: "Заступник голови студентської ради",
    bio: "Допомагає голові в організації роботи студентської ради та бере на себе його обов’язки за відсутності або за дорученням.",
    specialty: "A4.04 Середня освіта (Математика)",
    photo: "zastupnik",
    email: "koshelnyk.daria1625@vu.cdu.edu.ua",
  },
  {
    name: "Немцан Анастасія",
    role: "Відділ освіти та науки",
    bio: "Організовує освітні й наукові заходи, підтримує студентські ініціативи та збирає пропозиції щодо покращення навчального процесу.",
    specialty: "A4.04 Середня освіта (Математика)",
    photo: "osvitaInayka",
    email: "nemtsan.anastasiia1624@vu.cdu.edu.ua",
  },
  {
    name: "Тернавська Вікторія",
    role: "Культурно-мистецький відділ",
    bio: "Організовує культурні заходи, концерти та конкурси, підтримує творчі ініціативи студентів і розвиває культурне життя університету.",
    specialty:
      "G7 Автоматизація, комп’ютерно-інтегровані технології та робототехніка",
    photo: "kultornomistetskiy",
    email: "ternavska.viktoriia1625@vu.cdu.edu.ua",
  },
  {
    name: "Зайцева Анна",
    role: "Спортивний відділ",
    bio: "Організовує спортивні заходи та змагання, підтримує студентські спортивні ініціативи й популяризує здоровий спосіб життя.",
    specialty: "A4.09 Середня освіта (Інформатика)",
    photo: "sportivniy",
    email: "zaitseva.anna1626@vu.cdu.edu.ua",
  },
  {
    name: "Бабак Каріна",
    role: "Благодійний відділ",
    bio: "Організовує благодійні збори та волонтерські заходи, залучає студентів до допомоги військовим і тим, хто цього потребує.",
    specialty: "A4.04 Середня освіта (Математика)",
    photo: "blagodiyniy",
    email: "babak.karina1625@vu.cdu.edu.ua",
  },
  {
    name: "Харченко Анна",
    role: "Інформаційний відділ",
    bio: "Висвітлює діяльність студентської ради, створює інформаційні та медіаматеріали й інформує студентів про важливі події університету.",
    specialty: "A4.04 Середня освіта (Математика)",
    photo: "informatiyniy",
    email: "kharchenko.anna1626@vu.cdu.edu.ua",
  },
  {
    name: "Алієва Софія",
    role: "Відділ зовнішніх зв'язків",
    bio: "Налагоджує співпрацю з іншими студентськими радами та організаціями, шукає партнерів і можливості для спільних проєктів.",
    specialty: "E6 Прикладна фізика та наноматеріали",
    photo: "zovnishizvaski",
    email: "aliieva.sofiia1625@vu.cdu.edu.ua",
  },
  {
    name: "Солодар Вікторія",
    role: "Відділ проєктного менеджменту",
    bio: "Розробляє та координує студентські проєкти, шукає можливості для їх реалізації й допомагає втілювати студентські ініціативи.",
    specialty: "A4.09 Середня освіта (Інформатика)",
    photo: "menedzer",
    email: "solodar.viktoriia1624@vu.cdu.edu.ua",
  },
  {
    name: "Журавель Софія",
    role: "Секретар",
    bio: "Веде документацію студентської ради, фіксує рішення засідань і відповідає за оформлення та збереження протоколів.",
    specialty:
      "G7 Автоматизація, комп’ютерно-інтегровані технології та робототехніка",
    photo: "sekretar",
    email: "zhuravel.sofiia1625@vu.cdu.edu.ua",
  },
];

const card = document.getElementById("memberCard");
const slider = document.getElementById("memberSlider");
const photoEl = document.getElementById("memberPhoto");
const nameEl = document.getElementById("memberName");
const roleEl = document.getElementById("memberRole");
const bioEl = document.getElementById("memberBio");
const specEl = document.getElementById("memberSpecialty");
const dotsEl = document.getElementById("memberDots");
const counterEl = document.getElementById("memberCounter");
const contactEl = document.getElementById("memberContact");
const emailEl = document.getElementById("memberEmail");

let current = 0;

let copyTimer;

const pad = (n) => String(n).padStart(2, "0");

// крапки
members.forEach((m, i) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "slider__dot";
  dot.setAttribute("aria-label", `Показати: ${m.name}`);
  dot.addEventListener("click", () => show(i, i > current ? "next" : "prev"));
  dotsEl.appendChild(dot);
});

const PHOTO_DIR = "assets/img/students/";
const PHOTO_SIZES = "(max-width: 560px) 220px, 268px";

const photoSet = (name) => {
  const base = PHOTO_DIR + (name || "placeholder");
  return {
    srcset: `${base}_small.webp 270w, ${base}_big.webp 540w`,
    src: `${base}_big.webp`, // запасний варіант для старих браузерів
  };
};

const preload = (name) => {
  const p = photoSet(name);
  const img = new Image();
  img.sizes = PHOTO_SIZES;
  img.srcset = p.srcset;
  img.src = p.src;
};

function show(index, direction = "next", animate = true) {
  current = (index + members.length) % members.length;
  const m = members[current];

  const p = photoSet(m.photo);
  photoEl.sizes = PHOTO_SIZES;
  photoEl.srcset = p.srcset;
  photoEl.src = p.src;
  photoEl.alt = m.name;

  nameEl.textContent = m.name;
  roleEl.textContent = m.role;
  bioEl.textContent = m.bio || "";
  specEl.textContent = m.specialty || "";

  clearTimeout(copyTimer);
  if (m.email) {
    emailEl.textContent = m.email;
    emailEl.dataset.email = m.email;
    contactEl.hidden = false;
  } else {
    emailEl.textContent = "";
    delete emailEl.dataset.email;
    contactEl.hidden = true;
  }

  [...dotsEl.children].forEach((d, i) => {
    d.classList.toggle("is-active", i === current);
    d.setAttribute("aria-current", i === current ? "true" : "false");
  });
  counterEl.textContent = `${pad(current + 1)}/${pad(members.length)}`;

  if (animate) {
    card.classList.remove("is-next", "is-prev");
    void card.offsetWidth;
    card.classList.add(direction === "next" ? "is-next" : "is-prev");
  }

  preload(members[(current + 1) % members.length].photo);
  preload(members[(current - 1 + members.length) % members.length].photo);
}

// на старті без зайвого ривка анімації:
show(0, "next", false);

const next = () => show(current + 1, "next");
const prev = () => show(current - 1, "prev");

document.getElementById("nextMember").addEventListener("click", next);
document.getElementById("prevMember").addEventListener("click", prev);

slider.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") next();
  if (e.key === "ArrowLeft") prev();
});

let startX = 0,
  startY = 0;
slider.addEventListener(
  "touchstart",
  (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  },
  { passive: true },
);
slider.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - startX;
  const dy = e.changedTouches[0].clientY - startY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy))
    dx < 0 ? next() : prev();
});

emailEl.addEventListener("click", async () => {
  const email = emailEl.dataset.email;
  if (!email) return;

  try {
    await navigator.clipboard.writeText(email);
    emailEl.textContent = "Скопійовано!";
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      if (emailEl.dataset.email === email) {
        emailEl.textContent = email;
      }
    }, 1500);
  } catch {
    // якщо браузер заблокував доступ до буфера (наприклад, при відкритті файлу без HTTPS/localhost)
  }
});

// колаж діяльність
// знмінювать кількість якщо додаю фото
const PHOTO_COUNT = 8;
const photoPool = Array.from(
  { length: PHOTO_COUNT },
  (_, i) => `assets/img/collage/${i + 1}.webp`,
);

const shuffle = (arr) => {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const queue = shuffle([...photoPool]);
const onScreen = new Set();

function takeNext() {
  for (let k = 0; k < queue.length; k++) {
    const src = queue.shift();
    queue.push(src);
    if (!onScreen.has(src)) return src;
  }
  return null;
}

const slots = [...document.querySelectorAll(".collage__slot")];

slots.forEach((slot, slotIndex) => {
  const layers = [0, 1].map(() => {
    const img = document.createElement("img");
    img.alt = "";
    img.decoding = "async";
    slot.appendChild(img);
    return img;
  });

  let active = 0;
  let currentSrc = null;
  let timer = null;
  let started = false;
  const canRotate = photoPool.length > slots.length;

  const init = () => {
    currentSrc = takeNext();
    onScreen.add(currentSrc);
    layers[0].src = currentSrc;
    layers[0].classList.add("is-active");
  };

  const change = () => {
    const src = takeNext();
    if (!src) return;
    const loader = new Image();
    loader.onload = () => {
      const hidden = 1 - active;
      layers[hidden].src = src;
      layers[hidden].classList.add("is-active");
      layers[active].classList.remove("is-active");
      onScreen.delete(currentSrc);
      onScreen.add(src);
      currentSrc = src;
      active = hidden;
    };
    loader.src = src;
  };

  const start = () => {
    if (canRotate && !timer)
      timer = setInterval(change, 4000 + slotIndex * 1300);
  };
  const stop = () => {
    clearInterval(timer);
    timer = null;
  };

  new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        if (!started) {
          started = true;
          init();
        }
        start();
      } else {
        stop();
      }
    },
    { rootMargin: "200px" },
  ).observe(slot);
});

// документи
document.querySelectorAll(".doc").forEach((doc) => {
  const btn = doc.querySelector(".doc__head");
  btn.addEventListener("click", () => {
    const open = !doc.classList.contains("is-open");

    document.querySelectorAll(".doc.is-open").forEach((d) => {
      if (d !== doc) {
        d.classList.remove("is-open");
        d.querySelector(".doc__head").setAttribute("aria-expanded", "false");
      }
    });

    doc.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
  });
});

// бургер
const burger = document.getElementById("burger");
const nav = document.getElementById("mainNav");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  burger.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Закрити меню" : "Відкрити меню");
}

burger.addEventListener("click", () => {
  setMenu(!nav.classList.contains("is-open"));
});

nav
  .querySelectorAll("a")
  .forEach((a) => a.addEventListener("click", () => setMenu(false)));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".header")) setMenu(false);
});

window.matchMedia("(min-width: 761px)").addEventListener("change", (e) => {
  if (e.matches) setMenu(false);
});

const yearEl = document.getElementById("currentYear");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// опитування
const tabBtns = [...document.querySelectorAll(".tabs__btn")];

function selectTab(btn) {
  tabBtns.forEach((b) => {
    const on = b === btn;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-selected", String(on));
    b.tabIndex = on ? 0 : -1;
    document.getElementById(b.getAttribute("aria-controls")).hidden = !on;
  });
}

tabBtns.forEach((btn, i) => {
  btn.addEventListener("click", () => selectTab(btn));
  btn.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const nextBtn =
      tabBtns[
        (i + (e.key === "ArrowRight" ? 1 : -1) + tabBtns.length) %
          tabBtns.length
      ];
    nextBtn.focus();
    selectTab(nextBtn);
  });
});

// порожній стан: показати текст, якщо карток немає
document.querySelectorAll(".tabs__panel").forEach((panel) => {
  const hasItems = panel.querySelector("[data-list]").children.length > 0;
  panel.querySelector("[data-empty]").hidden = hasItems;
});
