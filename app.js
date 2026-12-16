(() => {
  'use strict';

  const STORAGE_KEYS = {
    RECIPES: 'tlrb_user_recipes_v1',
    FAVS: 'tlrb_favourites_v1',
    CHECKS: 'tlrb_checked_ingredients_v1',
    WALL: 'tlrb_gallery_photos_v1',
    EXTRA_PHOTOS: 'tlrb_extra_photos_v1',
  };

  const SESSION_OWNER_KEY = 'tlrb_owner_session_v1';
  const OWNER_PASSCODE = 'aachal28';

  const CATEGORIES = [
    'All Pages',
    'Italian (All Veg)',
    'Indian Dishes',
    'Baked',
    'Sweet Treats',
    'Brunch & Toast',
    'Cozy Drinks',
  ];

  const CATEGORY_HUES = {
    'All Pages': 'white',
    'Italian (All Veg)': 'green',
    'Indian Dishes': 'blue',
    Baked: 'pink',
    'Sweet Treats': 'pink',
    'Brunch & Toast': 'blue',
    'Cozy Drinks': 'green',
  };

  function getCategoryHue(category) {
    return CATEGORY_HUES[category] || 'pink';
  }

  const TREATMENTS = [
    'theme-pink',
    'theme-green',
    'theme-blue',
    'theme-white',
  ];

  const DEFAULT_ILLUSTRATION =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450">
        <rect width="600" height="450" fill="#FFF9EF"/>
        <rect x="28" y="28" width="544" height="394" rx="22" fill="#FCF3D1" stroke="#F4B6C2" stroke-width="6" stroke-dasharray="12 10"/>
        <path d="M300 118c-52 0-84 40-75 94 9 54 49 98 75 110 26-12 66-56 75-110 9-54-23-94-75-94Z" fill="#F4B6C2" stroke="#705347" stroke-width="6"/>
        <path d="M236 128c22-30 106-30 128 0-22 12-42 22-64 22s-42-10-64-22Z" fill="#C9D8BD" stroke="#705347" stroke-width="6" stroke-linejoin="round"/>
        <circle cx="272" cy="186" r="5" fill="#705347"/>
        <circle cx="328" cy="186" r="5" fill="#705347"/>
        <circle cx="300" cy="222" r="5" fill="#705347"/>
        <circle cx="278" cy="256" r="5" fill="#705347"/>
        <circle cx="322" cy="256" r="5" fill="#705347"/>
        <text x="300" y="376" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="28" fill="#705347">made with love ♡</text>
      </svg>
    `);

  const PUBLISHED_DATA = window.COOKBOOK_DATA || { recipes: [], wallPhotos: [] };
  const STARTER_RECIPES = Array.isArray(PUBLISHED_DATA.recipes) ? PUBLISHED_DATA.recipes : [];
  const PUBLISHED_WALL_PHOTOS = Array.isArray(PUBLISHED_DATA.wallPhotos) ? PUBLISHED_DATA.wallPhotos : [];

  // -------------------- STATE --------------------
  const state = {
    view: 'home',
    previousCollectionView: 'recipes',
    activeCategory: 'All Pages',
    searchQuery: '',
    currentRecipeId: null,
    activePhotoIndex: 0,
    galleryFilter: 'all',
    lightboxItem: null,
    isOwnerMode: false,
    recipes: [],
    favourites: new Set(),
    checkedIngredients: {},
    extraPhotos: {},
    wallPhotos: [],
    uploadedPhotos: [],
  };

  // -------------------- DOM REFERENCES --------------------
  const dom = {
    views: {
      home: document.getElementById('view-home'),
      recipes: document.getElementById('view-recipes'),
      gallery: document.getElementById('view-gallery'),
      detail: document.getElementById('view-detail'),
      add: document.getElementById('view-add'),
      about: document.getElementById('view-about'),
    },
    navLinks: document.querySelectorAll('.nav-link'),
    favCountPill: document.getElementById('fav-count-pill'),
    bookmarkRibbon: document.getElementById('bookmark-ribbon'),
    surpriseBtn: document.getElementById('surprise-btn'),
    detailSurpriseBtn: document.getElementById('detail-surprise-btn'),
    openCookbookBtn: document.getElementById('open-cookbook-btn'),
    heroPolaroid: document.getElementById('hero-polaroid'),
    homePeekCollage: document.getElementById('home-peek-collage'),
    collectionKicker: document.getElementById('collection-kicker'),
    collectionTitle: document.getElementById('collection-title'),
    categoryTabs: document.getElementById('category-tabs'),
    searchInput: document.getElementById('recipe-search-input'),
    scrapbookCollage: document.getElementById('scrapbook-collage'),
    collectionEmpty: document.getElementById('collection-empty'),
    emptyTitle: document.getElementById('empty-title'),
    emptyDesc: document.getElementById('empty-desc'),
    backToCookbookBtn: document.getElementById('back-to-cookbook-btn'),
    detailFavBtn: document.getElementById('detail-fav-btn'),
    detailFavLabel: document.getElementById('detail-fav-label'),
    detailDeleteBtn: document.getElementById('detail-delete-btn'),
    detailImage: document.getElementById('detail-image'),
    detailPhotoNote: document.getElementById('detail-photo-note'),
    detailGalleryStrip: document.getElementById('detail-gallery-strip'),
    detailExtraPhotoInput: document.getElementById('detail-extra-photo-input'),
    detailPrep: document.getElementById('detail-prep'),
    detailCook: document.getElementById('detail-cook'),
    detailServings: document.getElementById('detail-servings'),
    detailStory: document.getElementById('detail-story'),
    detailSourceWrap: document.getElementById('detail-source-wrap'),
    detailCategory: document.getElementById('detail-category'),
    detailTitle: document.getElementById('detail-title'),
    detailIngredients: document.getElementById('detail-ingredients'),
    detailInstructions: document.getElementById('detail-instructions'),
    resetChecksBtn: document.getElementById('reset-checks-btn'),
    addForm: document.getElementById('add-recipe-form'),
    photoInput: document.getElementById('recipe-photo-input'),
    photoDropzone: document.getElementById('photo-dropzone'),
    photoPreviewImg: document.getElementById('photo-preview-img'),
    photoPlaceholder: document.getElementById('photo-upload-placeholder'),
    photoUrlInput: document.getElementById('recipe-photo-url'),
    uploadThumbsStrip: document.getElementById('upload-thumbs-strip'),
    wallCaptionInput: document.getElementById('wall-caption-input'),
    wallRecipeSelect: document.getElementById('wall-recipe-select'),
    wallPhotoInput: document.getElementById('wall-photo-input'),
    galleryFilterTabs: document.getElementById('gallery-filter-tabs'),
    photoWallGrid: document.getElementById('photo-wall-grid'),
    galleryEmpty: document.getElementById('gallery-empty'),
    photoLightbox: document.getElementById('photo-lightbox'),
    lightboxCloseBtn: document.getElementById('lightbox-close-btn'),
    lightboxImg: document.getElementById('lightbox-img'),
    lightboxCaption: document.getElementById('lightbox-caption'),
    lightboxOpenRecipe: document.getElementById('lightbox-open-recipe'),
    lightboxDeleteBtn: document.getElementById('lightbox-delete-btn'),
    inputTitle: document.getElementById('input-title'),
    inputStory: document.getElementById('input-story'),
    inputCategory: document.getElementById('input-category'),
    inputPrep: document.getElementById('input-prep'),
    inputCook: document.getElementById('input-cook'),
    inputServings: document.getElementById('input-servings'),
    inputIngredients: document.getElementById('input-ingredients'),
    inputInstructions: document.getElementById('input-instructions'),
    inputUrl: document.getElementById('input-url'),
    inputPlatform: document.getElementById('input-platform'),
    inputCreator: document.getElementById('input-creator'),
    previewTitleText: document.getElementById('preview-title-text'),
    previewNoteText: document.getElementById('preview-note-text'),
    formErrorMsg: document.getElementById('form-error-msg'),
    kitchenLoader: document.getElementById('kitchen-loader'),
    loaderStatusText: document.getElementById('loader-status-text'),
    ownerBar: document.getElementById('owner-bar'),
    exportDataBtn: document.getElementById('export-data-btn'),
    exitOwnerBtn: document.getElementById('exit-owner-btn'),
    ownerLoginBtn: document.getElementById('owner-login-btn'),
    ownerModal: document.getElementById('owner-modal'),
    ownerPasscodeForm: document.getElementById('owner-passcode-form'),
    ownerPasscodeInput: document.getElementById('owner-passcode-input'),
    ownerErrorMsg: document.getElementById('owner-error-msg'),
    ownerCancelBtn: document.getElementById('owner-cancel-btn'),
    burstLayer: document.getElementById('burst-layer'),
    toast: document.getElementById('journal-toast'),
  };

  let toastTimer = null;

  // -------------------- STORAGE HELPERS --------------------
  function loadState() {
    let userRecipes = [];
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.RECIPES);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) userRecipes = parsed;
      }
    } catch (_) {
      userRecipes = [];
    }

    const seenRecipeIds = new Set();
    state.recipes = [...userRecipes, ...STARTER_RECIPES].filter((r) => {
      if (!r || !r.id || seenRecipeIds.has(r.id)) return false;
      seenRecipeIds.add(r.id);
      return true;
    });

    try {
      const rawFavs = localStorage.getItem(STORAGE_KEYS.FAVS);
      if (rawFavs) {
        const parsedFavs = JSON.parse(rawFavs);
        if (Array.isArray(parsedFavs)) {
          state.favourites = new Set(parsedFavs);
        }
      } else {
        // Pre-tuck two cozy favourites on first visit
        state.favourites = new Set(['strawberry-shortcake', 'strawberry-matcha']);
        saveFavourites();
      }
    } catch (_) {
      state.favourites = new Set(['strawberry-shortcake']);
    }

    try {
      const rawChecks = localStorage.getItem(STORAGE_KEYS.CHECKS);
      if (rawChecks) {
        const parsedChecks = JSON.parse(rawChecks);
        if (parsedChecks && typeof parsedChecks === 'object') {
          state.checkedIngredients = parsedChecks;
        }
      }
    } catch (_) {
      state.checkedIngredients = {};
    }

    try {
      const rawExtra = localStorage.getItem(STORAGE_KEYS.EXTRA_PHOTOS);
      if (rawExtra) {
        const parsedExtra = JSON.parse(rawExtra);
        if (parsedExtra && typeof parsedExtra === 'object') {
          state.extraPhotos = parsedExtra;
        }
      }
    } catch (_) {
      state.extraPhotos = {};
    }

    try {
      const rawWall = localStorage.getItem(STORAGE_KEYS.WALL);
      const localWall = rawWall ? JSON.parse(rawWall) : [];
      const seen = new Set();
      state.wallPhotos = [...(Array.isArray(localWall) ? localWall : []), ...PUBLISHED_WALL_PHOTOS].filter((p) => {
        if (!p || !p.id || seen.has(p.id)) return false;
        seen.add(p.id);
        return true;
      });
    } catch (_) {
      state.wallPhotos = [...PUBLISHED_WALL_PHOTOS];
    }

    try {
      setOwnerMode(sessionStorage.getItem(SESSION_OWNER_KEY) === '1', { silent: true });
    } catch (_) {
      setOwnerMode(false, { silent: true });
    }
  }

  function setOwnerMode(enabled, options = {}) {
    state.isOwnerMode = Boolean(enabled);
    document.body.classList.toggle('is-owner', state.isOwnerMode);
    try {
      if (state.isOwnerMode) {
        sessionStorage.setItem(SESSION_OWNER_KEY, '1');
      } else {
        sessionStorage.removeItem(SESSION_OWNER_KEY);
      }
    } catch (_) {
      // ignore sessionStorage error
    }
    if (dom.ownerLoginBtn) {
      dom.ownerLoginBtn.textContent = state.isOwnerMode
        ? 'Owner Mode Active (Lock)'
        : 'Aachal’s Kitchen Key';
    }
    if (!state.isOwnerMode && state.view === 'add') {
      navigateTo('home');
    }
    if (!options.silent) {
      showToast(state.isOwnerMode ? 'Owner Edit Mode unlocked ♡' : 'Switched to Visitor Read-Only Mode');
    }
  }

  function openOwnerModal() {
    dom.ownerErrorMsg.hidden = true;
    dom.ownerPasscodeInput.value = '';
    dom.ownerModal.hidden = false;
    setTimeout(() => dom.ownerPasscodeInput.focus(), 50);
  }

  function closeOwnerModal() {
    dom.ownerModal.hidden = true;
    dom.ownerErrorMsg.hidden = true;
  }

  function exportLiveCookbookData() {
    const mergedRecipes = state.recipes.map((recipe) => {
      const photos = getRecipePhotos(recipe);
      const clean = { ...recipe, isStarter: true };
      if (photos.length > 1) {
        clean.images = photos;
        clean.image = photos[0];
      } else if (photos.length === 1) {
        clean.image = photos[0];
        delete clean.images;
      }
      return clean;
    });

    const payload = {
      recipes: mergedRecipes,
      wallPhotos: state.wallPhotos,
    };

    const fileContent =
      `// Published live recipes & Photo Wall data for Aachal's Recipe Book ♡\n` +
      `window.COOKBOOK_DATA = ${JSON.stringify(payload, null, 2)};\n`;

    const blob = new Blob([fileContent], { type: 'application/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cookbook-data.js';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Downloaded cookbook-data.js — replace this file before deploying live ♡');
  }

  function saveExtraPhotos() {
    localStorage.setItem(STORAGE_KEYS.EXTRA_PHOTOS, JSON.stringify(state.extraPhotos));
  }

  function saveWallPhotos() {
    localStorage.setItem(STORAGE_KEYS.WALL, JSON.stringify(state.wallPhotos));
  }

  function saveUserRecipes() {
    const customOnly = state.recipes.filter((r) => !r.isStarter);
    localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(customOnly));
  }

  function saveFavourites() {
    localStorage.setItem(STORAGE_KEYS.FAVS, JSON.stringify([...state.favourites]));
  }

  function saveCheckedIngredients() {
    localStorage.setItem(STORAGE_KEYS.CHECKS, JSON.stringify(state.checkedIngredients));
  }

  // -------------------- SAFETY / FORMAT HELPERS --------------------
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeHttpUrl(url) {
    if (!url) return '';
    try {
      const parsed = new URL(url.trim());
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.href;
      }
    } catch (_) {
      return '';
    }
    return '';
  }

  function safeImageSrc(src) {
    if (!src) return DEFAULT_ILLUSTRATION;
    if (src.startsWith('data:image/') || src.startsWith('images/')) return src;
    return safeHttpUrl(src) || DEFAULT_ILLUSTRATION;
  }

  function extractYouTubeId(url) {
    const clean = safeHttpUrl(url);
    if (!clean) return '';
    try {
      const u = new URL(clean);
      const host = u.hostname.replace(/^www\./, '');
      if (host === 'youtu.be') {
        const id = u.pathname.slice(1).split('/')[0];
        return /^[a-zA-Z0-9_-]{6,20}$/.test(id) ? id : '';
      }
      if (host.endsWith('youtube.com')) {
        if (u.pathname.startsWith('/shorts/')) {
          const id = u.pathname.split('/')[2] || '';
          return /^[a-zA-Z0-9_-]{6,20}$/.test(id) ? id : '';
        }
        const v = u.searchParams.get('v') || '';
        return /^[a-zA-Z0-9_-]{6,20}$/.test(v) ? v : '';
      }
    } catch (_) {
      return '';
    }
    return '';
  }

  function detectPlatformFromUrl(url) {
    const lower = (url || '').toLowerCase();
    if (lower.includes('instagram.com')) return 'Instagram Reel';
    if (lower.includes('youtube.com/shorts') || lower.includes('youtu.be') || lower.includes('youtube.com')) {
      return 'YouTube Short';
    }
    return lower ? 'Food Blog' : 'Homemade';
  }

  function getRecipeSourceLabel(recipe) {
    const platform = recipe.platform || (recipe.sourceUrl ? detectPlatformFromUrl(recipe.sourceUrl) : 'Homemade');
    return recipe.creator ? `${platform} · ${recipe.creator}` : platform;
  }

  // -------------------- DELIGHTFUL EFFECTS --------------------
  function spawnHeartBurst(originEl, count = 5) {
    const rect = originEl
      ? originEl.getBoundingClientRect()
      : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const glyphs = ['♡', '♥'];

    for (let i = 0; i < count; i += 1) {
      const el = document.createElement('span');
      el.className = 'burst-heart';
      el.textContent = glyphs[i % glyphs.length];
      el.style.left = `${cx}px`;
      el.style.top = `${cy}px`;
      el.style.color = i % 2 === 0 ? '#FF6B8B' : '#7CC2F7';
      const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
      const dist = 28 + Math.random() * 26;
      el.style.setProperty('--bx', `${Math.cos(angle) * dist}px`);
      el.style.setProperty('--by', `${Math.sin(angle) * dist - 14}px`);
      el.style.setProperty('--br', `${Math.round((Math.random() - 0.5) * 30)}deg`);
      dom.burstLayer.appendChild(el);
      setTimeout(() => el.remove(), 800);
    }
  }

  function bounceRibbon() {
    dom.bookmarkRibbon.classList.remove('is-bouncing');
    void dom.bookmarkRibbon.offsetWidth;
    dom.bookmarkRibbon.classList.add('is-bouncing');
  }

  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.hidden = true;
    }, 2600);
  }

  // -------------------- NAVIGATION --------------------
  function navigateTo(targetView, options = {}) {
    if (targetView === 'add' && !state.isOwnerMode) {
      openOwnerModal();
      return;
    }

    if (targetView === 'recipes' || targetView === 'favourites') {
      state.previousCollectionView = targetView;
    }

    state.view = targetView;

    // Update visible view panel (recipes & favourites share #view-recipes)
    Object.entries(dom.views).forEach(([key, section]) => {
      const shouldShow =
        key === targetView || (key === 'recipes' && targetView === 'favourites');
      section.classList.toggle('is-active', shouldShow);
    });

    // Update nav active tab
    dom.navLinks.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.nav === targetView);
    });

    if (targetView === 'home') {
      renderHomePeek();
    } else if (targetView === 'recipes' || targetView === 'favourites') {
      renderCategoryTabs();
      renderCollection();
    } else if (targetView === 'gallery') {
      renderPhotoWall();
    } else if (targetView === 'detail' && options.recipeId) {
      state.activePhotoIndex = 0;
      renderRecipeDetail(options.recipeId);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openRecipe(recipeId) {
    const found = state.recipes.find((r) => r.id === recipeId);
    if (!found) return;
    state.currentRecipeId = recipeId;
    navigateTo('detail', { recipeId });
  }

  function updateFavBadge() {
    dom.favCountPill.textContent = String(state.favourites.size);
  }

  // -------------------- SCRAPBOOK RENDERING --------------------
  function buildScrapCardMarkup(recipe, index) {
    const theme = TREATMENTS[index % TREATMENTS.length];
    const isFaved = state.favourites.has(recipe.id);

    const metaRowHtml = `
      <div class="scrap-meta-row">
        <div class="stamp-group">
          <span class="category-stamp" data-cat-hue="${escapeHtml(getCategoryHue(recipe.category))}">${escapeHtml(recipe.category)}</span>
          ${recipe.isVeg ? '<span class="veg-badge"><span class="veg-dot" aria-hidden="true"></span>Veg</span>' : ''}
        </div>
        <span class="prep-pill">${escapeHtml(recipe.prepTime)}</span>
      </div>
    `;

    const photoHtml = `
      <div class="scrap-photo-box">
        <img src="${escapeHtml(safeImageSrc(recipe.image))}" alt="${escapeHtml(recipe.title)}" loading="lazy" />
        <button
          type="button"
          class="scrap-fav-btn ${isFaved ? 'is-faved' : ''}"
          data-fav-toggle="${escapeHtml(recipe.id)}"
          aria-label="${isFaved ? 'Remove from favourites' : 'Save to favourites'}"
          aria-pressed="${isFaved}"
        >
          ${isFaved ? '♥' : '♡'}
        </button>
      </div>
    `;

    return `
      <article class="scrap-item ${theme}" data-recipe-id="${escapeHtml(recipe.id)}" tabindex="0" role="button" aria-label="Read recipe ${escapeHtml(recipe.title)}">
        ${photoHtml}
        ${metaRowHtml}
        <h2 class="scrap-title">${escapeHtml(recipe.title)}</h2>
        <p class="scrap-note">${escapeHtml(recipe.shortNote)}</p>
        <div class="scrap-footer-row">
          <span class="read-recipe-link">Read Recipe ♡</span>
          <span class="video-origin-chip">${escapeHtml(getRecipeSourceLabel(recipe))}</span>
        </div>
      </article>
    `;
  }

  function renderHomePeek() {
    const featuredIds = ['italian-pesto-pasta', 'indian-paneer-masala', 'baked-cinnamon-rolls'];
    const picked = featuredIds
      .map((id) => state.recipes.find((r) => r.id === id))
      .filter(Boolean);
    const peekRecipes = picked.length === 3 ? picked : state.recipes.slice(1, 4);
    dom.homePeekCollage.innerHTML = peekRecipes
      .map((recipe, idx) => buildScrapCardMarkup(recipe, idx + 1))
      .join('');
  }

  function renderCategoryTabs() {
    const isFavView = state.view === 'favourites';
    const basePool = isFavView
      ? state.recipes.filter((r) => state.favourites.has(r.id))
      : state.recipes;

    const counts = { 'All Pages': basePool.length };
    basePool.forEach((r) => {
      counts[r.category] = (counts[r.category] || 0) + 1;
    });

    const usedCategories = new Set(state.recipes.map((r) => r.category));
    const list = CATEGORIES.filter((c) => c === 'All Pages' || usedCategories.has(c));

    dom.categoryTabs.innerHTML = list
      .map(
        (cat) => `
        <button
          type="button"
          role="tab"
          class="cat-tab ${state.activeCategory === cat ? 'is-active' : ''}"
          aria-selected="${state.activeCategory === cat}"
          data-category="${escapeHtml(cat)}"
          data-cat-hue="${escapeHtml(getCategoryHue(cat))}"
        >
          ${escapeHtml(cat)} (${counts[cat] || 0})
        </button>
      `
      )
      .join('');
  }

  function renderCollection() {
    const isFavView = state.view === 'favourites';
    dom.collectionKicker.textContent = isFavView
      ? 'Tucked Under the Ribbon'
      : 'Aachal’s Kitchen Diary';
    dom.collectionTitle.textContent = isFavView
      ? 'Aachal’s Favourite Recipes ♡'
      : 'Aachal’s Recipe Scrapbook ♡';

    const query = state.searchQuery.trim().toLowerCase();

    const filtered = state.recipes.filter((recipe) => {
      if (isFavView && !state.favourites.has(recipe.id)) return false;
      if (state.activeCategory !== 'All Pages' && recipe.category !== state.activeCategory) {
        return false;
      }
      if (!query) return true;
      const haystack = [
        recipe.title,
        recipe.category,
        recipe.shortNote,
        recipe.story,
        ...(recipe.ingredients || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });

    if (filtered.length === 0) {
      dom.scrapbookCollage.innerHTML = '';
      dom.collectionEmpty.hidden = false;
      if (isFavView && state.favourites.size === 0) {
        dom.emptyTitle.textContent = 'No favourite recipes pinned yet!';
        dom.emptyDesc.textContent =
          'Tap the little heart on any Polaroid to save your sweetest go-to recipes right here.';
      } else {
        dom.emptyTitle.textContent = 'No matching pages found ♡';
        dom.emptyDesc.textContent = state.isOwnerMode
          ? 'Try clearing your search note, switching category tabs, or write a brand-new recipe!'
          : 'Try clearing your search note or switching category tabs.';
      }
      return;
    }

    dom.collectionEmpty.hidden = true;
    dom.scrapbookCollage.innerHTML = filtered
      .map((recipe, idx) => buildScrapCardMarkup(recipe, idx))
      .join('');
  }

  // -------------------- INDIVIDUAL RECIPE PAGE --------------------
  function getRecipePhotos(recipe) {
    const base = Array.isArray(recipe.images) && recipe.images.length
      ? recipe.images
      : recipe.image
        ? [recipe.image]
        : [];
    const extras = Array.isArray(state.extraPhotos[recipe.id]) ? state.extraPhotos[recipe.id] : [];
    return [...new Set([...base, ...extras])];
  }

  function renderRecipeDetail(recipeId) {
    const recipe = state.recipes.find((r) => r.id === recipeId);
    if (!recipe) return;

    const allPhotos = getRecipePhotos(recipe);
    const activeIdx = Math.min(state.activePhotoIndex || 0, Math.max(allPhotos.length - 1, 0));
    state.activePhotoIndex = activeIdx;
    const activePhoto = allPhotos[activeIdx] || recipe.image;

    dom.detailImage.src = safeImageSrc(activePhoto);
    dom.detailImage.alt = recipe.title;
    dom.detailPhotoNote.textContent = recipe.photoCaption || '~ made with love in my kitchen ~';

    if (allPhotos.length > 1) {
      dom.detailGalleryStrip.hidden = false;
      dom.detailGalleryStrip.innerHTML = allPhotos
        .map(
          (src, idx) => `
          <button type="button" class="thumb-tile ${idx === activeIdx ? 'is-selected' : ''}" data-detail-photo-idx="${idx}" aria-label="View photo ${idx + 1}">
            <img src="${escapeHtml(safeImageSrc(src))}" alt="${escapeHtml(recipe.title)} photo ${idx + 1}" />
          </button>
        `
        )
        .join('');
    } else {
      dom.detailGalleryStrip.hidden = true;
      dom.detailGalleryStrip.innerHTML = '';
    }

    dom.detailPrep.textContent = recipe.prepTime || '15 mins';
    dom.detailCook.textContent = recipe.cookTime || '—';
    dom.detailServings.textContent = recipe.servings || '2–4 servings';

    dom.detailStory.textContent = recipe.story || recipe.shortNote || '';
    dom.detailCategory.textContent = recipe.category;
    dom.detailCategory.dataset.catHue = getCategoryHue(recipe.category);
    dom.detailTitle.textContent = recipe.title;

    // Favourite button state
    const isFaved = state.favourites.has(recipe.id);
    dom.detailFavBtn.classList.toggle('is-faved', isFaved);
    dom.detailFavBtn.setAttribute('aria-pressed', String(isFaved));
    dom.detailFavBtn.querySelector('.fav-heart-icon').textContent = isFaved ? '♥' : '♡';
    dom.detailFavLabel.textContent = isFaved ? 'Favourited!' : 'Save to Favourites';

    // Show delete option only for user-created recipes
    dom.detailDeleteBtn.hidden = Boolean(recipe.isStarter);

    // Original video / recipe source card
    const cleanUrl = safeHttpUrl(recipe.sourceUrl);
    const ytId = extractYouTubeId(cleanUrl);
    const sourceLabel = getRecipeSourceLabel(recipe);

    if (cleanUrl) {
      dom.detailSourceWrap.innerHTML = `
        <div class="video-source-card">
          <div class="video-source-meta">
            <strong>Saved from ${escapeHtml(sourceLabel)}</strong>
            <span>Tap to jump straight back to the video you watched</span>
          </div>
          <div class="detail-top-actions">
            ${ytId ? `<button type="button" class="pill-btn pill-btn-sunny" data-toggle-detail-yt="${escapeHtml(ytId)}">Play Video ▶</button>` : ''}
            <a class="pill-btn pill-btn-coral" href="${escapeHtml(cleanUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none">Watch Original Video ↗</a>
          </div>
        </div>
        <div id="detail-yt-slot"></div>
      `;
    } else {
      dom.detailSourceWrap.innerHTML = `
        <div class="video-source-card">
          <div class="video-source-meta">
            <strong>Saved in ${escapeHtml(sourceLabel)}</strong>
            <span>Add a Reel or Shorts link anytime when saving a recipe</span>
          </div>
        </div>
      `;
    }

    // Ingredients checklist
    const checkedSet = new Set(state.checkedIngredients[recipe.id] || []);
    dom.detailIngredients.innerHTML = (recipe.ingredients || [])
      .map((item, idx) => {
        const checked = checkedSet.has(idx);
        return `
          <li class="ingredient-row ${checked ? 'is-checked' : ''}" data-ing-idx="${idx}" role="checkbox" aria-checked="${checked}" tabindex="0">
            <span class="ingredient-check-box" aria-hidden="true">${checked ? '✓' : ''}</span>
            <span class="ingredient-text">${escapeHtml(item)}</span>
          </li>
        `;
      })
      .join('');

    // Instructions
    dom.detailInstructions.innerHTML = (recipe.instructions || [])
      .map((step) => `<li class="instruction-step"><span>${escapeHtml(step)}</span></li>`)
      .join('');
  }

  function toggleIngredientCheck(recipeId, idx) {
    const list = new Set(state.checkedIngredients[recipeId] || []);
    if (list.has(idx)) {
      list.delete(idx);
    } else {
      list.add(idx);
    }
    state.checkedIngredients[recipeId] = [...list];
    saveCheckedIngredients();
    renderRecipeDetail(recipeId);
  }

  function toggleFavourite(recipeId, triggerEl) {
    if (state.favourites.has(recipeId)) {
      state.favourites.delete(recipeId);
      showToast('Tucked out of favourites');
    } else {
      state.favourites.add(recipeId);
      spawnHeartBurst(triggerEl, 7);
      bounceRibbon();
      showToast('Pinned to your favourites! ♡');
    }

    saveFavourites();
    updateFavBadge();

    if (state.view === 'detail' && state.currentRecipeId === recipeId) {
      renderRecipeDetail(recipeId);
    } else if (state.view === 'recipes' || state.view === 'favourites') {
      renderCategoryTabs();
      renderCollection();
    } else if (state.view === 'home') {
      renderHomePeek();
    }
  }

  // -------------------- SURPRISE ME --------------------
  function triggerSurpriseMe(triggerEl) {
    if (!state.recipes.length) return;
    let pool = state.recipes;
    if (state.view === 'detail' && state.recipes.length > 1) {
      pool = state.recipes.filter((r) => r.id !== state.currentRecipeId);
    }
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    runBakingLoader('whipping up a surprise...', 480, () => {
      spawnHeartBurst(triggerEl, 8);
      showToast(`Opening a surprise: ${chosen.title}`);
      openRecipe(chosen.id);
    });
  }

  function runBakingLoader(message, durationMs, onDone) {
    if (!dom.kitchenLoader) {
      if (onDone) onDone();
      return;
    }
    if (dom.loaderStatusText && message) {
      dom.loaderStatusText.textContent = message;
    }
    dom.kitchenLoader.classList.remove('is-hidden');
    setTimeout(() => {
      dom.kitchenLoader.classList.add('is-hidden');
      if (onDone) onDone();
    }, durationMs);
  }

  function runInitialLoader() {
    if (!dom.kitchenLoader) return;
    const phrases = [
      'preheating the oven...',
      'whisking butter & sugar...',
      'opening Aachal’s Recipe Book ♡',
    ];
    let idx = 0;
    const phraseTimer = setInterval(() => {
      idx += 1;
      if (idx < phrases.length && dom.loaderStatusText) {
        dom.loaderStatusText.textContent = phrases[idx];
      }
    }, 380);

    setTimeout(() => {
      clearInterval(phraseTimer);
      dom.kitchenLoader.classList.add('is-hidden');
    }, 1150);
  }

  // -------------------- ADD RECIPE & PHOTO UPLOAD --------------------
  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read image file.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Invalid image file.'));
        img.onload = () => {
          const maxDim = 760;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.78));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function renderUploadThumbs() {
    if (!state.uploadedPhotos.length) {
      dom.uploadThumbsStrip.hidden = true;
      dom.uploadThumbsStrip.innerHTML = '';
      if (!safeHttpUrl(dom.photoUrlInput.value)) {
        dom.photoPreviewImg.src = '';
        dom.photoPreviewImg.hidden = true;
        dom.photoPlaceholder.hidden = false;
      }
      return;
    }

    dom.photoPreviewImg.src = state.uploadedPhotos[0];
    dom.photoPreviewImg.hidden = false;
    dom.photoPlaceholder.hidden = true;

    dom.uploadThumbsStrip.hidden = false;
    dom.uploadThumbsStrip.innerHTML = state.uploadedPhotos
      .map(
        (src, idx) => `
        <div class="thumb-tile ${idx === 0 ? 'is-selected' : ''}" data-upload-cover-idx="${idx}" title="Click to set as cover photo">
          <img src="${escapeHtml(src)}" alt="Uploaded photo ${idx + 1}" />
          <button type="button" class="thumb-remove-btn" data-upload-remove-idx="${idx}" aria-label="Remove photo ${idx + 1}">✕</button>
        </div>
      `
      )
      .join('');
  }

  async function handlePhotosSelected(fileList) {
    const files = [...(fileList || [])].filter((f) => f && f.type.startsWith('image/'));
    if (!files.length) {
      showToast('Please choose image files (JPG, PNG, WebP)');
      return;
    }
    const added = [];
    for (const file of files.slice(0, 6)) {
      try {
        added.push(await compressImageFile(file));
      } catch (_) {
        // skip unreadable image
      }
    }
    if (!added.length) {
      showToast('Could not load selected photos — please try another!');
      return;
    }
    state.uploadedPhotos = [...state.uploadedPhotos, ...added].slice(0, 6);
    dom.photoUrlInput.value = '';
    renderUploadThumbs();
    showToast(`Added ${added.length} photo${added.length > 1 ? 's' : ''} ♡`);
  }

  function resetAddForm() {
    dom.addForm.reset();
    state.uploadedPhotos = [];
    renderUploadThumbs();
    dom.photoUrlInput.value = '';
    dom.previewTitleText.textContent = 'Your Recipe Title';
    dom.previewNoteText.textContent = 'your sweet little note ♡';
    dom.formErrorMsg.hidden = true;
  }

  // -------------------- PHOTO WALL & LIGHTBOX --------------------
  function populateWallRecipeSelect() {
    if (!dom.wallRecipeSelect) return;
    const currentVal = dom.wallRecipeSelect.value;
    dom.wallRecipeSelect.innerHTML =
      '<option value="">No recipe link (photo only)</option>' +
      state.recipes
        .map((r) => `<option value="${escapeHtml(r.id)}">${escapeHtml(r.title)}</option>`)
        .join('');
    if (currentVal && state.recipes.some((r) => r.id === currentVal)) {
      dom.wallRecipeSelect.value = currentVal;
    }
  }

  function renderPhotoWall() {
    populateWallRecipeSelect();
    dom.galleryFilterTabs.querySelectorAll('[data-gallery-filter]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.galleryFilter === state.galleryFilter);
    });

    const wallItems = state.wallPhotos.map((item) => {
      const linked = item.recipeId ? state.recipes.find((r) => r.id === item.recipeId) : null;
      return {
        id: item.id,
        src: item.src,
        caption: item.caption || (linked ? linked.title : 'made in Aachal’s kitchen ♡'),
        isWall: true,
        recipeId: linked ? linked.id : null,
      };
    });

    const recipeItems = [];
    state.recipes.forEach((r) => {
      getRecipePhotos(r).forEach((src, idx) => {
        recipeItems.push({
          id: `${r.id}-${idx}`,
          src,
          caption: r.title,
          isWall: false,
          recipeId: r.id,
        });
      });
    });

    let items = [];
    if (state.galleryFilter === 'wall') items = wallItems;
    else if (state.galleryFilter === 'recipes') items = recipeItems;
    else items = [...wallItems, ...recipeItems];

    if (items.length === 0) {
      dom.photoWallGrid.innerHTML = '';
      dom.galleryEmpty.hidden = false;
      return;
    }

    dom.galleryEmpty.hidden = true;
    dom.photoWallGrid.innerHTML = items
      .map((item, idx) => {
        const footerHtml = item.recipeId
          ? `<button type="button" class="wall-recipe-link-btn" data-open-recipe="${escapeHtml(item.recipeId)}">${escapeHtml(item.caption)} →</button>`
          : `<figcaption class="wall-polaroid-cap">${escapeHtml(item.caption)}</figcaption>`;
        return `
          <figure class="wall-polaroid" data-wall-idx="${idx}" tabindex="0" role="button" aria-label="View ${escapeHtml(item.caption)}">
            <img src="${escapeHtml(safeImageSrc(item.src))}" alt="${escapeHtml(item.caption)}" loading="lazy" />
            ${footerHtml}
          </figure>
        `;
      })
      .join('');

    state.renderedWallItems = items;
  }

  async function handleWallUpload(fileList) {
    const files = [...(fileList || [])].filter((f) => f && f.type.startsWith('image/'));
    if (!files.length) return;
    const caption = dom.wallCaptionInput.value.trim();
    const linkedRecipeId = dom.wallRecipeSelect ? dom.wallRecipeSelect.value : '';
    const linkedRecipe = linkedRecipeId
      ? state.recipes.find((r) => r.id === linkedRecipeId)
      : null;

    const newItems = [];
    for (const file of files.slice(0, 10)) {
      try {
        const src = await compressImageFile(file);
        newItems.push({
          id: `wall-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          src,
          caption:
            caption ||
            (linkedRecipe
              ? linkedRecipe.title
              : file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ')),
          recipeId: linkedRecipe ? linkedRecipe.id : null,
        });
      } catch (_) {
        // skip
      }
    }
    if (!newItems.length) return;

    state.wallPhotos = [...newItems, ...state.wallPhotos];
    try {
      saveWallPhotos();
    } catch (_) {
      state.wallPhotos = state.wallPhotos.slice(newItems.length);
      showToast('Browser photo storage is full — try removing old wall photos.');
      return;
    }
    dom.wallCaptionInput.value = '';
    if (dom.wallRecipeSelect) dom.wallRecipeSelect.value = '';
    dom.wallPhotoInput.value = '';
    spawnHeartBurst(dom.photoWallGrid, 7);
    showToast(`Added ${newItems.length} photo${newItems.length > 1 ? 's' : ''} to your Photo Wall ♡`);
    renderPhotoWall();
  }

  async function handleExtraRecipePhotos(fileList) {
    if (!state.currentRecipeId) return;
    const files = [...(fileList || [])].filter((f) => f && f.type.startsWith('image/'));
    if (!files.length) return;
    const added = [];
    for (const file of files.slice(0, 5)) {
      try {
        added.push(await compressImageFile(file));
      } catch (_) {
        // skip
      }
    }
    if (!added.length) return;

    const existing = state.extraPhotos[state.currentRecipeId] || [];
    state.extraPhotos[state.currentRecipeId] = [...existing, ...added];
    try {
      saveExtraPhotos();
    } catch (_) {
      state.extraPhotos[state.currentRecipeId] = existing;
      showToast('Browser photo storage is full — try smaller or fewer photos.');
      return;
    }
    const recipe = state.recipes.find((r) => r.id === state.currentRecipeId);
    const total = recipe ? getRecipePhotos(recipe).length : 1;
    state.activePhotoIndex = Math.max(total - added.length, 0);
    dom.detailExtraPhotoInput.value = '';
    showToast(`Added ${added.length} photo${added.length > 1 ? 's' : ''} to this recipe ♡`);
    renderRecipeDetail(state.currentRecipeId);
  }

  function openLightbox(item) {
    if (!item) return;
    state.lightboxItem = item;
    dom.lightboxImg.src = safeImageSrc(item.src);
    dom.lightboxImg.alt = item.caption;
    dom.lightboxCaption.textContent = item.caption;
    dom.lightboxOpenRecipe.hidden = !item.recipeId;
    dom.lightboxDeleteBtn.hidden = !item.isWall;
    dom.photoLightbox.hidden = false;
  }

  function closeLightbox() {
    dom.photoLightbox.hidden = true;
    state.lightboxItem = null;
  }

  function handleSaveRecipe(event) {
    event.preventDefault();
    dom.formErrorMsg.hidden = true;

    const title = dom.inputTitle.value.trim();
    const story = dom.inputStory.value.trim();
    const category = dom.inputCategory.value.trim() || 'Sweet Treats';
    const prepTime = dom.inputPrep.value.trim();
    const cookTime = dom.inputCook.value.trim() || '—';
    const servings = dom.inputServings.value.trim() || '2–4 servings';
    const ingredients = dom.inputIngredients.value
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
    const instructions = dom.inputInstructions.value
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
    const rawSourceUrl = dom.inputUrl.value.trim();
    const rawPhotoUrl = dom.photoUrlInput.value.trim();
    const platform = (dom.inputPlatform && dom.inputPlatform.value) || detectPlatformFromUrl(rawSourceUrl);
    const creator = (dom.inputCreator && dom.inputCreator.value.trim()) || '';

    if (!title || !story || !prepTime || ingredients.length === 0 || instructions.length === 0) {
      dom.formErrorMsg.textContent =
        'Please fill in the title, memory note, prep time, at least one ingredient, and one step ♡';
      dom.formErrorMsg.hidden = false;
      return;
    }

    if (rawSourceUrl && !safeHttpUrl(rawSourceUrl)) {
      dom.formErrorMsg.textContent = 'Please enter a valid http:// or https:// URL for the video/recipe link.';
      dom.formErrorMsg.hidden = false;
      return;
    }

    const ytId = extractYouTubeId(rawSourceUrl);
    const ytThumb = ytId ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` : '';
    const images = state.uploadedPhotos.length
      ? [...state.uploadedPhotos]
      : [safeHttpUrl(rawPhotoUrl) || ytThumb || DEFAULT_ILLUSTRATION];
    const imageSrc = images[0];

    const shortNote =
      story.length > 96 ? `${story.slice(0, 93).trim()}...` : story;

    const newRecipe = {
      id: `custom-${Date.now()}`,
      title,
      category,
      isVeg: category === 'Italian (All Veg)' || category === 'Indian Dishes',
      prepTime,
      cookTime,
      servings,
      image: imageSrc,
      images,
      shortNote,
      story,
      photoCaption: creator ? `saved from ${creator}` : 'taped from my kitchen ♡',
      ingredients,
      instructions,
      sourceUrl: safeHttpUrl(rawSourceUrl),
      platform,
      creator,
      isStarter: false,
    };

    state.recipes.unshift(newRecipe);
    try {
      saveUserRecipes();
    } catch (_) {
      state.recipes.shift();
      dom.formErrorMsg.textContent =
        'Your cookbook storage is full—try using a smaller photo or removing an old custom page.';
      dom.formErrorMsg.hidden = false;
      return;
    }

    const submitBtn = dom.addForm.querySelector('button[type="submit"]');
    runBakingLoader('baking your recipe page...', 520, () => {
      spawnHeartBurst(submitBtn, 9);
      bounceRibbon();
      showToast(`Saved “${title}” to your cookbook ♡`);
      resetAddForm();
      openRecipe(newRecipe.id);
    });
  }

  function handleDeleteCurrentRecipe() {
    const recipe = state.recipes.find((r) => r.id === state.currentRecipeId);
    if (!recipe || recipe.isStarter) return;

    state.recipes = state.recipes.filter((r) => r.id !== recipe.id);
    state.favourites.delete(recipe.id);
    delete state.checkedIngredients[recipe.id];
    delete state.extraPhotos[recipe.id];
    saveUserRecipes();
    saveFavourites();
    saveCheckedIngredients();
    saveExtraPhotos();
    updateFavBadge();
    showToast('Removed page from your cookbook');
    navigateTo(state.previousCollectionView || 'recipes');
  }

  // -------------------- EVENT BINDING --------------------
  function bindEvents() {
    // Global nav triggers
    document.addEventListener('click', (e) => {
      const favBtn = e.target.closest('[data-fav-toggle]');
      if (favBtn) {
        e.stopPropagation();
        toggleFavourite(favBtn.dataset.favToggle, favBtn);
        return;
      }

      const detailYtBtn = e.target.closest('[data-toggle-detail-yt]');
      if (detailYtBtn) {
        const slot = document.getElementById('detail-yt-slot');
        const ytId = detailYtBtn.dataset.toggleDetailYt;
        if (slot && ytId) {
          if (slot.innerHTML) {
            slot.innerHTML = '';
            detailYtBtn.textContent = 'Play Video ▶';
          } else {
            slot.innerHTML = `
              <div class="video-embed-frame">
                <iframe src="https://www.youtube.com/embed/${escapeHtml(ytId)}?rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="Recipe Video"></iframe>
              </div>
            `;
            detailYtBtn.textContent = 'Hide Video ✕';
          }
        }
        return;
      }

      const recipeCard = e.target.closest('[data-recipe-id]');
      if (recipeCard) {
        openRecipe(recipeCard.dataset.recipeId);
        return;
      }

      const miniRecipe = e.target.closest('[data-open-recipe]');
      if (miniRecipe) {
        openRecipe(miniRecipe.dataset.openRecipe);
        return;
      }

      const jumpCat = e.target.closest('[data-jump-category]');
      if (jumpCat) {
        state.activeCategory = jumpCat.dataset.jumpCategory;
        navigateTo('recipes');
        return;
      }

      const navBtn = e.target.closest('[data-nav]');
      if (navBtn) {
        e.preventDefault();
        if (navBtn.dataset.nav === 'recipes') {
          state.activeCategory = state.activeCategory || 'All Pages';
        }
        navigateTo(navBtn.dataset.nav);
      }
    });

    // Keyboard support for scrapbook cards
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('[data-recipe-id], [data-open-recipe], #hero-polaroid');
      if (card && !e.target.closest('button')) {
        e.preventDefault();
        const id = card.dataset.recipeId || card.dataset.openRecipe || 'strawberry-shortcake';
        openRecipe(id);
      }
      const ingRow = e.target.closest('.ingredient-row');
      if (ingRow && state.currentRecipeId) {
        e.preventDefault();
        toggleIngredientCheck(state.currentRecipeId, Number(ingRow.dataset.ingIdx));
        return;
      }
      const wallCard = e.target.closest('[data-wall-idx]');
      if (wallCard && state.renderedWallItems) {
        e.preventDefault();
        const item = state.renderedWallItems[Number(wallCard.dataset.wallIdx)];
        if (item) openLightbox(item);
      }
    });

    dom.openCookbookBtn.addEventListener('click', () => navigateTo('recipes'));
    dom.heroPolaroid.addEventListener('click', () => openRecipe('strawberry-shortcake'));

    dom.bookmarkRibbon.addEventListener('click', () => {
      bounceRibbon();
      navigateTo('favourites');
    });

    dom.surpriseBtn.addEventListener('click', () => triggerSurpriseMe(dom.surpriseBtn));
    dom.detailSurpriseBtn.addEventListener('click', () => triggerSurpriseMe(dom.detailSurpriseBtn));

    // Category tabs
    dom.categoryTabs.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-category]');
      if (!tab) return;
      state.activeCategory = tab.dataset.category;
      renderCategoryTabs();
      renderCollection();
    });

    // Search input
    dom.searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderCollection();
    });

    // Detail actions
    dom.backToCookbookBtn.addEventListener('click', () => {
      navigateTo(state.previousCollectionView || 'recipes');
    });

    dom.detailFavBtn.addEventListener('click', () => {
      if (state.currentRecipeId) {
        toggleFavourite(state.currentRecipeId, dom.detailFavBtn);
      }
    });

    dom.detailDeleteBtn.addEventListener('click', handleDeleteCurrentRecipe);

    // Auto-detect Reel / Video & thumbnail when pasting video link
    dom.inputUrl.addEventListener('input', () => {
      const val = dom.inputUrl.value.trim();
      if (!val) return;
      const detected = detectPlatformFromUrl(val);
      if (dom.inputPlatform && [...dom.inputPlatform.options].some((o) => o.value === detected)) {
        dom.inputPlatform.value = detected;
      }
      const ytId = extractYouTubeId(val);
      if (ytId && !state.uploadedPhotos.length && !dom.photoUrlInput.value.trim()) {
        dom.photoPreviewImg.src = `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
        dom.photoPreviewImg.hidden = false;
        dom.photoPlaceholder.hidden = true;
      }
    });

    // Detail multi-photo gallery strip & extra photo upload
    dom.detailGalleryStrip.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-detail-photo-idx]');
      if (!btn || !state.currentRecipeId) return;
      state.activePhotoIndex = Number(btn.dataset.detailPhotoIdx);
      renderRecipeDetail(state.currentRecipeId);
    });

    dom.detailExtraPhotoInput.addEventListener('change', (e) => {
      handleExtraRecipePhotos(e.target.files);
    });

    // Photo Wall controls & Lightbox
    dom.wallPhotoInput.addEventListener('change', (e) => {
      handleWallUpload(e.target.files);
    });

    dom.galleryFilterTabs.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-gallery-filter]');
      if (!tab) return;
      state.galleryFilter = tab.dataset.galleryFilter;
      renderPhotoWall();
    });

    dom.photoWallGrid.addEventListener('click', (e) => {
      if (e.target.closest('[data-open-recipe]')) return;
      const card = e.target.closest('[data-wall-idx]');
      if (!card || !state.renderedWallItems) return;
      const item = state.renderedWallItems[Number(card.dataset.wallIdx)];
      if (item) openLightbox(item);
    });

    dom.lightboxCloseBtn.addEventListener('click', closeLightbox);
    dom.photoLightbox.addEventListener('click', (e) => {
      if (e.target === dom.photoLightbox) closeLightbox();
    });

    dom.lightboxOpenRecipe.addEventListener('click', () => {
      if (state.lightboxItem && state.lightboxItem.recipeId) {
        const id = state.lightboxItem.recipeId;
        closeLightbox();
        openRecipe(id);
      }
    });

    dom.lightboxDeleteBtn.addEventListener('click', () => {
      if (!state.lightboxItem || !state.lightboxItem.isWall) return;
      state.wallPhotos = state.wallPhotos.filter((p) => p.id !== state.lightboxItem.id);
      saveWallPhotos();
      closeLightbox();
      showToast('Removed photo from wall');
      renderPhotoWall();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!dom.photoLightbox.hidden) closeLightbox();
        if (!dom.ownerModal.hidden) closeOwnerModal();
      }
    });

    // Owner login & live data export
    dom.ownerLoginBtn.addEventListener('click', () => {
      if (state.isOwnerMode) {
        setOwnerMode(false);
      } else {
        openOwnerModal();
      }
    });

    dom.ownerCancelBtn.addEventListener('click', closeOwnerModal);
    dom.ownerModal.addEventListener('click', (e) => {
      if (e.target === dom.ownerModal) closeOwnerModal();
    });

    dom.ownerPasscodeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (dom.ownerPasscodeInput.value.trim() === OWNER_PASSCODE) {
        closeOwnerModal();
        setOwnerMode(true);
      } else {
        dom.ownerErrorMsg.textContent = 'That kitchen key does not match — please try again.';
        dom.ownerErrorMsg.hidden = false;
      }
    });

    dom.exitOwnerBtn.addEventListener('click', () => setOwnerMode(false));
    dom.exportDataBtn.addEventListener('click', exportLiveCookbookData);

    // Multi-photo thumbnail selection & removal on Add Recipe
    dom.uploadThumbsStrip.addEventListener('click', (e) => {
      const rm = e.target.closest('[data-upload-remove-idx]');
      if (rm) {
        e.stopPropagation();
        const idx = Number(rm.dataset.uploadRemoveIdx);
        state.uploadedPhotos.splice(idx, 1);
        renderUploadThumbs();
        return;
      }
      const cover = e.target.closest('[data-upload-cover-idx]');
      if (cover) {
        const idx = Number(cover.dataset.uploadCoverIdx);
        if (idx > 0 && idx < state.uploadedPhotos.length) {
          const [picked] = state.uploadedPhotos.splice(idx, 1);
          state.uploadedPhotos.unshift(picked);
          renderUploadThumbs();
        }
      }
    });

    dom.detailIngredients.addEventListener('click', (e) => {
      const row = e.target.closest('.ingredient-row');
      if (!row || !state.currentRecipeId) return;
      toggleIngredientCheck(state.currentRecipeId, Number(row.dataset.ingIdx));
    });

    dom.resetChecksBtn.addEventListener('click', () => {
      if (!state.currentRecipeId) return;
      state.checkedIngredients[state.currentRecipeId] = [];
      saveCheckedIngredients();
      renderRecipeDetail(state.currentRecipeId);
    });

    // Add Recipe form & live Polaroid preview
    dom.inputTitle.addEventListener('input', () => {
      dom.previewTitleText.textContent = dom.inputTitle.value.trim() || 'Your Recipe Title';
    });

    dom.inputStory.addEventListener('input', () => {
      const val = dom.inputStory.value.trim();
      dom.previewNoteText.textContent = val
        ? val.length > 48
          ? `${val.slice(0, 45).trim()}...`
          : val
        : 'your sweet little note ♡';
    });

    dom.photoInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files.length) {
        handlePhotosSelected(e.target.files);
      }
    });

    dom.photoUrlInput.addEventListener('input', () => {
      const valid = safeHttpUrl(dom.photoUrlInput.value);
      if (valid) {
        state.uploadedPhotos = [];
        renderUploadThumbs();
        dom.photoPreviewImg.src = valid;
        dom.photoPreviewImg.hidden = false;
        dom.photoPlaceholder.hidden = true;
      } else if (!state.uploadedPhotos.length) {
        dom.photoPreviewImg.hidden = true;
        dom.photoPlaceholder.hidden = false;
      }
    });

    // Drag & drop photos onto Polaroid
    dom.photoDropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dom.photoDropzone.classList.add('is-dragover');
    });
    dom.photoDropzone.addEventListener('dragleave', () => {
      dom.photoDropzone.classList.remove('is-dragover');
    });
    dom.photoDropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dom.photoDropzone.classList.remove('is-dragover');
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
        handlePhotosSelected(e.dataTransfer.files);
      }
    });

    dom.addForm.addEventListener('submit', handleSaveRecipe);
  }

  // -------------------- INIT --------------------
  function init() {
    loadState();
    updateFavBadge();
    renderHomePeek();
    renderCategoryTabs();
    bindEvents();
    runInitialLoader();
  }

  init();
})();
