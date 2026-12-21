/* ===== 1) بيانات المتاجر النموذجية ===== */
const SHOPS = [
  { name: "صيدلية الصالحية", cat: "صيدلية", area: "شارع السوق", note: "دوا ومستلزمات العناية", open: "يوميًا ٩ ص – ١٢ م", icon: "💊", tone: "tone-mint" },
  { name: "صيدلية النور", cat: "صيدلية", area: "ميدان الصالحية", note: "دوا ومستلزمات الأطفال", open: "يوميًا ١٠ ص – ١٢ م", icon: "💊", tone: "tone-peach" },
  { name: "سوبر ماركت الأمانة", cat: "سوبر ماركت", area: "شارع المدارس", note: "بقالة وطلبات البيت", open: "يوميًا ٨ ص – ١٢ م", icon: "🛒", tone: "tone-lime" },
  { name: "ماركت الخير", cat: "سوبر ماركت", area: "آخر الصالحية", note: "خضار وفاكهة وبقالة", open: "يوميًا ٨ ص – ١١ م", icon: "🛒", tone: "tone-mint" },
  { name: "مخبز الحي", cat: "طلبات يومية", area: "شارع المستشفى", note: "عيش طازة وفطير", open: "يوميًا ٦ ص – ١٠ م", icon: "🍞", tone: "tone-peach" },
  { name: "بقالة الحي", cat: "طلبات يومية", area: "شارع المستشفى", note: "عيش ولبن وطلبات خفيفة", open: "يوميًا ٧ ص – ١١ م", icon: "🥛", tone: "tone-lime" },
  { name: "فول وطعمية الصالحية", cat: "مأكولات", area: "شارع السوق", note: "فطار شعبي طول اليوم", open: "يوميًا ٦ ص – ١٢ م", icon: "🍽️", tone: "tone-mint" },
  { name: "كشري الصالحية", cat: "مأكولات", area: "ميدان الصالحية", note: "كشري وطواجن", open: "يوميًا ١١ ص – ١٢ م", icon: "🍲", tone: "tone-peach" },
  { name: "مكتبة الصالحية", cat: "أخرى", area: "شارع المدارس", note: "أدوات مدرسية وهدايا", open: "يوميًا ٩ ص – ١٠ م", icon: "📚", tone: "tone-lime" }
];

/* ===== 2) المتاجر: عرض وبحث وفلترة ===== */
const shopGrid = document.getElementById("shop-grid");
const resultsCount = document.getElementById("results-count");
const searchInput = document.getElementById("shop-search");
const resetBtn = document.getElementById("reset-shops");
const catButtons = document.querySelectorAll(".cat-card");

let activeCat = "الكل";

function renderShops() {
  const q = searchInput.value.trim();
  const list = SHOPS.filter(function (s) {
    const catOk = activeCat === "الكل" || s.cat === activeCat;
    const qOk = !q || s.name.includes(q) || s.note.includes(q) || s.cat.includes(q);
    return catOk && qOk;
  });

  shopGrid.innerHTML = list.map(function (s) {
    return (
      '<article class="shop-card">' +
        '<div class="shop-top">' +
          '<span class="shop-icon ' + s.tone + '">' + s.icon + '</span>' +
          '<span class="shop-cat">' + s.cat + '</span>' +
        '</div>' +
        '<h3>' + s.name + '</h3>' +
        '<p class="shop-note">' + s.note + '</p>' +
        '<div class="shop-meta"><span>📍 ' + s.area + '</span><span>🕒 ' + s.open + '</span></div>' +
        '<a class="shop-link" href="#/order">اطلب من المحل ←</a>' +
      '</article>'
    );
  }).join("");

  if (list.length === 0) {
    shopGrid.innerHTML =
      '<div class="empty"><h3>مفيش نتائج</h3><p>جرّب كلمة تانية أو اختار فئة مختلفة.</p></div>';
  }

  resultsCount.textContent = list.length + " محل";
  resetBtn.hidden = !(q || activeCat !== "الكل");
}

catButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    catButtons.forEach(function (b) { b.classList.remove("is-active"); });
    btn.classList.add("is-active");
    activeCat = btn.dataset.cat;
    renderShops();
  });
});

searchInput.addEventListener("input", renderShops);
resetBtn.addEventListener("click", function () {
  searchInput.value = "";
  activeCat = "الكل";
  catButtons.forEach(function (b) { b.classList.remove("is-active"); });
  catButtons[0].classList.add("is-active");
  renderShops();
});

renderShops();

/* ===== 3) الفورمات: تحقق وعرض رسالة تأكيد ===== */
function showReceipt(boxId, title, text) {
  const box = document.getElementById(boxId);
  box.innerHTML = "<strong>" + title + "</strong><p>" + text + "</p>";
  box.hidden = false;
}

function markInvalid(input) {
  input.setAttribute("aria-invalid", "true");
  input.focus();
}

// فورم الطلب
document.getElementById("order-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("fullname");
  const phone = document.getElementById("phone");
  const desc = document.getElementById("desc");

  [name, phone, desc].forEach(function (i) { i.removeAttribute("aria-invalid"); });

  if (!name.value.trim()) return markInvalid(name);
  if (!/^0[0-9]{9,10}$/.test(phone.value.trim())) return markInvalid(phone);
  if (!desc.value.trim()) return markInvalid(desc);

  showReceipt(
    "order-receipt",
    "تم استلام طلبك ✅",
    "شكرًا " + name.value.trim() + "، هنتصل بيك على " + phone.value.trim() + " لتأكيد الطلب."
  );
  this.reset();
});

// فورم تسجيل المحل
document.getElementById("merchant-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const shop = document.getElementById("m-shop");
  const name = document.getElementById("m-name");
  const phone = document.getElementById("m-phone");
  const addr = document.getElementById("m-addr");

  [shop, name, phone, addr].forEach(function (i) { i.removeAttribute("aria-invalid"); });

  if (!shop.value.trim()) return markInvalid(shop);
  if (!name.value.trim()) return markInvalid(name);
  if (!/^0[0-9]{9,10}$/.test(phone.value.trim())) return markInvalid(phone);
  if (!addr.value.trim()) return markInvalid(addr);

  showReceipt(
    "merchant-receipt",
    "تم تسجيل المحل ✅",
    "أهلًا " + shop.value.trim() + "، هنتواصل معاك على " + phone.value.trim() + " لإكمال التسجيل."
  );
  this.reset();
});

// فورم المندوب
document.getElementById("rider-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("r-name");
  const phone = document.getElementById("r-phone");

  [name, phone].forEach(function (i) { i.removeAttribute("aria-invalid"); });

  if (!name.value.trim()) return markInvalid(name);
  if (!/^0[0-9]{9,10}$/.test(phone.value.trim())) return markInvalid(phone);

  showReceipt(
    "rider-receipt",
    "تم إرسال طلبك ✅",
    "شكرًا " + name.value.trim() + "، هنتصل بيك على " + phone.value.trim() + " قريبًا."
  );
  this.reset();
});

/* ===== 4) الشات: أسأل وصلني ===== */
const chatFab = document.getElementById("chat-fab");
const chatPanel = document.getElementById("chat-panel");
const chatClose = document.getElementById("chat-close");
const chatLog = document.getElementById("chat-log");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const footerChat = document.getElementById("footer-chat-btn");

const ANSWERS = [
  { keys: ["طلب", "اطلب", "أطلب"], reply: "سجّل طلبك من صفحة «اطلب حاجة»: اسمك ورقمك ووصف الطلب والعنوان، وهنتصل بيك للتأكيد." },
  { keys: ["توصيل", "وقت", "قد إيه", "سريع"], reply: "التوصيل عادةً من ٣٠ لـ ٦٠ دقيقة حسب المكان وزحمة المحل." },
  { keys: ["محل", "تسجيل", "سجل"], reply: "سجّل محلك من صفحة «سجل محلك» وهنتواصل معاك لإكمال التسجيل." },
  { keys: ["مندوب", "شغل"], reply: "لو عايز تشتغل مندوب، املأ نموذج «كن مندوب» وهنتصل بيك." }
];

function addMessage(text, who) {
  const div = document.createElement("div");
  div.className = "msg msg--" + who;
  div.textContent = text;
  chatLog.appendChild(div);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function botReply(userText) {
  const found = ANSWERS.find(function (a) {
    return a.keys.some(function (k) { return userText.includes(k); });
  });
  addMessage(
    found ? found.reply : "تمام! اكتب سؤالك أو اتصل بينا وهنرد عليك في أقرب وقت.",
    "bot"
  );
}

function openChat() {
  chatPanel.hidden = false;
  if (chatLog.children.length === 0) {
    addMessage("أهلًا بيك 👋 أنا وصلني. اسألني عن الطلب أو التوصيل أو تسجيل محلك.", "bot");
  }
  chatInput.focus();
}

chatFab.addEventListener("click", openChat);
footerChat.addEventListener("click", openChat);
chatClose.addEventListener("click", function () { chatPanel.hidden = true; });

chatForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;
  addMessage(text, "user");
  chatInput.value = "";
  setTimeout(function () { botReply(text); }, 350);
});

document.querySelectorAll(".chip").forEach(function (chip) {
  chip.addEventListener("click", function () {
    const text = chip.textContent.trim();
    addMessage(text, "user");
    setTimeout(function () { botReply(text); }, 350);
  });
});

/* ===== 5) قفل قائمة الموبايل بعد الضغط على لينك ===== */
const navCheck = document.getElementById("nav-check");
document.querySelectorAll(".nav a").forEach(function (link) {
  link.addEventListener("click", function () { navCheck.checked = false; });
});

/* ===== 6) التنقل: الرئيسية ترحيب بس وكل صفحة لوحدها ===== */
const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll(".nav a[data-nav]");

function showPage(path) {
  const clean = path || "/";
  pages.forEach(function (p) {
    p.hidden = p.dataset.page !== clean;
  });

  navLinks.forEach(function (a) {
    a.classList.toggle("is-current", a.dataset.nav === clean);
  });

  window.scrollTo({ top: 0 });
  if (navCheck) navCheck.checked = false;
}

window.addEventListener("hashchange", function () {
  showPage(location.hash.replace(/^#/, "") || "/");
});

// أول فتح
showPage(location.hash.replace(/^#/, "") || "/");
