const PRODUCTS = [
  {
    id: "futbolka",
    name: {
      uz: "RAHMATOV Klassik Futbolka",
      ru: "RAHMATOV Классическая футболка",
      en: "RAHMATOV Classic T-Shirt"
    },
    price: 290000,
    desc: {
      uz: "100% paxta, toza bichim va minimalist uslub.",
      ru: "100% хлопок, чистый крой и минималистичный стиль.",
      en: "100% cotton, clean cut and minimalist silhouette."
    },
    colors: {
      uz: ["Oq", "Qora", "Kulrang"],
      ru: ["Белый", "Чёрный", "Серый"],
      en: ["White", "Black", "Gray"]
    },
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "xudi",
    name: {
      uz: "RAHMATOV Xudi",
      ru: "RAHMATOV Худи",
      en: "RAHMATOV Hoodie"
    },
    price: 540000,
    desc: {
      uz: "Zich mato, kundalik va kechki ko‘rinish uchun.",
      ru: "Плотный футер для повседневного и вечернего образа.",
      en: "Heavyweight fabric for everyday and evening wear."
    },
    colors: {
      uz: ["Kulrang", "Qora", "Zaytun"],
      ru: ["Серый", "Чёрный", "Оливковый"],
      en: ["Gray", "Black", "Olive"]
    },
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "soat",
    name: {
      uz: "Minimal Soat",
      ru: "Минималистичные часы",
      en: "Minimal Watch"
    },
    price: 590000,
    desc: {
      uz: "Standard | Nafis korpus va aniq mexanizm.",
      ru: "Standard | Лаконичный корпус и точный ход.",
      en: "Standard | Refined case and precision movement."
    },
    colors: {
      uz: ["Oltin/Qora", "Kumush/Qora"],
      ru: ["Золото/Чёрный", "Серебро/Чёрный"],
      en: ["Gold/Black", "Silver/Black"]
    },
    sizes: ["Standard"],
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80"
  }
];

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    }
  });
}

function formatMoney(sum, lang = "uz") {
  const formatted = Number(sum || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  if (lang === "ru") return `${formatted} сум`;
  if (lang === "en") return `${formatted} UZS`;
  return `${formatted} so‘m`;
}

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function tgApi(token, method, payload) {
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return res.json();
}

function renderStoreHtml(webappUrl) {
  const productsJson = JSON.stringify(PRODUCTS);
  return `<!doctype html>
<html lang="uz">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>RAHMATOV</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <style>
    :root {
      --bg: #0b0b0d;
      --card: #141519;
      --text: #f5f5f7;
      --muted: #9b9fa8;
      --line: #262830;
      --accent: #ffffff;
      --accent-text: #0b0b0d;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      padding: 16px 16px 104px;
    }
    .top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-bottom: 18px;
    }
    .brand h1 { margin: 0; font-size: 21px; letter-spacing: 2px; font-weight: 700; }
    .brand p { margin: 3px 0 0; font-size: 12px; color: var(--muted); }
    .langs { display: flex; gap: 6px; }
    .langs button {
      background: var(--card);
      color: var(--text);
      border: 1px solid var(--line);
      border-radius: 9px;
      padding: 7px 11px;
      font-size: 12px;
      cursor: pointer;
    }
    .langs button.active {
      background: var(--accent);
      color: var(--accent-text);
      border-color: var(--accent);
      font-weight: 600;
    }
    .grid { display: grid; gap: 14px; }
    .card {
      background: var(--card);
      border: 1px solid var(--line);
      border-radius: 16px;
      overflow: hidden;
    }
    .card img {
      width: 100%;
      height: 230px;
      object-fit: cover;
      display: block;
      background: #1d1f26;
    }
    .card-body { padding: 14px; }
    .row { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
    .title { font-size: 16px; font-weight: 600; }
    .price { font-size: 14px; color: #e2e5ec; white-space: nowrap; }
    .desc { margin: 6px 0 12px; font-size: 13px; color: var(--muted); line-height: 1.45; }
    .opts { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; }
    .opt-label { display: block; font-size: 11px; color: var(--muted); margin-bottom: 4px; }
    .chips { display: flex; flex-wrap: wrap; gap: 5px; }
    .chip {
      background: #0e0f13;
      color: var(--text);
      border: 1px solid var(--line);
      border-radius: 8px;
      padding: 5px 8px;
      font-size: 12px;
      cursor: pointer;
    }
    .chip.active {
      background: var(--accent);
      color: var(--accent-text);
      border-color: var(--accent);
      font-weight: 600;
    }
    .btn {
      width: 100%;
      padding: 12px 14px;
      border-radius: 11px;
      border: 0;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      background: var(--accent);
      color: var(--accent-text);
    }
    .checkout {
      margin-top: 20px;
      background: var(--card);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 15px;
    }
    .checkout h2 { margin: 0 0 12px; font-size: 16px; }
    .cart-item {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 10px;
      font-size: 13px;
      padding: 8px 0;
      border-bottom: 1px solid var(--line);
    }
    .cart-meta { color: var(--muted); font-size: 12px; margin-top: 2px; }
    .remove-btn {
      background: transparent;
      color: var(--muted);
      border: 1px solid var(--line);
      border-radius: 7px;
      padding: 3px 8px;
      font-size: 11px;
      cursor: pointer;
    }
    .total {
      display: flex;
      justify-content: space-between;
      font-weight: 700;
      margin: 12px 0;
      font-size: 15px;
    }
    .field { margin-bottom: 10px; }
    .field label { display: block; font-size: 12px; color: var(--muted); margin-bottom: 4px; }
    .field input {
      width: 100%;
      padding: 11px 12px;
      border-radius: 10px;
      border: 1px solid var(--line);
      background: #0d0e12;
      color: var(--text);
      font-size: 14px;
    }
    .status { margin-top: 10px; font-size: 13px; line-height: 1.45; min-height: 20px; }
  </style>
</head>
<body>
  <div class="top">
    <div class="brand">
      <h1>RAHMATOV</h1>
      <p id="subtitle">Minimalistik do‘kon</p>
    </div>
    <div class="langs">
      <button type="button" data-lang="uz" class="active">Öz</button>
      <button type="button" data-lang="ru">Py</button>
      <button type="button" data-lang="en">En</button>
    </div>
  </div>

  <div id="products" class="grid"></div>

  <div class="checkout">
    <h2 id="cartTitle">Savat va buyurtma</h2>
    <div id="cartItems"></div>
    <div class="total">
      <span id="totalLabel">Jami</span>
      <span id="totalValue">0 so‘m</span>
    </div>
    <div class="field">
      <label id="nameLabel" for="name">Ism</label>
      <input id="name" placeholder="Abdulloh" />
    </div>
    <div class="field">
      <label id="phoneLabel" for="phone">Telefon</label>
      <input id="phone" placeholder="+998995493122" />
    </div>
    <div class="field">
      <label id="addrLabel" for="address">Manzil</label>
      <input id="address" placeholder="Buxoro" />
    </div>
    <button id="submitOrder" class="btn" type="button">Buyurtma berish</button>
    <div id="status" class="status"></div>
  </div>

  <script>
    const PRODUCTS = ${productsJson};
    const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
    if (tg) { tg.ready(); tg.expand(); }

    const params = new URLSearchParams(location.search);
    const tgUser = tg && tg.initDataUnsafe && tg.initDataUnsafe.user ? tg.initDataUnsafe.user : null;
    const userId = (tgUser && tgUser.id) || params.get("uid") || "";

    const I18N = {
      uz: {
        sub: "Minimalistik do‘kon",
        color: "Rang",
        size: "Razmer",
        add: "Savatga qo‘shish",
        remove: "O‘chirish",
        cart: "Savat va buyurtma",
        total: "Jami",
        name: "Ism",
        phone: "Telefon",
        addr: "Manzil",
        send: "Buyurtma berish",
        empty: "Savat bo‘sh.",
        fill: "Ism, telefon va manzilni to‘ldiring.",
        sent: (lines, total) => "Buyurtma qabul qilindi!\\n" + lines + "\\nJami: " + total,
        err: "Xatolik yuz berdi. Qayta urinib ko‘ring."
      },
      ru: {
        sub: "Минималистичный магазин",
        color: "Цвет",
        size: "Размер",
        add: "В корзину",
        remove: "Удалить",
        cart: "Корзина и заказ",
        total: "Итого",
        name: "Имя",
        phone: "Телефон",
        addr: "Адрес",
        send: "Оформить заказ",
        empty: "Корзина пуста.",
        fill: "Заполните имя, телефон и адрес.",
        sent: (lines, total) => "Заказ принят!\\n" + lines + "\\nИтого: " + total,
        err: "Ошибка отправки. Попробуйте снова."
      },
      en: {
        sub: "Minimalist store",
        color: "Color",
        size: "Size",
        add: "Add to cart",
        remove: "Remove",
        cart: "Cart & checkout",
        total: "Total",
        name: "Name",
        phone: "Phone",
        addr: "Address",
        send: "Place order",
        empty: "Cart is empty.",
        fill: "Please fill in name, phone, and address.",
        sent: (lines, total) => "Order received!\\n" + lines + "\\nTotal: " + total,
        err: "Failed to send order. Try again."
      }
    };

    let lang = "uz";
    const selection = {};
    PRODUCTS.forEach((p, idx) => {
      selection[p.id] = { colorIdx: 0, sizeIdx: 0 };
    });
    const cart = [];

    if (tgUser && !document.getElementById("name").value) {
      document.getElementById("name").value = [tgUser.first_name, tgUser.last_name].filter(Boolean).join(" ");
    }

    function fmt(n) {
      const s = String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, " ");
      if (lang === "ru") return s + " сум";
      if (lang === "en") return s + " UZS";
      return s + " so‘m";
    }

    function applyLang() {
      const t = I18N[lang];
      document.getElementById("subtitle").textContent = t.sub;
      document.getElementById("cartTitle").textContent = t.cart;
      document.getElementById("totalLabel").textContent = t.total;
      document.getElementById("nameLabel").textContent = t.name;
      document.getElementById("phoneLabel").textContent = t.phone;
      document.getElementById("addrLabel").textContent = t.addr;
      document.getElementById("submitOrder").textContent = t.send;
      renderProducts();
      renderCart();
    }

    function renderProducts() {
      const t = I18N[lang];
      const el = document.getElementById("products");
      el.innerHTML = PRODUCTS.map(p => {
        const sel = selection[p.id];
        const colors = p.colors[lang] || p.colors.uz;
        const sizes = p.sizes;
        const colorChips = colors.map((c, i) =>
          \`<button type="button" class="chip \${sel.colorIdx === i ? "active" : ""}" onclick="pickOpt('\${p.id}','colorIdx',\${i})">\${c}</button>\`
        ).join("");
        const sizeChips = sizes.map((s, i) =>
          \`<button type="button" class="chip \${sel.sizeIdx === i ? "active" : ""}" onclick="pickOpt('\${p.id}','sizeIdx',\${i})">\${s}</button>\`
        ).join("");

        return \`
          <div class="card">
            <img src="\${p.image}" alt="\${p.name[lang] || p.name.uz}" />
            <div class="card-body">
              <div class="row">
                <div class="title">\${p.name[lang] || p.name.uz}</div>
                <div class="price">\${fmt(p.price)}</div>
              </div>
              <p class="desc">\${p.desc[lang] || p.desc.uz}</p>
              <div class="opts">
                <div>
                  <span class="opt-label">\${t.color}</span>
                  <div class="chips">\${colorChips}</div>
                </div>
                <div>
                  <span class="opt-label">\${t.size}</span>
                  <div class="chips">\${sizeChips}</div>
                </div>
              </div>
              <button class="btn" type="button" onclick="addToCart('\${p.id}')">\${t.add}</button>
            </div>
          </div>
        \`;
      }).join("");
    }

    window.pickOpt = function(id, key, idx) {
      selection[id][key] = idx;
      renderProducts();
    };

    window.addToCart = function(id) {
      const p = PRODUCTS.find(x => x.id === id);
      if (!p) return;
      const sel = selection[id];
      const existing = cart.find(x => x.id === id && x.colorIdx === sel.colorIdx && x.sizeIdx === sel.sizeIdx);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ id: p.id, colorIdx: sel.colorIdx, sizeIdx: sel.sizeIdx, qty: 1 });
      }
      renderCart();
    };

    window.removeItem = function(idx) {
      cart.splice(idx, 1);
      renderCart();
    };

    function renderCart() {
      const t = I18N[lang];
      const box = document.getElementById("cartItems");
      if (!cart.length) {
        box.innerHTML = \`<div class="desc">\${t.empty}</div>\`;
        document.getElementById("totalValue").textContent = fmt(0);
        return;
      }

      let total = 0;
      box.innerHTML = cart.map((item, idx) => {
        const p = PRODUCTS.find(x => x.id === item.id);
        const color = (p.colors[lang] || p.colors.uz)[item.colorIdx] || "";
        const size = p.sizes[item.sizeIdx] || "";
        const sum = p.price * item.qty;
        total += sum;
        return \`
          <div class="cart-item">
            <div>
              <div>\${p.name[lang] || p.name.uz} × \${item.qty}</div>
              <div class="cart-meta">\${t.color}: \${color} · \${t.size}: \${size}</div>
            </div>
            <div style="text-align:right">
              <div>\${fmt(sum)}</div>
              <button type="button" class="remove-btn" onclick="removeItem(\${idx})">\${t.remove}</button>
            </div>
          </div>
        \`;
      }).join("");

      document.getElementById("totalValue").textContent = fmt(total);
    }

    document.querySelectorAll(".langs button").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".langs button").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        lang = btn.dataset.lang;
        applyLang();
      });
    });

    document.getElementById("submitOrder").addEventListener("click", async () => {
      const t = I18N[lang];
      const statusEl = document.getElementById("status");
      if (!cart.length) {
        statusEl.style.color = "#ff9b9b";
        statusEl.textContent = t.empty;
        return;
      }

      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const address = document.getElementById("address").value.trim();
      if (!name || !phone || !address) {
        statusEl.style.color = "#ff9b9b";
        statusEl.textContent = t.fill;
        return;
      }

      const items = cart.map(item => {
        const p = PRODUCTS.find(x => x.id === item.id);
        return {
          id: p.id,
          name: p.name.uz,
          name_i18n: p.name,
          price: p.price,
          qty: item.qty,
          color: (p.colors.uz)[item.colorIdx] || "",
          color_i18n: {
            uz: p.colors.uz[item.colorIdx] || "",
            ru: p.colors.ru[item.colorIdx] || "",
            en: p.colors.en[item.colorIdx] || ""
          },
          size: p.sizes[item.sizeIdx] || ""
        };
      });

      const total = items.reduce((s, i) => s + i.price * i.qty, 0);

      try {
        const res = await fetch("${webappUrl}/order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ user_id: userId, lang, name, phone, address, items, total })
        });
        const data = await res.json();
        if (!res.ok || !data.ok) throw new Error(data.error || "order_failed");

        const lines = items.map((i, n) => {
          const nm = (i.name_i18n && i.name_i18n[lang]) || i.name;
          const cl = (i.color_i18n && i.color_i18n[lang]) || i.color;
          return \`\${n + 1}. \${nm} — \${fmt(i.price * i.qty)} (\${t.color}: \${cl}, \${t.size}: \${i.size}, ×\${i.qty})\`;
        }).join("\\n");

        statusEl.style.color = "#9be7a8";
        statusEl.style.whiteSpace = "pre-line";
        statusEl.textContent = t.sent(lines, fmt(total));
      } catch (e) {
        statusEl.style.color = "#ff9b9b";
        statusEl.textContent = t.err;
      }
    });

    applyLang();
  </script>
</body>
</html>`;
}

const BOT_TEXT = {
  uz: {
    welcome: "Assalomu alaykum! <b>RAHMATOV</b> do‘koniga xush kelibsiz. Tilni tanlang:",
    openShop: "🛍 Do‘konni oçiş",
    langSet: "Til tanlandi: O‘zbekcha (Öz).",
    orderReceipt: (items, total, name, phone, address) => [
      "✅ <b>Buyurtmangiz qabul qilindi!</b>",
      "",
      ...items.map((i, idx) =>
        `${idx + 1}. <b>${escapeHtml(i.name_i18n?.uz || i.name)}</b>\n   Narxi: ${formatMoney(i.price, "uz")} × ${i.qty} = ${formatMoney(i.price * i.qty)}\n   Rangi: ${escapeHtml(i.color_i18n?.uz || i.color || "-")} | Razmeri: ${escapeHtml(i.size || "-")}`
      ),
      "",
      `💰 Jami: <b>${formatMoney(total, "uz")}</b>`,
      `👤 Mijoz: ${escapeHtml(name)}`,
      `📞 Telefon: ${escapeHtml(phone)}`,
      `📍 Manzil: ${escapeHtml(address)}`
    ].join("\n"),
    accepted: "✅ Buyurtmangiz tasdiqlandi! Tez orada siz bilan bog‘lanamiz.",
    rejected: "❌ Uzr, buyurtmangiz bekor qilindi."
  },
  ru: {
    welcome: "Здравствуйте! Добро пожаловать в магазин <b>RAHMATOV</b>. Выберите язык:",
    openShop: "🛍 Открыть магазин",
    langSet: "Язык выбран: Русский (Py).",
    orderReceipt: (items, total, name, phone, address) => [
      "✅ <b>Ваш заказ принят!</b>",
      "",
      ...items.map((i, idx) =>
        `${idx + 1}. <b>${escapeHtml(i.name_i18n?.ru || i.name)}</b>\n   Цена: ${formatMoney(i.price, "ru")} × ${i.qty} = ${formatMoney(i.price * i.qty)}\n   Цвет: ${escapeHtml(i.color_i18n?.ru || i.color || "-")} | Размер: ${escapeHtml(i.size || "-")}`
      ),
      "",
      `💰 Итого: <b>${formatMoney(total, "ru")}</b>`,
      `👤 Клиент: ${escapeHtml(name)}`,
      `📞 Телефон: ${escapeHtml(phone)}`,
      `📍 Адрес: ${escapeHtml(address)}`
    ].join("\n"),
    accepted: "✅ Ваш заказ подтверждён! Мы скоро свяжемся с вами.",
    rejected: "❌ К сожалению, ваш заказ отменён."
  },
  en: {
    welcome: "Welcome to <b>RAHMATOV</b> store! Choose your language:",
    openShop: "🛍 Open Store",
    langSet: "Language set: English (En).",
    orderReceipt: (items, total, name, phone, address) => [
      "✅ <b>Your order has been received!</b>",
      "",
      ...items.map((i, idx) =>
        `${idx + 1}. <b>${escapeHtml(i.name_i18n?.en || i.name)}</b>\n   Price: ${formatMoney(i.price, "en")} × ${i.qty} = ${formatMoney(i.price * i.qty)}\n   Color: ${escapeHtml(i.color_i18n?.en || i.color || "-")} | Size: ${escapeHtml(i.size || "-")}`
      ),
      "",
      `💰 Total: <b>${formatMoney(total, "en")}</b>`,
      `👤 Customer: ${escapeHtml(name)}`,
      `📞 Phone: ${escapeHtml(phone)}`,
      `📍 Address: ${escapeHtml(address)}`
    ].join("\n"),
    accepted: "✅ Your order is confirmed! We will contact you shortly.",
    rejected: "❌ Sorry, your order has been canceled."
  }
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const baseUrl = (env.WEBAPP_URL || url.origin).replace(/\/+$/, "");

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type"
        }
      });
    }

    if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/shop")) {
      return new Response(renderStoreHtml(baseUrl), {
        headers: { "Content-Type": "text/html; charset=utf-8" }
      });
    }

    if (request.method === "POST" && url.pathname === "/order") {
      try {
        const body = await request.json();
        const token = env.BOT_TOKEN;
        const adminChatId = env.ADMIN_CHAT_ID;
        if (!token || !adminChatId) return jsonResponse({ ok: false, error: "missing_env" }, 500);

        const items = Array.isArray(body.items) ? body.items : [];
        if (!items.length) return jsonResponse({ ok: false, error: "empty_items" }, 400);

        const lang = ["uz", "ru", "en"].includes(body.lang) ? body.lang : "uz";
        const total = items.reduce((s, i) => s + Number(i.price || 0) * Number(i.qty || 1), 0);
        const customerId = String(body.user_id || "").trim();

        const itemsText = items.map((i, idx) => {
          const qty = Number(i.qty || 1);
          const price = Number(i.price || 0);
          return `${idx + 1}. <b>${escapeHtml(i.name)}</b> × ${qty} = ${formatMoney(price * qty, "uz")}\n   Rang: ${escapeHtml(i.color || "-")} | Razmer: ${escapeHtml(i.size || "-")}`;
        }).join("\n");

        const adminText = [
          "🛍 <b>YANGI BUYURTMA — RAHMATOV</b>",
          "",
          `👤 Mijoz: ${escapeHtml(body.name || "-")}`,
          `📞 Telefon: ${escapeHtml(body.phone || "-")}`,
          `📍 Manzil: ${escapeHtml(body.address || "-")}`,
          `🆔 User ID: <code>${escapeHtml(customerId || "yo‘q")}</code>`,
          "",
          "📦 Mahsulotlar:",
          itemsText,
          "",
          `💰 Jami: <b>${formatMoney(total, "uz")}</b>`,
          "Holat: ⏳ KUTILMOQDA"
        ].join("\n");

        const tgRes = await tgApi(token, "sendMessage", {
          chat_id: adminChatId,
          text: adminText,
          parse_mode: "HTML",
          reply_markup: customerId ? {
            inline_keyboard: [[
              { text: "✅ Qabul qiliş", callback_data: `accept:${customerId}:${lang}` },
              { text: "❌ Bekor qiliş", callback_data: `reject:${customerId}:${lang}` }
            ]]
          } : undefined
        });

        if (!tgRes.ok) return jsonResponse({ ok: false, error: "telegram_send_failed", detail: tgRes }, 502);

        if (customerId) {
          await tgApi(token, "sendMessage", {
            chat_id: customerId,
            text: BOT_TEXT[lang].orderReceipt(items, total, body.name || "-", body.phone || "-", body.address || "-"),
            parse_mode: "HTML"
          });
        }

        return jsonResponse({ ok: true });
      } catch (err) {
        return jsonResponse({ ok: false, error: String(err.message || err) }, 500);
      }
    }

    if (request.method === "POST" && url.pathname === "/webhook") {
      try {
        const update = await request.json();
        const token = env.BOT_TOKEN;
        if (!token) return jsonResponse({ ok: false }, 500);

        if (update.message && update.message.text) {
          const chatId = update.message.chat.id;
          const text = update.message.text.trim();
          if (text === "/start" || text.startsWith("/start ")) {
            const shopUrl = `${baseUrl}/?uid=${encodeURIComponent(String(chatId))}`;
            await tgApi(token, "sendMessage", {
              chat_id: chatId,
              text: BOT_TEXT.uz.welcome,
              parse_mode: "HTML",
              reply_markup: {
                inline_keyboard: [
                  [
                    { text: "Öz", callback_data: "lang:uz" },
                    { text: "Py", callback_data: "lang:ru" },
                    { text: "En", callback_data: "lang:en" }
                  ],
                  [{ text: BOT_TEXT.uz.openShop, web_app: { url: shopUrl } }]
                ]
              }
            });
          }
        }

        if (update.callback_query) {
          const cq = update.callback_query;
          const data = String(cq.data || "");

          if (data.startsWith("lang:")) {
            const lang = ["uz", "ru", "en"].includes(data.split(":")[1]) ? data.split(":")[1] : "uz";
            const chatId = cq.message?.chat?.id;
            const shopUrl = `${baseUrl}/?uid=${encodeURIComponent(String(chatId || ""))}`;
            await tgApi(token, "answerCallbackQuery", { callback_query_id: cq.id, text: BOT_TEXT[lang].langSet });
            if (chatId) {
              await tgApi(token, "sendMessage", {
                chat_id: chatId,
                text: BOT_TEXT[lang].langSet,
                reply_markup: { inline_keyboard: [[{ text: BOT_TEXT[lang].openShop, web_app: { url: shopUrl } }]] }
              });
            }
            return jsonResponse({ ok: true });
          }

          const [action, customerId, langRaw] = data.split(":");
          const lang = ["uz", "ru", "en"].includes(langRaw) ? langRaw : "uz";

          if ((action === "accept" || action === "reject") && customerId) {
            const isAccept = action === "accept";
            await tgApi(token, "answerCallbackQuery", { callback_query_id: cq.id, text: "OK" });
            await tgApi(token, "sendMessage", {
              chat_id: customerId,
              text: isAccept ? BOT_TEXT[lang].accepted : BOT_TEXT[lang].rejected
            });
            if (cq.message) {
              const oldText = cq.message.text || "";
              const statusLine = `Holat: ${isAccept ? "✅ QABUL QILINDI" : "❌ BEKOR QILINDI"}`;
              const updatedText = oldText.includes("Holat:")
                ? oldText.replace(/Holat:.*$/m, statusLine)
                : `${oldText}\n\n${statusLine}`;
              await tgApi(token, "editMessageText", {
                chat_id: cq.message.chat.id,
                message_id: cq.message.message_id,
                text: updatedText
              });
            }
          }
        }

        return jsonResponse({ ok: true });
      } catch (err) {
        return jsonResponse({ ok: false, error: String(err.message || err) }, 500);
      }
    }

    return new Response("Not found", { status: 404 });
  }
};
