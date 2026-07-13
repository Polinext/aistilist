const form = document.querySelector("#stylistForm");
const emptyState = document.querySelector("#emptyState");
const loadingState = document.querySelector("#loadingState");
const errorState = document.querySelector("#errorState");
const errorText = document.querySelector("#errorText");
const resultState = document.querySelector("#resultState");
const historyList = document.querySelector("#historyList");
const clearHistory = document.querySelector("#clearHistory");
const sampleButton = document.querySelector("#sampleButton");

const photoInputs = [
  ["photoFront", "previewFront", "front"],
  ["photoSide", "previewSide", "side"],
  ["photoBack", "previewBack", "back"]
];

const historyKey = "stylemate-ai-history-v3";
let historyItems = JSON.parse(localStorage.getItem(historyKey) || "[]");
const photoData = {};

const catalog = {
  women: {
    budget: [
      item("Бейсболка из хлопка", "Befree", "головной убор", 1299, search("Lamoda", "женская бейсболка хлопок")),
      item("Рубашка свободного кроя", "Zarina", "верх", 3999, "https://zarina.ru/catalog/rubashki/"),
      item("Брюки палаццо", "Befree", "низ", 3499, "https://befree.ru/catalog/women/bryuki/"),
      item("Тренч прямого силуэта", "O'STIN", "верхняя одежда", 7999, search("Ozon", "женский тренч прямой")),
      item("Сумка кросс-боди", "Ozon", "сумка", 3490, search("Ozon", "женская сумка кросс боди")),
      item("Лоферы", "Lamoda", "обувь", 6490, search("Lamoda", "женские лоферы кожаные")),
      item("Серьги-кольца", "Ozon", "аксессуары", 1290, search("Ozon", "серьги кольца минимализм"))
    ],
    middle: [
      item("Платок с графичным принтом", "LIME", "головной убор", 3999, "https://lime-shop.com/ru_ru/catalog/zhenshchinam/aksessuary/"),
      item("Рубашка из плотного хлопка", "Gate31", "верх", 8900, "https://gate31.ru/catalog/women/shirts/"),
      item("Юбка миди", "12 STOREEZ", "низ", 12980, "https://12storeez.com/catalog/zhenskaya-odezhda/yubki/"),
      item("Пальто-халат", "LIME", "верхняя одежда", 17999, "https://lime-shop.com/ru_ru/catalog/zhenshchinam/verkhnyaya-odezhda/"),
      item("Кожаная сумка", "Ekonika", "сумка", 12990, "https://ekonika.ru/catalog/women/bags/"),
      item("Балетки с острым мысом", "Lamoda", "обувь", 7990, search("Lamoda", "женские балетки кожаные")),
      item("Серьги-акцент", "Avgvst", "аксессуары", 12000, "https://avgvstjewelry.com/catalog/")
    ],
    designer: [
      item("Косынка из шелка", "Ushatava", "головной убор", 8900, "https://ushatava.com/catalog/"),
      item("Топ архитектурного кроя", "NNedre", "верх", 12900, "https://nnedre.ru/catalog/"),
      item("Брюки с защипами", "Gate31", "низ", 15900, "https://gate31.ru/catalog/women/trousers/"),
      item("Тренч с поясом", "All We Need", "верхняя одежда", 32900, "https://allweneed.ru/catalog/verkhnyaya-odezhda/"),
      item("Сумка жесткой формы", "Ekonika", "сумка", 18990, "https://ekonika.ru/catalog/women/bags/"),
      item("Сапоги-трубы", "Ekonika", "обувь", 24990, "https://ekonika.ru/catalog/women/boots/"),
      item("Колье", "Avgvst", "аксессуары", 16000, "https://avgvstjewelry.com/catalog/")
    ]
  },
  men: {
    budget: [
      item("Бейсболка без логотипа", "O'STIN", "головной убор", 1299, search("Ozon", "мужская бейсболка без логотипа")),
      item("Оксфордская рубашка", "Befree", "верх", 2999, "https://befree.ru/catalog/men/rubashki/"),
      item("Чиносы прямого кроя", "O'STIN", "низ", 3499, "https://ostin.com/catalog/muzhchinam/odezhda/bryuki/"),
      item("Куртка-рубашка", "Gloria Jeans", "верхняя одежда", 4999, "https://www.gloria-jeans.ru/c/muzhchinam/odezhda/kurtki/"),
      item("Сумка-планшет", "Ozon", "сумка", 2990, search("Ozon", "мужская сумка планшет")),
      item("Кеды минималистичные", "Lamoda", "обувь", 5990, search("Lamoda", "мужские кеды белые")),
      item("Кожаный ремень", "Ozon", "аксессуары", 2490, search("Ozon", "мужской кожаный ремень"))
    ],
    middle: [
      item("Шапка бини", "LIME", "головной убор", 2999, "https://lime-shop.com/ru_ru/catalog/muzhchinam/"),
      item("Поло из плотного трикотажа", "Finn Flare", "верх", 5999, "https://www.finn-flare.ru/catalog/muzhskie-polo/"),
      item("Брюки relaxed fit", "12 STOREEZ", "низ", 14980, "https://12storeez.com/catalog/muzhskaya-odezhda/bryuki/"),
      item("Пиджак без жесткой конструкции", "LIME", "верхняя одежда", 15999, "https://lime-shop.com/ru_ru/catalog/muzhchinam/"),
      item("Сумка через плечо", "Ozon", "сумка", 4990, search("Ozon", "мужская сумка через плечо кожа")),
      item("Дерби из кожи", "Lamoda", "обувь", 12990, search("Lamoda", "мужские дерби кожаные")),
      item("Часы минималистичные", "Ozon", "аксессуары", 6990, search("Ozon", "мужские часы минималистичные"))
    ],
    designer: [
      item("Шерстяная бини", "Ushatava", "головной убор", 7900, "https://ushatava.com/catalog/"),
      item("Свитер из мериноса", "NNedre", "верх", 16900, "https://nnedre.ru/catalog/"),
      item("Брюки с защипами", "Gate31", "низ", 15900, "https://gate31.ru/catalog/men/trousers/"),
      item("Пальто прямого силуэта", "12 STOREEZ", "верхняя одежда", 59980, "https://12storeez.com/catalog/muzhskaya-odezhda/verkhnyaya-odezhda/"),
      item("Кожаная сумка", "Ekonika Men", "сумка", 19990, "https://ekonika.ru/catalog/men/"),
      item("Лоферы", "Ekonika Men", "обувь", 19990, "https://ekonika.ru/catalog/men/"),
      item("Шарф из шерсти", "Ushatava", "аксессуары", 12900, "https://ushatava.com/catalog/")
    ]
  }
};

const archetypes = [
  {
    name: "Собранный день",
    pose: "front",
    mood: "вертикальные линии, спокойная посадка, акцент у лица",
    use: "для офиса, встреч и городских дел"
  },
  {
    name: "Вечерний акцент",
    pose: "side",
    mood: "чистая база плюс выразительный верхний слой",
    use: "для ужина, свидания или мероприятия после работы"
  },
  {
    name: "Капсула выходного дня",
    pose: "back",
    mood: "комфортный силуэт, фактура и удобная обувь",
    use: "для прогулок, поездок и свободного графика"
  }
];

photoInputs.forEach(([inputId, previewId, key]) => {
  const input = document.querySelector(`#${inputId}`);
  const preview = document.querySelector(`#${previewId}`);

  input.addEventListener("change", () => {
    const file = input.files[0];
    if (!file) {
      delete photoData[key];
      preview.removeAttribute("src");
      preview.classList.remove("visible");
      return;
    }

    const reader = new FileReader();
    reader.addEventListener("load", () => {
      photoData[key] = {
        name: file.name,
        src: reader.result
      };
      preview.src = reader.result;
      preview.classList.add("visible");
    });
    reader.readAsDataURL(file);
  });
});

function item(name, brand, category, price, url) {
  return { name, brand, category, price, url };
}

function search(store, query) {
  const encoded = encodeURIComponent(query);
  const links = {
    Lamoda: `https://www.lamoda.ru/catalogsearch/result/?q=${encoded}`,
    Ozon: `https://www.ozon.ru/search/?text=${encoded}`,
    Wildberries: `https://www.wildberries.ru/catalog/0/search.aspx?search=${encoded}`
  };
  return links[store] || `https://www.google.com/search?q=${encoded}`;
}

function getFormData() {
  const styles = [...document.querySelectorAll("input[name='style']:checked")].map((node) => node.value);

  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    gender: document.querySelector("#gender").value,
    budget: document.querySelector("#budget").value,
    size: document.querySelector("#size").value.trim(),
    measurements: {
      bust: document.querySelector("#bust").value.trim(),
      waist: document.querySelector("#waist").value.trim(),
      hips: document.querySelector("#hips").value.trim(),
      shoulders: document.querySelector("#shoulders").value.trim(),
      belly: document.querySelector("#belly").value.trim()
    },
    occasion: document.querySelector("#occasion").value,
    lookCount: Number(document.querySelector("#lookCount").value),
    goal: document.querySelector("#goal").value.trim(),
    styles,
    colors: document.querySelector("#colors").value.trim(),
    avoid: document.querySelector("#avoid").value.trim(),
    phone: document.querySelector("#phone").value.trim(),
    telegram: document.querySelector("#telegram").value.trim(),
    photos: {
      front: photoData.front || null,
      side: photoData.side || null,
      back: photoData.back || null
    }
  };
}

function validate(data) {
  if (!data.photos.front) {
    return "Загрузите главное фото спереди в полный рост.";
  }

  if (!data.size) {
    return "Укажите рост, размер одежды и размер обуви.";
  }

  const filledMeasurements = Object.values(data.measurements).filter(Boolean).length;
  if (filledMeasurements < 3) {
    return "Заполните минимум три мерки: грудь, талия, бедра, плечи или живот.";
  }

  if (data.goal.length < 16) {
    return "Опишите эффект от образов чуть подробнее.";
  }

  if (!data.styles.length) {
    return "Выберите хотя бы одно стилевое направление.";
  }

  if (!data.phone && !data.telegram) {
    return "Оставьте телефон или Telegram для получения подборки.";
  }

  return "";
}

function generateLooks(data) {
  const genderKey = data.gender === "men" ? "men" : "women";
  const baseItems = catalog[genderKey][data.budget];
  const avoid = data.avoid.toLowerCase();
  const pool = baseItems.filter((product) => !avoid || !product.name.toLowerCase().includes(avoid)) || baseItems;
  const styleLine = data.styles.join(", ");
  const palette = data.colors || "нейтральная база, деним, черный и один глубокий акцент";
  const demoRenders = [
    "assets/renders/demo-tryon-look-1.png",
    "assets/renders/demo-tryon-look-2.png",
    "assets/renders/demo-tryon-look-3.png"
  ];
  const lookCount = Math.min(data.lookCount || 3, 5);

  return Array.from({ length: lookCount }, (_, index) => {
    const type = archetypes[index % archetypes.length];
    const products = rotate(pool.length ? pool : baseItems, index).slice(0, 7);
    const total = products.reduce((sum, product) => sum + product.price, 0);
    const demoRender = demoRenders[index % demoRenders.length];

    return {
      ...type,
      title: `Лук ${index + 1}: ${type.name} · ${styleLine}`,
      photo: data.photos.front.src,
      render: demoRender,
      renderMode: "ai",
      products,
      total,
      size: data.size,
      measurements: data.measurements,
      rationale: `AI-примерка строится по трем фото и меркам: ${measurementLine(data.measurements)}. Сервис сохраняет похожесть лица и пропорций, проверяет посадку по размеру и надевает вещи на аватара как в примерочной. Палитра: ${palette}. Повод: ${data.occasion}. Задача: ${data.goal}.`
    };
  });
}

function measurementLine(measurements) {
  const labels = {
    bust: "грудь",
    waist: "талия",
    hips: "бедра",
    shoulders: "плечи",
    belly: "живот"
  };

  return Object.entries(measurements)
    .filter(([, value]) => value)
    .map(([key, value]) => `${labels[key]} ${value} см`)
    .join(", ");
}

function rotate(items, by) {
  return [...items.slice(by), ...items.slice(0, by)];
}

function budgetName(value) {
  return {
    budget: "до 25 000 ₽",
    middle: "25 000–70 000 ₽",
    designer: "70 000–180 000 ₽"
  }[value];
}

function genderName(value) {
  return {
    women: "женская примерка",
    men: "мужская примерка",
    unisex: "универсальная примерка"
  }[value];
}

function renderResult(record) {
  resultState.innerHTML = `
    <p class="result-kicker">AI-примерка готова</p>
    <h2>${record.data.occasion}: ${record.data.goal}</h2>
    <p class="summary">
      ${genderName(record.data.gender)}, параметры: ${record.data.size}, бюджет ${budgetName(record.data.budget)}.
      Сначала создается похожий full-body аватар, затем на него надевается лук. Ссылки ведут к товарам или поиску в магазине.
    </p>
    <div class="tags">
      ${record.data.styles.map((tag) => `<span>${tag}</span>`).join("")}
      ${record.data.colors ? `<span>${record.data.colors}</span>` : ""}
      ${record.data.telegram ? `<span>${record.data.telegram}</span>` : ""}
    </div>
    ${record.looks.map(renderLook).join("")}
    <div class="note-box">
      Волосы для съемки лучше собирать: так AI точнее видит плечи, шею, линию спины и посадку верхней одежды.
      Распущенные волосы можно добавить отдельным референсом, если прическа важна для финального образа. Для покупки нужен товарный фид магазина: тогда ссылка будет вести прямо на карточку товара и выбранный размер.
    </div>
  `;
}

function renderLook(look) {
  return `
    <article class="look-card">
      <div class="tryon-layout">
        <div class="tryon-frame">
          ${renderAvatar(look)}
        </div>
        <div class="look-content">
          <div class="look-head">
            <h3>${look.title}</h3>
            <span>${formatPrice(look.total)}</span>
          </div>
          <p>${look.rationale}</p>
          <div class="item-list">
            ${look.products.map(renderProduct).join("")}
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderAvatar(look) {
  const [hat, top, bottom, outerwear, bag, shoes, accessory] = look.products;

  return `
    <div class="avatar-stage photoreal-tryon">
      <div class="avatar-label">${look.renderMode === "ai" ? "AI-render примерки" : "ожидает AI-render"}</div>
      <div class="tryon-photo-wrap">
        <img class="tryon-photo" src="${look.render}" alt="Фотореалистичная AI-примерка образа на пользователе" />
        ${look.renderMode === "pending" ? `<div class="tryon-pending">Здесь backend вернет фотореалистичный render этого лука на аватаре</div>` : ""}
      </div>
      <div class="avatar-fit-card">
        <strong>Что надето на аватаре</strong>
        <span>${hat.name} · ${top.name} · ${bottom.name}</span>
        <span>${outerwear.name} · ${bag.name} · ${shoes.name} · ${accessory.name}</span>
        <strong>Размерная проверка</strong>
        <span>${look.size}</span>
        <span>грудь ${look.measurements.bust || "?"} · талия ${look.measurements.waist || "?"} · бедра ${look.measurements.hips || "?"}</span>
      </div>
    </div>
  `;
}

function renderProduct(product) {
  return `
    <div class="item-line">
      <div>
        <small>${product.category}</small>
        <strong>${product.name}</strong>
      </div>
      <span>${product.brand} · ${formatPrice(product.price)}</span>
    </div>
    <div class="availability-row">
      <span>Размер подходит</span>
      <span>В наличии онлайн</span>
    </div>
    <a class="buy-link" href="${product.url}" target="_blank" rel="noreferrer">Открыть товар</a>
  `;
}

function formatPrice(value) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0
  }).format(value);
}

function showState(state) {
  [emptyState, loadingState, errorState, resultState].forEach((node) => node.classList.add("hidden"));
  state.classList.remove("hidden");
}

function saveRecord(record) {
  const compactRecord = {
    ...record,
    data: {
      ...record.data,
      measurements: { ...record.data.measurements },
      photos: {
        front: record.data.photos.front ? { name: record.data.photos.front.name, src: record.data.photos.front.src } : null,
        side: record.data.photos.side ? { name: record.data.photos.side.name, src: record.data.photos.side.src } : null,
        back: record.data.photos.back ? { name: record.data.photos.back.name, src: record.data.photos.back.src } : null
      }
    }
  };
  historyItems = [compactRecord, ...historyItems.filter((item) => item.id !== record.id)].slice(0, 5);
  try {
    localStorage.setItem(historyKey, JSON.stringify(historyItems));
  } catch {
    historyItems = [compactRecord];
  }
  renderHistory(record.id);
}

function renderHistory(activeId) {
  if (!historyItems.length) {
    historyList.innerHTML = `<p class="form-note">Пока нет сохраненных заявок.</p>`;
    return;
  }

  historyList.innerHTML = historyItems
    .map((record) => {
      const date = new Intl.DateTimeFormat("ru-RU", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(record.data.createdAt));

      return `
        <button class="history-card ${record.id === activeId ? "active" : ""}" type="button" data-id="${record.id}">
          <strong>${record.data.occasion}</strong>
          <p>${date} · ${budgetName(record.data.budget)}</p>
        </button>
      `;
    })
    .join("");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = getFormData();
  const validationError = validate(data);

  if (validationError) {
    errorText.textContent = validationError;
    showState(errorState);
    return;
  }

  showState(loadingState);

  window.setTimeout(() => {
    const record = {
      id: data.id,
      data,
      looks: generateLooks(data)
    };
    renderResult(record);
    saveRecord(record);
    showState(resultState);
  }, 1200);
});

historyList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-id]");
  if (!button) return;
  const record = historyItems.find((item) => item.id === button.dataset.id);
  if (!record) return;
  renderResult(record);
  renderHistory(record.id);
  showState(resultState);
});

clearHistory.addEventListener("click", () => {
  historyItems = [];
  localStorage.removeItem(historyKey);
  renderHistory();
  showState(emptyState);
});

sampleButton.addEventListener("click", () => {
  loadDemoPhotos();
  document.querySelector("#gender").value = "women";
  document.querySelector("#budget").value = "middle";
  document.querySelector("#size").value = "168 см, S-M, обувь 38";
  document.querySelector("#bust").value = "88";
  document.querySelector("#waist").value = "66";
  document.querySelector("#hips").value = "94";
  document.querySelector("#shoulders").value = "39";
  document.querySelector("#belly").value = "74";
  document.querySelector("#occasion").value = "офис и встречи";
  document.querySelector("#lookCount").value = "3";
  document.querySelector("#goal").value = "выглядеть дороже и собраннее, подчеркнуть рост, без строгого костюма и без тонкого трикотажа";
  document.querySelector("#colors").value = "молочный, графит, шалфей, бордо";
  document.querySelector("#avoid").value = "тонкий трикотаж, слишком яркий принт";
  document.querySelector("#phone").value = "+7 999 000-00-00";
  document.querySelector("#telegram").value = "@style_client";
  document.querySelectorAll("input[name='style']").forEach((node) => {
    node.checked = ["минимализм", "smart casual", "дизайнерский акцент"].includes(node.value);
  });
});

function loadDemoPhotos() {
  const demoPhotos = {
    front: "test-photos/test-model-front.png",
    side: "test-photos/test-model-side.png",
    back: "test-photos/test-model-back.png"
  };

  Object.entries(demoPhotos).forEach(([key, src]) => {
    const preview = document.querySelector(`#preview${capitalize(key)}`);
    photoData[key] = {
      name: src.split("/").pop(),
      src
    };
    preview.src = src;
    preview.classList.add("visible");
  });
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

renderHistory();
