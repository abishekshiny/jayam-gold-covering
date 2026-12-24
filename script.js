// Preview only. The bag and favourites reset on reload.
const memory = {};
// Catalogue prices and stock are examples. Images are relative to index.html.
const catalogue = {
  config: {
    banner: "images/necklace-banner.png",
    promo: "Design preview · Orders disabled",
    promoTa: "மாதிரி மட்டும் · ஆர்டர் செய்ய இயலாது",
  },
  demo: true,
  reviews: [],
  products: [
    {
      id: "JG01",
      en: "Leaf Motif Bangles",
      ta: "இலை வடிவ வளையல்கள்",
      cat: 1,
      media: ["images/JG01.png"],
      price: 650,
      stock: 8,
      sizes: "2.4, 2.6, 2.8",
      active: true,
    },
    {
      id: "JG02",
      en: "Malar Pendant Necklace",
      ta: "மலர் பதக்க நெக்லஸ்",
      cat: 2,
      media: ["images/JG02.png"],
      price: 1250,
      stock: 8,
      sizes: "",
      active: true,
    },
    {
      id: "JG03",
      en: "Green Stone Bangles",
      ta: "பச்சைக் கல் வளையல்கள்",
      cat: 1,
      media: ["images/JG03.png"],
      price: 950,
      stock: 8,
      sizes: "2.4, 2.6, 2.8",
      active: true,
    },
    {
      id: "JG04",
      en: "Beaded Chain",
      ta: "மணி சங்கிலி",
      cat: 3,
      media: ["images/JG04.png"],
      price: 550,
      stock: 8,
      sizes: "",
      active: true,
    },
    {
      id: "JG05",
      en: "Mayil Pendant Necklace",
      ta: "மயில் பதக்க நெக்லஸ்",
      cat: 2,
      media: ["images/JG05.png"],
      price: 1550,
      stock: 8,
      sizes: "",
      active: true,
    },
    {
      id: "JG06",
      en: "Chevron Bangles",
      ta: "அம்பு வடிவ வளையல்கள்",
      cat: 1,
      media: ["images/JG06.png"],
      price: 750,
      stock: 8,
      sizes: "2.4, 2.6, 2.8",
      active: true,
    },
    {
      id: "JG07",
      en: "Kasu Malai",
      ta: "காசு மாலை",
      cat: 2,
      media: ["images/JG07.png"],
      price: 1850,
      stock: 8,
      sizes: "",
      active: true,
    },
    {
      id: "JG08",
      en: "Red Stone Bangles",
      ta: "சிவப்புக் கல் வளையல்கள்",
      cat: 1,
      media: ["images/JG08.png"],
      price: 850,
      stock: 8,
      sizes: "2.4, 2.6, 2.8",
      active: true,
    },
    {
      id: "JG09",
      en: "Angled Cut Bangles",
      ta: "சாய்வு வரி வளையல்கள்",
      cat: 1,
      media: ["images/JG09.png"],
      price: 600,
      stock: 8,
      sizes: "2.4, 2.6, 2.8",
      active: true,
    },
    {
      id: "JG10",
      en: "Mango Necklace",
      ta: "மாங்காய் நெக்லஸ்",
      cat: 2,
      media: ["images/JG10.png"],
      price: 1100,
      stock: 8,
      sizes: "",
      active: true,
    },
    {
      id: "JG11",
      en: "Star Cut Bangles",
      ta: "நட்சத்திர வளையல்கள்",
      cat: 1,
      media: ["images/JG11.png"],
      price: 500,
      stock: 8,
      sizes: "2.4, 2.6, 2.8",
      active: true,
    },
    {
      id: "JG12",
      en: "Green Drop Necklace",
      ta: "பச்சைப் பதக்க நெக்லஸ்",
      cat: 2,
      media: ["images/JG12.png"],
      price: 1350,
      stock: 8,
      sizes: "",
      active: true,
    },
    {
      id: "JG13",
      en: "Classic Bangle Set",
      ta: "பாரம்பரிய வளையல்கள்",
      cat: 1,
      media: ["images/JG13.png"],
      price: 700,
      stock: 8,
      sizes: "2.4, 2.6, 2.8",
      active: true,
    },
    {
      id: "JG14",
      en: "Leaf Drop Necklace",
      ta: "இலை பதக்க நெக்லஸ்",
      cat: 2,
      media: ["images/JG14.png"],
      price: 1500,
      stock: 8,
      sizes: "",
      active: true,
    },
    {
      id: "JG15",
      en: "Stonework Bangles",
      ta: "கல் பதித்த வளையல்கள்",
      cat: 1,
      media: ["images/JG15.png"],
      price: 800,
      stock: 8,
      sizes: "2.4, 2.6, 2.8",
      active: true,
    },
    {
      id: "JG16",
      en: "Dotted Bangles",
      ta: "புள்ளி வடிவ வளையல்கள்",
      cat: 1,
      media: ["images/JG16.png"],
      price: 450,
      stock: 8,
      sizes: "2.4, 2.6, 2.8",
      active: true,
    },
    {
      id: "JG17",
      en: "Slim Stone Bangles",
      ta: "மெல்லிய கல் வளையல்கள்",
      cat: 1,
      media: ["images/JG17.png"],
      price: 700,
      stock: 8,
      sizes: "2.4, 2.6, 2.8",
      active: true,
    },
    {
      id: "JG18",
      en: "Crystal Style Bangles",
      ta: "வெள்ளைக் கல் வளையல்கள்",
      cat: 1,
      media: ["images/JG18.png"],
      price: 1050,
      stock: 8,
      sizes: "2.4, 2.6, 2.8",
      active: true,
    },
  ],
};

const paths = {
  user: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0",
  menu: "M3 5H21M3 12H21M3 19H21",
  plus: "M5 12H19M12 5V19",
  truck:
    "M1 17V5H14V17H8M14 9H19L23 14V17H21M8 18A2 2 0 1 1 4 18A2 2 0 1 1 8 18M21 18A2 2 0 1 1 17 18A2 2 0 1 1 21 18",
  shield: "M12 2L21 6V11Q21 18 12 22Q3 18 3 11V6ZM8 12L11 15L16 9",

  heart:
    "M20.8 5.7a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.5a5.5 5.5 0 0 0 0-7.8Z",
  bag: "M4 7H20L21 22H3ZM8 9V6a4 4 0 0 1 8 0v3",
  search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l6 6",
  arrow: "M2 12H22M15 5l7 7-7 7",
  close: "M5 5L19 19M19 5L5 19",
  phone: "M5 3h4l2 5-3 2q2 4 6 6l2-3 5 2v4q0 3-4 2Q5 18 3 7Q2 3 5 3Z",
};
const icon = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + paths[k] + '"/></svg>';
const brand =
  '<a href="#" class="brand" lang="en"><svg viewBox="0 0 52 52"><path d="M26 45Q9 26 26 4Q43 26 26 45ZM26 45Q4 40 7 13Q25 19 26 45Q27 19 45 13Q48 40 26 45ZM26 45Q6 49 1 27Q18 28 26 45Q34 28 51 27Q46 49 26 45Z"/><circle cx="26" cy="24" r="3"/></svg><div>JAYAM<small>GOLD COVERING</small></div></a>';
const $ = (s) => document.querySelector(s),
  dialog = $("dialog");
const cats = [
  ["All jewellery", "அனைத்து நகைகள்"],
  ["Bangles", "வளையல்கள்"],
  ["Necklaces", "நெக்லஸ்கள்"],
  ["Chains", "சங்கிலிகள்"],
  ["Earrings", "காதணிகள்"],
  ["Jhumkas", "ஜிமிக்கிகள்"],
  ["Rings", "மோதிரங்கள்"],
  ["Anklets", "கொலுசுகள்"],
  ["Bracelets", "கைவளைகள்"],
  ["Bridal sets", "மணமகள் செட்"],
  ["Pendants", "பதக்கங்கள்"],
  ["Men’s jewellery", "ஆண்கள் நகைகள்"],
  ["Kids’ jewellery", "குழந்தைகள் நகைகள்"],
];
let store,
  cat = 0,
  sort = "new",
  ta = memory.lang === "ta",
  cart = JSON.parse(memory.basket || "[]"),
  liked = JSON.parse(memory.favourites || "[]"),
  timer;
const t = (a, b) => (ta ? b : a),
  esc = (v) =>
    String(v ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
const title = (p) => esc(t(p.en, p.ta)),
  money = (n) => "₹" + Number(n).toLocaleString("en-IN"),
  product = (id) => store.products.find((p) => p.id === id);
const btn = (a, label, c = "", body = "") =>
  `<button type="button" data-a="${a}" aria-label="${esc(label)}" class="${c}">${body || esc(label)}</button>`;
const action = (a, label) => btn(a, label, "primary");

const media = (src, alt = "") =>
  /\.(mp4|webm)$/.test(src)
    ? `<video controls playsinline src="${src}"></video>`
    : `<img loading="lazy" src="${src}" alt="${alt}">`;

const warranty = () =>
  t("6-month colour warranty on all jewellery", "அனைத்து நகைகளுக்கும் 6 மாத நிற உத்தரவாதம்");
const shipping = () => t("Free delivery from ₹1,000", "₹1,000 முதல் இலவச டெலிவரி");
const policy = () =>
  t(
    "No cancellations after payment. No returns or exchanges.",
    "பணம் செலுத்திய பிறகு ஆர்டரை ரத்து செய்யவோ, நகைகளைத் திருப்பித் தரவோ மாற்றவோ முடியாது.",
  );
const terms = () =>
  `<div class="terms">${warranty()}. ${t("Contact us for colour fading claims. Courier within India only. Charges depend on your PIN code. UPI only, no cash on delivery.", "நிறம் மங்கினால் எங்களைத் தொடர்பு கொள்ளவும். இந்தியாவுக்குள் மட்டும் கூரியர் சேவை. அஞ்சல் குறியீட்டின்படி கட்டணம். UPI மட்டும். பொருள் பெறும்போது பணம் செலுத்த இயலாது.")} ${policy()}</div>`;
function toast(message) {
  clearTimeout(timer);
  const node = $("#toast");
  (dialog.open ? dialog : document.body).append(node);
  node.textContent = message;
  node.hidden = false;
  timer = setTimeout(() => (node.hidden = true), 4800);
}
function show(heading, html, wide = false) {
  document.body.append($("#toast"));
  $("#toast").hidden = true;
  dialog.className = wide ? "wide" : "";
  dialog.innerHTML = `<div class="top"><h2 id="dt">${heading}</h2>${btn("close", t("Close", "மூடு"), "plain", icon("close"))}</div>${html}`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
const save = () => {
  memory.basket = JSON.stringify(cart);
  memory.favourites = JSON.stringify(liked);
};
// Storefront layout
function header() {
  const n = cart.reduce((s, l) => s + l.qty, 0);
  $("#announcement").innerHTML =
    `<span>${esc(t(store.config.promo, store.config.promoTa)) || shipping() + " · " + t("India only", "இந்தியா மட்டும்")}</span>${store.demo ? btn("preview", "Demo · " + t("Sample prices", "மாதிரி விலைகள்"), "badge") : ""}`;
  $("header").innerHTML =
    brand +
    `<nav>${btn("categories", t("Shop", "நகைகள்"), "plain", t("Shop", "நகைகள்") + " ⌄")}${[1, 2, 3].map((i) => btn("cat:" + i, t(...cats[i]))).join("")}<a href="#trade">${t("Wholesale", "மொத்த விற்பனை")}</a></nav><div class="tools">${btn("lang", t("தமிழ்", "English"), "lang")}${btn("search", t("Search", "தேடு"), "", icon("search"))}${btn("liked", t("Wishlist", "விருப்பங்கள்"), "", icon("heart") + (liked.length ? " <sup>" + liked.length + "</sup>" : ""))}${btn("bag", t("Bag", "கூடை"), "", icon("bag") + (n ? "<sup>" + n + "</sup>" : ""))}${btn("categories", t("Menu", "பட்டியல்"), "mobile", icon("menu"))}</div>`;
}
function render() {
  document.documentElement.lang = t("en", "ta");
  header();
  $("#hero").style.setProperty("--banner", "url(" + store.config.banner + ")");
  $("#hero").innerHTML =
    `<div class="kicker">${t("Premium imitation jewellery", "உயர்தர கவரிங் நகைகள்")}</div><h1>${t("The art of<br><em>adornment.</em>", "அணிகலன்களின்<br><em>அழகு.</em>")}</h1>${btn("cat:0", t("Shop collection", "நகைகளைப் பாருங்கள்"), "gold", t("Shop collection", "நகைகளைப் பாருங்கள்") + icon("arrow"))}`;
  $("#benefits").innerHTML = [
    ["shield", warranty()],
    ["truck", shipping()],
    ["phone", t("Mettupalayam", "மேட்டுப்பாளையம்")],
  ]
    .map(([i, l]) => `<span>${icon(i)} ${l}</span>`)
    .join("");
  $("#trade").innerHTML =
    `<div><h2>${t("Wholesale orders", "மொத்த விற்பனை")}</h2><p>${t("Wholesale pricing starts at ₹5,000.", "₹5,000 முதல் மொத்த விற்பனை.")}</p></div>`;
  $("#visit").innerHTML =
    `<div>${brand}<p>${t("Ooty Main Road, Mettupalayam, Tamil Nadu", "ஊட்டி மெயின் ரோடு, மேட்டுப்பாளையம், தமிழ்நாடு")}<br>${t("9 am to 9 pm", "காலை 9 முதல் இரவு 9 வரை")}</p></div>${terms()}`;
  catalog();
}
const heart = (id) =>
  btn(
    "like:" + id,
    t("Wishlist", "விருப்பம்"),
    "heart " + (liked.includes(id) ? "active" : ""),
    icon("heart"),
  );
const reviews = (id) => store.reviews.filter((r) => r.product === id);
function stars(id) {
  const r = reviews(id);
  return r.length
    ? " ★ " + (r.reduce((s, x) => s + x.stars, 0) / r.length).toFixed(1) + " (" + r.length + ")"
    : "";
}
function card(p) {
  return `<article><button class="card" data-a="view:${p.id}">${media(p.media[0], title(p))}<small>${t(...cats[p.cat])} ${stars(p.id)}</small><h3>${title(p)}</h3><b>${money(p.price)}</b>${!p.stock ? " · " + t("Sold out", "இருப்பில் இல்லை") : ""}</button>${heart(p.id)}${p.stock ? btn("quick:" + p.id, t("Add to bag", "கூடையில் சேர்க்க"), "quick", icon("plus")) : ""}</article>`;
}
function catalog() {
  $("#heading").innerHTML =
    `<h2>${cat ? t(...cats[cat]) : t("Our collection", "எங்கள் நகைகள்")}</h2><select id="sort" aria-label="${t("Sort", "வரிசை")}">${[
      ["new", "Newest first", "புதியவை"],
      ["low", "Price: low to high", "குறைந்த விலை"],
      ["high", "Price: high to low", "அதிக விலை"],
    ]
      .map(
        ([v, a, b]) => `<option value="${v}" ${sort === v ? "selected" : ""}>${t(a, b)}</option>`,
      )
      .join("")}</select>`;
  $("#sort").onchange = (e) => {
    sort = e.target.value;
    catalog();
  };
  $("#filters").innerHTML =
    [0, 1, 2, 3].map((i) => btn("filter:" + i, t(...cats[i]), i === cat ? "chosen" : "")).join("") +
    btn("categories", t("More categories +", "மேலும் +"), cat > 3 ? "chosen" : "");
  const items = store.products.filter((p) => !cat || p.cat === cat);
  if (sort !== "new") items.sort((a, b) => (a.price - b.price) * (sort === "low" ? 1 : -1));
  $("#products").innerHTML =
    items.map(card).join("") ||
    `<div class="empty">${t("No designs listed here yet. Ask us about availability.", "இன்னும் நகைகள் சேர்க்கப்படவில்லை. இருப்பு விவரத்திற்கு தொடர்பு கொள்ளவும்.")} </div>`;
}
function list(ps) {
  return (
    ps
      .map((p) =>
        btn(
          "view:" + p.id,
          p.en,
          "row",
          media(p.media[0]) + `<span>${title(p)}<br>${money(p.price)}</span>`,
        ),
      )
      .join("") || t("No items here yet.", "நகைகள் எதுவும் இல்லை.")
  );
}
// Product details and shopping bag
function view(id) {
  const p = product(id);
  const sizes = p.sizes
    ? p.sizes
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];
  show(
    title(p),
    `<div class="detail"><div><div id="large">${media(p.media[0])}</div>${p.media.length > 1 ? p.media.map((m, i) => btn("photo:" + id + ":" + i, "Media " + (i + 1), "thumb", m.match(/mp4|webm/) ? "▶" : media(m))).join("") : ""}</div><div class="stack"><small>${id} · ${t(...cats[p.cat])} ${stars(id)}</small><h2>${money(p.price)}</h2>${esc(t(p.desc, p.descTa))}${sizes.length ? `<label>${t("Size", "அளவு")}<select id="size">${sizes.map((s) => "<option>" + esc(s) + "</option>").join("")}</select></label>` : ""}
 ${p.stock ? action("add:" + id, t("Add to bag", "கூடையில் சேர்க்க")) + btn("buy:" + id, t("Preview total", "மொத்தம் பார்க்க"), "outline") : t("Sold out", "இருப்பில் இல்லை")}
 ${terms()}
 <h3>${t("Verified reviews", "வாங்கியவர்களின் கருத்துகள்")}</h3>${
   reviews(id)
     .map((r) => "<p>" + "★".repeat(r.stars) + " " + esc(r.text) + "</p>")
     .join("") || t("No reviews yet.", "இதுவரை கருத்துகள் இல்லை.")
 }</div></div>`,
    true,
  );
}
function add(id, size = "") {
  const p = product(id);
  if (cart.filter((l) => l.id === id).reduce((n, x) => n + x.qty, 0) >= p.stock)
    throw Error(t("No more stock available.", "கூடுதல் இருப்பு இல்லை."));
  const l = cart.find((l) => l.id === id && l.size === size);
  if (l) l.qty++;
  else cart.push({ id, qty: 1, size });
  save();
  header();
}
function bag() {
  const total = cart.reduce((n, l) => n + product(l.id).price * l.qty, 0);

  show(
    t("Shopping bag", "கூடை"),
    cart.length
      ? cart
          .map(({ id, qty, size }, i) => {
            const p = product(id);
            return `<div class="row">${media(p.media[0])}<div>${title(p)} ${esc(size)}<div class="qty">${btn("minus:" + i, "−")} ${qty} ${btn("plus:" + i, "+")}</div></div><b>${money(qty * p.price)}</b>${btn("remove:" + i, t("Remove", "நீக்கு"), "", icon("close"))}</div>`;
          })
          .join("") +
          `<div class="stack"><div class="between"><b>${t("Subtotal", "கூட்டுத்தொகை")}</b><b>${money(total)}</b></div>${total >= 1000 ? t("Free delivery", "இலவச டெலிவரி") : shipping()}${action("checkout", t("Preview total", "மொத்தம் பார்க்க"))}${btn("close", t("Continue shopping", "மேலும் வாங்க"))}</div>`
      : t("Your bag is empty.", "கூடையில் நகைகள் இல்லை."),
  );
}
// Button actions
async function click(a) {
  const [op, id, index] = a.split(":");
  switch (op) {
    case "preview":
      return preview();
    case "close":
      dialog.close();
      break;
    case "lang":
      ta = !ta;
      memory.lang = t("en", "ta");
      render();
      break;
    case "categories":
      show(
        t("Shop by category", "வகைகள்"),
        `<div class="categories">${cats.map((c, i) => btn("cat:" + i, t(...c))).join("")}</div><a href="#trade" data-a="close">${t("Wholesale", "மொத்த விற்பனை")} ↗</a>`,
      );
      break;
    case "filter":
    case "cat":
      cat = +id;
      dialog.close();
      catalog();
      if (op === "cat") $("#catalog").scrollIntoView();
      break;
    case "search":
      show(
        t("Search jewellery", "நகைகளைத் தேடு"),
        `<input type="search" id="query" placeholder="${t("Design, category or code", "பெயர், வகை அல்லது எண்")}"><div id="results"></div>`,
      );
      $("#query").oninput = (e) =>
        ($("#results").innerHTML = list(
          store.products.filter((p) =>
            [p.en, p.ta, p.id, ...cats[p.cat]]
              .join(" ")
              .toLowerCase()
              .includes(e.target.value.trim().toLowerCase()),
          ),
        ));
      $("#query").dispatchEvent(new Event("input"));
      $("#query").focus();
      break;
    case "like":
      liked = liked.includes(id) ? liked.filter((x) => x !== id) : [...liked, id];
      save();
      header();
      catalog();
      break;
    case "liked":
      show(t("Wishlist", "விருப்பங்கள்"), list(liked.map(product)));
      break;
    case "view":
      view(id);
      break;
    case "photo":
      $("#large").innerHTML = media(product(id).media[index]);
      break;
    case "quick":
      if (product(id).sizes) return view(id);
      add(id);
      bag();
      break;
    case "buy":
    case "add":
      add(id, $("#size")?.value);
      return op === "buy" ? preview() : bag();
    case "bag":
      bag();
      break;
    case "plus":
      add(cart[id].id, cart[id].size);
      bag();
      break;
    case "minus":
    case "remove":
      if (op === "remove" || --cart[id].qty === 0) cart.splice(+id, 1);
      save();
      header();
      bag();
      break;
    case "checkout":
      return preview();
  }
}
async function run(element, fn) {
  if (element?.disabled) return;
  if (element) element.disabled = true;
  try {
    await fn();
  } catch (err) {
    toast(err.message);
  } finally {
    if (element) element.disabled = false;
  }
}
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-a]");
  if (el) run(el, () => click(el.dataset.a));
});

function preview() {
  show(
    t("Design preview", "மாதிரி மட்டும்"),
    "<p>" +
      t(
        "Sample prices only. Ordering and payment are disabled.",
        "மாதிரி விலைகள் மட்டுமே. ஆர்டர் மற்றும் பணம் செலுத்தும் வசதி இல்லை.",
      ) +
      "</p><h3>" +
      money(cart.reduce((sum, l) => sum + l.qty * product(l.id).price, 0)) +
      "</h3>" +
      action("close", t("Back to preview", "திரும்பு")),
  );
}

store = catalogue;
render();
