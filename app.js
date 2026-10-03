(() => {
  "use strict";

  /* ───────── config ───────── */
  // Замените на реальную ссылку на бота / канал. Для каждого блогера добавляется ?start=<id>.
  const TG_BASE = "https://t.me/aura_ai_demo_bot";
  const tgUrl = (id) => (id ? `${TG_BASE}?start=${id}` : TG_BASE);
  const src = (n) => `assets/${n}.webp`;

  /* ───────── data ───────── */
  const B = [
    {
      id: "kai", name: "Kai Tanaka", handle: "@kai.builds", niche: "Tech & Startups", filter: "tech",
      c1: "#7c9bff", c2: "#b66bff", city: "Токио", followers: "842K", postsN: "1 240", reply: "96%",
      desc: "Строит AI-продукты и разбирает их по косточкам. Без воды, с цифрами.",
      bio: "Основатель из Токио. Каждый день тестирую новые AI-инструменты, делюсь тем, что реально экономит часы, и честно рассказываю, что не взлетело.",
      feed: [
        ["kai-p1", "Ночная сборка. Новый агент ушёл в прод в 03:12.", 18400],
        ["kai-p2", "Tokyo Tech Summit: почему 90% AI-стартапов умирают на онбординге.", 24100],
        ["kai-p3", "Крыша, ноутбук, закат. Лучший офис в городе.", 12700],
      ],
      stories: [
        ["kai-portrait", "Утро. Три задачи на сегодня."],
        ["kai-p1", "Релиз уже в проде."],
        ["kai-p2", "Сцена Tokyo Tech Summit."],
        ["kai-p3", "Закат — лучший код-ревью."],
      ],
      about: [["Город", "Токио"], ["Языки", "RU · EN · JA"], ["Темы", "AI-инструменты, стартапы, продуктивность"], ["В Telegram", "Разборы, закрытые билды, шаблоны промптов"]],
      greet: ["Привет! Я Kai 👋", "Строю AI-продукты и тестирую всё, что выходит. Что интереснее — стартапы, инструменты или продуктивность?"],
      qa: [
        ["Какие AI-инструменты ты используешь?", "Сейчас в связке: агент для кода, голосовой ассистент для заметок и пара собственных скриптов. Полный стек и промпты лежат в закрытом разделе Telegram."],
        ["Как запустить стартап за выходные?", "Один болевой сценарий, один экран, один канал трафика. Всё остальное — потом. Чек-лист из 7 шагов скину в Telegram."],
        ["Покажи свой рабочий день", "06:30 — метрики, 09:00 — глубокая работа без уведомлений, 14:00 — созвоны, вечером — эксперименты. Расписание с таймингами жду в Telegram."],
      ],
      kw: [
        [["привет", "здрав", "hello", "hi"], "Привет! Рад тебя видеть. Спрашивай про AI, стартапы или продуктивность."],
        [["ai", "ии", "нейро", "инструмент", "gpt"], "Лучший инструмент — тот, который встроен в твой процесс. Покажу свои сетапы в Telegram."],
        [["стартап", "бизнес", "деньги", "продукт"], "Сначала клиент, потом код. Расскажу, как проверяю идею за 48 часов — подробности в Telegram."],
      ],
      fallback: ["Хороший вопрос. Разберём его подробно в Telegram — там я отвечаю голосовыми.", "Интересный угол. В Telegram расскажу с примерами и скринами."],
    },
    {
      id: "marco", name: "Marco Silva", handle: "@marco.wild", niche: "Travel & Sport", filter: "travel",
      c1: "#ffb02e", c2: "#ff6a3d", city: "Рио-де-Жанейро", followers: "615K", postsN: "980", reply: "94%",
      desc: "Сёрфинг на рассвете, треки в Патагонии, ночёвки в вэне. 40 стран, один рюкзак.",
      bio: "Серфер из Бразилии. Езжу по миру без жёстких планов, показываю места без туристов и учу собирать рюкзак на любой маршрут.",
      feed: [
        ["marco-p1", "Рассвет, бочка, ноль людей. Ради этого стоит вставать в 4:30.", 21900],
        ["marco-p2", "Хребет в Патагонии. Ветер 70 км/ч, вид — бесценный.", 17300],
        ["marco-p3", "Ночь в каньоне, Млечный Путь над крышей вэна.", 26800],
      ],
      stories: [
        ["marco-portrait", "Oi! Сегодня волны по пояс."],
        ["marco-p1", "Рассвет на споте."],
        ["marco-p2", "Патагония, день 4."],
        ["marco-p3", "Спим под звёздами."],
      ],
      about: [["Город", "Рио-де-Жанейро"], ["Языки", "PT · EN · RU"], ["Сейчас", "Патагония, связь через раз"], ["В Telegram", "Маршруты, чек-листы снаряжения, прямые эфиры"]],
      greet: ["Oi! Я Marco 🌊", "Сейчас в Патагонии, связь ловит через раз. Куда собираешься — на волну или в горы?"],
      qa: [
        ["С чего начать путешествовать налегке?", "Рюкзак на 30 литров, три комплекта одежды и правило «если не надел за неделю — не берём». Мой список вещей пришлю в Telegram."],
        ["Лучшие споты для сёрфинга?", "Для новичков — Ичарая и Пенеду, для смелых — Сан-Мигел-ду-Гостоси. Карту с сезонами скину в Telegram."],
        ["Сколько стоит vanlife?", "От 900 до 1 500 долларов в месяц вместе с топливом и едой. Таблицу расходов покажу в Telegram."],
      ],
      kw: [
        [["привет", "здрав", "hello", "oi"], "Oi! Как настроение — волны или горы?"],
        [["сёрф", "серф", "волн", "море"], "Лучшие волны — на рассвете, пока ветер спит. Расскажу про споты в Telegram."],
        [["путешеств", "рюкзак", "страна", "маршрут", "горы"], "Выбираю маршрут по погоде, а не по списку «must see». Свои маршруты кидаю в Telegram."],
      ],
      fallback: ["Классный вопрос! Тут связь плохая — подробности пришлю в Telegram.", "Расскажу в Telegram с фото и координатами мест."],
    },
    {
      id: "amelie", name: "Amélie Laurent", handle: "@amelie.mode", niche: "Fashion", filter: "fashion",
      c1: "#ff6b9d", c2: "#ffb199", city: "Париж", followers: "1.1M", postsN: "1 560", reply: "98%",
      desc: "Образы на каждый день, капсульный гардероб и закулисье Недели моды.",
      bio: "Fashion-редактор из Парижа. Собираю образы из вещей, которые уже есть в шкафу, и показываю, как выглядит мода за кулисами.",
      feed: [
        ["amelie-p1", "Бежевый тренч и утренний эспрессо — формула парижского утра.", 31200],
        ["amelie-p2", "Капсула месяца: сумка, шарф, аромат и очки. Ничего лишнего.", 22600],
        ["amelie-p3", "Балкон, круассан, Эйфелева башня на горизонте.", 28500],
      ],
      stories: [
        ["amelie-portrait", "Bonjour, Paris."],
        ["amelie-p1", "Образ дня: тренч + кеды."],
        ["amelie-p2", "Капсула месяца."],
        ["amelie-p3", "Золотой час на балконе."],
      ],
      about: [["Город", "Париж"], ["Языки", "FR · EN · RU"], ["Сейчас", "Paris Fashion Week"], ["В Telegram", "Разбор образов, капсулы, закулисье"]],
      greet: ["Bonjour! Я Amélie ✨", "Помогу собрать образ или разобрать гардероб. Что нужно — на работу, на свидание или на выходные?"],
      qa: [
        ["Собери образ на свидание", "Шёлковая блуза, прямые джинсы, лодочки и один акцент — серьги или красная помада. Не больше двух ярких деталей. Варианты по сезонам — в Telegram."],
        ["Что входит в капсульный гардероб?", "Тренч, белая рубашка, прямые джинсы, чёрные брюки, трикотаж и пара хороших туфель. Из 12 вещей выходит 30 образов. Схему пришлю в Telegram."],
        ["Тренды этой осени", "Глубокий бордо, объёмные пальто и кожаные юбки миди. Подборку с примерами выложу в Telegram."],
      ],
      kw: [
        [["привет", "здрав", "hello", "bonjour"], "Bonjour! Что будем собирать — образ или гардероб?"],
        [["образ", "лук", "одежд", "платье", "стиль"], "Начни с силуэта, потом цвет, потом акцент. Подробнее расскажу в Telegram."],
        [["сумк", "туфл", "обув", "аксессуар"], "Аксессуары делают образ дорогим. Мои любимые — в Telegram."],
      ],
      fallback: ["Oh là là, хороший вопрос! Разберём в Telegram — пришлю фото-подборку.", "Давай детальнее в Telegram, там отвечаю голосовыми."],
    },
    {
      id: "zara", name: "Zara Okoye", handle: "@zara.slowly", niche: "Lifestyle", filter: "life",
      c1: "#3de0b0", c2: "#9be15d", city: "Лондон", followers: "389K", postsN: "870", reply: "99%",
      desc: "Йога, ритуалы и тихие утра. Slow-living без перфекционизма.",
      bio: "Лондон. Помогаю замедлиться: утренние практики, простая еда, уютный дом. Никакого перфекционизма — только то, что работает.",
      feed: [
        ["zara-p1", "Двадцать минут на коврике — и день уже другой.", 14800],
        ["zara-p2", "Боул, матча и солнце на кухне. Завтрак решает настроение.", 11900],
        ["zara-p3", "Книга, чай, торшер. Вечер, который никуда не спешит.", 16400],
      ],
      stories: [
        ["zara-portrait", "Доброе утро. Дышим."],
        ["zara-p1", "Практика на 20 минут."],
        ["zara-p2", "Завтрак без спешки."],
        ["zara-p3", "Вечерний ритуал."],
      ],
      about: [["Город", "Лондон"], ["Языки", "EN · RU"], ["Режим", "Утренний, подъём в 6:00"], ["В Telegram", "Практики на 10 минут, рецепты, чек-ины"]],
      greet: ["Hey, I'm Zara 🌿", "Давай без спешки. Хочешь начать утро по-новому или наладить вечерний ритуал?"],
      qa: [
        ["Йога для новичка на 10 минут", "Кошка-корова, собака мордой вниз, низкий выпад и поза ребёнка — по минуте на сторону. Видео с таймером пришлю в Telegram."],
        ["Завтрак без муки", "Овсянка на миндальном молоке с ягодами и ложкой арахисовой пасты или боул с йогуртом и гранолой. Рецепты — в Telegram."],
        ["Как не выгорать?", "Одно «нет» в день, прогулка без телефона и сон до полуночи. Мини-план на неделю скину в Telegram."],
      ],
      kw: [
        [["привет", "здрав", "hello", "hey"], "Hey! Как ты сегодня на самом деле?"],
        [["йог", "растяж", "практик", "медитац"], "Начни с 10 минут и одного коврика. Видео пришлю в Telegram."],
        [["еда", "завтрак", "рецепт", "питани"], "Просто, сезонно, без фанатизма. Мои рецепты — в Telegram."],
      ],
      fallback: ["Спасибо, что спросил(а). Давай спокойно разберём это в Telegram.", "Это важная тема. Отвечу голосовым в Telegram."],
    },
  ];
  const byId = Object.fromEntries(B.map((b) => [b.id, b]));

  /* ───────── helpers ───────── */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const fmt = (n) => (n >= 1000 ? (n / 1000).toFixed(1).replace(".", ",") + "K" : String(n));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;

  const sheet = $("#sheet");
  const panel = $(".sheet__panel", sheet);
  const storyEl = $("#story");

  function bindTg(root = document) {
    $$("a[data-tg]", root).forEach((a) => {
      a.href = tgUrl(a.dataset.tg);
      a.target = "_blank";
      a.rel = "noopener";
    });
  }
  const lockBody = () => document.body.classList.toggle("locked", sheet.classList.contains("open") || storyEl.classList.contains("open"));

  /* ───────── render: hero + catalog ───────── */
  function renderStatic() {
    $("#stories").innerHTML = B.map((b) => `
      <button class="story-ring" data-story="${b.id}" style="--c1:${b.c1};--c2:${b.c2}" aria-label="Сторис: ${b.name}">
        <span class="story-ring__ava"><img src="${src(b.id + "-portrait")}" alt="" width="64" height="64"></span>
        <span>${b.name.split(" ")[0]}</span>
      </button>`).join("");

    $("#heroVisual").innerHTML = B.map((b, i) => `<img class="hv hv--${i + 1}" src="${src(b.id + "-portrait")}" alt="" width="480" height="640">`).join("") +
      `<span class="hv-chip hv-chip--a"><i></i>Kai печатает…</span><span class="hv-chip hv-chip--b">${icon("heart")} 31,2K</span>`;

    $("#tgAvatars").innerHTML = B.map((b) => `<img src="${src(b.id + "-portrait")}" alt="" width="54" height="54" loading="lazy">`).join("");

    $("#grid").innerHTML = B.map((b) => `
      <article class="card reveal" data-id="${b.id}" data-filter="${b.filter}" style="--c1:${b.c1};--c2:${b.c2}">
        <img class="card__img" src="${src(b.id + "-portrait")}" alt="${b.name} — AI-блогер, ${b.niche}" width="768" height="1024" loading="lazy" decoding="async">
        <div class="card__top">
          <span class="tag"><i></i>${b.niche}</span>
          <button class="like" aria-label="Нравится" aria-pressed="false">${icon("heart")}</button>
        </div>
        <div class="card__body">
          <h3 class="card__name">${b.name}${icon("check")}</h3>
          <p class="card__handle">${b.handle} · ${b.city}</p>
          <p class="card__desc">${b.desc}</p>
          <div class="card__row">
            <button class="btn" data-open="${b.id}">Смотреть блог</button>
            <a class="btn btn--tg" data-tg="${b.id}" href="#" aria-label="Написать ${b.name} в Telegram">${icon("tg")}</a>
          </div>
        </div>
      </article>`).join("");
    bindTg();
  }

  /* ───────── reveal + counters + live ───────── */
  function countUp(el) {
    const raw = el.dataset.count, target = parseFloat(raw), suf = el.dataset.suffix || "";
    const dec = (raw.split(".")[1] || "").length;
    const out = (v) => (el.textContent = v.toFixed(dec).replace(".", ",") + suf);
    if (reduced) return out(target);
    const t0 = performance.now(), dur = 1500;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      out(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      $$("[data-count]", e.target).forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  function liveCounter() {
    const el = $("#liveCount");
    let n = 12483;
    setInterval(() => {
      n = Math.max(12000, Math.min(13600, n + Math.round((Math.random() - 0.45) * 40)));
      el.textContent = n.toLocaleString("ru-RU");
    }, 3200);
  }

  /* ───────── filter + cards ───────── */
  function initFilter() {
    $("#chips").addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      $$(".chip").forEach((c) => {
        const on = c === chip;
        c.classList.toggle("is-active", on);
        c.setAttribute("aria-selected", on);
      });
      const f = chip.dataset.filter;
      $$(".card").forEach((card) => {
        const show = f === "all" || card.dataset.filter === f;
        card.classList.toggle("is-hidden", !show);
        if (show) {
          card.classList.add("in");
          if (!reduced) card.animate([{ opacity: 0, transform: "translateY(14px) scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 480, easing: "cubic-bezier(.22,1,.36,1)" });
        }
      });
    });
  }

  function initTilt() {
    if (!canHover || reduced) return;
    $$(".card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transition = "transform .12s linear, box-shadow .4s";
        card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transition = "";
        card.style.transform = "";
      });
    });
  }

  /* ───────── profile sheet ───────── */
  let lastFocus = null;

  function profileHTML(b) {
    return `
      <div class="profile__hero"><img src="${src(b.id + "-portrait")}" alt="${b.name}"></div>
      <div class="profile__head">
        <h2 class="profile__name" id="pName">${b.name}${icon("check")}</h2>
        <p class="profile__handle">${b.handle} · ${b.city}</p>
        <p class="profile__bio">${b.bio}</p>
        <div class="profile__stats">
          <div><b>${b.followers}</b>подписчиков</div>
          <div><b>${b.postsN}</b>публикаций</div>
          <div><b>${b.reply}</b>ответов</div>
        </div>
      </div>
      <div class="tabs" role="tablist">
        <span class="tabs__pill"></span>
        <button class="tab is-active" role="tab" aria-selected="true" data-tab="feed">Лента</button>
        <button class="tab" role="tab" aria-selected="false" data-tab="chat">Диалог</button>
        <button class="tab" role="tab" aria-selected="false" data-tab="about">Обо мне</button>
      </div>
      <div class="panes">
        <div class="pane is-active" data-pane="feed">
          <div class="feed">${b.feed.map(([img, cap, likes]) => `
            <div class="post" data-likes="${likes}" tabindex="0" role="button" aria-label="Поставить лайк: ${cap}">
              <img src="${src(img)}" alt="${cap}" loading="lazy">
              <div class="burst">${icon("heart")}</div>
              <div class="post__cap"><p>${cap}</p><span>${icon("heart")}<b class="cnt">${fmt(likes)}</b></span></div>
            </div>`).join("")}
          </div>
          <p class="hint">Тапните по посту, чтобы поставить лайк</p>
        </div>
        <div class="pane" data-pane="chat">
          <div class="chat" id="chatLog" aria-live="polite"></div>
          <div class="quick" id="quick"></div>
          <form class="composer" id="composer" autocomplete="off">
            <input id="chatInput" type="text" maxlength="160" placeholder="Напишите ${b.name.split(" ")[0]}…" aria-label="Сообщение" />
            <button type="submit" aria-label="Отправить">${icon("send")}</button>
          </form>
        </div>
        <div class="pane about" data-pane="about">
          <dl>${b.about.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
        </div>
      </div>`;
  }

  function openSheet(id, push = true) {
    const b = byId[id];
    if (!b) return;
    lastFocus = document.activeElement;
    sheet.style.setProperty("--c1", b.c1);
    sheet.style.setProperty("--c2", b.c2);
    sheet.dataset.id = id;
    $("#profile").innerHTML = profileHTML(b);
    $("#profile").scrollTop = 0;
    $(".sheet__cta a", sheet).dataset.tg = id;
    bindTg(sheet);
    sheet.classList.add("open");
    sheet.setAttribute("aria-hidden", "false");
    lockBody();
    initTabs(b);
    initFeed();
    requestAnimationFrame(() => $(".sheet__close", sheet).focus({ preventScroll: true }));
    if (push) history.pushState({ sheet: id }, "", "#" + id);
  }

  function closeSheet(fromPop = false) {
    if (!sheet.classList.contains("open")) return;
    sheet.classList.remove("open");
    sheet.setAttribute("aria-hidden", "true");
    lockBody();
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    if (!fromPop && history.state && history.state.sheet) history.back();
  }

  function initTabs(b) {
    const tabs = $(".tabs", sheet), pill = $(".tabs__pill", sheet), btns = $$(".tab", tabs);
    const move = (btn) => {
      pill.style.width = btn.offsetWidth + "px";
      pill.style.transform = `translateX(${btn.offsetLeft - 4}px)`;
    };
    let chatStarted = false;
    btns.forEach((btn) => btn.addEventListener("click", () => {
      btns.forEach((x) => {
        const on = x === btn;
        x.classList.toggle("is-active", on);
        x.setAttribute("aria-selected", on);
      });
      $$(".pane", sheet).forEach((p) => p.classList.toggle("is-active", p.dataset.pane === btn.dataset.tab));
      move(btn);
      if (btn.dataset.tab === "chat" && !chatStarted) {
        chatStarted = true;
        startChat(b);
      }
    }));
    requestAnimationFrame(() => move(btns[0]));
    addEventListener("resize", () => move($(".tab.is-active", tabs) || btns[0]), { once: true });
  }

  function initFeed() {
    $$(".post", sheet).forEach((p) => {
      const like = () => {
        const on = p.classList.toggle("liked");
        p.querySelector(".cnt").textContent = fmt(+p.dataset.likes + (on ? 1 : 0));
        if (on) {
          const bu = p.querySelector(".burst");
          bu.classList.remove("go");
          void bu.offsetWidth;
          bu.classList.add("go");
        }
      };
      p.addEventListener("click", like);
      p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); like(); } });
    });
  }

  /* ───────── chat demo ───────── */
  function startChat(b) {
    const log = $("#chatLog"), quick = $("#quick"), form = $("#composer"), input = $("#chatInput");
    const used = new Set();
    let sent = 0, ctaShown = false, busy = false, fb = 0;

    const keepInView = () => form.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
    const push = (cls, text = "") => {
      const m = document.createElement("div");
      m.className = "msg " + cls;
      m.textContent = text;
      log.append(m);
      keepInView();
      return m;
    };
    const botSay = async (text) => {
      const t = push("msg--bot msg--typing");
      t.innerHTML = "<i></i><i></i><i></i>";
      await sleep(Math.min(1500, 550 + text.length * 12));
      t.remove();
      push("msg--bot", text);
    };
    const renderQuick = () => {
      quick.innerHTML = "";
      b.qa.forEach(([q, a], i) => {
        if (used.has(i)) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = q;
        btn.addEventListener("click", () => say(q, a, i));
        quick.append(btn);
      });
    };
    const reply = (text) => {
      const low = text.toLowerCase();
      for (const [keys, ans] of b.kw) if (keys.some((k) => low.includes(k))) return ans;
      return b.fallback[fb++ % b.fallback.length];
    };
    const cta = () => {
      const m = push("msg--bot msg--cta");
      m.innerHTML = `Продолжим в Telegram — там я отвечаю голосовыми и делюсь эксклюзивом.<br><a data-tg="${b.id}" href="#">${icon("tg")} Перейти в Telegram</a>`;
      bindTg(m);
      keepInView();
    };
    async function say(text, canned, idx) {
      if (busy || !text.trim()) return;
      busy = true;
      if (idx !== undefined) used.add(idx);
      quick.innerHTML = "";
      push("msg--me", text);
      await botSay(canned ?? reply(text));
      sent++;
      if (sent === 2 && !ctaShown) {
        ctaShown = true;
        await sleep(450);
        cta();
      }
      busy = false;
      renderQuick();
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = input.value.trim();
      input.value = "";
      say(v);
    });

    (async () => {
      busy = true;
      for (const line of b.greet) await botSay(line);
      busy = false;
      renderQuick();
    })();
  }

  /* ───────── stories ───────── */
  const st = { id: null, i: 0 };
  const TIMES = ["сейчас", "1 ч", "3 ч", "5 ч"];

  function openStory(id, i = 0) {
    st.id = id;
    st.i = i;
    storyEl.classList.add("open");
    storyEl.setAttribute("aria-hidden", "false");
    lockBody();
    const ring = $(`.story-ring[data-story="${id}"]`);
    if (ring) ring.classList.add("seen");
    paintStory();
  }
  function paintStory() {
    const b = byId[st.id], frames = b.stories;
    $("#storyBars").innerHTML = frames.map((_, k) => `<span class="${k < st.i ? "done" : k === st.i ? "run" : ""}"><i></i></span>`).join("");
    const run = $("#storyBars .run i");
    if (run) run.addEventListener("animationend", nextStory, { once: true });
    $("#storyImg").src = src(frames[st.i][0]);
    $("#storyCap").textContent = frames[st.i][1];
    $("#storyAva").src = src(b.id + "-portrait");
    $("#storyName").textContent = b.name;
    $("#storyTime").textContent = TIMES[st.i] || "сегодня";
    storyEl.style.setProperty("--c1", b.c1);
    $(".story__foot .btn--tg", storyEl).dataset.tg = b.id;
    bindTg(storyEl);
  }
  function nextStory() {
    const frames = byId[st.id].stories;
    if (st.i < frames.length - 1) { st.i++; return paintStory(); }
    const idx = B.findIndex((b) => b.id === st.id);
    if (idx < B.length - 1) openStory(B[idx + 1].id, 0);
    else closeStory();
  }
  function prevStory() {
    if (st.i > 0) st.i--;
    paintStory();
  }
  function closeStory() {
    storyEl.classList.remove("open", "paused");
    storyEl.setAttribute("aria-hidden", "true");
    lockBody();
  }

  /* ───────── global events ───────── */
  function initEvents() {
    document.addEventListener("click", (e) => {
      const like = e.target.closest(".like");
      if (like) {
        const on = like.classList.toggle("on");
        like.setAttribute("aria-pressed", on);
        like.classList.remove("pop");
        void like.offsetWidth;
        like.classList.add("pop");
        return;
      }
      const open = e.target.closest("[data-open]");
      if (open) return openSheet(open.dataset.open);
      const ring = e.target.closest("[data-story]");
      if (ring) return openStory(ring.dataset.story);
      if (e.target.closest("[data-close]")) return closeSheet();
      if (e.target.closest("[data-story-close]")) return closeStory();
      if (e.target.closest("[data-story-next]")) return nextStory();
      if (e.target.closest("[data-story-prev]")) return prevStory();
      if (e.target.closest("#storyProfile")) {
        const id = st.id;
        closeStory();
        return openSheet(id);
      }
      const card = e.target.closest(".card");
      if (card && !e.target.closest("a")) openSheet(card.dataset.id);
    });

    // hold-to-pause on stories
    const nav = $$(".story__nav", storyEl);
    nav.forEach((n) => {
      n.addEventListener("pointerdown", () => storyEl.classList.add("paused"));
      ["pointerup", "pointerleave", "pointercancel"].forEach((t) => n.addEventListener(t, () => storyEl.classList.remove("paused")));
    });

    document.addEventListener("keydown", (e) => {
      if (storyEl.classList.contains("open")) {
        if (e.key === "Escape") closeStory();
        else if (e.key === "ArrowRight") nextStory();
        else if (e.key === "ArrowLeft") prevStory();
        return;
      }
      if (!sheet.classList.contains("open")) return;
      if (e.key === "Escape") return closeSheet();
      if (e.key === "Tab") {
        const f = $$("button, a[href], input, [tabindex='0']", panel).filter((x) => x.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    addEventListener("popstate", (e) => {
      if (sheet.classList.contains("open") && !(e.state && e.state.sheet)) closeSheet(true);
      else if (!sheet.classList.contains("open") && e.state && e.state.sheet) openSheet(e.state.sheet, false);
    });

    addEventListener("hashchange", () => {
      const id = location.hash.slice(1), isOpen = sheet.classList.contains("open");
      if (byId[id] && !isOpen) openSheet(id, false);
      else if (!id && isOpen) closeSheet(true);
    });

    // swipe-down to close (phones)
    let drag = null;
    panel.addEventListener("touchstart", (e) => {
      if (innerWidth >= 900) return;
      const prof = $("#profile");
      if (e.target.closest(".sheet__grab") || prof.scrollTop <= 0) drag = { y: e.touches[0].clientY, dy: 0 };
    }, { passive: true });
    panel.addEventListener("touchmove", (e) => {
      if (!drag) return;
      if ($("#profile").scrollTop > 0) { drag = null; panel.style.transform = ""; return; }
      const dy = e.touches[0].clientY - drag.y;
      drag.dy = Math.max(0, dy);
      panel.style.transition = "none";
      panel.style.transform = drag.dy ? `translateY(${drag.dy}px)` : "";
    }, { passive: true });
    panel.addEventListener("touchend", () => {
      if (!drag) return;
      const far = drag.dy > 110;
      panel.style.transition = "";
      panel.style.transform = "";
      drag = null;
      if (far) closeSheet();
    });

    // sticky Telegram CTA on phones
    const sticky = $("#stickyTg");
    let ticking = false;
    addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        sticky.classList.toggle("show", scrollY > 520);
        ticking = false;
      });
    }, { passive: true });
  }

  // broken image safety net → gradient placeholder
  document.addEventListener("error", (e) => {
    const t = e.target;
    if (t.tagName !== "IMG") return;
    t.style.opacity = 0;
    const host = t.closest("[style*='--c1']") || t.parentElement;
    if (host) host.classList.add("noimg");
  }, true);

  /* ───────── boot ───────── */
  renderStatic();
  bindTg();
  initFilter();
  initTilt();
  initEvents();
  liveCounter();
  $$(".reveal").forEach((el) => io.observe(el));
  $$(".stats").forEach((el) => io.observe(el));

  const startId = location.hash.slice(1);
  if (byId[startId]) {
    history.replaceState(null, "", location.pathname + location.search);
    openSheet(startId, true);
  }
})();
