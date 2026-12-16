(() => {
  'use strict';

  const STORAGE_KEYS = {
    RECIPES: 'tlrb_user_recipes_v1',
    FAVS: 'tlrb_favourites_v1',
    CHECKS: 'tlrb_checked_ingredients_v1',
  };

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

  const STARTER_RECIPES = [
    {
      id: 'strawberry-shortcake',
      title: 'Strawberry Shortcake Cloud Cupcakes',
      category: 'Sweet Treats',
      prepTime: '25 mins',
      cookTime: '18 mins',
      servings: '12 cupcakes',
      image: 'images/strawberry-shortcake.jpg',
      shortNote: 'Fluffy vanilla sponge kissed with whipped cream clouds & glossy red berries.',
      story:
        'I baked these on a bright Sunday morning with the kitchen window wide open. Warm vanilla filled the whole house, and we ate the first two standing right by the counter before the icing even settled!',
      photoCaption: 'fresh out of the oven! ♡',
      ingredients: [
        '1 ½ cups all-purpose flour, sifted',
        '1 ½ tsp baking powder & a pinch of salt',
        '½ cup unsalted butter, softened at room temperature',
        '¾ cup caster sugar',
        '2 large eggs, room temperature',
        '1 tsp pure vanilla bean paste',
        '½ cup whole milk',
        '1 ½ cups cold heavy whipping cream + 2 tbsp powdered sugar',
        '1 pint fresh sweet strawberries, hulled and sliced',
      ],
      instructions: [
        'Preheat your oven to 175°C (350°F) and line a 12-cup muffin tin with pretty pastel paper liners.',
        'Beat the softened butter and caster sugar together until pale, fluffy, and cloud-like (about 3 minutes).',
        'Add the eggs one at a time along with the vanilla bean paste, scraping down the bowl gently.',
        'Alternate folding in the dry ingredients and whole milk until just combined—do not overmix.',
        'Spoon into liners and bake for 18 minutes until golden and springy. Cool completely on a wire rack.',
        'Whip the cold cream and powdered sugar to soft peaks, swirl generously on top, and crown with fresh strawberries!',
      ],
      sourceUrl: 'https://www.bbcgoodfood.com/recipes/strawberry-shortcake-cupcakes',
      isStarter: true,
    },
    {
      id: 'honey-butter-toast',
      title: 'Brown Butter Honey Brioche Toast',
      category: 'Brunch & Toast',
      prepTime: '8 mins',
      cookTime: '6 mins',
      servings: '2 thick slices',
      image: 'images/honey-butter-toast.jpg',
      shortNote: 'Crisp caramelized edges, melting salted butter, and warm wildflower honey.',
      story:
        'My favourite slow-morning ritual when all you want is ten quiet minutes with a warm plate, sunshine on the table, and a mug of tea.',
      photoCaption: 'golden morning toast',
      ingredients: [
        '2 extra-thick slices of soft brioche or milk bread',
        '2 tbsp salted butter, divided',
        '2 tbsp raw wildflower honey',
        'A handful of fresh blueberries',
        'Pinch of flaky sea salt',
        'Edible daisies or mint leaves (optional, for prettiness)',
      ],
      instructions: [
        'Warm a skillet over medium-low heat and melt 1 tablespoon of butter until it smells nutty and golden.',
        'Toast the thick brioche slices slowly for 2–3 minutes per side until deeply golden and crisp outside.',
        'Transfer to a warm plate and top immediately with a generous pat of salted butter so it melts into the crumb.',
        'Drizzle generously with wildflower honey, scatter blueberries and a tiny pinch of flaky sea salt, and serve warm.',
      ],
      sourceUrl: '',
      isStarter: true,
    },
    {
      id: 'strawberry-matcha',
      title: 'Iced Strawberry Matcha Latte',
      category: 'Cozy Drinks',
      prepTime: '10 mins',
      cookTime: '0 mins',
      servings: '1 tall glass',
      image: 'images/strawberry-matcha.jpg',
      shortNote: 'Pastel pink strawberry puree layered under creamy milk and velvety matcha.',
      story:
        'Whenever afternoon energy dips, making this layered drink feels like painting a tiny pastel postcard in a ribbed glass.',
      photoCaption: 'three dreamy layers ♡',
      ingredients: [
        '4 ripe strawberries, finely diced',
        '1 tbsp sugar or maple syrup',
        '1 tsp ceremonial-grade matcha powder',
        '2 tbsp warm water (about 75°C / 170°F)',
        '¾ cup cold oat milk or whole milk',
        'A generous handful of clear ice cubes',
      ],
      instructions: [
        'Muddle the diced strawberries with sugar in the bottom of your glass until juicy and jammy.',
        'Fill the glass with ice cubes, then pour the cold milk gently over the back of a spoon so the layers stay distinct.',
        'Sift the matcha into a small bowl, add warm water, and whisk briskly in a W-motion until frothy and smooth.',
        'Pour the emerald matcha slowly over the milk, watch the clouds swirl, and sip with a straw!',
      ],
      sourceUrl: '',
      isStarter: true,
    },
    {
      id: 'raspberry-tartlets',
      title: 'Vanilla Bean Raspberry Tartlets',
      category: 'Baked',
      isVeg: true,
      prepTime: '30 mins',
      cookTime: '15 mins',
      servings: '6 mini tartlets',
      image: 'images/raspberry-tartlets.jpg',
      shortNote: 'Crisp shortcrust shells filled with silky vanilla custard and jewel-red berries.',
      story:
        'Made these for a garden tea afternoon—everyone thought they came from a tiny Parisian patisserie, which made me smile all week.',
      photoCaption: 'dusted with snow sugar',
      ingredients: [
        '1 sheet all-butter shortcrust pastry, chilled',
        '1 cup whole milk',
        '1 vanilla bean pod (or 1 tsp vanilla bean paste)',
        '2 large egg yolks',
        '3 tbsp sugar',
        '1 ½ tbsp cornstarch',
        '1 tbsp unsalted butter',
        '1 ½ cups fresh raspberries & powdered sugar for dusting',
      ],
      instructions: [
        'Press rounds of chilled pastry into 6 mini tartlet tins, prick the bases with a fork, and bake at 180°C (350°F) for 14–15 minutes until golden.',
        'Simmer the milk and vanilla gently in a saucepan. Whisk egg yolks, sugar, and cornstarch together in a bowl.',
        'Slowly temper the hot milk into the yolks while whisking, then return to low heat until thick and glossy.',
        'Remove from heat, stir in butter, and chill the custard completely.',
        'Spoon custard into cooled shells, arrange raspberries tightly on top, and dust lightly with powdered sugar.',
      ],
      sourceUrl: '',
      isStarter: true,
    },
    {
      id: 'peach-galette',
      title: 'Rustic Rosemary Peach Galette',
      category: 'Baked',
      isVeg: true,
      prepTime: '25 mins',
      cookTime: '35 mins',
      servings: '6 slices',
      image: 'images/peach-galette.jpg',
      shortNote: 'Caramelized summer peaches wrapped in flaky, sugar-crusted pastry.',
      story:
        'No tart pan needed! Galettes are wonderfully forgiving—the messy folded pleats are what make them look so charming.',
      photoCaption: 'warm summer afternoons',
      ingredients: [
        '1 round homemade or store-bought pie crust, chilled',
        '3 ripe yellow peaches, thinly sliced',
        '2 tbsp brown sugar + 1 tbsp coarse turbinado sugar for the crust',
        '1 tbsp cornstarch',
        '½ tsp fresh lemon juice & a pinch of cinnamon',
        '2 tbsp milk or cream (for brushing) & fresh thyme or rosemary sprigs',
      ],
      instructions: [
        'Preheat oven to 195°C (385°F) and line a baking sheet with parchment paper.',
        'Toss sliced peaches with brown sugar, cornstarch, lemon juice, and cinnamon.',
        'Roll pastry into a 12-inch circle on parchment, pile peaches in the center leaving a 2-inch border, and pleat edges up and over.',
        'Brush the crust with cream, sprinkle coarse sugar, and scatter tiny thyme leaves.',
        'Bake 35 minutes until deeply golden and bubbling. Serve slightly warm with vanilla ice cream!',
      ],
      sourceUrl: '',
      isStarter: true,
    },
    {
      id: 'baked-cinnamon-rolls',
      title: 'Warm Vanilla Glazed Cinnamon Rolls',
      category: 'Baked',
      isVeg: true,
      prepTime: '30 mins',
      cookTime: '24 mins',
      servings: '9 swirls',
      image: 'images/baked-cinnamon-rolls.jpg',
      shortNote: 'Pillowy brown-sugar spirals baked golden and drizzled with vanilla glaze.',
      story:
        'The kind of cozy bake that wakes up the whole house with cinnamon and butter before anyone even reaches the kitchen.',
      photoCaption: 'warm swirled cinnamon rolls ♡',
      ingredients: [
        '2 ¾ cups all-purpose flour',
        '¾ cup warm whole milk + 2 ¼ tsp instant yeast',
        '¼ cup melted unsalted butter + ¼ cup sugar',
        'Filling: ⅓ cup softened butter, ½ cup brown sugar, 1 ½ tbsp cinnamon',
        'Glaze: ¾ cup powdered sugar, 2 tbsp milk, ½ tsp vanilla bean paste',
      ],
      instructions: [
        'Mix warm milk, yeast, sugar, melted butter, and flour into a soft, smooth dough and let rise for 1 hour.',
        'Roll into a rectangle, spread softened butter, and dust evenly with brown sugar and cinnamon.',
        'Roll tightly into a log, slice into 9 spirals, and tuck into a buttered parchment-lined dish to puff for 25 minutes.',
        'Bake at 180°C (350°F) for 22–24 minutes until lightly golden, then drizzle warm vanilla glaze over every swirl.',
      ],
      sourceUrl: '',
      isStarter: true,
    },
    {
      id: 'italian-pesto-pasta',
      title: 'Creamy Basil Pesto Penne (Veg)',
      category: 'Italian (All Veg)',
      isVeg: true,
      prepTime: '15 mins',
      cookTime: '12 mins',
      servings: '3 bowls',
      image: 'images/italian-pesto-pasta.jpg',
      shortNote: 'Silky garden basil pesto tossed with penne, sweet cherry tomatoes, and pine nuts.',
      story:
        'Fresh sweet basil, toasted pine nuts, and blistered tomatoes make this 100% vegetarian pasta taste like sunny Italian afternoons.',
      photoCaption: 'fresh garden basil & cherry tomatoes',
      ingredients: [
        '250g penne rigate pasta',
        '2 cups packed fresh sweet basil leaves',
        '3 tbsp toasted pine nuts + 2 cloves garlic',
        '⅓ cup extra-virgin olive oil + ⅓ cup vegetarian parmesan',
        '1 cup sweet cherry tomatoes, halved',
        '2 tbsp cream or pasta cooking water + black pepper',
      ],
      instructions: [
        'Boil penne in generously salted water until al dente, saving ½ cup of starchy pasta water before draining.',
        'Blend fresh basil, garlic, toasted pine nuts, vegetarian parmesan, and olive oil into a bright emerald pesto.',
        'Sauté cherry tomatoes in a drizzle of olive oil for 3 minutes until glossy and lightly blistered.',
        'Toss warm penne off the heat with pesto, a splash of pasta water, and cream until silky; finish with extra pine nuts and basil.',
      ],
      sourceUrl: '',
      isStarter: true,
    },
    {
      id: 'italian-margherita-pizza',
      title: 'Margherita Flatbread Pizza (Veg)',
      category: 'Italian (All Veg)',
      isVeg: true,
      prepTime: '20 mins',
      cookTime: '12 mins',
      servings: '2 flatbreads',
      image: 'images/italian-margherita-pizza.jpg',
      shortNote: 'Crisp bubbly crust, bright San Marzano tomatoes, creamy mozzarella, and basil.',
      story:
        'Friday pizza nights feel extra special when you stretch the dough by hand and tear fresh basil leaves right out of the oven.',
      photoCaption: 'bubbly crust & fresh basil',
      ingredients: [
        '1 ball homemade or fresh pizza dough',
        '½ cup crushed San Marzano tomatoes + pinch of sea salt & oregano',
        '150g fresh mozzarella pearls or slices',
        'Handful of fresh sweet basil leaves',
        '1 tbsp extra-virgin olive oil',
      ],
      instructions: [
        'Preheat your oven as hot as it goes (230°C / 450°F) with a baking tray or stone inside.',
        'Stretch the dough gently on parchment paper into a rustic oval flatbread.',
        'Spread crushed tomatoes thinly, dot with mozzarella, and drizzle lightly with olive oil.',
        'Bake 10–12 minutes until blistered and golden, then scatter fresh basil leaves right before slicing.',
      ],
      sourceUrl: '',
      isStarter: true,
    },
    {
      id: 'tomato-focaccia',
      title: 'Blistered Cherry Tomato Focaccia (Veg)',
      category: 'Italian (All Veg)',
      isVeg: true,
      prepTime: '25 mins',
      cookTime: '25 mins',
      servings: '8 squares',
      image: 'images/tomato-focaccia.jpg',
      shortNote: 'Pillowy olive-oil crumb dimpled with sweet roasted tomatoes and fresh basil.',
      story:
        'Dimpling focaccia dough with your fingertips is honestly the best stress relief in the kitchen—and it smells like an Italian bakery.',
      photoCaption: 'olive oil & flaky sea salt',
      ingredients: [
        '3 ½ cups bread flour',
        '1 ½ cups lukewarm water',
        '2 tsp instant yeast & 1 tsp honey',
        '2 tsp fine sea salt + flaky salt for topping',
        '4 tbsp extra-virgin olive oil, divided',
        '1 cup cherry tomatoes, halved',
        'Fresh basil leaves',
      ],
      instructions: [
        'Whisk lukewarm water, yeast, and honey; stir in flour, salt, and 2 tbsp olive oil to form a soft shaggy dough.',
        'Let rise covered for 1 ½ hours until puffy, then stretch gently into an oiled baking pan and rest 30 minutes more.',
        'Drizzle generously with olive oil and press deep dimples across the surface with oiled fingertips.',
        'Nestle cherry tomatoes and basil into the dimples, sprinkle flaky sea salt, and bake at 215°C (420°F) for 22–25 minutes until crisp and golden.',
      ],
      sourceUrl: '',
      isStarter: true,
    },
    {
      id: 'indian-paneer-masala',
      title: 'Creamy Paneer Butter Masala',
      category: 'Indian Dishes',
      isVeg: true,
      prepTime: '20 mins',
      cookTime: '25 mins',
      servings: '4 servings',
      image: 'images/indian-paneer-masala.jpg',
      shortNote: 'Velvety spiced tomato-cashew gravy with soft paneer cubes & warm garlic naan.',
      story:
        'My comfort-food champion! Simmering sweet tomatoes with butter, cardamom, and kasuri methi makes the whole kitchen smell magical.',
      photoCaption: 'warm buttered naan & rich gravy',
      ingredients: [
        '250g fresh paneer, cut into soft cubes',
        '4 ripe red tomatoes, roughly chopped + 10 raw cashews',
        '2 tbsp salted butter + 1 tbsp oil',
        '1 tsp ginger-garlic paste & 2 green cardamom pods',
        '1 tsp Kashmiri red chilli powder + ½ tsp garam masala',
        '1 tsp crushed kasuri methi (dried fenugreek leaves)',
        '2 tbsp fresh cream + chopped cilantro & warm garlic naan',
      ],
      instructions: [
        'Sauté tomatoes, cashews, cardamom, and ginger-garlic paste in 1 tbsp butter for 8 minutes until soft; cool slightly and blend silky smooth.',
        'Melt remaining butter in the pan, stir in Kashmiri chilli powder on low heat, and pour in the strained tomato puree.',
        'Simmer 8–10 minutes until rich and glossy, then season with salt, garam masala, and crushed kasuri methi.',
        'Fold in paneer cubes gently for 3 minutes, swirl with cream, scatter fresh cilantro, and serve with warm garlic naan!',
      ],
      sourceUrl: '',
      isStarter: true,
    },
    {
      id: 'indian-samosas',
      title: 'Crispy Golden Veg Samosas',
      category: 'Indian Dishes',
      isVeg: true,
      prepTime: '35 mins',
      cookTime: '20 mins',
      servings: '10 samosas',
      image: 'images/indian-samosas.jpg',
      shortNote: 'Flaky ajwain pastry pockets stuffed with spiced potatoes, peas & fresh mint dip.',
      story:
        'Rainy evenings practically demand hot crispy samosas dipped into bright green mint-coriander chutney and a cup of chai!',
      photoCaption: 'crispy & golden with mint chutney',
      ingredients: [
        '2 cups all-purpose flour + ½ tsp ajwain (carom seeds) + 4 tbsp ghee or oil',
        '3 medium potatoes, boiled and coarsely mashed',
        '½ cup sweet green peas',
        '1 tsp cumin seeds + 1 tsp crushed coriander seeds + ½ tsp amchur (dry mango powder)',
        '1 green chilli, finely chopped & fresh coriander leaves',
        'Mint-coriander & tamarind chutneys for serving',
      ],
      instructions: [
        'Rub ghee into flour, salt, and ajwain until crumbly, then knead with cold water into a firm dough; rest 20 minutes.',
        'Temper cumin and coriander seeds in a little oil, then toss in peas, mashed potatoes, green chilli, amchur, and fresh coriander.',
        'Roll dough ovals, cut in half, shape into cones, fill generously with spiced potato mix, and seal edges with water.',
        'Fry slowly on medium-low heat until crisp, blistered, and golden brown; serve hot with mint and tamarind chutneys.',
      ],
      sourceUrl: '',
      isStarter: true,
    },
    {
      id: 'indian-masala-dosa',
      title: 'Golden Crispy Masala Dosa',
      category: 'Indian Dishes',
      isVeg: true,
      prepTime: '15 mins',
      cookTime: '15 mins',
      servings: '4 dosas',
      image: 'images/indian-masala-dosa.jpg',
      shortNote: 'Lacy crisp fermented crepes wrapped around turmeric potato masala & coconut chutney.',
      story:
        'Hearing that sizzle as batter swirls across a hot tawa—paired with fresh coconut chutney tempered with mustard seeds and curry leaves—is pure joy.',
      photoCaption: 'coconut chutney & warm sambar',
      ingredients: [
        '2 cups fermented rice-lentil dosa batter',
        '3 boiled potatoes, lightly mashed',
        '1 onion thinly sliced + ½ tsp mustard seeds + 8 curry leaves',
        '½ tsp turmeric powder + 1 green chilli + 1 tbsp oil or ghee',
        'For chutney: ½ cup fresh grated coconut, 2 tbsp roasted chana dal, green chilli, curry leaf tadka',
      ],
      instructions: [
        'Pop mustard seeds and curry leaves in oil, sauté sliced onions and green chilli, then fold in turmeric and mashed potatoes for the masala filling.',
        'Blend coconut, roasted chana dal, green chilli, and salt smooth, and top with a sizzling mustard-curry leaf tempering.',
        'Spread a ladle of dosa batter in thin spirals onto a hot tawa, drizzle ghee around the edges, and cook until crisp and golden.',
        'Spoon warm potato masala in the center, roll neatly, and serve right away with coconut chutney and sambar.',
      ],
      sourceUrl: '',
      isStarter: true,
    },
  ];

  // -------------------- STATE --------------------
  const state = {
    view: 'home',
    previousCollectionView: 'recipes',
    activeCategory: 'All Pages',
    searchQuery: '',
    currentRecipeId: null,
    shortsFilter: 'All',
    shortsList: [],
    shortsIndex: 0,
    drawerRecipeId: null,
    recipes: [],
    favourites: new Set(),
    checkedIngredients: {},
    uploadedPhotoDataUrl: '',
  };

  // -------------------- DOM REFERENCES --------------------
  const dom = {
    views: {
      home: document.getElementById('view-home'),
      recipes: document.getElementById('view-recipes'),
      shorts: document.getElementById('view-shorts'),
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
    detailWatchShortBtn: document.getElementById('detail-watch-short-btn'),
    detailImage: document.getElementById('detail-image'),
    detailPhotoNote: document.getElementById('detail-photo-note'),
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
    shortsFeed: document.getElementById('shorts-feed'),
    shortsFilterPills: document.getElementById('shorts-filter-pills'),
    shortsCounter: document.getElementById('shorts-counter'),
    shortsPrevBtn: document.getElementById('shorts-prev-btn'),
    shortsNextBtn: document.getElementById('shorts-next-btn'),
    shortsDrawer: document.getElementById('shorts-recipe-drawer'),
    drawerCat: document.getElementById('drawer-cat'),
    drawerTitle: document.getElementById('drawer-title'),
    drawerNote: document.getElementById('drawer-note'),
    drawerIngredients: document.getElementById('drawer-ingredients'),
    drawerSteps: document.getElementById('drawer-steps'),
    closeDrawerBtn: document.getElementById('close-drawer-btn'),
    drawerOpenFullBtn: document.getElementById('drawer-open-full-btn'),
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

    state.recipes = [...userRecipes, ...STARTER_RECIPES];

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
    } else if (targetView === 'shorts') {
      renderShortsFeed(options.focusRecipeId);
    } else if (targetView === 'detail' && options.recipeId) {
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
        dom.emptyDesc.textContent =
          'Try clearing your search note, switching category tabs, or write a brand-new recipe!';
      }
      return;
    }

    dom.collectionEmpty.hidden = true;
    dom.scrapbookCollage.innerHTML = filtered
      .map((recipe, idx) => buildScrapCardMarkup(recipe, idx))
      .join('');
  }

  // -------------------- INDIVIDUAL RECIPE PAGE --------------------
  function renderRecipeDetail(recipeId) {
    const recipe = state.recipes.find((r) => r.id === recipeId);
    if (!recipe) return;

    dom.detailImage.src = safeImageSrc(recipe.image);
    dom.detailImage.alt = recipe.title;
    dom.detailPhotoNote.textContent = recipe.photoCaption || '~ made with love in my kitchen ~';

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
    } else if (state.view === 'shorts') {
      renderShortsFeed(recipeId);
    } else if (state.view === 'home') {
      renderHomePeek();
    }
  }

  // -------------------- SHORTS / REELS PLAYER --------------------
  function getShortsPool() {
    if (state.shortsFilter === 'Favourites') {
      return state.recipes.filter((r) => state.favourites.has(r.id));
    }
    if (state.shortsFilter !== 'All') {
      return state.recipes.filter((r) => r.category === state.shortsFilter);
    }
    return state.recipes;
  }

  function updateShortsFilterPills() {
    dom.shortsFilterPills.querySelectorAll('[data-shorts-filter]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.shortsFilter === state.shortsFilter);
    });
  }

  function updateShortsCounter() {
    const total = state.shortsList.length;
    if (!total) {
      dom.shortsCounter.textContent = '0 / 0';
      return;
    }
    const idx = Math.min(Math.max(state.shortsIndex, 0), total - 1);
    dom.shortsCounter.textContent = `${idx + 1} / ${total}`;
  }

  function scrollToShortIndex(idx) {
    const total = state.shortsList.length;
    if (!total) return;
    const clamped = Math.min(Math.max(idx, 0), total - 1);
    state.shortsIndex = clamped;
    const h = dom.shortsFeed.clientHeight || 560;
    dom.shortsFeed.scrollTo({ top: clamped * h, behavior: 'smooth' });
    updateShortsCounter();
  }

  function openShortsDrawer(recipeId) {
    const recipe = state.recipes.find((r) => r.id === recipeId);
    if (!recipe) return;
    state.drawerRecipeId = recipeId;
    dom.drawerCat.textContent = recipe.category;
    dom.drawerCat.dataset.catHue = getCategoryHue(recipe.category);
    dom.drawerTitle.textContent = recipe.title;
    dom.drawerNote.textContent = recipe.story || recipe.shortNote || '';
    dom.drawerIngredients.innerHTML = (recipe.ingredients || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');
    dom.drawerSteps.innerHTML = (recipe.instructions || [])
      .map((step) => `<li>${escapeHtml(step)}</li>`)
      .join('');
    dom.shortsDrawer.hidden = false;
  }

  function closeShortsDrawer() {
    dom.shortsDrawer.hidden = true;
    state.drawerRecipeId = null;
  }

  function renderShortsFeed(focusRecipeId) {
    closeShortsDrawer();
    updateShortsFilterPills();
    state.shortsList = getShortsPool();

    if (state.shortsList.length === 0) {
      state.shortsIndex = 0;
      updateShortsCounter();
      dom.shortsFeed.innerHTML = `
        <div class="short-slide" style="display:flex;align-items:center;justify-content:center;padding:28px;text-align:center;background:#EAF5FF;color:#2D201B;">
          <div>
            <h2 style="font-family:var(--font-display);margin:0 0 8px;">No Shorts in this filter yet</h2>
            <p style="margin:0 0 16px;font-size:0.9rem;">Switch filters above or save a recipe from an Insta Reel or YouTube Short!</p>
            <button type="button" class="pill-btn pill-btn-coral" data-nav="add">+ Save Reel</button>
          </div>
        </div>
      `;
      return;
    }

    dom.shortsFeed.innerHTML = state.shortsList
      .map((recipe) => {
        const isFaved = state.favourites.has(recipe.id);
        const cleanUrl = safeHttpUrl(recipe.sourceUrl);
        const ytId = extractYouTubeId(cleanUrl);
        const sourceLabel = getRecipeSourceLabel(recipe);

        return `
          <article class="short-slide" data-short-id="${escapeHtml(recipe.id)}">
            <img class="short-media-img" src="${escapeHtml(safeImageSrc(recipe.image))}" alt="${escapeHtml(recipe.title)}" />
            <div class="short-scrim" aria-hidden="true"></div>

            <div class="short-top-overlay">
              <span class="short-creator-badge">${escapeHtml(sourceLabel)}</span>
              <span class="category-stamp" data-cat-hue="${escapeHtml(getCategoryHue(recipe.category))}">${escapeHtml(recipe.category)}</span>
            </div>

            <div class="short-actions-rail">
              <button type="button" class="rail-btn ${isFaved ? 'is-faved' : ''}" data-fav-toggle="${escapeHtml(recipe.id)}" aria-label="Save to favourites">
                <span class="rail-icon-circle">${isFaved ? '♥' : '♡'}</span>
                <span>${isFaved ? 'Saved' : 'Save'}</span>
              </button>
              <button type="button" class="rail-btn" data-open-drawer="${escapeHtml(recipe.id)}" aria-label="Open recipe ingredients and steps">
                <span class="rail-icon-circle">📖</span>
                <span>Recipe</span>
              </button>
              ${
                ytId
                  ? `<button type="button" class="rail-btn" data-play-short-yt="${escapeHtml(ytId)}" aria-label="Play YouTube Short">
                       <span class="rail-icon-circle">▶</span>
                       <span>Play</span>
                     </button>`
                  : cleanUrl
                    ? `<a class="rail-btn" href="${escapeHtml(cleanUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none" aria-label="Open original video">
                         <span class="rail-icon-circle">↗</span>
                         <span>Video</span>
                       </a>`
                    : ''
              }
            </div>

            <div class="short-bottom-overlay">
              <h2 class="short-title">${escapeHtml(recipe.title)}</h2>
              <p class="short-note">${escapeHtml(recipe.shortNote)}</p>
              <div class="short-bottom-pills">
                <button type="button" class="short-pill-action short-pill-recipe" data-open-drawer="${escapeHtml(recipe.id)}">
                  Ingredients &amp; Steps
                </button>
                ${
                  cleanUrl
                    ? `<a class="short-pill-action short-pill-video" href="${escapeHtml(cleanUrl)}" target="_blank" rel="noopener noreferrer">Open Video ↗</a>`
                    : `<button type="button" class="short-pill-action short-pill-video" data-recipe-id="${escapeHtml(recipe.id)}">Full Page →</button>`
                }
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    let startIndex = 0;
    if (focusRecipeId) {
      const foundIdx = state.shortsList.findIndex((r) => r.id === focusRecipeId);
      if (foundIdx >= 0) startIndex = foundIdx;
    }
    state.shortsIndex = startIndex;
    requestAnimationFrame(() => {
      const h = dom.shortsFeed.clientHeight || 560;
      dom.shortsFeed.scrollTop = startIndex * h;
      updateShortsCounter();
    });
  }

  // -------------------- SURPRISE ME --------------------
  function triggerSurpriseMe(triggerEl) {
    if (!state.recipes.length) return;
    let pool = state.recipes;
    if (state.view === 'detail' && state.recipes.length > 1) {
      pool = state.recipes.filter((r) => r.id !== state.currentRecipeId);
    }
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    spawnHeartBurst(triggerEl, 8);
    showToast(`Opening a surprise: ${chosen.title}`);
    openRecipe(chosen.id);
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
          const maxDim = 920;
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
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function handlePhotoSelected(file) {
    if (!file || !file.type.startsWith('image/')) {
      showToast('Please choose an image file (JPG, PNG, WebP)');
      return;
    }
    try {
      const dataUrl = await compressImageFile(file);
      state.uploadedPhotoDataUrl = dataUrl;
      dom.photoPreviewImg.src = dataUrl;
      dom.photoPreviewImg.hidden = false;
      dom.photoPlaceholder.hidden = true;
      dom.photoUrlInput.value = '';
    } catch (_) {
      showToast('Could not load that photo — please try another!');
    }
  }

  function resetAddForm() {
    dom.addForm.reset();
    state.uploadedPhotoDataUrl = '';
    dom.photoPreviewImg.src = '';
    dom.photoPreviewImg.hidden = true;
    dom.photoPlaceholder.hidden = false;
    dom.photoUrlInput.value = '';
    dom.previewTitleText.textContent = 'Your Recipe Title';
    dom.previewNoteText.textContent = 'your sweet little note ♡';
    dom.formErrorMsg.hidden = true;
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
    const imageSrc =
      state.uploadedPhotoDataUrl || safeHttpUrl(rawPhotoUrl) || ytThumb || DEFAULT_ILLUSTRATION;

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
    spawnHeartBurst(submitBtn, 9);
    bounceRibbon();
    showToast(`Saved “${title}” to your cookbook ♡`);
    resetAddForm();
    openRecipe(newRecipe.id);
  }

  function handleDeleteCurrentRecipe() {
    const recipe = state.recipes.find((r) => r.id === state.currentRecipeId);
    if (!recipe || recipe.isStarter) return;

    state.recipes = state.recipes.filter((r) => r.id !== recipe.id);
    state.favourites.delete(recipe.id);
    delete state.checkedIngredients[recipe.id];
    saveUserRecipes();
    saveFavourites();
    saveCheckedIngredients();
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

      const drawerBtn = e.target.closest('[data-open-drawer]');
      if (drawerBtn) {
        e.stopPropagation();
        openShortsDrawer(drawerBtn.dataset.openDrawer);
        return;
      }

      const playShortBtn = e.target.closest('[data-play-short-yt]');
      if (playShortBtn) {
        e.stopPropagation();
        const slide = playShortBtn.closest('.short-slide');
        const ytId = playShortBtn.dataset.playShortYt;
        if (slide && ytId) {
          const existing = slide.querySelector('.short-iframe-wrap');
          if (existing) existing.remove();
          const wrap = document.createElement('div');
          wrap.className = 'short-iframe-wrap';
          wrap.innerHTML = `
            <button type="button" class="short-close-video-btn">✕ Close Video</button>
            <iframe src="https://www.youtube.com/embed/${escapeHtml(ytId)}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="Recipe Short Video"></iframe>
          `;
          wrap.querySelector('.short-close-video-btn').addEventListener('click', () => wrap.remove());
          slide.appendChild(wrap);
        }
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

    dom.detailWatchShortBtn.addEventListener('click', () => {
      state.shortsFilter = 'All';
      navigateTo('shorts', { focusRecipeId: state.currentRecipeId });
    });

    // Shorts feed controls
    dom.shortsFilterPills.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-shorts-filter]');
      if (!btn) return;
      state.shortsFilter = btn.dataset.shortsFilter;
      renderShortsFeed();
    });

    dom.shortsPrevBtn.addEventListener('click', () => scrollToShortIndex(state.shortsIndex - 1));
    dom.shortsNextBtn.addEventListener('click', () => scrollToShortIndex(state.shortsIndex + 1));

    dom.shortsFeed.addEventListener('scroll', () => {
      const h = dom.shortsFeed.clientHeight || 560;
      const newIdx = Math.round(dom.shortsFeed.scrollTop / h);
      if (newIdx !== state.shortsIndex) {
        state.shortsIndex = newIdx;
        updateShortsCounter();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (state.view !== 'shorts') return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        scrollToShortIndex(state.shortsIndex + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        scrollToShortIndex(state.shortsIndex - 1);
      } else if (e.key === 'Escape') {
        closeShortsDrawer();
      }
    });

    dom.closeDrawerBtn.addEventListener('click', closeShortsDrawer);
    dom.drawerOpenFullBtn.addEventListener('click', () => {
      if (state.drawerRecipeId) {
        const id = state.drawerRecipeId;
        closeShortsDrawer();
        openRecipe(id);
      }
    });

    // Auto-detect Reel / YouTube Short & thumbnail when pasting video link
    dom.inputUrl.addEventListener('input', () => {
      const val = dom.inputUrl.value.trim();
      if (!val) return;
      const detected = detectPlatformFromUrl(val);
      if (dom.inputPlatform && [...dom.inputPlatform.options].some((o) => o.value === detected)) {
        dom.inputPlatform.value = detected;
      }
      const ytId = extractYouTubeId(val);
      if (ytId && !state.uploadedPhotoDataUrl && !dom.photoUrlInput.value.trim()) {
        dom.photoPreviewImg.src = `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
        dom.photoPreviewImg.hidden = false;
        dom.photoPlaceholder.hidden = true;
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
      const file = e.target.files && e.target.files[0];
      if (file) handlePhotoSelected(file);
    });

    dom.photoUrlInput.addEventListener('input', () => {
      const valid = safeHttpUrl(dom.photoUrlInput.value);
      if (valid) {
        state.uploadedPhotoDataUrl = '';
        dom.photoPreviewImg.src = valid;
        dom.photoPreviewImg.hidden = false;
        dom.photoPlaceholder.hidden = true;
      } else if (!state.uploadedPhotoDataUrl) {
        dom.photoPreviewImg.hidden = true;
        dom.photoPlaceholder.hidden = false;
      }
    });

    // Drag & drop photo onto Polaroid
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
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handlePhotoSelected(file);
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
  }

  init();
})();
