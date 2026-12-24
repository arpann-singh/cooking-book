/* ══════════════════════════════════════════
   STATE & CUSTOM RECIPES MERGE
══════════════════════════════════════════ */
let R = [];
const SRV = {};
const SPICE = {};
let currentRecipeIdx = null;
let cmStep = 0;
let cmIdx = null;
let activeFilter = 'all';
let activeCategory = 'all';
let activeStatusTab = 'all';
let stepLang = localStorage.getItem('sksStepLang') || 'hinglish';
let viewMode = localStorage.getItem('sksViewMode') || 'grid';
let deckPos = 0;
let visibleLimit = 48;
const PAGE_SIZE = 48;
let lastFilteredIndices = [];
let timers = {};
let cmTimer = { running: false, rem: 0, done: false, interval: null, stepKey: null };
let wakeLock = null;
let shopSelected = [];

const CATEGORIES = [
    { id: 'all', label: '🍽️ All Categories' },
    { id: 'paratha', label: '🫓 Parathas & Breads' },
    { id: 'south', label: '🥥 South Indian' },
    { id: 'rice', label: '🍚 Poha, Upma & Rice' },
    { id: 'curry', label: '🍛 Curries, Dal & Sabzi' },
    { id: 'chaat', label: '🥟 Chaat & Street Food' },
    { id: 'protein', label: '🍳 Eggs & High-Protein' },
    { id: 'chilla', label: '🥞 Chilla & Pancakes' },
    { id: 'sandwich', label: '🥪 Sandwiches & Wraps' },
    { id: 'sweet', label: '🍮 Mithai & Sweets' },
    { id: 'drinks', label: '☕ Chai & Smoothies' },
    { id: 'global', label: '🌍 International' }
];

const CAT_RULES = [
    { id: 'paratha', re: /\b(paratha|parotta|roti|naan|bhakri|poori|puri|bhatura|kulcha|thepla|luchi|pathiri|flatbread|focaccia|brioche|sourdough|bagel|croissant|chapati|phulka|missi|makki|jowar|bajra|thalipeeth)\b/i },
    { id: 'south', re: /\b(dosa|idli|vada|uttapam|pongal|appam|puttu|idiyappam|pesarattu|adai|paniyaram|rasam|sambar|avial|poriyal|medu|rava dosa|neer dosa|masala dosa|set dosa|malabar|chettinad|kerala|south indian)\b/i },
    { id: 'rice', re: /\b(poha|upma|khichdi|biryani|pulao|pilaf|fried rice|risotto|paella|bibimbap|congee|porridge|daliya|oats|oatmeal|bhat|chawal|rice|tahri|bisi bele|pongal|jeera rice|kheer?)\b/i },
    { id: 'curry', re: /\b(dal|daal|curry|sabzi|masala|korma|vindaloo|makhani|kadai|kadhai|bharta|chole|rajma|palak|matar|kofta|stew|ragout|stroganoff|goulash|tagine|chili|chilli|paneer butter|shahi paneer|paneer tikka masala|bhaji)\b/i },
    { id: 'chaat', re: /\b(chaat|samosa|pakora|pakoda|bhajiya|bhajji|vada pav|pav bhaji|kachori|dhokla|khandvi|fafda|bhel|sev|tikki|cutlet|momo|spring roll|falafel|nachos|bruschetta|tapas|fritter|tempura|kebab|kabab|pani puri|golgappa|dahi puri|aloo chaat|papdi)\b/i },
    { id: 'protein', re: /\b(egg|eggs|omelette|omelet|bhurji|shakshuka|frittata|scramble|poached|boiled egg|chicken|mutton|lamb|fish|salmon|tuna|prawn|shrimp|tofu|tempeh|edamame|protein|whey|soy|soya|keema|egg curry)\b/i },
    { id: 'chilla', re: /\b(chilla|cheela|pancake|waffle|crepe|french toast|blini|dutch baby|puda|malpua)\b/i },
    { id: 'sandwich', re: /\b(sandwich|wrap|roll|kathi|frankie|toast|panini|burger|slider|taco|burrito|quesadilla|pita|gyro|shawarma|sub|club|grilled cheese|avocado toast|toastie|bun maska)\b/i },
    { id: 'sweet', re: /\b(halwa|kheer|payasam|laddu|ladoo|barfi|burfi|jalebi|gulab jamun|rasgulla|pudding|mousse|tiramisu|cake|cookie|brownie|tart|pie|muffin|donut|doughnut|churro|baklava|fudge|ice cream|parfait|custard|sheera|modak|sandesh|rasmalai|shrikhand|rabri|sweet)\b/i },
    { id: 'drinks', re: /\b(chai|tea|coffee|espresso|latte|cappuccino|matcha|lassi|chaas|buttermilk|smoothie|shake|milkshake|juice|lemonade|cooler|sharbat|thandai|nimbu pani|cocoa|hot chocolate|mojito|kahwa|kanji|sattu drink)\b/i },
    { id: 'global', re: /\b(pasta|spaghetti|penne|lasagna|pizza|ramen|udon|pho|pad thai|sushi|taco|burrito|enchilada|paella|risotto|gnocchi|croissant|crepe|waffle|quiche|shakshuka|hummus|falafel|baklava|kimchi|bibimbap|teriyaki|miso|greek|mexican|italian|french|japanese|korean|thai|chinese|mediterranean|american|spanish|turkish|moroccan|lebanese|vietnamese|german|british)\b/i }
];

function classifyRecipe(r) {
    const titleText = `${r.name || ''} ${r.sub || ''} ${r.tag || ''}`;
    const tags = Array.isArray(r.tags) ? r.tags : [];
    const cats = [];
    if (tags.includes('south')) cats.push('south');
    if (tags.includes('sweet')) cats.push('sweet');
    if (tags.includes('protein')) cats.push('protein');
    CAT_RULES.forEach(rule => {
        if (rule.re.test(titleText) && !cats.includes(rule.id)) {
            cats.push(rule.id);
        }
    });
    if (cats.length === 0) {
        cats.push(tags.includes('quick') ? 'chaat' : 'curry');
    }
    return cats;
}

function getCustomRecipes() {
    try { return JSON.parse(localStorage.getItem('sksCustomRecipes') || '[]'); } catch (e) { return []; }
}
function setCustomRecipes(arr) {
    try { localStorage.setItem('sksCustomRecipes', JSON.stringify(arr)); } catch (e) { }
}
const EMOJI_RULES = [
    { re: /\b(pizza)\b/i, pool: ['🍕'] },
    { re: /\b(burger|slider)\b/i, pool: ['🍔'] },
    { re: /\b(taco|quesadilla)\b/i, pool: ['🌮'] },
    { re: /\b(burrito|wrap|roll|kathi|frankie|shawarma|gyro)\b/i, pool: ['🌯', '🌮'] },
    { re: /\b(sandwich|toast|panini|sub|toastie|bruschetta)\b/i, pool: ['🥪', '🍞', '🥖'] },
    { re: /\b(croissant|puff|pastry)\b/i, pool: ['🥐', '🥧'] },
    { re: /\b(bagel|pretzel)\b/i, pool: ['🥯', '🥨'] },
    { re: /\b(pasta|spaghetti|penne|lasagna|gnocchi|macaroni)\b/i, pool: ['🍝'] },
    { re: /\b(ramen|udon|pho|noodle|noodles|maggi|chowmein)\b/i, pool: ['🍜', '🥢'] },
    { re: /\b(sushi|onigiri|teriyaki)\b/i, pool: ['🍣', '🍙'] },
    { re: /\b(dosa|uttapam|chilla|cheela|pancake|crepe|malpua)\b/i, pool: ['🥞', '🫓'] },
    { re: /\b(waffle)\b/i, pool: ['🧇'] },
    { re: /\b(vada|medu|donut|doughnut)\b/i, pool: ['🍩', '🧆'] },
    { re: /\b(idli|appam|puttu|dhokla|khandvi|momo|dumpling|samosa|kachori)\b/i, pool: ['🥟', '🍥'] },
    { re: /\b(paratha|parotta|roti|naan|bhakri|poori|puri|bhatura|kulcha|thepla|luchi|chapati|flatbread)\b/i, pool: ['🫓', '🥙'] },
    { re: /\b(omelette|omelet|bhurji|shakshuka|frittata|scramble|poached)\b/i, pool: ['🍳', '🥚'] },
    { re: /\b(egg|eggs|anda)\b/i, pool: ['🥚', '🍳'] },
    { re: /\b(chicken|murgh)\b/i, pool: ['🍗', '🍖'] },
    { re: /\b(fish|salmon|tuna|cod|mackerel|rohu)\b/i, pool: ['🐟', '🍤'] },
    { re: /\b(prawn|shrimp)\b/i, pool: ['🦐', '🍤'] },
    { re: /\b(paneer|cheese|halloumi)\b/i, pool: ['🧀', '🍛'] },
    { re: /\b(biryani|pulao|pilaf|fried rice|risotto|paella|bibimbap|rice|chawal|bhat)\b/i, pool: ['🍚', '🍛'] },
    { re: /\b(poha|upma|khichdi|oats|oatmeal|daliya|porridge|congee|pongal|soup|rasam)\b/i, pool: ['🥣', '🍲'] },
    { re: /\b(salad|sprouts|chana|kosambari|sundal)\b/i, pool: ['🥗', '🫛'] },
    { re: /\b(chaat|bhel|sev|tikki|cutlet|falafel|pakora|bhajiya|kebab|kabab|pav bhaji|vada pav)\b/i, pool: ['🧆', '🍢', '🥟'] },
    { re: /\b(cake|tiramisu|brownie|cheesecake)\b/i, pool: ['🍰', '🍫'] },
    { re: /\b(muffin|cupcake)\b/i, pool: ['🧁'] },
    { re: /\b(cookie|biscuit|nankhatai)\b/i, pool: ['🍪'] },
    { re: /\b(ice cream|kulfi|gelato|parfait|sundae)\b/i, pool: ['🍨', '🍦'] },
    { re: /\b(halwa|kheer|payasam|laddu|ladoo|barfi|jalebi|gulab jamun|rasgulla|pudding|mousse|custard|modak)\b/i, pool: ['🍮', '🍯', '🍬'] },
    { re: /\b(matcha|green tea|kahwa)\b/i, pool: ['🍵'] },
    { re: /\b(chai|tea|coffee|espresso|latte|cappuccino|mocha)\b/i, pool: ['☕', '🍵'] },
    { re: /\b(smoothie|shake|milkshake|lassi|chaas|boba)\b/i, pool: ['🥤', '🧋', '🥛'] },
    { re: /\b(lemonade|nimbu|cooler|mojito|juice|sharbat|thandai)\b/i, pool: ['🍋', '🍹', '🧃'] },
    { re: /\b(dal|daal|curry|sabzi|masala|korma|vindaloo|makhani|kadai|rajma|chole|stew|sambar)\b/i, pool: ['🍛', '🥘', '🍲'] }
];

function assignSmartEmoji(r, idx) {
    if (r.isCustom && r.e) return r.e;
    const text = `${r.name || ''} ${r.sub || ''}`;
    for (let k = 0; k < EMOJI_RULES.length; k++) {
        if (EMOJI_RULES[k].re.test(text)) {
            const pool = EMOJI_RULES[k].pool;
            return pool[idx % pool.length];
        }
    }
    const fallbackPool = ['🍛', '🥘', '🍲', '🥗', '🍽️'];
    return r.e || fallbackPool[idx % fallbackPool.length];
}

function rebuildRecipes() {
    const extra = typeof EXTRA_RECIPES !== 'undefined' ? EXTRA_RECIPES : [];
    const extra800 = typeof EXTRA_RECIPES_800 !== 'undefined' ? EXTRA_RECIPES_800 : [];
    const extra1000 = typeof EXTRA_RECIPES_1000 !== 'undefined' ? EXTRA_RECIPES_1000 : [];
    const custom = getCustomRecipes().map(c => ({ ...c, isCustom: true }));
    R = [...BASE_RECIPES, ...extra, ...extra800, ...extra1000, ...custom];
    const catLabelMap = {};
    CATEGORIES.forEach(c => { catLabelMap[c.id] = c.label.toLowerCase(); });
    R.forEach((r, i) => {
        if (SRV[i] === undefined) SRV[i] = r.base || 2;
        if (SPICE[i] === undefined) SPICE[i] = 'medium';
        r.e = assignSmartEmoji(r, i);
        r._mins = parseTime(r.time);
        r._cats = classifyRecipe(r);
        r._catText = r._cats.map(id => catLabelMap[id] || id).join(' ');
        r._ingText = (r.ings || []).map(ing => ing.n || '').join(' ').toLowerCase();
        r._nameL = (r.name || '').toLowerCase();
        r._metaL = `${r.sub || ''} ${r.tag || ''} ${(r.tags || []).join(' ')} ${r._catText}`.toLowerCase();
        r._searchBlob = `${r._nameL} ${r._metaL} ${r._ingText}`;
    });
}
rebuildRecipes();

/* ══════════════════════════════════════════
   LOCAL STORAGE HELPERS
══════════════════════════════════════════ */
function getFavs() { try { return JSON.parse(localStorage.getItem('sksFavs') || '[]'); } catch (e) { return []; } }
function setFavs(arr) { try { localStorage.setItem('sksFavs', JSON.stringify(arr)); } catch (e) { } }
function getNote(idx) { try { return localStorage.getItem('sksNote_' + idx) || ''; } catch (e) { return ''; } }
function setNote(idx, v) { try { localStorage.setItem('sksNote_' + idx, v); } catch (e) { } }
function getStep(idx) { try { return JSON.parse(localStorage.getItem('sksStep_' + idx) || '{}'); } catch (e) { return {}; } }
function setStepState(idx, j, val) { const s = getStep(idx); s[j] = val; try { localStorage.setItem('sksStep_' + idx, JSON.stringify(s)); } catch (e) { } }
function getIngState(idx) { try { return JSON.parse(localStorage.getItem('sksIng_' + idx) || '{}'); } catch (e) { return {}; } }
function setIngState(idx, j, val) { const s = getIngState(idx); s[j] = val; try { localStorage.setItem('sksIng_' + idx, JSON.stringify(s)); } catch (e) { } }
function getRating(idx) { try { return parseInt(localStorage.getItem('sksRating_' + idx) || '0'); } catch (e) { return 0; } }
function setRating(idx, v) { try { localStorage.setItem('sksRating_' + idx, v); } catch (e) { } }
function getCooked(idx) { try { return localStorage.getItem('sksCooked_' + idx) === '1'; } catch (e) { return false; } }
function setCooked(idx) { try { localStorage.setItem('sksCooked_' + idx, '1'); } catch (e) { } }

/* ══════════════════════════════════════════
   THEME
══════════════════════════════════════════ */
function updateThemeUI(isDark) {
    const btn = document.getElementById('themeBtn');
    if (btn) btn.innerHTML = isDark ? '☀️ <span id="themeBtnLabel">Light</span>' : '🌙 <span id="themeBtnLabel">Dark</span>';
    const navIcon = document.getElementById('navThemeIcon');
    const navLabel = document.getElementById('navThemeLabel');
    if (navIcon) navIcon.textContent = isDark ? '☀️' : '🌙';
    if (navLabel) navLabel.textContent = isDark ? 'Light' : 'Dark';
    const moreIcon = document.getElementById('moreThemeIcon');
    const moreLabel = document.getElementById('moreThemeLabel');
    if (moreIcon) moreIcon.textContent = isDark ? '☀️' : '🌙';
    if (moreLabel) moreLabel.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    try { if (window.AndroidTheme && window.AndroidTheme.setDark) window.AndroidTheme.setDark(!!isDark); } catch (e) { }
}
function initTheme() {
    const saved = localStorage.getItem('sksTheme');
    const isDark = saved === 'dark';
    if (isDark) document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
    updateThemeUI(isDark);
}
function toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const nextDark = !isDark;
    if (nextDark) document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
    updateThemeUI(nextDark);
    try { localStorage.setItem('sksTheme', nextDark ? 'dark' : 'light'); } catch (e) { }
}
initTheme();

/* ══════════════════════════════════════════
   RECIPE OF THE DAY
══════════════════════════════════════════ */
function initROTD() {
    const d = new Date();
    const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    const idx = seed % R.length;
    const r = R[idx];
    document.getElementById('rotdEmoji').textContent = r.e;
    document.getElementById('rotdName').textContent = r.name + ' — ' + r.sub;
    document.getElementById('rotdSub').textContent = r.tag;
    document.getElementById('rotdMeta').innerHTML = `<span>⏱ ${r.time}</span><span>⚡ ${r.diff}</span><span>👤 ${r.base} servings</span>`;
    document.getElementById('rotdCard').onclick = () => showRecipe(idx);
}

/* ══════════════════════════════════════════
   FUN FACTS TICKER
══════════════════════════════════════════ */
function initTicker() {
    const facts = [
        "🍚 Poha has been eaten across India for over 1,000 years!",
        "🥥 Idli & Dosa batter naturally ferments with wild lactobacilli — great for gut health!",
        "☕ Chai + Poha is India's #1 most loved morning combo!",
        "🥚 Anda Bhurji can be made in under 10 minutes with just 1 pan!",
        "🫛 Moong Dal Chilla has 14g of plant protein per serving!",
        "🧈 Pav Bhaji was originally invented in Mumbai for textile mill workers as a quick lunch!",
        "🌾 Dahi Chura is Bihar's zero-cook probiotic superfood breakfast!",
        "🍌 Banana Peanut Oatmeal gives sustained energy for 4+ hours!"
    ];
    const html = facts.concat(facts).map(f => `<span class="ticker-item">${f}</span>`).join('');
    document.getElementById('tickerItems').innerHTML = html;
}

window.addEventListener('scroll', () => {
    const btn = document.getElementById('scrollTopBtn');
    if (btn) btn.classList.toggle('visible', window.scrollY > 300);
});

/* ══════════════════════════════════════════
   TOAST & AUDIO CHIME
══════════════════════════════════════════ */
function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2500);
}

function playChime() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        [523.25, 659.25, 783.99].forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.14);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.14 + 0.35);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime + i * 0.14);
            osc.stop(ctx.currentTime + i * 0.14 + 0.36);
        });
    } catch (e) { }
}

/* ══════════════════════════════════════════
   NAVIGATION
══════════════════════════════════════════ */
function showPage(id) {
    ['cover', 'indexPage', 'detailPage', 'shopPage', 'kitchenPage', 'plannerPage'].forEach(pid => {
        const el = document.getElementById(pid);
        if (el) el.classList.remove('active');
    });
    const target = document.getElementById(id);
    if (target) target.classList.add('active');
    closeMoreSheet();
    closeViewSheet();
    const dock = document.getElementById('bottomStickyDock');
    if (dock) dock.style.display = 'block';
    if (id !== 'indexPage') {
        const searchDock = document.getElementById('searchBarDock');
        const drawer = document.getElementById('filtersDrawer');
        if (searchDock) searchDock.style.display = 'none';
        if (drawer) drawer.style.display = 'none';
    }
    const navMap = {
        cover: 'ghar',
        indexPage: 'recipes',
        detailPage: 'recipes',
        kitchenPage: 'kitchen',
        plannerPage: 'planner',
        shopPage: 'list'
    };
    if (navMap[id]) setActiveNav(navMap[id]);
    window.scrollTo(0, 0);
}

function showCover() { try { location.hash = ''; } catch (e) { } showPage('cover'); populateCoverPreview(); }

function openCategoryFromHome(catId) {
    activeCategory = catId;
    showPage('indexPage');
    setActiveNav('recipes');
    renderIndex();
}

function populateCoverPreview() {
    const container = document.getElementById('coverPreview');
    if (!container) return;
    const indices = R.map((_, i) => i).sort(() => Math.random() - .5).slice(0, 24);
    container.innerHTML = indices.map(i => `
    <div class="preview-mini" onclick="showRecipe(${i})">
      <span class="preview-mini-e">${R[i].e}</span>
      <div class="preview-mini-name">${R[i].name}</div>
      <div class="preview-mini-time">⏱ ${R[i].time}</div>
    </div>
  `).join('');
}
let currentNotchCx = 40;
let notchAnimId = null;

function buildNotchPath(cx) {
    const nw = 38;
    const nd = 34;
    const leftEdge = Math.max(18, cx - nw);
    const rightEdge = Math.min(382, cx + nw);
    const c1 = Math.max(18, cx - nw + 13);
    const c2 = Math.max(18, cx - 22);
    const c3 = Math.min(382, cx + 22);
    const c4 = Math.min(382, cx + nw - 13);
    return `M18,0 L${leftEdge.toFixed(1)},0 C${c1.toFixed(1)},0 ${c2.toFixed(1)},${nd} ${cx.toFixed(1)},${nd} C${c3.toFixed(1)},${nd} ${c4.toFixed(1)},0 ${rightEdge.toFixed(1)},0 L382,0 Q400,0 400,18 L400,46 Q400,64 382,64 L18,64 Q0,64 0,46 L0,18 Q0,0 18,0 Z`;
}

function animateNotchTo(targetCx) {
    const pathEl = document.getElementById('notchBarPath');
    if (!pathEl) return;
    if (notchAnimId) cancelAnimationFrame(notchAnimId);
    const startCx = currentNotchCx;
    const startTime = performance.now();
    const duration = 280;
    function step(now) {
        const t = Math.min(1, (now - startTime) / duration);
        const ease = 1 - Math.pow(1 - t, 3);
        currentNotchCx = startCx + (targetCx - startCx) * ease;
        pathEl.setAttribute('d', buildNotchPath(currentNotchCx));
        if (t < 1) notchAnimId = requestAnimationFrame(step);
        else notchAnimId = null;
    }
    notchAnimId = requestAnimationFrame(step);
}

function setActiveNav(navId) {
    document.querySelectorAll('.pill-nav-item').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.nav === navId);
    });
    const slotMap = { ghar: 0, recipes: 1, search: 2, kitchen: 3, more: 4 };
    if (slotMap[navId] !== undefined) {
        animateNotchTo(40 + slotMap[navId] * 80);
    }
}
function toggleMoreSheet() {
    const ov = document.getElementById('moreSheetOverlay');
    const btn = document.getElementById('moreNavBtn');
    if (!ov) return;
    const isOpen = ov.classList.toggle('open');
    if (btn) btn.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) setActiveNav('more');
}
function closeMoreSheet() {
    const ov = document.getElementById('moreSheetOverlay');
    const btn = document.getElementById('moreNavBtn');
    if (ov) ov.classList.remove('open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
}
function toggleSearchDock() {
    const indexEl = document.getElementById('indexPage');
    if (indexEl && !indexEl.classList.contains('active')) {
        showIndex();
    }
    const searchDock = document.getElementById('searchBarDock');
    const drawer = document.getElementById('filtersDrawer');
    const searchBtn = document.querySelector('.pill-nav-item[data-nav="search"]');
    if (!searchDock) return;
    const isHidden = searchDock.style.display === 'none' || searchDock.style.display === '';
    if (isHidden) {
        searchDock.style.display = 'flex';
        setActiveNav('search');
        if (searchBtn) searchBtn.setAttribute('aria-expanded', 'true');
        const inp = document.getElementById('searchInput');
        if (inp) setTimeout(() => inp.focus(), 60);
    } else {
        searchDock.style.display = 'none';
        if (drawer) drawer.style.display = 'none';
        const fBtn = document.getElementById('filtersToggleBtn');
        const arrow = document.getElementById('filtersArrow');
        if (fBtn) {
            fBtn.classList.remove('open');
            fBtn.setAttribute('aria-expanded', 'false');
        }
        if (arrow) arrow.textContent = '▾';
        if (searchBtn) searchBtn.setAttribute('aria-expanded', 'false');
        setActiveNav('recipes');
    }
}
function showIndex() { try { location.hash = 'recipes'; } catch (e) { } showPage('indexPage'); setActiveNav('recipes'); renderIndex(); }
function showShopPage() { try { location.hash = 'shop'; } catch (e) { } showPage('shopPage'); renderShopPage(); }
function showKitchenPage() { try { location.hash = 'kitchen'; } catch (e) { } showPage('kitchenPage'); renderKitchenPage(); }
function showPlannerPage() { try { location.hash = 'planner'; } catch (e) { } showPage('plannerPage'); renderPlannerPage(); }

function showRecipe(idx) {
    if (idx < 0 || idx >= R.length) { showIndex(); return; }
    currentRecipeIdx = idx;
    try { location.hash = 'recipe-' + idx; } catch (e) { }
    showPage('detailPage');
    renderDetail(idx);
}

function openRandom() {
    const idx = Math.floor(Math.random() * R.length);
    showRecipe(idx);
    showToast('🎲 Random recipe: ' + R[idx].name + '!');
}

/* ══════════════════════════════════════════
   SHARE RECIPE
══════════════════════════════════════════ */
function shareRecipe() {
    try {
        const url = window.location.href.split('#')[0] + '#recipe-' + currentRecipeIdx;
        if (navigator.clipboard) {
            navigator.clipboard.writeText(url).then(() => showToast('🔗 Link copy ho gayi!')).catch(() => showToast('🔗 Recipe: ' + R[currentRecipeIdx].name));
        } else { showToast('🔗 Recipe: ' + R[currentRecipeIdx].name); }
    } catch (e) { showToast('🔗 Recipe: ' + R[currentRecipeIdx].name); }
}

/* ══════════════════════════════════════════
   SEARCH, CATEGORIES & FILTER
══════════════════════════════════════════ */
function setFilter(f) {
    activeFilter = f;
    document.querySelectorAll('.fpill').forEach(p => p.classList.toggle('on', p.dataset.f === f));
    applyFilters();
}

function setCategory(catId) {
    activeCategory = catId;
    document.querySelectorAll('.cat-pill').forEach(p => p.classList.toggle('on', p.dataset.cat === catId));
    document.querySelectorAll('.mcat-chip').forEach(p => p.classList.toggle('on', p.dataset.cat === catId));
    applyFilters();
}

function renderCategoryBar() {
    const bar = document.getElementById('catBar');
    const mobileStrip = document.getElementById('mobileCatStrip');
    const counts = { all: R.length };
    CATEGORIES.forEach(c => { if (c.id !== 'all') counts[c.id] = 0; });
    R.forEach(r => {
        (r._cats || []).forEach(c => {
            if (counts[c] !== undefined) counts[c]++;
        });
    });
    if (bar) {
        bar.innerHTML = CATEGORIES.map(c => `
            <button class="cat-pill ${activeCategory === c.id ? 'on' : ''}" data-cat="${c.id}" onclick="setCategory('${c.id}')">
                <span>${c.label}</span>
                <span class="cat-count">${counts[c.id] || 0}</span>
            </button>
        `).join('');
    }
    if (mobileStrip) {
        mobileStrip.innerHTML = CATEGORIES.map(c => `
            <button class="mcat-chip ${activeCategory === c.id ? 'on' : ''}" data-cat="${c.id}" onclick="setCategory('${c.id}')">
                ${c.label} (${counts[c.id] || 0})
            </button>
        `).join('');
    }
}

function quickSearch(term) {
    const inp = document.getElementById('searchInput');
    if (!inp) return;
    const current = inp.value.trim().toLowerCase();
    inp.value = current === term.toLowerCase() ? '' : term;
    onSearchInput();
}

function onSearchInput() {
    const q = (document.getElementById('searchInput').value || '').trim().toLowerCase();
    document.querySelectorAll('.qsearch-chip').forEach(btn => {
        const chipWord = btn.textContent.replace(/^[^\w]+/, '').trim().toLowerCase();
        btn.classList.toggle('on', !!q && (q === chipWord || q === chipWord.replace(/s$/, '')));
    });
    applyFilters();
}

function toggleFiltersDrawer() {
    const drawer = document.getElementById('filtersDrawer');
    const btn = document.getElementById('filtersToggleBtn');
    const arrow = document.getElementById('filtersArrow');
    if (!drawer || !btn) return;
    const isHidden = drawer.style.display === 'none' || drawer.style.display === '';
    drawer.style.display = isHidden ? 'block' : 'none';
    btn.classList.toggle('open', isHidden);
    btn.setAttribute('aria-expanded', String(isHidden));
    if (arrow) arrow.textContent = isHidden ? '▴' : '▾';
}

function setStatusTab(tab) {
    activeStatusTab = tab;
    document.querySelectorAll('.stat-tab').forEach(btn => {
        const isOn = btn.dataset.stab === tab;
        btn.classList.toggle('on', isOn);
        btn.setAttribute('aria-selected', String(isOn));
    });
    if (tab === 'matching') {
        const searchDock = document.getElementById('searchBarDock');
        const hasQuery = !!(document.getElementById('searchInput')?.value || '').trim();
        if (!hasQuery && activeCategory === 'all' && activeFilter === 'all' && searchDock && searchDock.style.display === 'none') {
            toggleSearchDock();
        }
    }
    applyFilters();
}

function clearAllFilters() {
    const inp = document.getElementById('searchInput');
    if (inp) inp.value = '';
    const maxTimeEl = document.getElementById('maxTimeSelect');
    if (maxTimeEl) maxTimeEl.value = '0';
    const sortEl = document.getElementById('sortSelect');
    if (sortEl) sortEl.value = 'smart';
    activeFilter = 'all';
    activeCategory = 'all';
    activeStatusTab = 'all';
    document.querySelectorAll('.stat-tab').forEach(btn => {
        const isOn = btn.dataset.stab === 'all';
        btn.classList.toggle('on', isOn);
        btn.setAttribute('aria-selected', String(isOn));
    });
    document.querySelectorAll('.fpill').forEach(p => p.classList.toggle('on', p.dataset.f === 'all'));
    document.querySelectorAll('.cat-pill').forEach(p => p.classList.toggle('on', p.dataset.cat === 'all'));
    document.querySelectorAll('.mcat-chip').forEach(p => p.classList.toggle('on', p.dataset.cat === 'all'));
    document.querySelectorAll('.qsearch-chip').forEach(p => p.classList.remove('on'));
    applyFilters();
}

function loadMoreRecipes() {
    visibleLimit += PAGE_SIZE;
    applyFilters(true);
}

const VIEW_LABELS = {
    grid: '⊞ View: Grid',
    list: '☰ View: List',
    magazine: '🖼️ View: Magazine',
    masonry: '🧱 View: Masonry',
    carousel: '📺 View: Carousels',
    tiles: '🔲 View: Tiles',
    macro: '💪 View: Macros',
    deck: '🃏 View: Swipe'
};

function openViewSheet() {
    const ov = document.getElementById('viewSheetOverlay');
    if (ov) ov.classList.add('open');
}

function closeViewSheet() {
    const ov = document.getElementById('viewSheetOverlay');
    if (ov) ov.classList.remove('open');
}

function setViewMode(mode) {
    viewMode = mode;
    deckPos = 0;
    try { localStorage.setItem('sksViewMode', mode); } catch (e) { }
    syncViewSwitcherUI();
    applyFilters(true);
}

function syncViewSwitcherUI() {
    document.querySelectorAll('.vswitch-btn').forEach(btn => {
        btn.classList.toggle('on', btn.dataset.view === viewMode);
    });
    document.querySelectorAll('.vs-tile').forEach(btn => {
        btn.classList.toggle('on', btn.dataset.view === viewMode);
    });
    const mLabel = document.getElementById('mobileViewLabel');
    if (mLabel) mLabel.textContent = VIEW_LABELS[viewMode] || '⊞ View: Grid';
}

function openCategoryInGrid(catId) {
    activeCategory = catId;
    viewMode = 'grid';
    try { localStorage.setItem('sksViewMode', 'grid'); } catch (e) { }
    syncViewSwitcherUI();
    document.querySelectorAll('.cat-pill').forEach(p => p.classList.toggle('on', p.dataset.cat === catId));
    applyFilters();
}

function deckNext() {
    if (!lastFilteredIndices.length) return;
    deckPos = (deckPos + 1) % lastFilteredIndices.length;
    applyFilters(true);
}

function deckPrev() {
    if (!lastFilteredIndices.length) return;
    deckPos = (deckPos - 1 + lastFilteredIndices.length) % lastFilteredIndices.length;
    applyFilters(true);
}

function deckShuffle() {
    if (!lastFilteredIndices.length) return;
    deckPos = Math.floor(Math.random() * lastFilteredIndices.length);
    applyFilters(true);
}

function deckFav(idx, e) {
    toggleFav(idx, e);
    applyFilters(true);
}

function parseTime(t) {
    const m = String(t || '').match(/(\d+)/);
    return m ? parseInt(m[1], 10) : 99;
}

function scoreRecipe(r, idx, fullQ, terms) {
    if (!terms.length) {
        return (getRating(idx) * 2) + (r.isCustom ? 5 : 0);
    }
    let score = 0;
    if (r._nameL === fullQ) score += 200;
    else if (r._nameL.startsWith(fullQ)) score += 120;
    else if (r._nameL.includes(fullQ)) score += 80;

    for (let t = 0; t < terms.length; t++) {
        const term = terms[t];
        if (r._nameL.includes(term)) {
            score += 45;
            if (r._nameL.split(/\s+/).includes(term)) score += 15;
        }
        if (r._metaL.includes(term)) score += 18;
        if (r._ingText.includes(term)) score += 14;
    }
    score += getRating(idx) * 3;
    return score;
}

function renderCardHtml(i, favs) {
    const r = R[i];
    const rating = getRating(i);
    const cooked = getCooked(i);
    return `
    <div class="recipe-card rc${i % 20}" id="rc_${i}" onclick="showRecipe(${i})">
      <button class="fav-btn" id="fav_${i}" onclick="toggleFav(${i},event)" aria-label="Favourite">${favs.includes(i) ? '❤️' : '🤍'}</button>
      <span class="card-icon">${r.e}</span>
      <div class="card-name">${r.name}${r.isCustom ? '<span class="custom-badge">Custom</span>' : ''}</div>
      <div class="card-desc">${r.tag}</div>
      <div class="card-meta">
        <span class="meta-pill">⏱ ${r.time}</span>
        <span class="meta-pill">👤 ${r.base} srv</span>
        <span class="meta-pill">⚡ ${r.diff}</span>
        ${cooked ? '<span class="meta-pill" style="color:var(--mint)">✅ Cooked</span>' : ''}
      </div>
      <div style="font-size:.85rem;color:var(--turmeric);margin-bottom:12px;">${rating > 0 ? '★'.repeat(rating) + '☆'.repeat(5 - rating) : '☆☆☆☆☆'}</div>
      <div class="card-tags">${(r.tags || []).map(t => TD[t] ? `<span class="tag ${TD[t].c}">${TD[t].l}</span>` : '').join('')}</div>
    </div>`;
}

function renderListHtml(i, favs) {
    const r = R[i];
    return `
    <div class="list-card" id="rc_${i}" onclick="showRecipe(${i})">
      <div class="list-card-left">
        <span class="list-emoji">${r.e}</span>
        <div style="min-width:0;">
          <div class="list-title">${r.name}${r.isCustom ? '<span class="custom-badge">Custom</span>' : ''}</div>
          <div class="list-sub">${r.sub || r.tag || ''}</div>
        </div>
      </div>
      <div class="list-card-right">
        <span class="meta-pill">⏱ ${r.time}</span>
        <span class="meta-pill">💪 ${r.protein || '-'}</span>
        <span class="meta-pill">🔥 ${r.cal || '-'} kcal</span>
        <button class="list-fav-btn" id="fav_${i}" onclick="toggleFav(${i},event)" aria-label="Favourite">${favs.includes(i) ? '❤️' : '🤍'}</button>
      </div>
    </div>`;
}

function renderTileHtml(i) {
    const r = R[i];
    return `
    <div class="tile-card" id="rc_${i}" onclick="showRecipe(${i})">
      <span class="tile-emoji">${r.e}</span>
      <div class="tile-name">${r.name}</div>
      <span class="meta-pill">⏱ ${r.time}</span>
    </div>`;
}

function renderMacroCardHtml(i, favs) {
    const r = R[i];
    const protNum = parseFloat(r.protein) || 0;
    const pct = Math.min(100, Math.round((protNum / 35) * 100));
    return `
    <div class="recipe-card rc${i % 20}" id="rc_${i}" onclick="showRecipe(${i})">
      <button class="fav-btn" id="fav_${i}" onclick="toggleFav(${i},event)" aria-label="Favourite">${favs.includes(i) ? '❤️' : '🤍'}</button>
      <span class="card-icon">${r.e}</span>
      <div class="card-name">${r.name}</div>
      <div class="macro-grid-pills">
        <div class="macro-pill">🔥 ${r.cal || '-'} kcal</div>
        <div class="macro-pill">💪 ${r.protein || '-'}</div>
        <div class="macro-pill">🌾 ${r.carbs || '-'}</div>
        <div class="macro-pill">🧈 ${r.fat || '-'}</div>
      </div>
      <div class="macro-bar-track" title="Protein density"><div class="macro-bar-fill" style="width:${pct}%"></div></div>
      <div class="card-meta">
        <span class="meta-pill">⏱ ${r.time}</span>
        <span class="meta-pill">⚡ ${r.diff}</span>
      </div>
    </div>`;
}

function renderMasonryCardHtml(i, favs) {
    const r = R[i];
    const ingPreview = (r.ings || []).slice(0, 4).map(x => x.n).join(' • ');
    return `
    <div class="recipe-card rc${i % 20}" id="rc_${i}" onclick="showRecipe(${i})">
      <button class="fav-btn" id="fav_${i}" onclick="toggleFav(${i},event)" aria-label="Favourite">${favs.includes(i) ? '❤️' : '🤍'}</button>
      <span class="card-icon">${r.e}</span>
      <div class="card-name">${r.name}</div>
      <div class="card-desc">${r.tag}</div>
      ${ingPreview ? `<div class="masonry-ing-preview">🥗 ${ingPreview}</div>` : ''}
      <div class="card-meta">
        <span class="meta-pill">⏱ ${r.time}</span>
        <span class="meta-pill">💪 ${r.protein || '-'}</span>
      </div>
    </div>`;
}

function renderMagHeroHtml(i, favs) {
    const r = R[i];
    const ingPreview = (r.ings || []).slice(0, 6).map(x => x.n).join(', ');
    return `
    <div class="mag-hero-card" id="rc_${i}" onclick="showRecipe(${i})">
      <span class="mag-hero-badge">⭐ #1 Top Spotlight</span>
      <button class="fav-btn" id="fav_${i}" onclick="toggleFav(${i},event)" aria-label="Favourite">${favs.includes(i) ? '❤️' : '🤍'}</button>
      <span class="mag-hero-emoji">${r.e}</span>
      <div class="mag-hero-body">
        <div class="mag-hero-title">${r.name}</div>
        <div class="card-desc" style="margin:4px 0 8px;">${r.sub ? r.sub + ' — ' : ''}${r.tag || ''}</div>
        <div class="card-meta">
          <span class="meta-pill">⏱ ${r.time}</span>
          <span class="meta-pill">👤 ${r.base} srv</span>
          <span class="meta-pill">🔥 ${r.cal || '-'} kcal</span>
          <span class="meta-pill">💪 ${r.protein || '-'}</span>
        </div>
        ${ingPreview ? `<div class="mag-hero-ings">Key ingredients: ${ingPreview}</div>` : ''}
      </div>
    </div>`;
}

function renderCarouselsHtml(matches) {
    const shelves = CATEGORIES.filter(c => c.id !== 'all');
    const htmlParts = [];
    shelves.forEach(cat => {
        const catMatches = matches.filter(i => R[i]._cats && R[i]._cats.includes(cat.id));
        if (!catMatches.length) return;
        const preview = catMatches.slice(0, 14);
        htmlParts.push(`
        <div class="carousel-shelf">
          <div class="carousel-shelf-head">
            <div class="carousel-shelf-title">${cat.label} (${catMatches.length})</div>
            <button class="carousel-see-all" onclick="openCategoryInGrid('${cat.id}')">See all →</button>
          </div>
          <div class="carousel-track">
            ${preview.map(i => {
                const r = R[i];
                return `
                <div class="carousel-card" onclick="showRecipe(${i})">
                  <span class="card-icon" style="font-size:2.1rem;">${r.e}</span>
                  <div class="card-name" style="font-size:0.95rem;">${r.name}</div>
                  <div class="card-meta" style="margin-top:6px;">
                    <span class="meta-pill">⏱ ${r.time}</span>
                    <span class="meta-pill">💪 ${r.protein || '-'}</span>
                  </div>
                </div>`;
            }).join('')}
          </div>
        </div>`);
    });
    return htmlParts.join('');
}

function renderDeckHtml(matches, favs) {
    if (!matches.length) return '';
    if (deckPos >= matches.length) deckPos = 0;
    const i = matches[deckPos];
    const r = R[i];
    const isFav = favs.includes(i);
    const ingPreview = (r.ings || []).slice(0, 5).map(x => x.n).join(' • ');
    return `
    <div class="deck-stage">
      <div class="deck-counter">Card ${deckPos + 1} of ${matches.length}</div>
      <span class="deck-emoji">${r.e}</span>
      <div class="deck-title">${r.name}</div>
      <div class="deck-sub">${r.sub ? r.sub + ' • ' : ''}${r.tag || ''}</div>
      <div class="card-meta" style="justify-content:center;margin-bottom:10px;">
        <span class="meta-pill">⏱ ${r.time}</span>
        <span class="meta-pill">👤 ${r.base} srv</span>
        <span class="meta-pill">🔥 ${r.cal || '-'} kcal</span>
        <span class="meta-pill">💪 ${r.protein || '-'}</span>
      </div>
      ${ingPreview ? `<div class="masonry-ing-preview">🥗 ${ingPreview}</div>` : ''}
      <div class="deck-actions">
        <button class="deck-btn" onclick="deckPrev()">← Prev</button>
        <button class="deck-btn" onclick="deckNext()">✕ Skip →</button>
        <button class="deck-btn" onclick="deckFav(${i}, event)">${isFav ? '❤️ Saved' : '🤍 Save'}</button>
        <button class="deck-btn" onclick="deckShuffle()">🎲 Shuffle</button>
        <button class="deck-btn primary" onclick="showRecipe(${i})">👨‍🍳 Cook Now</button>
      </div>
    </div>`;
}

function applyFilters(keepLimit) {
    if (!keepLimit) {
        visibleLimit = PAGE_SIZE;
        deckPos = 0;
    }

    const rawQ = (document.getElementById('searchInput').value || '').trim().toLowerCase();
    const terms = rawQ ? rawQ.split(/\s+/).filter(Boolean) : [];
    const sortEl = document.getElementById('sortSelect');
    const sort = sortEl ? sortEl.value : 'smart';
    const maxTimeEl = document.getElementById('maxTimeSelect');
    const maxMins = maxTimeEl ? parseInt(maxTimeEl.value || '0', 10) : 0;

    const matches = [];
    const scores = {};
    const favSet = activeStatusTab === 'favs' ? new Set(getFavs()) : null;

    for (let i = 0; i < R.length; i++) {
        const r = R[i];
        if (favSet && !favSet.has(i)) continue;
        if (activeStatusTab === 'cooked' && !getCooked(i)) continue;
        if (activeCategory !== 'all' && !(r._cats && r._cats.includes(activeCategory))) continue;
        if (activeFilter !== 'all' && !(r.tags && r.tags.includes(activeFilter))) continue;
        if (maxMins > 0 && (r._mins || 99) > maxMins) continue;

        if (terms.length > 0) {
            let allMatch = true;
            for (let t = 0; t < terms.length; t++) {
                if (!r._searchBlob.includes(terms[t])) {
                    allMatch = false;
                    break;
                }
            }
            if (!allMatch) continue;
        }

        matches.push(i);
        if (sort === 'smart' || sort === 'default') {
            scores[i] = scoreRecipe(r, i, rawQ, terms);
        }
    }

    if (sort === 'time-asc') {
        matches.sort((a, b) => (R[a]._mins || 99) - (R[b]._mins || 99));
    } else if (sort === 'time-desc') {
        matches.sort((a, b) => (R[b]._mins || 99) - (R[a]._mins || 99));
    } else if (sort === 'protein-desc') {
        matches.sort((a, b) => (parseFloat(R[b].protein) || 0) - (parseFloat(R[a].protein) || 0));
    } else if (sort === 'cal-asc') {
        matches.sort((a, b) => (parseFloat(R[a].cal) || 9999) - (parseFloat(R[b].cal) || 9999));
    } else if (sort === 'rating') {
        matches.sort((a, b) => getRating(b) - getRating(a));
    } else if (terms.length > 0) {
        matches.sort((a, b) => (scores[b] || 0) - (scores[a] || 0) || a - b);
    }

    lastFilteredIndices = matches;
    const grid = document.getElementById('recipeGrid');
    const favs = getFavs();
    grid.className = 'recipe-grid layout-' + viewMode;

    const slice = matches.slice(0, visibleLimit);
    let showLoadMore = false;

    if (viewMode === 'list') {
        grid.innerHTML = slice.map(i => renderListHtml(i, favs)).join('');
        showLoadMore = matches.length > slice.length;
    } else if (viewMode === 'magazine') {
        grid.innerHTML = slice.length
            ? renderMagHeroHtml(slice[0], favs) + slice.slice(1).map(i => renderCardHtml(i, favs)).join('')
            : '';
        showLoadMore = matches.length > slice.length;
    } else if (viewMode === 'masonry') {
        grid.innerHTML = slice.map(i => renderMasonryCardHtml(i, favs)).join('');
        showLoadMore = matches.length > slice.length;
    } else if (viewMode === 'carousel') {
        grid.innerHTML = renderCarouselsHtml(matches);
        showLoadMore = false;
    } else if (viewMode === 'tiles') {
        grid.innerHTML = slice.map(i => renderTileHtml(i)).join('');
        showLoadMore = matches.length > slice.length;
    } else if (viewMode === 'macro') {
        grid.innerHTML = slice.map(i => renderMacroCardHtml(i, favs)).join('');
        showLoadMore = matches.length > slice.length;
    } else if (viewMode === 'deck') {
        grid.innerHTML = renderDeckHtml(matches, favs);
        showLoadMore = false;
    } else {
        grid.innerHTML = slice.map(i => renderCardHtml(i, favs)).join('');
        showLoadMore = matches.length > slice.length;
    }

    const loadMoreWrap = document.getElementById('loadMoreWrap');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreWrap && loadMoreBtn) {
        if (showLoadMore) {
            const rem = matches.length - slice.length;
            loadMoreWrap.style.display = 'block';
            loadMoreBtn.textContent = `Show More Recipes (+${Math.min(PAGE_SIZE, rem)} of ${rem} remaining)`;
        } else {
            loadMoreWrap.style.display = 'none';
        }
    }

    const showingEl = document.getElementById('showingCount');
    if (showingEl) showingEl.textContent = matches.length;

    const headingEl = document.getElementById('activeCatHeading');
    if (headingEl) {
        const catObj = CATEGORIES.find(c => c.id === activeCategory);
        headingEl.textContent = activeCategory === 'all'
            ? (rawQ ? `🔎 Search: "${rawQ}"` : '✨ MasalaBook Recipes ✨')
            : `${catObj ? catObj.label : 'Recipes'} (${matches.length})`;
    }

    const clearBtn = document.getElementById('clearFiltersBtn');
    if (clearBtn) {
        const hasFilters = !!rawQ || activeFilter !== 'all' || activeCategory !== 'all' || maxMins > 0 || (sort !== 'smart' && sort !== 'default');
        clearBtn.style.display = hasFilters ? 'inline-block' : 'none';
    }

    const toggleBtn = document.getElementById('filtersToggleBtn');
    if (toggleBtn) {
        let activeCount = 0;
        if (activeCategory !== 'all') activeCount++;
        if (activeFilter !== 'all') activeCount++;
        if (maxMins > 0) activeCount++;
        if (sort !== 'smart' && sort !== 'default') activeCount++;
        toggleBtn.classList.toggle('has-active', activeCount > 0);
        const drawer = document.getElementById('filtersDrawer');
        const isOpen = drawer && drawer.style.display === 'block';
        toggleBtn.innerHTML = `🎛️ Categories &amp; Filters${activeCount > 0 ? ` (${activeCount})` : ''} <span class="filters-arrow" id="filtersArrow">${isOpen ? '▴' : '▾'}</span>`;
    }

    document.getElementById('noResults').style.display = matches.length === 0 ? 'block' : 'none';
    updateStatsBar();
}

/* ══════════════════════════════════════════
   STATS BAR
══════════════════════════════════════════ */
function updateStatsBar() {
    const totalEl = document.getElementById('totalCount');
    const favEl = document.getElementById('favCount');
    const compEl = document.getElementById('completedCount');
    if (totalEl) totalEl.textContent = R.length;
    if (favEl) favEl.textContent = getFavs().length;
    let cooked = 0;
    R.forEach((_, i) => { if (getCooked(i)) cooked++; });
    if (compEl) compEl.textContent = cooked;
}

/* ══════════════════════════════════════════
   FAVOURITES
══════════════════════════════════════════ */
function toggleFav(idx, e) {
    e.stopPropagation();
    const favs = getFavs();
    const pos = favs.indexOf(idx);
    if (pos === -1) { favs.push(idx); showToast('❤️ Favourite mein add kiya!'); }
    else { favs.splice(pos, 1); showToast('💔 Favourite se hataya'); }
    setFavs(favs);
    renderFavsRow();
    updateFavBtn(idx);
    updateStatsBar();
}

function updateFavBtn(idx) {
    const btn = document.getElementById('fav_' + idx);
    if (btn) btn.textContent = getFavs().includes(idx) ? '❤️' : '🤍';
}

function renderFavsRow() {
    const favs = getFavs().filter(i => i >= 0 && i < R.length);
    const sec = document.getElementById('favsSection');
    const row = document.getElementById('favsRow');
    if (!sec || !row) return;
    if (!favs.length) { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    row.innerHTML = favs.map(i => `
    <div class="fav-chip" onclick="showRecipe(${i})">${R[i].e} ${R[i].name}</div>`).join('');
}

/* ══════════════════════════════════════════
   RENDER INDEX
══════════════════════════════════════════ */
function renderIndex() {
    syncViewSwitcherUI();
    renderCategoryBar();
    renderFavsRow();
    applyFilters();
}

/* ══════════════════════════════════════════
   AMOUNT FORMATTING
══════════════════════════════════════════ */
function scale(ing, base, cur, spice) {
    if (ing.f) return null;
    let a = ing.a;
    if (ing.spice && spice) {
        if (spice === 'mild') a = a * 0.5;
        else if (spice === 'hot') a = a * 1.75;
    }
    return fmt(a * (cur / base), ing.u);
}

function fmt(n, u) {
    const ul = (u || '').toLowerCase();
    if (ul === 'tsp' && n >= 3) return fmt(n / 3, 'tbsp');
    if (ul === 'tbsp' && n >= 16) return fmt(n / 16, 'cups');
    if (ul === 'cup' && n >= 2) { const cups = n; return frac(round4(cups)) + ' ' + (cups <= 1 ? 'cup' : 'cups'); }
    const r = round4(n); const f = frac(r);
    if (!u) return f;
    if (ul === 'cups' || ul === 'cup') return f + ' ' + (r <= 1 ? 'cup' : 'cups');
    if (ul === 'leaves') return Math.round(n) + ' leaves';
    if (ul === 'slices') return Math.round(n) + ' slices';
    if (ul === 'medium' || ul === 'large' || ul === 'small') return frac(round2(n)) + ' ' + u;
    return f + ' ' + u;
}

function round4(n) { return Math.round(n * 4) / 4; }
function round2(n) { return Math.round(n * 2) / 2; }
function frac(n) {
    if (n <= 0) return '0';
    const w = Math.floor(n); const d = Math.round((n - w) * 4) / 4;
    const fm = { 0: '', 0.25: '¼', 0.5: '½', 0.75: '¾' };
    const fs = fm[d] !== undefined ? fm[d] : '';
    if (w === 0) return fs || String(n);
    return fs ? w + ' ' + fs : String(w);
}

function getHinglishTips(r) {
    const nameL = (r.name || '').toLowerCase();
    const ings = (r.ings || []).map(x => x.n).filter(Boolean);
    const ing1 = ings[0] || 'main ingredient';
    const ing2 = ings[1] || 'masale';
    const cats = r._cats || [];
    const tips = [];

    if (/paneer/i.test(nameL + ' ' + ing1)) {
        tips.push(`<strong>Soft &amp; Juicy Hack:</strong> ${r.name} banane se pehle paneer cubes ko 5 min gungune namak wale paani mein rakho — ekdum soft aur restaurant-style rahega!`);
    } else if (/dosa|idli|uttapam|appam|pesarattu/i.test(nameL)) {
        tips.push(`<strong>Crispness Secret:</strong> ${r.name} ke liye tawa medium-hot rakho aur batter phailane se pehle thoda paani chhidak ke poonch lo — golden aur crisp banega!`);
    } else if (/paratha|roti|naan|kulcha|thepla|poori|puri/i.test(nameL)) {
        tips.push(`<strong>Flaky Layers Tip:</strong> Dough ko kam se kam 10 min rest zaroor karwao aur ${r.name} ko medium flame pe ghee/oil se seko — andar se soft, bahar se khasta banega!`);
    } else if (/egg|omelette|bhurji|shakshuka|frittata/i.test(nameL)) {
        tips.push(`<strong>Fluffy Texture Tip:</strong> ${r.name} ke liye flame low-medium rakho aur eggs ko 20–30 sec ache se whisk karo — overcook mat karna, warna dry ho jayega!`);
    } else if (/poha|upma|khichdi|oats|daliya|rice|biryani|pulao/i.test(nameL)) {
        tips.push(`<strong>Flavour Boost:</strong> ${r.name} mein aakhir mein 1 tsp ghee/butter aur fresh nimbu + dhaniya daaloge toh aroma aur taste double ho jayega!`);
    } else if (/chai|tea|coffee|smoothie|lassi|shake/i.test(nameL)) {
        tips.push(`<strong>Café-Style Touch:</strong> ${r.name} mein hamesha fresh ingredients (${ing1} aur ${ing2}) use karo aur serve karne se turant pehle blend ya pour karo!`);
    } else if (/halwa|kheer|laddu|barfi|sweet|cake|pudding|mousse/i.test(nameL)) {
        tips.push(`<strong>Mithai Pro Tip:</strong> ${r.name} ko slow flame pe lagatar chalate hue pakao aur last mein elaichi powder + roasted nuts add karo — authentic ghar ka swad aayega!`);
    } else {
        tips.push(`<strong>${r.name} Secret:</strong> ${ing1} aur ${ing2} ko medium flame pe sahi se bhuno taaki natural flavour aur aroma poora nikle.`);
    }

    tips.push(`<strong>Time-Saver Prep:</strong> ⏱ ${r.time} mein ready hone wali dish hai — agar ${ing1} aur ${ing2} pehle se ready rakhoge toh aur bhi jaldi ban jayegi!`);

    if (cats.includes('south')) {
        tips.push(`<strong>Best Pairing:</strong> Garama-garam coconut chutney aur sambar ya filter coffee ke saath serve karo — mazaa aa jayega!`);
    } else if (cats.includes('protein')) {
        tips.push(`<strong>Fitness &amp; Protein Tip:</strong> 💪 ${r.protein || 'High protein'} meal hai — extra crunch ke liye upar se roasted seeds ya herbs sprinkle kar sakte ho.`);
    } else if (cats.includes('sweet')) {
        tips.push(`<strong>Serving Idea:</strong> Halka garam ya fridge mein chill karke serve karo — family aur guests dono ko pakka pasand aayega!`);
    } else {
        tips.push(`<strong>Desi Pairing:</strong> Dahi, hari pudina chutney ya garama-garam adrak wali chai ke saath ${r.name} ka swad sabse best lagta hai!`);
    }

    return tips;
}

function setStepLang(lang) {
    stepLang = lang === 'english' ? 'english' : 'hinglish';
    try { localStorage.setItem('sksStepLang', stepLang); } catch (e) { }
    syncStepLangUI();
    if (currentRecipeIdx !== null && document.getElementById('detailPage')?.classList.contains('active')) {
        renderDetail(currentRecipeIdx);
    }
    if (cmIdx !== null && document.getElementById('cookMode')?.classList.contains('active')) {
        renderCookStep();
    }
}

function syncStepLangUI() {
    document.querySelectorAll('.slang-btn').forEach(btn => {
        btn.classList.toggle('on', btn.dataset.slang === stepLang);
    });
}

function toEnglishStepText(str) {
    if (!str) return '';
    return str
        .replace(/\bgaram karo\b/gi, 'heat up')
        .replace(/\btadka lagao\b/gi, 'prepare the tempering')
        .replace(/\bchalaate raho\b/gi, 'keep stirring')
        .replace(/\bchalate raho\b/gi, 'keep stirring')
        .replace(/\bbhuno\b/gi, 'sauté until fragrant')
        .replace(/\bpakao\b/gi, 'cook')
        .replace(/\bdhako\b/gi, 'cover with a lid')
        .replace(/\bmix karo\b/gi, 'mix thoroughly')
        .replace(/\bdaalo\b/gi, 'add')
        .replace(/\bserve karo\b/gi, 'serve warm')
        .replace(/\bnikal lo\b/gi, 'transfer out')
        .replace(/\bpani\b/gi, 'water')
        .replace(/\bnamak\b/gi, 'salt')
        .replace(/\btel\b/gi, 'oil')
        .replace(/\bthanda\b/gi, 'cool')
        .replace(/\bgaram\b/gi, 'warm');
}

function splitIntoMicroActions(text) {
    if (!text) return [];
    const parts = text
        .split(/(?<=[.!?])\s+|;\s+|\s*,\s*(?=(?:then|now|next|meanwhile|finally|add|stir|pour|cook|simmer|flip|cover|garnish|serve)\b)/i)
        .map(s => s.trim())
        .filter(s => s.length > 3);
    return parts.length ? parts : [text.trim()];
}

function getDetailedSteps(r, idx, lang) {
    const cur = SRV[idx] || r.base || 2;
    const base = r.base || 2;
    const spice = SPICE[idx] || 'medium';
    const isEn = lang === 'english';
    const allIngs = (r.ings || []).map(ing => {
        const amt = scale(ing, base, cur, spice);
        return amt ? `${ing.n} (${amt})` : ing.n;
    });
    const ingListText = allIngs.join(', ');
    const hasVeg = /onion|tomato|potato|gobhi|cauliflower|spinach|palak|capsicum|carrot|peas|ginger|garlic|coriander|chilli|bhindi|paneer|tofu/i.test(ingListText);
    const hasGrain = /rice|poha|suji|oats|dal|daal|lentil|chana|rajma|moong|flour|atta|besan|semolina/i.test(ingListText);

    const rawSteps = Array.isArray(r.steps) ? r.steps : [];
    const detailed = [];

    // 1. Complete Ingredient Measurement (all ingredients, no cap)
    detailed.push({
        t: isEn ? `Measure & Gather All Ingredients (${cur} Servings)` : `Saare Ingredients Naap Ke Ready Karo (${cur} Servings)`,
        s: isEn
            ? `Measure out every single ingredient for ${cur} servings of ${r.name} and place them in small bowls near your workstation: ${ingListText || r.name}. Having exact quantities ready prevents rushing or burning spices once the pan is hot.`
            : `${r.name} ki ${cur} servings ke liye ek-ek ingredient sahi quantity mein naap kar alag katoriyon mein rakh lo: ${ingListText || r.name}. Saaman pehle se naapa hua ho toh cooking smooth chalti hai aur kuch jalta nahi.`,
        cue: isEn ? `📋 ${allIngs.length} Ingredients` : `📋 ${allIngs.length} Ingredients`
    });

    // 2. Washing, Soaking & Chopping Prep
    detailed.push({
        t: isEn ? 'Wash, Soak & Uniform Prep' : 'Dhona, Bhigona & Uniform Cutting',
        s: isEn
            ? `${hasVeg ? 'Wash all fresh vegetables, herbs, and chillies thoroughly under clean water, pat dry, and chop into uniform bite-sized pieces so everything cooks at the same speed. ' : ''}${hasGrain ? 'Rinse grains/lentils or batter ingredients cleanly and soak if needed for softer texture and faster cooking. ' : ''}Keep powdered spices, salt, and oil/ghee uncapped within arm’s reach.`
            : `${hasVeg ? 'Saari taazi sabziyan, mirch aur dhaniya achhe se dho kar sukh lo aur ek barabar chhote pieces mein kaat lo taaki sab kuch ek saath evenly pake. ' : ''}${hasGrain ? 'Chawal, dal, poha ya grains ko saaf paani se dho lo aur zaroorat ho toh thodi der bhigo kar rakh do taaki soft aur fluffy bane. ' : ''}Namak, masale aur tel/ghee paas khol kar rakh lo.`,
        cue: isEn ? '🔪 Prep Work' : '🔪 Katayi & Safai'
    });

    // 3. Cookware & Pre-heating Setup
    detailed.push({
        t: isEn ? 'Cookware & Heat Setup' : 'Bartan & Gas Pre-Heat Setup',
        s: isEn
            ? `Choose a heavy-bottomed pan, kadai, or tawa with enough room to stir comfortably without spilling. Place it over medium heat for 30–45 seconds until warm before adding oil, ghee, butter, or liquid—this prevents sticking and ensures even heat distribution.`
            : `Ek heavy-bottomed kadai, pan ya tawa chuno jismein aaram se chalaya ja sake aur neeche chipke nahi. Gas medium pe rakh kar 30–45 second pan ko halka garam hone do, phir hi tel, ghee ya batter daalo—isse khana chipakta nahi aur barabar pakta hai.`,
        cue: isEn ? '🍳 Pan Setup' : '🍳 Bartan Setup'
    });

    // 4. Break down every raw step into uncapped elaborated micro-steps
    rawSteps.forEach((step, j) => {
        const rawT = isEn ? toEnglishStepText(step.t || `Cooking Stage ${j + 1}`) : (step.t || `Stage ${j + 1}`);
        const rawS = isEn ? toEnglishStepText(step.s || '') : (step.s || '');
        const clauses = splitIntoMicroActions(rawS);

        clauses.forEach((clause, cIdx) => {
            const isTimedSubStep = !!step.time && cIdx === clauses.length - 1;
            const hasHeat = /heat|fry|saut|boil|simmer|roast|cook|bake|toast|grill|steam|temper|bhuno|pakao|tadka|garam|seko/i.test(rawT + ' ' + clause);
            const isLow = /simmer|low|steam|dhako|rest|slow|gentle/i.test(clause);
            const flameCue = isLow
                ? (isEn ? '🔥 Flame: Low–Medium' : '🔥 Flame: Slow–Medium')
                : (hasHeat ? (isEn ? '🔥 Flame: Medium' : '🔥 Flame: Medium') : (isEn ? '🥣 Technique / Mix' : '🥣 Technique / Mix'));

            const subTitle = clauses.length > 1
                ? `${rawT} (${cIdx + 1}/${clauses.length})`
                : rawT;

            const elaboration = isEn
                ? (isTimedSubStep
                    ? ` Maintain steady heat for about ${step.time} min, stirring gently every 30–45 seconds so nothing sticks or scorches at the bottom. Look for rich aroma, golden edges, or slight oil separation before moving to the next step.`
                    : (hasHeat
                        ? ` Keep watching the color and aroma closely—if the pan looks too dry or starts sticking, lower the flame slightly and sprinkle 1 tbsp warm water.`
                        : ` Work evenly and patiently until every piece is thoroughly coated and uniform in texture.`))
                : (isTimedSubStep
                    ? ` Lagbhag ${step.time} min tak steady aanch pe pakne do aur har 30–45 second mein halke haath se chalate raho taaki neeche lage nahi. Jab achhi khushboo aane lage aur rang/texture perfect dikhe, tabhi agle step pe badho.`
                    : (hasHeat
                        ? ` Rang aur khushboo pe dhyan rakho—agar pan zyada dry lage ya neeche chipakne lage, toh gas slow karke 1 tbsp gunguna paani chhidak sakte ho.`
                        : ` Aaram se evenly mix/combine karo jab tak har tukda masale ya batter se achhe se coat na ho jaaye.`));

            detailed.push({
                t: subTitle,
                s: clause.replace(/\s+$/, '') + (/[.!?]$/.test(clause) ? '' : '.') + elaboration,
                time: isTimedSubStep ? step.time : undefined,
                cue: flameCue
            });
        });
    });

    // 5. Rest & Flavor Meld Step
    detailed.push({
        t: isEn ? 'Rest & Flavor Meld' : 'Rest & Flavour Set Hone Do',
        s: isEn
            ? `Switch off the stove, cover loosely if appropriate, and let ${r.name} rest for 2 minutes. This short resting period allows moisture to redistribute evenly and spices to settle deeply into every bite.`
            : `Gas band kar do aur ${r.name} ko 2 minute ke liye aaram se rest karne do. Is chhote break se heat aur moisture barabar failte hain aur saare masalon ka swad andar tak bas jaata hai.`,
        cue: isEn ? '⏳ 2 Min Rest' : '⏳ 2 Min Rest'
    });

    // 6. Final Seasoning, Garnish & Serving Step
    detailed.push({
        t: isEn ? 'Final Taste Check, Garnish & Serve' : 'Aakhiri Taste Check, Garnish & Serve',
        s: isEn
            ? `Do a quick final taste test and adjust salt, chili, or a squeeze of fresh lemon juice to balance the flavors. Top with fresh coriander, herbs, or a tiny drizzle of ghee/butter, and serve warm!`
            : `Serve karne se pehle ek chhota taste check karo—zaroorat ho toh thoda namak, mirch ya nimbu ka ras adjust karo. Upar se fresh hara dhaniya ya halka ghee/butter daal kar garama-garam serve karo!`,
        cue: isEn ? '🍽️ Ready to Serve' : '🍽️ Serve Karo'
    });

    return detailed;
}

/* ══════════════════════════════════════════
   RENDER DETAIL
══════════════════════════════════════════ */
function renderDetail(idx) {
    const r = R[idx];
    const cur = SRV[idx] || r.base || 2;
    const spice = SPICE[idx] || 'medium';
    const presets = [1, 2, 3, 4, 6, 8, 10, 12];
    const rating = getRating(idx);

    document.getElementById('recipeDetail').innerHTML = `
    <button class="btn back-btn" onclick="showIndex()">← Wapas Jao</button>

    <div class="recipe-hero">
      <span class="hero-emoji">${r.e}</span>
      <div class="recipe-title">${r.name}${r.isCustom ? '<span class="custom-badge">Custom</span>' : ''}</div>
      <div style="font-family:'Caveat',cursive;font-size:1.15rem;color:var(--text-muted);margin-bottom:8px;">${r.sub || ''}</div>
      <div class="recipe-tagline">${r.tag || ''}</div>
      <div class="hero-stats">
        <span class="stat-pill">⏱ ${r.time}</span>
        <span class="stat-pill">⚡ ${r.diff}</span>
        ${(r.tags || []).map(t => TD[t] ? `<span class="stat-pill ${TD[t].c}" style="border:none;">${TD[t].l}</span>` : '').join('')}
      </div>
      <div class="rating-box">
        <span style="font-size:.9rem;font-weight:800;color:var(--text-muted);">Rate this:</span>
        ${[1, 2, 3, 4, 5].map(s => `<button class="star-btn" onclick="rateRecipe(${idx},${s},event)">${s <= rating ? '⭐' : '☆'}</button>`).join('')}
        ${rating > 0 ? `<span style="font-size:.85rem;color:var(--text-muted);font-weight:bold;">(${rating}/5)</span>` : ''}
      </div>
      <div class="hero-actions">
        <button class="btn hero-action-btn cook-mode-btn" onclick="startCookMode(${idx})">👨‍🍳 Cook Mode</button>
        <button class="btn hero-action-btn add-list-btn" onclick="addToShopList(${idx})">🛒 Add to List</button>
        <button class="btn hero-action-btn print-btn-hero" onclick="window.print()">🖨️ Print</button>
        <button class="btn hero-action-btn" onclick="toggleFavFromDetail(${idx})">❤️ Favourite</button>
        ${r.isCustom ? `<button class="btn hero-action-btn" style="background:var(--chili);color:#fff;" onclick="deleteCustomRecipe(${idx})">🗑️ Delete</button>` : ''}
      </div>
    </div>

    <!-- NUTRITION QUICK VIEW -->
    <div class="nutrition-bar">
      <div class="nutrition-title">🥗 Nutrition <span style="font-size:0.9rem;color:var(--text-muted);">(per serving, approx.)</span></div>
      <div class="nutr-grid">
        <div class="nutr-pill"><div class="nutr-val">${r.cal || 0}</div><div class="nutr-lbl">Calories</div></div>
        <div class="nutr-pill"><div class="nutr-val">${r.protein || 0}g</div><div class="nutr-lbl">Protein</div></div>
        <div class="nutr-pill"><div class="nutr-val">${r.carbs || 0}g</div><div class="nutr-lbl">Carbs</div></div>
        <div class="nutr-pill"><div class="nutr-val">${r.fat || 0}g</div><div class="nutr-lbl">Fat</div></div>
      </div>
      <div class="nutr-total-note" id="nutrTotal_${idx}">
        Total for ${cur} serving${cur > 1 ? 's' : ''}: ${(r.cal || 0) * cur} kcal • ${(r.protein || 0) * cur}g protein • ${(r.carbs || 0) * cur}g carbs • ${(r.fat || 0) * cur}g fat
      </div>
    </div>

    <div class="control-grid">
      <!-- SPICE CONTROL -->
      <div class="control-box">
        <div>
          <div class="ctrl-title">🌶️ Kitna masala chahiye?</div>
          <div class="ctrl-hint">Spice level badlo → chilli adjust hogi</div>
        </div>
        <div class="spice-btns">
          <button class="spice-btn${spice === 'mild' ? ' on' : ''}" data-s="mild" onclick="setSpice(${idx},'mild')">😌 Mild</button>
          <button class="spice-btn${spice === 'medium' ? ' on' : ''}" data-s="medium" onclick="setSpice(${idx},'medium')">😋 Medium</button>
          <button class="spice-btn${spice === 'hot' ? ' on' : ''}" data-s="hot" onclick="setSpice(${idx},'hot')">🔥 Hot</button>
        </div>
      </div>

      <!-- SERVING CONTROL -->
      <div class="control-box">
        <div>
          <div class="ctrl-title">🍽️ Kitne log khaenge?</div>
          <div class="ctrl-hint">Servings badlo → ingredients adjust honge</div>
        </div>
        <div class="srv-actions">
          <div class="presets" id="presets_${idx}">
            ${presets.map(p => `<button class="preset${cur === p ? ' on' : ''}" onclick="setSrv(${idx},${p})">${p}</button>`).join('')}
          </div>
          <div class="srv-right">
            <div class="stepper">
              <button class="stp" id="stpMinus_${idx}" onclick="chgSrv(${idx},-1)" ${cur <= 1 ? 'disabled' : ''} aria-label="Decrease servings">−</button>
              <div class="srv-num" id="srvn_${idx}">${cur}</div>
              <button class="stp" id="stpPlus_${idx}" onclick="chgSrv(${idx},1)" ${cur >= 20 ? 'disabled' : ''} aria-label="Increase servings">+</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="hint">✅ Ingredients tap karo jaise check karo ya kharido!</div>

    <div class="two-col">
      <div class="box">
        <div class="box-title">🛒 Saman (Ingredients)</div>
        <div id="ings_${idx}">${buildIngs(idx)}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:24px;">
        <div class="prog-block">
          <span style="font-size:2.8rem;display:block;margin-bottom:12px;">${r.e}</span>
          <div style="font-family:'Baloo 2',cursive;font-size:1.15rem;color:var(--text-muted);font-weight:bold;">Pakane ki progress</div>
          <div class="prog-bar-wrap"><div class="prog-bar" id="prog_${idx}" style="width:${calcProg(idx)}%"></div></div>
          <div id="prog_lbl_${idx}" style="font-size:.9rem;color:var(--text-muted);font-weight:bold;">${progLabel(idx)}</div>
        </div>
        <div class="notes-box">
          <div class="hinglish-tips-box">
            <div class="hinglish-tips-title">💡 Quick Hinglish Tips — ${r.name} Ke Liye</div>
            <ul class="hinglish-tips-list">
              ${getHinglishTips(r).map(tip => `<li>${tip}</li>`).join('')}
            </ul>
          </div>
          <div class="notes-title">Chef Ki Baat 📝</div>
          <div class="notes-text">${r.notes || 'Apne hisaab se taste adjust karo aur enjoy karo!'}</div>
          <div class="personal-notes">
            <span class="personal-notes-label">Tumhari notes:</span>
            <textarea class="personal-notes-ta" id="myNotes_${idx}" placeholder="Yahan apni tips likhte jao... 📝" oninput="setNote(${idx},this.value)">${getNote(idx)}</textarea>
          </div>
        </div>
      </div>
    </div>

    <div class="steps-box">
      <div class="steps-header-row">
        <div class="box-title" style="margin-bottom:0;">👨‍🍳 ${stepLang === 'english' ? 'Detailed Method (Steps)' : 'Tarika (Detailed Steps)'}</div>
        <div class="step-lang-toggle" role="group" aria-label="Step language">
          <button class="slang-btn${stepLang === 'hinglish' ? ' on' : ''}" data-slang="hinglish" onclick="setStepLang('hinglish')">🇮🇳 Hinglish</button>
          <button class="slang-btn${stepLang === 'english' ? ' on' : ''}" data-slang="english" onclick="setStepLang('english')">🇬🇧 English</button>
        </div>
      </div>
      <div class="hint" style="text-align:left;margin:4px 0 12px;">${stepLang === 'english' ? 'Tap each step when completed!' : 'Har step pe tap karo jab ho jaaye!'}</div>
      ${(() => {
        const detailedSteps = getDetailedSteps(r, idx, stepLang);
        return detailedSteps.map((s, j) => `
        <div class="step-row${getStep(idx)[j] ? ' done' : ''}" id="sr_${idx}_${j}" onclick="togStep(${idx},${j},${detailedSteps.length})">
          <div class="step-n" id="sn_${idx}_${j}">${getStep(idx)[j] ? '✓' : (j + 1)}</div>
          <div style="flex:1;">
            <div class="step-t">${s.t}</div>
            <div class="step-s">${s.s}</div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
              ${s.cue ? `<span class="step-detail-badge">${s.cue}</span>` : ''}
              ${s.time ? `<div class="step-timer${timers[idx + '_' + j] && timers[idx + '_' + j].done ? ' done-t' : timers[idx + '_' + j] && timers[idx + '_' + j].running ? ' running' : ''}" id="timer_${idx}_${j}" onclick="toggleTimer(event,${idx},${j},${s.time})">
                ⏱ <span id="tlbl_${idx}_${j}">${timers[idx + '_' + j] && timers[idx + '_' + j].running ? fmtSec(timers[idx + '_' + j].rem) : s.time + ' min'}</span>
              </div>`: ''}
            </div>
          </div>
        </div>`).join('');
      })()}
    </div>
  `;

    const ingState = getIngState(idx);
    Object.keys(ingState).forEach(j => {
        if (ingState[j]) {
            const row = document.getElementById(`ir_${idx}_${j}`);
            const ck = document.getElementById(`ck_${idx}_${j}`);
            if (row) row.classList.add('ticked');
            if (ck) ck.textContent = '✓';
        }
    });
}

function rateRecipe(idx, stars, e) {
    e.stopPropagation();
    setRating(idx, stars);
    renderDetail(idx);
    showToast('⭐'.repeat(stars) + ' Rating saved!');
}

function toggleFavFromDetail(idx) {
    const favs = getFavs();
    const pos = favs.indexOf(idx);
    if (pos === -1) { favs.push(idx); showToast('❤️ Favourite mein add kiya!'); }
    else { favs.splice(pos, 1); showToast('💔 Favourite se hataya'); }
    setFavs(favs);
}

function calcProg(idx) {
    const r = R[idx]; const st = getStep(idx);
    const total = getDetailedSteps(r, idx, stepLang).length || 1;
    let done = 0;
    for (let i = 0; i < total; i++) if (st[i]) done++;
    return Math.round((done / total) * 100);
}

function progLabel(idx) {
    const r = R[idx]; const st = getStep(idx);
    const total = getDetailedSteps(r, idx, stepLang).length;
    let done = 0;
    for (let i = 0; i < total; i++) if (st[i]) done++;
    return done === total ? '🎉 Bilkul ready hai!' : `${done} of ${total} steps done`;
}

/* ══════════════════════════════════════════
   INGREDIENTS
══════════════════════════════════════════ */
function buildIngs(idx) {
    const r = R[idx]; const cur = SRV[idx]; const spice = SPICE[idx];
    return r.ings.map((ing, j) => {
        let amtHtml;
        if (ing.f === 'taste') amtHtml = `<span class="muted-amt">to taste</span>`;
        else if (ing.f === 'garnish') amtHtml = `<span class="muted-amt">for garnish</span>`;
        else { const v = scale(ing, r.base, cur, spice); amtHtml = `<span class="amt" id="amt_${idx}_${j}">${v}</span>`; }
        const hasSub = r.subs && r.subs[ing.n];
        return `
      <div class="ing-row" id="ir_${idx}_${j}" onclick="togIng(${idx},${j})">
        <div class="chkbox" id="ck_${idx}_${j}"></div>
        ${amtHtml}
        <span class="ing-name">${ing.n}${hasSub ? `<span class="sub-hint" onclick="toggleSub(event,'sub_${idx}_${j}')">↕ swap</span><div class="sub-tooltip" id="sub_${idx}_${j}">💡 ${r.subs[ing.n]}</div>` : ''}</span>
      </div>`;
    }).join('');
}

function toggleSub(e, id) {
    e.stopPropagation();
    const el = document.getElementById(id);
    if (el) el.classList.toggle('show');
}

/* ══════════════════════════════════════════
   SERVING CONTROLS
══════════════════════════════════════════ */
function chgSrv(idx, d) {
    const next = Math.max(1, Math.min(20, SRV[idx] + d));
    if (next === SRV[idx]) return;
    SRV[idx] = next; applySrv(idx);
}

function setSrv(idx, v) {
    if (SRV[idx] === v) return;
    SRV[idx] = v; applySrv(idx);
}

function applySrv(idx) {
    const r = R[idx]; const cur = SRV[idx]; const spice = SPICE[idx];
    const numEl = document.getElementById(`srvn_${idx}`);
    if (numEl) { numEl.textContent = cur; numEl.style.transform = 'scale(1.2)'; numEl.style.color = 'var(--saffron)'; setTimeout(() => { numEl.style.transform = 'scale(1)'; numEl.style.color = 'var(--chili)'; }, 200); }
    const minus = document.getElementById(`stpMinus_${idx}`);
    const plus = document.getElementById(`stpPlus_${idx}`);
    if (minus) minus.disabled = cur <= 1;
    if (plus) plus.disabled = cur >= 20;
    document.querySelectorAll(`#presets_${idx} .preset`).forEach(b => { b.classList.toggle('on', parseInt(b.textContent) === cur); });
    r.ings.forEach((ing, j) => {
        if (ing.f) return;
        const el = document.getElementById(`amt_${idx}_${j}`);
        if (!el) return;
        const newVal = scale(ing, r.base, cur, spice);
        if (el.textContent !== newVal) { el.textContent = newVal; el.classList.remove('flash'); requestAnimationFrame(() => el.classList.add('flash')); }
    });
    const nutrTotalEl = document.getElementById(`nutrTotal_${idx}`);
    if (nutrTotalEl) {
        nutrTotalEl.textContent = `Total for ${cur} serving${cur > 1 ? 's' : ''}: ${(r.cal || 0) * cur} kcal • ${(r.protein || 0) * cur}g protein • ${(r.carbs || 0) * cur}g carbs • ${(r.fat || 0) * cur}g fat`;
    }
}

/* ══════════════════════════════════════════
   SPICE CONTROL
══════════════════════════════════════════ */
function setSpice(idx, level) {
    SPICE[idx] = level;
    document.querySelectorAll('.spice-btn').forEach(b => b.classList.toggle('on', b.dataset.s === level));
    const r = R[idx]; const cur = SRV[idx];
    r.ings.forEach((ing, j) => {
        if (ing.f || !ing.spice) return;
        const el = document.getElementById(`amt_${idx}_${j}`);
        if (!el) return;
        const newVal = scale(ing, r.base, cur, level);
        el.textContent = newVal;
        el.classList.remove('flash');
        requestAnimationFrame(() => el.classList.add('flash'));
    });
    const labels = { mild: '😌 Mild — half the chilli!', medium: '😋 Medium — original recipe', hot: '🔥 Hot — extra fire!' };
    showToast(labels[level]);
}

/* ══════════════════════════════════════════
   INGREDIENT & STEP TOGGLES
══════════════════════════════════════════ */
function togIng(idx, j) {
    const row = document.getElementById(`ir_${idx}_${j}`);
    const ck = document.getElementById(`ck_${idx}_${j}`);
    if (!row) return;
    row.classList.toggle('ticked');
    const ticked = row.classList.contains('ticked');
    ck.textContent = ticked ? '✓' : '';
    setIngState(idx, j, ticked);
}

function togStep(idx, j, total) {
    const row = document.getElementById(`sr_${idx}_${j}`);
    const num = document.getElementById(`sn_${idx}_${j}`);
    if (!row) return;
    row.classList.toggle('done');
    const done = row.classList.contains('done');
    num.textContent = done ? '✓' : (j + 1);
    setStepState(idx, j, done);
    let doneCount = 0;
    for (let i = 0; i < total; i++) { const s = document.getElementById(`sr_${idx}_${i}`); if (s && s.classList.contains('done')) doneCount++; }
    const pct = Math.round((doneCount / total) * 100);
    const bar = document.getElementById(`prog_${idx}`);
    const lbl = document.getElementById(`prog_lbl_${idx}`);
    if (bar) bar.style.width = pct + '%';
    if (lbl) lbl.textContent = doneCount === total ? '🎉 Bilkul ready hai!' : `${doneCount} of ${total} steps done`;
    if (doneCount === total) { fireConfetti(); setCooked(idx); updateStatsBar(); }
}

function fireConfetti() {
    if (typeof confetti === 'function') {
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: ['#FF8A00', '#F7C948', '#E63B2E', '#3BAD6A'] });
    }
}

/* ══════════════════════════════════════════
   STEP TIMERS
══════════════════════════════════════════ */
function fmtSec(s) { return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }

function toggleTimer(e, idx, j, mins) {
    e.stopPropagation();
    const key = idx + '_' + j;
    const btn = document.getElementById(`timer_${idx}_${j}`);
    const lbl = document.getElementById(`tlbl_${idx}_${j}`);
    if (!timers[key]) timers[key] = { running: false, rem: mins * 60, done: false, interval: null };
    const t = timers[key];
    if (t.done) { t.done = false; t.rem = mins * 60; t.running = false; lbl.textContent = mins + ' min'; btn.classList.remove('done-t', 'running'); return; }
    if (t.running) {
        clearInterval(t.interval); t.running = false; btn.classList.remove('running');
    } else {
        t.running = true; btn.classList.add('running');
        t.interval = setInterval(() => {
            t.rem--;
            lbl.textContent = fmtSec(t.rem);
            if (t.rem <= 0) {
                clearInterval(t.interval); t.running = false; t.done = true;
                btn.classList.remove('running'); btn.classList.add('done-t');
                lbl.textContent = '✓ Done!';
                playChime();
                showToast('⏱ Timer ho gaya! Next step karo 🎉');
            }
        }, 1000);
    }
}

/* ══════════════════════════════════════════
   COOK MODE + TIMERS + WAKE LOCK
══════════════════════════════════════════ */
async function requestWakeLock() {
    const badge = document.getElementById('cookWakeBadge');
    if (!('wakeLock' in navigator)) {
        if (badge) badge.style.display = 'none';
        return;
    }
    try {
        wakeLock = await navigator.wakeLock.request('screen');
        if (badge) { badge.style.display = 'inline-block'; badge.textContent = '🔆 Screen Awake'; }
        wakeLock.addEventListener('release', () => {
            if (badge) badge.textContent = '🌙 Screen Normal';
        });
    } catch (e) {
        if (badge) badge.style.display = 'none';
    }
}

function releaseWakeLock() {
    if (wakeLock) {
        try { wakeLock.release(); } catch (e) { }
        wakeLock = null;
    }
}

function resetCookModeTimer() {
    if (cmTimer.interval) clearInterval(cmTimer.interval);
    cmTimer = { running: false, rem: 0, done: false, interval: null, stepKey: null };
}

function startCookMode(idx) {
    cmIdx = idx; cmStep = 0;
    resetCookModeTimer();
    document.getElementById('cmTitle').textContent = R[idx].name + ' — Cook Mode';
    renderCookStep();
    document.getElementById('cookMode').classList.add('active');
    document.body.style.overflow = 'hidden';
    requestWakeLock();
}

function closeCookMode() {
    resetCookModeTimer();
    releaseWakeLock();
    document.getElementById('cookMode').classList.remove('active');
    document.body.style.overflow = '';
}

function cookNav(dir) {
    const steps = getDetailedSteps(R[cmIdx], cmIdx, stepLang);
    resetCookModeTimer();
    cmStep = Math.max(0, Math.min(steps.length - 1, cmStep + dir));
    renderCookStep();
}

function toggleCookModeTimer(mins) {
    const key = cmIdx + '_' + cmStep;
    const btn = document.getElementById('cmTimerBtn');
    if (!btn) return;
    if (cmTimer.stepKey !== key) {
        resetCookModeTimer();
        cmTimer = { running: false, rem: mins * 60, done: false, interval: null, stepKey: key };
    }
    if (cmTimer.done) {
        cmTimer.done = false;
        cmTimer.rem = mins * 60;
        btn.className = 'cm-timer-btn';
        btn.textContent = `⏱ Start ${mins} min Timer`;
        return;
    }
    if (cmTimer.running) {
        clearInterval(cmTimer.interval);
        cmTimer.running = false;
        btn.className = 'cm-timer-btn';
        btn.textContent = `▶ Resume (${fmtSec(cmTimer.rem)})`;
    } else {
        cmTimer.running = true;
        btn.className = 'cm-timer-btn running';
        btn.textContent = `⏸ ${fmtSec(cmTimer.rem)}`;
        cmTimer.interval = setInterval(() => {
            cmTimer.rem--;
            const b = document.getElementById('cmTimerBtn');
            if (b) b.textContent = `⏸ ${fmtSec(cmTimer.rem)}`;
            if (cmTimer.rem <= 0) {
                clearInterval(cmTimer.interval);
                cmTimer.running = false;
                cmTimer.done = true;
                if (b) {
                    b.className = 'cm-timer-btn done-t';
                    b.textContent = '✓ Timer Done! (Tap to reset)';
                }
                playChime();
                showToast('⏱ Step timer complete! 🎉');
            }
        }, 1000);
    }
}

function renderCookStep() {
    syncStepLangUI();
    const steps = getDetailedSteps(R[cmIdx], cmIdx, stepLang);
    if (cmStep >= steps.length) cmStep = steps.length - 1;
    const s = steps[cmStep];
    document.getElementById('cmNum').textContent = `Step ${cmStep + 1} of ${steps.length}`;
    document.getElementById('cmStepTitle').textContent = s.t;
    document.getElementById('cmStepBody').textContent = s.s;

    const timerWrap = document.getElementById('cmTimerWrap');
    if (timerWrap) {
        if (s.time) {
            timerWrap.innerHTML = `<button class="cm-timer-btn" id="cmTimerBtn" onclick="toggleCookModeTimer(${s.time})">⏱ Start ${s.time} min Timer</button>`;
        } else {
            timerWrap.innerHTML = '';
        }
    }

    document.getElementById('cmBar').style.width = ((cmStep + 1) / steps.length * 100) + '%';
    document.getElementById('cmPrev').style.opacity = cmStep === 0 ? '0.3' : '1';
    document.getElementById('cmNext').textContent = cmStep === steps.length - 1 ? '🎉 Ho Gaya!' : 'Agla →';
    if (cmStep === steps.length - 1) {
        document.getElementById('cmNext').onclick = () => {
            closeCookMode(); fireConfetti(); showToast('🎉 Recipe complete! Khana ready hai!'); setCooked(cmIdx); updateStatsBar();
        };
    } else {
        document.getElementById('cmNext').onclick = () => cookNav(1);
    }
    const dots = document.getElementById('cmDots');
    dots.innerHTML = steps.map((_, i) => `<div class="cook-dot${i === cmStep ? ' active' : i < cmStep ? ' done-d' : ''}"></div>`).join('');
}

/* ══════════════════════════════════════════
   SHOPPING LIST
══════════════════════════════════════════ */
function renderShopPage() {
    const list = document.getElementById('shopRecipeList');
    const q = (document.getElementById('shopSearch')?.value || '').trim().toLowerCase();
    const matched = R.map((r, i) => ({ r, i }))
        .filter(({ r, i }) => shopSelected.includes(i) || !q || r.name.toLowerCase().includes(q) || (r.sub || '').toLowerCase().includes(q));
    const visible = q ? matched.slice(0, 60) : matched.slice(0, 30);
    list.innerHTML = visible.map(({ r, i }) => `
    <div class="shop-chip${shopSelected.includes(i) ? ' active' : ''}" onclick="toggleShopRecipe(${i})">${r.e} ${r.name}</div>
  `).join('') + (matched.length > visible.length ? `<div style="font-size:0.85rem;color:var(--text-muted);padding:8px;">+${matched.length - visible.length} more — search above to filter</div>` : '');
    renderShopList();
}

function toggleShopRecipe(idx) {
    const pos = shopSelected.indexOf(idx);
    if (pos === -1) shopSelected.push(idx); else shopSelected.splice(pos, 1);
    renderShopPage();
}

function addToShopList(idx) {
    if (!shopSelected.includes(idx)) shopSelected.push(idx);
    showToast('🛒 Shopping list mein add kiya!');
}

function renderShopList() {
    const box = document.getElementById('shopListBox');
    if (!shopSelected.length) {
        box.innerHTML = `<div style="text-align:center;font-family:'Caveat',cursive;font-size:1.3rem;color:var(--text-muted);">Upar se recipes chunno ✨</div>`;
        return;
    }
    const combined = {};
    shopSelected.forEach(idx => {
        const r = R[idx];
        if (!r) return;
        r.ings.forEach(ing => {
            if (ing.f) return;
            const key = ing.n.toLowerCase() + '||' + (ing.u || '').toLowerCase();
            if (!combined[key]) combined[key] = { n: ing.n, u: ing.u, total: 0 };
            combined[key].total += ing.a * ((SRV[idx] || r.base) / r.base);
        });
    });
    box.innerHTML = Object.values(combined).map((item, i) => `
    <div class="shop-item" id="si_${i}" onclick="this.classList.toggle('done')">
      <span style="font-size:1.2rem;cursor:pointer;">☐</span>
      <span class="shop-name">${item.n}</span>
      <span class="shop-amt" style="color:var(--chili);font-weight:800;font-size:1rem;margin-left:auto;">${fmt(item.total, item.u)}</span>
    </div>`).join('');
}

function copyShopList() {
    const box = document.getElementById('shopListBox');
    const items = box.querySelectorAll('.shop-item');
    if (!items.length) { showToast('Pehle koi recipe chuno!'); return; }
    const text = [...items].map(el => {
        const name = el.querySelector('.shop-name').textContent;
        const amt = el.querySelector('.shop-amt').textContent;
        return `• ${name}: ${amt}`;
    }).join('\n');
    if (navigator.clipboard) navigator.clipboard.writeText('🛒 Shopping List:\n' + text).then(() => showToast('📋 Copy ho gaya!'));
}

function clearShopList() {
    shopSelected = [];
    renderShopPage();
    showToast('🗑️ List saaf kar diya!');
}

/* ══════════════════════════════════════════
   CUSTOM RECIPES MODAL
══════════════════════════════════════════ */
function openAddRecipeModal() {
    document.getElementById('addRecipeModal').classList.add('open');
}
function closeAddRecipeModal() {
    document.getElementById('addRecipeModal').classList.remove('open');
}
function toggleFormTag(el) {
    el.classList.toggle('on');
}
function submitCustomRecipe(e) {
    e.preventDefault();
    const name = document.getElementById('crName').value.trim();
    const sub = document.getElementById('crSub').value.trim() || 'Homemade Special';
    const emoji = document.getElementById('crEmoji').value.trim() || '🍲';
    const time = document.getElementById('crTime').value.trim() || '15 min';
    const diff = document.getElementById('crDiff').value;
    const base = Math.max(1, parseInt(document.getElementById('crBase').value) || 2);
    const cal = Math.max(0, parseInt(document.getElementById('crCal').value) || 250);
    const protein = Math.max(0, parseInt(document.getElementById('crProtein').value) || 8);
    const carbs = Math.max(0, parseInt(document.getElementById('crCarbs').value) || 35);
    const fat = Math.max(0, parseInt(document.getElementById('crFat').value) || 8);
    const tag = document.getElementById('crDesc').value.trim() || `${name} — ghar ki special recipe!`;
    const notes = document.getElementById('crNotes').value.trim() || 'Serve hot and enjoy!';
    const tags = [...document.querySelectorAll('#crTags .tag-check-pill.on')].map(el => el.dataset.tag);

    const ingsRaw = document.getElementById('crIngs').value.trim().split('\n').filter(Boolean);
    const ings = ingsRaw.map(line => {
        const parts = line.split('|').map(s => s.trim());
        if (parts.length >= 2) {
            return { n: parts[0], a: parseFloat(parts[1]) || 1, u: parts[2] || '' };
        }
        return { n: line.trim(), a: 1, u: '' };
    });

    const stepsRaw = document.getElementById('crSteps').value.trim().split('\n').filter(Boolean);
    const steps = stepsRaw.map((line, i) => {
        const parts = line.split('|').map(s => s.trim());
        if (parts.length >= 2) {
            const st = { t: parts[0], s: parts[1] };
            if (parts[2] && !isNaN(parseInt(parts[2]))) st.time = parseInt(parts[2]);
            return st;
        }
        return { t: `Step ${i + 1}`, s: line.trim() };
    });

    if (!name || !ings.length || !steps.length) {
        showToast('⚠️ Name, ingredients, aur steps bharo!');
        return;
    }

    const custom = getCustomRecipes();
    custom.push({ name, sub, tag, e: emoji, base, time, diff, tags: tags.length ? tags : ['veg'], cal, protein, carbs, fat, ings, steps, notes });
    setCustomRecipes(custom);
    rebuildRecipes();
    closeAddRecipeModal();
    document.getElementById('addRecipeForm').reset();
    document.querySelectorAll('#crTags .tag-check-pill').forEach(el => el.classList.remove('on'));
    renderIndex();
    populateCoverPreview();
    showToast(`🎉 "${name}" recipe add ho gayi!`);
}

function deleteCustomRecipe(idx) {
    const baseCount = BASE_RECIPES.length
        + (typeof EXTRA_RECIPES !== 'undefined' ? EXTRA_RECIPES.length : 0)
        + (typeof EXTRA_RECIPES_800 !== 'undefined' ? EXTRA_RECIPES_800.length : 0)
        + (typeof EXTRA_RECIPES_1000 !== 'undefined' ? EXTRA_RECIPES_1000.length : 0);
    const customIdx = idx - baseCount;
    if (customIdx < 0) return;
    const custom = getCustomRecipes();
    const removed = custom.splice(customIdx, 1);
    setCustomRecipes(custom);
    rebuildRecipes();
    showIndex();
    populateCoverPreview();
    showToast(`🗑️ "${removed[0]?.name || 'Recipe'}" delete ho gayi`);
}

/* ══════════════════════════════════════════
   BACKUP EXPORT / IMPORT
══════════════════════════════════════════ */
function openBackupModal() { document.getElementById('backupModal').classList.add('open'); }
function closeBackupModal() { document.getElementById('backupModal').classList.remove('open'); }

function exportBackup() {
    const data = {
        version: 1,
        exportedAt: new Date().toISOString(),
        theme: localStorage.getItem('sksTheme') || 'light',
        favs: getFavs(),
        customRecipes: getCustomRecipes(),
        planner: getPlanner(),
        notes: {},
        ratings: {},
        cooked: {}
    };
    R.forEach((_, i) => {
        const n = getNote(i); if (n) data.notes[i] = n;
        const r = getRating(i); if (r) data.ratings[i] = r;
        if (getCooked(i)) data.cooked[i] = true;
    });
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'masalabook-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('💾 Backup download ho gaya!');
}

function importBackup(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const data = JSON.parse(e.target.result);
            if (Array.isArray(data.customRecipes)) setCustomRecipes(data.customRecipes);
            if (Array.isArray(data.favs)) setFavs(data.favs);
            if (data.planner && typeof data.planner === 'object') setPlanner(data.planner);
            if (data.theme) localStorage.setItem('sksTheme', data.theme);
            if (data.notes) Object.entries(data.notes).forEach(([k, v]) => setNote(k, v));
            if (data.ratings) Object.entries(data.ratings).forEach(([k, v]) => setRating(k, v));
            if (data.cooked) Object.keys(data.cooked).forEach(k => setCooked(k));
            rebuildRecipes();
            initTheme();
            renderIndex();
            populateCoverPreview();
            closeBackupModal();
            showToast('✅ Backup restore ho gaya!');
        } catch (err) {
            showToast('❌ Invalid backup file!');
        }
    };
    reader.readAsText(file);
    event.target.value = '';
}

/* ══════════════════════════════════════════
   "WHAT'S IN MY KITCHEN?" MATCHER
══════════════════════════════════════════ */
const PANTRY_GROUPS = [
    {
        title: '🥬 Veggies & Fresh',
        items: ['Onion', 'Tomato', 'Potato', 'Capsicum', 'Spinach', 'Carrot', 'Peas', 'Ginger', 'Garlic', 'Lemon']
    },
    {
        title: '🥛 Dairy & Protein',
        items: ['Paneer', 'Eggs', 'Milk', 'Dahi', 'Cheese', 'Butter', 'Chicken', 'Tofu']
    },
    {
        title: '🌾 Grains, Dal & Staples',
        items: ['Rice', 'Atta', 'Poha', 'Suji', 'Oats', 'Bread', 'Besan', 'Moong Dal', 'Chana', 'Peanuts']
    },
    {
        title: '🍎 Fruits & Extras',
        items: ['Banana', 'Apple', 'Coconut', 'Corn', 'Noodles', 'Pasta']
    }
];

let selectedPantry = (() => {
    try { return JSON.parse(localStorage.getItem('sksPantry') || '[]'); } catch (e) { return []; }
})();
let pantryFilter = 'all';
let pantryLimit = 36;

function savePantry() {
    try { localStorage.setItem('sksPantry', JSON.stringify(selectedPantry)); } catch (e) { }
}

function renderKitchenPage() {
    const chipsEl = document.getElementById('kitchenChips');
    chipsEl.innerHTML = PANTRY_GROUPS.map(g => `
        <div class="pantry-group">
            <div class="pantry-group-title">${g.title}</div>
            <div class="pantry-group-chips">
                ${g.items.map(item => `
                    <button class="kitchen-chip${selectedPantry.includes(item.toLowerCase()) ? ' on' : ''}" onclick="togglePantryItem('${item.toLowerCase()}')">${item}</button>
                `).join('')}
            </div>
        </div>
    `).join('');
    matchKitchenRecipes();
}

function togglePantryItem(item) {
    const pos = selectedPantry.indexOf(item);
    if (pos === -1) selectedPantry.push(item); else selectedPantry.splice(pos, 1);
    savePantry();
    pantryLimit = 36;
    renderKitchenPage();
}

function applyBasicPantry() {
    selectedPantry = ['onion', 'tomato', 'potato', 'atta', 'rice', 'dahi'];
    savePantry();
    pantryLimit = 36;
    renderKitchenPage();
    showToast('⚡ Basic Desi Staples selected!');
}

function clearPantry() {
    selectedPantry = [];
    savePantry();
    pantryFilter = 'all';
    pantryLimit = 36;
    const customInput = document.getElementById('kitchenCustomInput');
    if (customInput) customInput.value = '';
    renderKitchenPage();
}

function setPantryFilter(f) {
    pantryFilter = f;
    pantryLimit = 36;
    document.querySelectorAll('.pftab').forEach(b => b.classList.toggle('on', b.dataset.pf === f));
    matchKitchenRecipes(true);
}

function loadMorePantry() {
    pantryLimit += 36;
    matchKitchenRecipes(true);
}

function matchKitchenRecipes(keepLimit) {
    if (!keepLimit) pantryLimit = 36;
    const customRaw = (document.getElementById('kitchenCustomInput')?.value || '')
        .split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
    const have = [...new Set([...selectedPantry, ...customRaw])];
    const resultsEl = document.getElementById('kitchenResults');
    const tabsEl = document.getElementById('pantryFilterTabs');
    const moreWrap = document.getElementById('pantryMoreWrap');
    const moreBtn = document.getElementById('pantryMoreBtn');

    if (!have.length) {
        if (tabsEl) tabsEl.style.display = 'none';
        if (moreWrap) moreWrap.style.display = 'none';
        resultsEl.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--text-muted);font-family:'Caveat',cursive;font-size:1.35rem;padding:24px 0;">Upar se ingredients chuno ya Basic Staples dabao ✨</div>`;
        return;
    }

    const scored = [];
    for (let idx = 0; idx < R.length; idx++) {
        const r = R[idx];
        const coreIngs = r.ings.filter(ing => !ing.f && !/salt|oil|ghee|water|sugar|turmeric|chilli|mustard|cumin|garam|coriander|curry leaves/i.test(ing.n));
        const checkList = coreIngs.length ? coreIngs : r.ings.filter(ing => !ing.f);
        const matched = [];
        const missing = [];
        checkList.forEach(ing => {
            const nameL = ing.n.toLowerCase();
            if (have.some(h => nameL.includes(h) || h.includes(nameL))) matched.push(ing.n);
            else missing.push(ing.n);
        });
        if (matched.length > 0) {
            const pct = checkList.length ? Math.round((matched.length / checkList.length) * 100) : 0;
            scored.push({ r, idx, matched, missing, pct });
        }
    }
    scored.sort((a, b) => a.missing.length - b.missing.length || b.pct - a.pct);

    const readyCount = scored.filter(x => x.missing.length === 0).length;
    const almostCount = scored.filter(x => x.missing.length > 0 && x.missing.length <= 2).length;

    if (tabsEl) {
        tabsEl.style.display = scored.length ? 'flex' : 'none';
        const allC = document.getElementById('pfAllCount');
        const readyC = document.getElementById('pfReadyCount');
        const almostC = document.getElementById('pfAlmostCount');
        if (allC) allC.textContent = scored.length;
        if (readyC) readyC.textContent = readyCount;
        if (almostC) almostC.textContent = almostCount;
    }

    let filtered = scored;
    if (pantryFilter === 'ready') filtered = scored.filter(x => x.missing.length === 0);
    else if (pantryFilter === 'almost') filtered = scored.filter(x => x.missing.length > 0 && x.missing.length <= 2);

    if (!filtered.length) {
        if (moreWrap) moreWrap.style.display = 'none';
        resultsEl.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:20px 0;">Koi matching recipe nahi mili — aur ingredients select karke dekho!</div>`;
        return;
    }

    const slice = filtered.slice(0, pantryLimit);
    resultsEl.innerHTML = slice.map(({ r, idx, matched, missing, pct }) => `
        <div class="kitchen-match-card" onclick="showRecipe(${idx})">
            <div class="match-badge ${missing.length === 0 ? 'full' : 'partial'}">
                ${missing.length === 0 ? '✅ Ready to Make!' : `🔸 ${pct}% Match (${missing.length} missing)`}
            </div>
            <div style="font-size:1.75rem;margin-bottom:4px;">${r.e} <strong style="font-family:'Baloo 2',cursive;font-size:1.12rem;">${r.name}</strong></div>
            <div style="font-size:0.78rem;color:var(--text-muted);font-weight:700;">⏱ ${r.time} • 💪 ${r.protein || '-'}</div>
            <div class="pantry-match-bar"><div class="pantry-match-fill" style="width:${pct}%"></div></div>
            <div style="font-size:0.84rem;color:var(--mint);font-weight:700;margin-bottom:4px;">✔ Have: ${matched.join(', ')}</div>
            ${missing.length ? `<div style="font-size:0.8rem;color:var(--text-muted);">Missing: ${missing.slice(0, 5).join(', ')}${missing.length > 5 ? '…' : ''}</div>` : ''}
        </div>
    `).join('');

    if (moreWrap && moreBtn) {
        if (filtered.length > slice.length) {
            const rem = filtered.length - slice.length;
            moreWrap.style.display = 'block';
            moreBtn.textContent = `Show More Matches (+${Math.min(36, rem)} of ${rem} remaining)`;
        } else {
            moreWrap.style.display = 'none';
        }
    }
}

/* ══════════════════════════════════════════
   WEEKLY BREAKFAST PLANNER
══════════════════════════════════════════ */
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

function getPlanner() {
    try { return JSON.parse(localStorage.getItem('sksPlanner') || '{}'); } catch (e) { return {}; }
}
function setPlanner(obj) {
    try { localStorage.setItem('sksPlanner', JSON.stringify(obj)); } catch (e) { }
}

function renderPlannerPage() {
    const planner = getPlanner();
    const grid = document.getElementById('plannerGrid');
    grid.innerHTML = DAYS.map(day => {
        const entry = planner[day] || { idx: '', srv: 2 };
        return `
        <div class="planner-day-card">
            <div class="planner-day-title">📅 ${day}</div>
            <select class="form-select" onchange="updatePlannerDay('${day}', this.value, null)" aria-label="${day} recipe">
                <option value="">-- Choose Breakfast --</option>
                ${R.map((r, i) => `<option value="${i}" ${String(entry.idx) === String(i) ? 'selected' : ''}>${r.e} ${r.name}</option>`).join('')}
            </select>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span style="font-size:0.85rem;font-weight:700;color:var(--text-muted);">Servings:</span>
                <input type="number" min="1" max="20" class="form-input" style="width:74px;padding:6px 10px;" value="${entry.srv || 2}" onchange="updatePlannerDay('${day}', null, this.value)">
            </div>
        </div>`;
    }).join('');
}

function updatePlannerDay(day, idxVal, srvVal) {
    const planner = getPlanner();
    const cur = planner[day] || { idx: '', srv: 2 };
    if (idxVal !== null) cur.idx = idxVal === '' ? '' : parseInt(idxVal);
    if (srvVal !== null) cur.srv = Math.max(1, Math.min(20, parseInt(srvVal) || 2));
    planner[day] = cur;
    setPlanner(planner);
}

function autoFillWeek() {
    const planner = {};
    const shuffled = R.map((_, i) => i).sort(() => Math.random() - 0.5);
    DAYS.forEach((day, i) => {
        planner[day] = { idx: shuffled[i % shuffled.length], srv: 2 };
    });
    setPlanner(planner);
    renderPlannerPage();
    showToast('🎲 Hafte bhar ka menu ready hai!');
}

function generateWeeklyShopList() {
    const planner = getPlanner();
    const selected = [];
    DAYS.forEach(day => {
        const entry = planner[day];
        if (entry && entry.idx !== '' && R[entry.idx]) {
            SRV[entry.idx] = entry.srv || R[entry.idx].base;
            if (!selected.includes(entry.idx)) selected.push(entry.idx);
        }
    });
    if (!selected.length) {
        showToast('Pehle kam se kam ek din ki recipe chuno!');
        return;
    }
    shopSelected = selected;
    showShopPage();
    showToast(`🛒 ${selected.length} recipes ki weekly shopping list ready!`);
}

/* ══════════════════════════════════════════
   HASH NAVIGATION & PWA REGISTRATION
══════════════════════════════════════════ */
window.addEventListener('load', () => {
    populateCoverPreview();
    initROTD();
    initTicker();
    const h = location.hash;
    if (h.startsWith('#recipe-')) {
        const idx = parseInt(h.replace('#recipe-', ''));
        if (!isNaN(idx) && idx < R.length) showRecipe(idx);
    } else if (h === '#recipes') {
        showIndex();
    } else if (h === '#shop') {
        showShopPage();
    } else if (h === '#kitchen') {
        showKitchenPage();
    } else if (h === '#planner') {
        showPlannerPage();
    }
    updateStatsBar();

    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js').catch(() => { });
    }
});
