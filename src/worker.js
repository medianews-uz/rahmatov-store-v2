const PRODUCTS = [
  {
    id: "futbolka",
    name: "RAHMATOV Klassik Futbolka",
    price: 290000,
    desc: "100% paxta, toza bichim va minimalist uslub.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "xudi",
    name: "RAHMATOV Xudi",
    price: 540000,
    desc: "Zich mato, kundalik va kechki ko‘rinish uchun.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "soat",
    name: "Minimal Soat",
    price: 590000,
    desc: "Standard | Oltin/Qora | Nafis korpus.",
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

function formatMoney(sum) {
  return `${Number(sum || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so‘m`;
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
  <title>RAHMATOV Store</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <style>
    :root { --bg:#0b0b0d; --card:#15161a; --text:#f4f4f6; --muted:#9ea2ad; --line:#272930; --accent:#ffffff; --accent-text:#0b0b0d; }
    * { box-sizing:border-box; }
    body { margin:0; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; background:var(--bg); color:var(--text); padding:16px 16px 96px; }
    .top { display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:18px; }
    .brand h1 { margin:0; font-size:20px; letter-spacing:1.4px; }
    .brand p { margin:2px 0 0; font-size:12px; color:var(--muted); }
    .langs { display:flex; gap:6px; }
    .langs button { background:var(--card); color:var(--text); border:1px solid var(--line); border-radius:8px; padding:6px 10px; font-size:12px; cursor:pointer; }
    .langs button.active { background:var(--accent); color:var(--accent-text); border-color:var(--accent); font-weight:600; }
    .grid { display:grid; gap:14px; }
    .card { background:var(--card); border:1px solid var(--line); border-radius:14px; overflow:hidden; }
    .card img { width:100%; height:220px; object-fit:cover; display:block; background:#1e2026; }
    .card-body { padding:14px; }
    .row { display:flex; justify-content:space-between; align-items:baseline; gap:10px; }
    .title { font-size:16px; font-weight:600; }
    .price { font-size:14px; color:#d8dce6; white-space:nowrap; }
    .desc { margin:6px 0 12px; font-size:13px; color:var(--muted); line-height:1.4; }
    .btn { width:100%; padding:12px; border-radius:10px; border:0; font-size:14px; font-weight:600; cursor:pointer; background:var(--accent); color:var(--accent-text); }
    .checkout { margin-top:20px; background:var(--card); border:1px solid var(--line); border-radius:14px; padding:14px; }
    .checkout h2 { margin:0 0 10px; font-size:16px; }
    .field { margin-bottom:10px; }
    .field label { display:block; font-size:12px; color:var(--muted); margin-bottom:4px; }
    .field input { width:100%; padding:10px 12px; border-radius:9px; border:1px solid var(--line); background:#0f1014; color:var(--text); font-size:14px; }
    .cart-item { display:flex; justify-content:space-between; font-size:13px; padding:6px 0; border-bottom:1px solid var(--line); }
    .total { display:flex; justify-content:space-between; font-weight:700; margin:12px 0; font-size:15px; }
    .status { margin-top:10px; font-size:13px; color:#9be7a8; min-height:18px; }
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
      uz: { sub: "Minimalistik do‘kon", add: "Savatga qo‘shish", cart: "Savat va buyurtma", total: "Jami", name: "Ism", phone: "Telefon", addr: "Manzil", send: "Buyurtma berish", empty: "Savat bo‘sh", sent: "Buyurtma yuborildi! Admin tasdiqlashini kuting.", err: "Xatolik yuz berdi. Qayta urinib ko‘ring." },
      ru: { sub: "Минималистичный магазин", add: "В корзину", cart: "Корзина и заказ", total: "Итого", name: "Имя", phone: "Телефон", addr: "Адрес", send: "Оформить заказ", empty: "Корзина пуста", sent: "Заказ отправлен! Ожидайте подтверждения.", err: "Ошибка отправки. Попробуйте снова." },
      en: { sub: "Minimalist store", add: "Add to cart", cart: "Cart & checkout", total: "Total", name: "Name", phone: "Phone", addr: "Address", send: "Place order", empty: "Cart is empty", sent: "Order sent! Wait for admin confirmation.", err: "Failed to send order. Try again." }
    };

    let lang = "uz";
    const cart = {};
    if (tgUser && !document.getElementById("name").value) {
      document.getElementById("name").value = [tgUser.first_name, tgUser.last_name].filter(Boolean).join(" ");
    }

    function fmt(n) {
      return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, " ") + " so‘m";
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
      el.innerHTML = PRODUCTS.map(p => \`
        <div class="card">
          <img src="\${p.image}" alt="\${p.name}" />
          <div class="card-body">
            <div class="row"><div class="title">\${p.name}</div><div class="price">\${fmt(p.price)}</div></div>
            <p class="desc">\${p.desc}</p>
            <button class="btn" type="button" onclick="addToCart('\${p.id}')">\${t.add}</button>
          </div>
        </div>
      \`).join("");
    }

    window.addToCart = function(id) {
      cart[id] = (cart[id] || 0) + 1;
      renderCart();
    };

    function renderCart() {
      const t = I18N[lang];
      const items = Object.entries(cart).map(([id, qty]) => {
        const p = PRODUCTS.find(x => x.id === id);
        return p ? { ...p, qty, sum: p.price * qty } : null;
      }).filter(Boolean);

      const box = document.getElementById("cartItems");
      if (!items.length) {
        box.innerHTML = \`<div class="desc">\${t.empty}</div>\`;
        document.getElementById("totalValue").textContent = fmt(0);
        return;
      }

      box.innerHTML = items.map(i => \`<div class="cart-item"><span>\${i.name} × \${i.qty}</span><span>\${fmt(i.sum)}</span></div>\`).join("");
      const total = items.reduce((s, i) => s + i.sum, 0);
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
      const items = Object.entries(cart).map(([id, qty]) => {
        const p = PRODUCTS.find(x => x.id === id);
        return p ? { id: p.id, name: p.name, price: p.price, qty } : null;
      }).filter(Boolean);

      if (!items.length) {
        statusEl.style.color = "#ff9b9b";
        statusEl.textContent = t.empty;
        return;
      }

      const payload = {
        user_id: userId,
        name: document.getElementById("name").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        address: document.getElementById("address").value.trim(),
        items,
        total: items.reduce((s, i) => s + i.price * i.qty, 0),
        initData: tg ? tg.initData : ""
      };

      try {
        const res = await fetch("${webappUrl}/order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok || !data.ok) throw new Error(data.error || "order_failed");
        statusEl.style.color = "#9be7a8";
        statusEl.textContent = t.sent;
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
        if (!token || !adminChatId) {
          return jsonResponse({ ok: false, error: "missing_env" }, 500);
        }

        const items = Array.isArray(body.items) ? body.items : [];
        if (!items.length) {
          return jsonResponse({ ok: false, error: "empty_items" }, 400);
        }

        const total = items.reduce((s, i) => s + Number(i.price || 0) * Number(i.qty || 1), 0);
        const customerId = String(body.user_id || "").trim();
        const itemsText = items
          .map((i, idx) => `${idx + 1}. ${escapeHtml(i.name)} × ${Number(i.qty || 1)} = ${formatMoney(Number(i.price || 0) * Number(i.qty || 1))}`)
          .join("\n");

        const text = [
          "🛍 <b>YANGI BUYURTMA — RAHMATOV</b>",
          "",
          `👤 Mijoz: ${escapeHtml(body.name || "Ko‘rsatilmagan")}`,
          `📞 Telefon: ${escapeHtml(body.phone || "Ko‘rsatilmagan")}`,
          `📍 Manzil: ${escapeHtml(body.address || "Ko‘rsatilmagan")}`,
          `🆔 User ID: <code>${escapeHtml(customerId || "yo‘q")}</code>`,
          "",
          "📦 Mahsulotlar:",
          itemsText,
          "",
          `💰 Jami: <b>${formatMoney(total)}</b>`,
          "Holat: ⏳ KUTILMOQDA"
        ].join("\n");

        const replyMarkup = customerId
          ? {
              inline_keyboard: [[
                { text: "✅ Qabul qiliş", callback_data: `accept:${customerId}` },
                { text: "❌ Bekor qiliş", callback_data: `reject:${customerId}` }
              ]]
            }
          : undefined;

        const tgRes = await tgApi(token, "sendMessage", {
          chat_id: adminChatId,
          text,
          parse_mode: "HTML",
          reply_markup: replyMarkup
        });

        if (!tgRes.ok) {
          return jsonResponse({ ok: false, error: "telegram_send_failed", detail: tgRes }, 502);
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
              text: "Assalomu alaykum! <b>RAHMATOV</b> do‘koniga xush kelibsiz.",
              parse_mode: "HTML",
              reply_markup: {
                inline_keyboard: [[
                  { text: "🛍 Do‘konni oçiş", web_app: { url: shopUrl } }
                ]]
              }
            });
          }
        }

        if (update.callback_query) {
          const cq = update.callback_query;
          const data = String(cq.data || "");
          const [action, customerId] = data.split(":");

          if ((action === "accept" || action === "reject") && customerId) {
            const isAccept = action === "accept";
            const customerMsg = isAccept
              ? "✅ Buyurtmangiz qabul qilindi! Tez orada siz bilan bog‘lanamiz."
              : "❌ Uzr, buyurtmangiz bekor qilindi.";

            const notifyRes = await tgApi(token, "sendMessage", {
              chat_id: customerId,
              text: customerMsg
            });

            if (cq.message) {
              const oldText = cq.message.text || "";
              const updatedText = oldText.includes("Holat:")
                ? oldText.replace(/Holat:.*$/m, `Holat: ${isAccept ? "✅ QABUL QILINDI" : "❌ BEKOR QILINDI"}`)
                : `${oldText}\n\nHolat: ${isAccept ? "✅ QABUL QILINDI" : "❌ BEKOR QILINDI"}`;

              await tgApi(token, "editMessageText", {
                chat_id: cq.message.chat.id,
                message_id: cq.message.message_id,
                text: updatedText
              });
            }

            await tgApi(token, "answerCallbackQuery", {
              callback_query_id: cq.id,
              text: notifyRes.ok ? "Mijozga xabar yuborildi" : "Mijozga yuborib bo‘lmadi"
            });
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
