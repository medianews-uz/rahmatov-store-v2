const PRODUCTS = [
  {
    id: "p1",
    price: 290000,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    name: {
      uz: "RAHMATOV Klassik Futbolka",
      ru: "Классическая футболка RAHMATOV",
      en: "RAHMATOV Classic Tee",
    },
    desc: {
      uz: "100% paxta, toza bichim va minimalistik uslub.",
      ru: "100% хлопок, чистый крой и минимализм.",
      en: "100% cotton, clean cut, minimalist fit.",
    },
  },
  {
    id: "p2",
    price: 540000,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    name: {
      uz: "RAHMATOV Xudi",
      ru: "Худи RAHMATOV",
      en: "RAHMATOV Hoodie",
    },
    desc: {
      uz: "Zich mato, kundalik va kechki ko‘rinish uchun.",
      ru: "Плотный футер для повседневного и вечернего образа.",
      en: "Heavyweight fleece for daily and evening wear.",
    },
  },
  {
    id: "p3",
    price: 380000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    name: {
      uz: "RAHMATOV Krossovka",
      ru: "Кроссовки RAHMATOV",
      en: "RAHMATOV Sneakers",
    },
    desc: {
      uz: "Yengil taglik va yumshoq ichki qoplama.",
      ru: "Лёгкая подошва и мягкая внутренняя посадка.",
      en: "Lightweight sole with cushioned interior.",
    },
  },
];

const I18N = {
  uz: {
    askLang: "Tilni tanlang / Выберите язык / Choose language:",
    startMsg: "Assalomu alaykum! RAHMATOV do‘koniga xuş kelibsiz. Katalog va buyurtma uchun tugmani bosing:",
    openStore: "Do‘konni oçiş",
    shopTitle: "RAHMATOV",
    shopSub: "Minimalistik do‘kon",
    currency: "so‘m",
    addToCart: "Savatga qo‘şiş",
    cartTitle: "Savat",
    emptyCart: "Savat bo‘ş",
    total: "Jami",
    nameLabel: "Ismingiz",
    namePh: "Masalan: Abdullo",
    phoneLabel: "Telefon (+998)",
    phonePh: "+998 90 123 45 67",
    submitOrder: "Buyurtma beriş",
    sending: "Yuborilyapti...",
    needFields: "Ism va to‘liq +998 raqamini kiriting.",
    needCart: "Avval savatga mahsulot qo‘şing.",
    orderSent: "Buyurtmangiz yuborildi! Admin tasdiqlagach xabar olasiz.",
    orderErr: "Buyurtmani yuborishda xatolik bo‘ldi.",
    acceptBtn: "Qabul qiliş",
    cancelBtn: "Bekor qiliş",
    acceptedAdmin: "Qabul qilindi",
    canceledAdmin: "Bekor qilindi",
    customerAccepted: "Buyurtmangiz qabul qilindi! Tez orada siz bilan bog‘lanamiz.",
    customerCanceled: "Kechirasiz, buyurtmangiz bekor qilindi.",
  },
  ru: {
    askLang: "Tilni tanlang / Выберите язык / Choose language:",
    startMsg: "Здравствуйте! Добро пожаловать в магазин RAHMATOV. Нажмите кнопку для каталога и заказа:",
    openStore: "Открыть магазин",
    shopTitle: "RAHMATOV",
    shopSub: "Минималистичный магазин",
    currency: "сум",
    addToCart: "В корзину",
    cartTitle: "Корзина",
    emptyCart: "Корзина пуста",
    total: "Итого",
    nameLabel: "Ваше имя",
    namePh: "Например: Абдулло",
    phoneLabel: "Телефон (+998)",
    phonePh: "+998 90 123 45 67",
    submitOrder: "Оформить заказ",
    sending: "Отправка...",
    needFields: "Введите имя и корректный номер +998.",
    needCart: "Сначала добавьте товар в корзину.",
    orderSent: "Заказ отправлен! После подтверждения администратора придёт уведомление.",
    orderErr: "Ошибка при отправке заказа.",
    acceptBtn: "Принять",
    cancelBtn: "Отменить",
    acceptedAdmin: "Принято",
    canceledAdmin: "Отменено",
    customerAccepted: "Ваш заказ принят! Скоро мы свяжемся с вами.",
    customerCanceled: "К сожалению, ваш заказ отменён.",
  },
  en: {
    askLang: "Tilni tanlang / Выберите язык / Choose language:",
    startMsg: "Welcome to RAHMATOV store. Tap the button below to open the catalog and order:",
    openStore: "Open store",
    shopTitle: "RAHMATOV",
    shopSub: "Minimalist store",
    currency: "UZS",
    addToCart: "Add to cart",
    cartTitle: "Cart",
    emptyCart: "Cart is empty",
    total: "Total",
    nameLabel: "Your name",
    namePh: "e.g. Abdullo",
    phoneLabel: "Phone (+998)",
    phonePh: "+998 90 123 45 67",
    submitOrder: "Place order",
    sending: "Sending...",
    needFields: "Enter your name and a valid +998 phone number.",
    needCart: "Add at least one item to the cart first.",
    orderSent: "Your order has been sent! You will be notified once confirmed.",
    orderErr: "Failed to submit the order.",
    acceptBtn: "Accept",
    cancelBtn: "Cancel",
    acceptedAdmin: "Accepted",
    canceledAdmin: "Canceled",
    customerAccepted: "Your order has been accepted! We will contact you shortly.",
    customerCanceled: "Sorry, your order has been canceled.",
  },
};

function normLang(lang) {
  if (lang === "ru" || lang === "py") return "ru";
  if (lang === "en") return "en";
  return "uz";
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

async function tgCall(token, method, payload) {
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) {
    console.error(`Telegram ${method} failed:`, JSON.stringify(data));
  }
  return data;
}

function parseInitDataUserId(initData) {
  if (!initData || typeof initData !== "string") return "";
  try {
    const params = new URLSearchParams(initData);
    const userRaw = params.get("user");
    if (!userRaw) return "";
    const user = JSON.parse(userRaw);
    return user && user.id ? String(user.id) : "";
  } catch {
    return "";
  }
}

function renderStoreHtml(webAppUrl) {
  const productsJson = JSON.stringify(PRODUCTS).replace(/</g, "\\u003c");
  const i18nJson = JSON.stringify(I18N).replace(/</g, "\\u003c");
  const safeUrl = JSON.stringify(webAppUrl || "");

  return `<!doctype html>
<html lang="uz">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1" />
  <title>RAHMATOV</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <style>
    :root { --bg:#0d0f12; --card:#16191f; --text:#f3f4f6; --muted:#9ca3af; --accent:#e5e7eb; --border:#262b35; }
    * { box-sizing:border-box; }
    body { margin:0; font-family:system-ui,-apple-system,sans-serif; background:var(--bg); color:var(--text); padding:16px 16px 120px; }
    header { display:flex; justify-content:space-between; align-items:center; margin-bottom:18px; }
    h1 { margin:0; font-size:20px; letter-spacing:0.16em; }
    .sub { color:var(--muted); font-size:12px; }
    .langs { display:flex; gap:6px; }
    .langs button { background:var(--card); color:var(--text); border:1px solid var(--border); border-radius:8px; padding:6px 10px; font-size:12px; cursor:pointer; }
    .langs button.active { background:var(--accent); color:var(--bg); font-weight:600; }
    .grid { display:grid; gap:14px; }
    .card { background:var(--card); border:1px solid var(--border); border-radius:14px; overflow:hidden; }
    .card img { width:100%; height:190px; object-fit:cover; display:block; }
    .card-body { padding:14px; }
    .row { display:flex; justify-content:space-between; align-items:baseline; gap:8px; }
    .title { font-weight:600; font-size:15px; }
    .price { color:var(--muted); font-size:13px; white-space:nowrap; }
    .desc { color:var(--muted); font-size:13px; margin:6px 0 12px; line-height:1.4; }
    .btn { width:100%; padding:11px 14px; border-radius:10px; border:1px solid var(--border); background:var(--accent); color:var(--bg); font-weight:600; cursor:pointer; }
    .panel { margin-top:20px; background:var(--card); border:1px solid var(--border); border-radius:14px; padding:14px; }
    .cart-item { display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid var(--border); font-size:14px; }
    .qty { display:flex; align-items:center; gap:8px; }
    .qty button { width:26px; height:26px; border-radius:6px; border:1px solid var(--border); background:transparent; color:var(--text); cursor:pointer; }
    label { display:block; font-size:12px; color:var(--muted); margin:12px 0 4px; }
    input { width:100%; padding:11px 12px; border-radius:10px; border:1px solid var(--border); background:var(--bg); color:var(--text); font-size:14px; }
    .status { margin-top:10px; font-size:13px; min-height:18px; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1 id="shopTitle">RAHMATOV</h1>
      <div class="sub" id="shopSub"></div>
    </div>
    <div class="langs">
      <button type="button" data-lang="uz">Öz</button>
      <button type="button" data-lang="ru">Py</button>
      <button type="button" data-lang="en">En</button>
    </div>
  </header>

  <div class="grid" id="catalog"></div>

  <div class="panel">
    <div class="row"><strong id="cartTitle"></strong><span id="totalText"></span></div>
    <div id="cartItems"></div>

    <label id="nameLabel" for="nameInput"></label>
    <input id="nameInput" type="text" autocomplete="name" />

    <label id="phoneLabel" for="phoneInput"></label>
    <input id="phoneInput" type="tel" value="+998 " inputmode="tel" />

    <button class="btn" id="submitBtn" type="button" style="margin-top:14px;"></button>
    <div class="status" id="statusText"></div>
  </div>

  <script>
    const PRODUCTS = ${productsJson};
    const I18N = ${i18nJson};
    const BASE_URL = ${safeUrl} || window.location.origin;
    const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
    if (tg) { tg.ready(); tg.expand(); }

    const params = new URLSearchParams(window.location.search);
    let lang = (params.get("lang") || "uz").toLowerCase();
    if (!I18N[lang]) lang = "uz";

    const cart = {};
    const phoneInput = document.getElementById("phoneInput");
    const nameInput = document.getElementById("nameInput");

    function formatUzPhone(raw) {
      let digits = String(raw || "").replace(/\\D/g, "");
      if (!digits.startsWith("998")) digits = "998" + digits.replace(/^998/, "");
      digits = digits.slice(0, 12);
      const rest = digits.slice(3);
      let out = "+998";
      if (rest.length > 0) out += " " + rest.slice(0, 2);
      if (rest.length > 2) out += " " + rest.slice(2, 5);
      if (rest.length > 5) out += " " + rest.slice(5, 7);
      if (rest.length > 7) out += " " + rest.slice(7, 9);
      return out;
    }

    phoneInput.addEventListener("input", () => {
      phoneInput.value = formatUzPhone(phoneInput.value);
    });

    function getUserId() {
      const u = tg && tg.initDataUnsafe ? tg.initDataUnsafe.user : null;
      if (u && u.id) return String(u.id);
      return params.get("uid") || "";
    }

    function setLang(nextLang) {
      lang = I18N[nextLang] ? nextLang : "uz";
      document.querySelectorAll(".langs button").forEach((b) => {
        b.classList.toggle("active", b.dataset.lang === lang);
      });
      render();
    }

    document.querySelectorAll(".langs button").forEach((b) => {
      b.addEventListener("click", () => setLang(b.dataset.lang));
    });

    function changeQty(id, delta) {
      const next = (cart[id] || 0) + delta;
      if (next <= 0) delete cart[id];
      else cart[id] = next;
      renderCart();
    }

    function renderCatalog() {
      const t = I18N[lang];
      document.getElementById("shopTitle").textContent = t.shopTitle;
      document.getElementById("shopSub").textContent = t.shopSub;
      document.getElementById("nameLabel").textContent = t.nameLabel;
      nameInput.placeholder = t.namePh;
      document.getElementById("phoneLabel").textContent = t.phoneLabel;
      phoneInput.placeholder = t.phonePh;
      document.getElementById("submitBtn").textContent = t.submitOrder;

      const el = document.getElementById("catalog");
      el.innerHTML = PRODUCTS.map((p) => \`
        <div class="card">
          <img src="\${p.image}" alt="\${p.name[lang]}" loading="lazy" />
          <div class="card-body">
            <div class="row">
              <div class="title">\${p.name[lang]}</div>
              <div class="price">\${p.price.toLocaleString()} \${t.currency}</div>
            </div>
            <div class="desc">\${p.desc[lang]}</div>
            <button class="btn" type="button" onclick="changeQty('\${p.id}', 1)">\${t.addToCart}</button>
          </div>
        </div>
      \`).join("");
    }

    function renderCart() {
      const t = I18N[lang];
      document.getElementById("cartTitle").textContent = t.cartTitle;
      const entries = Object.entries(cart);
      const wrap = document.getElementById("cartItems");

      if (!entries.length) {
        wrap.innerHTML = \`<div class="desc">\${t.emptyCart}</div>\`;
        document.getElementById("totalText").textContent = "";
        return;
      }

      let total = 0;
      wrap.innerHTML = entries.map(([id, qty]) => {
        const p = PRODUCTS.find((x) => x.id === id);
        if (!p) return "";
        total += p.price * qty;
        return \`
          <div class="cart-item">
            <div>\${p.name[lang]} × \${qty}</div>
            <div class="qty">
              <button type="button" onclick="changeQty('\${id}', -1)">-</button>
              <button type="button" onclick="changeQty('\${id}', 1)">+</button>
            </div>
          </div>
        \`;
      }).join("");
      document.getElementById("totalText").textContent = \`\${t.total}: \${total.toLocaleString()} \${t.currency}\`;
    }

    function render() {
      renderCatalog();
      renderCart();
    }

    document.getElementById("submitBtn").addEventListener("click", async () => {
      const t = I18N[lang];
      const statusEl = document.getElementById("statusText");
      const name = nameInput.value.trim();
      const phone = formatUzPhone(phoneInput.value);
      phoneInput.value = phone;

      const items = Object.entries(cart).map(([id, qty]) => {
        const p = PRODUCTS.find((x) => x.id === id);
        return p ? { id: p.id, name: p.name.uz, price: p.price, qty } : null;
      }).filter(Boolean);

      if (!items.length) { statusEl.textContent = t.needCart; return; }
      if (!name || phone.replace(/\\D/g, "").length !== 12) { statusEl.textContent = t.needFields; return; }

      const btn = document.getElementById("submitBtn");
      btn.disabled = true;
      btn.textContent = t.sending;
      statusEl.textContent = "";

      try {
        const res = await fetch(BASE_URL + "/order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            phone,
            lang,
            items,
            user_id: getUserId(),
            init_data: tg ? tg.initData : "",
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) throw new Error(data.error || "order_failed");

        statusEl.textContent = t.orderSent;
        Object.keys(cart).forEach((k) => delete cart[k]);
        renderCart();
      } catch {
        statusEl.textContent = t.orderErr;
      } finally {
        btn.disabled = false;
        btn.textContent = t.submitOrder;
      }
    });

    setLang(lang);
  </script>
</body>
</html>`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return jsonResponse({ ok: true });
    }

    if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/app")) {
      const baseUrl = env.WEBAPP_URL || url.origin;
      return new Response(renderStoreHtml(baseUrl), {
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    }

    if (request.method === "POST" && url.pathname === "/order") {
      const body = await request.json().catch(() => null);
      if (!body || !Array.isArray(body.items) || !body.items.length) {
        return jsonResponse({ ok: false, error: "invalid_order" }, 400);
      }

      const lang = normLang(body.lang);
      const userId = String(body.user_id || parseInitDataUserId(body.init_data) || "").trim();
      const total = body.items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.qty || 1), 0);
      const lines = body.items.map((item) => `• ${item.name} × ${item.qty} (${Number(item.price || 0).toLocaleString()} so‘m)`);

      const adminText = [
        "🛍 <b>Yangi buyurtma — RAHMATOV</b>",
        `👤 Mijoz: ${body.name || "-"}`,
        `📞 Tel: ${body.phone || "-"}`,
        `🌐 Til: ${lang.toUpperCase()}`,
        `🆔 User ID: ${userId || "yo‘q"}`,
        "",
        ...lines,
        "",
        `💰 Jami: <b>${total.toLocaleString()} so‘m</b>`,
      ].join("\n");

      const replyMarkup = userId
        ? {
            inline_keyboard: [[
              { text: "✅ Qabul qiliş", callback_data: `accept_${userId}_${lang}` },
              { text: "❌ Bekor qiliş", callback_data: `cancel_${userId}_${lang}` },
            ]],
          }
        : undefined;

      console.log("POST /order userId:", userId, "lang:", lang);

      const sent = await tgCall(env.BOT_TOKEN, "sendMessage", {
        chat_id: env.ADMIN_CHAT_ID,
        text: adminText,
        parse_mode: "HTML",
        ...(replyMarkup ? { reply_markup: replyMarkup } : {}),
      });

      return jsonResponse({ ok: Boolean(sent.ok), user_id: userId });
    }

    if (request.method === "POST" && url.pathname === "/webhook") {
      const update = await request.json().catch(() => null);
      if (!update) return jsonResponse({ ok: true });

      if (update.message) {
        const chatId = update.message.chat.id;
        const text = (update.message.text || "").trim();
        const webAppBase = env.WEBAPP_URL || url.origin;

        if (text === "/start") {
          await tgCall(env.BOT_TOKEN, "sendMessage", {
            chat_id: chatId,
            text: I18N.uz.askLang,
            reply_markup: {
              inline_keyboard: [[
                { text: "🇺🇿 Öz", callback_data: "lang_uz" },
                { text: "🇷🇺 Py", callback_data: "lang_ru" },
                { text: "🇬🇧 En", callback_data: "lang_en" },
              ]],
            },
          });
        } else if (text === "/shop") {
          const storeUrl = `${webAppBase}/?lang=uz&uid=${chatId}`;
          await tgCall(env.BOT_TOKEN, "sendMessage", {
            chat_id: chatId,
            text: I18N.uz.startMsg,
            reply_markup: {
              inline_keyboard: [[{ text: `🛍 ${I18N.uz.openStore}`, web_app: { url: storeUrl } }]],
            },
          });
        }
      }

      if (update.callback_query) {
        const cq = update.callback_query;
        const data = String(cq.data || "");
        const cqChatId = cq.message?.chat?.id;
        const messageId = cq.message?.message_id;
        const webAppBase = env.WEBAPP_URL || url.origin;

        if (data.startsWith("lang_")) {
          const lang = normLang(data.replace("lang_", ""));
          const t = I18N[lang];
          const storeUrl = `${webAppBase}/?lang=${lang}&uid=${cqChatId}`;
          await tgCall(env.BOT_TOKEN, "answerCallbackQuery", { callback_query_id: cq.id });
          await tgCall(env.BOT_TOKEN, "sendMessage", {
            chat_id: cqChatId,
            text: t.startMsg,
            reply_markup: {
              inline_keyboard: [[{ text: `🛍 ${t.openStore}`, web_app: { url: storeUrl } }]],
            },
          });
        } else if (data.startsWith("accept_") || data.startsWith("cancel_")) {
          const isAccept = data.startsWith("accept_");
          const parts = data.split("_");
          const customerId = parts[1] || "";
          const lang = normLang(parts[2] || "uz");
          const t = I18N[lang];

          console.log("Callback action:", { isAccept, customerId, lang });

          await tgCall(env.BOT_TOKEN, "answerCallbackQuery", {
            callback_query_id: cq.id,
            text: isAccept ? t.acceptedAdmin : t.canceledAdmin,
          });

          if (cqChatId && messageId && cq.message?.text) {
            const badge = isAccept ? `✅ ${t.acceptedAdmin}` : `❌ ${t.canceledAdmin}`;
            await tgCall(env.BOT_TOKEN, "editMessageText", {
              chat_id: cqChatId,
              message_id: messageId,
              text: `${cq.message.text}\n\n<b>${badge}</b>`,
              parse_mode: "HTML",
            });
          }

          if (customerId) {
            const notifyResult = await tgCall(env.BOT_TOKEN, "sendMessage", {
              chat_id: customerId,
              text: isAccept ? t.customerAccepted : t.customerCanceled,
            });
            console.log("Customer notify result:", JSON.stringify(notifyResult));
          }
        }
      }

      return jsonResponse({ ok: true });
    }

    return new Response("Not found", { status: 404 });
  },
};
