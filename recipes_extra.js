const EXTRA_RECIPES = [
  // ═══ 1. NORTH INDIAN & PARATHA SPECIALS (25) ═══
  {
    name: "Gobhi Paratha", sub: "Spiced Cauliflower Flatbread",
    tag: "Crispy whole wheat flatbread stuffed with spiced grated cauliflower — winter morning classic! 🥦",
    e: "🫓", base: 2, time: "25 min", diff: "Easy", tags: ["veg", "budget"],
    cal: 310, protein: 8, carbs: 46, fat: 11,
    subs: { "Whole wheat flour (atta)": "Multigrain atta", "Desi ghee": "Butter or oil" },
    ings: [
      { n: "Whole wheat flour (atta)", a: 1.5, u: "cups" }, { n: "Cauliflower (finely grated)", a: 1.5, u: "cups" },
      { n: "Green chillies (chopped)", a: 2, u: "", spice: true }, { n: "Ginger (grated)", a: 1, u: "tsp" },
      { n: "Ajwain (carom seeds)", a: 0.5, u: "tsp" }, { n: "Red chilli powder", a: 0.5, u: "tsp", spice: true },
      { n: "Amchur (dry mango powder)", a: 0.5, u: "tsp" }, { n: "Desi ghee", a: 2, u: "tbsp" },
      { n: "Salt", a: 0, u: "", f: "taste" }, { n: "Fresh coriander", a: 2, u: "tbsp", f: "garnish" }
    ],
    steps: [
      { t: "Knead soft dough", s: "Mix atta with a pinch of salt and water to knead a smooth, pliable dough. Rest 15 min.", time: 15 },
      { t: "Prepare gobhi stuffing", s: "Squeeze excess moisture from grated cauliflower. Mix with ginger, chillies, ajwain, chilli powder, amchur, coriander, and salt." },
      { t: "Stuff & roll", s: "Divide dough into balls, flatten, place 2 tbsp stuffing in the center, seal edges, and roll gently into a 7-inch disc." },
      { t: "Roast on tawa", s: "Cook on hot tawa, flipping and brushing with desi ghee until golden brown spots appear on both sides.", time: 4 }
    ],
    notes: "Add salt to the gobhi stuffing right before rolling so it doesn't release water! Serve with curd and pickle."
  },
  {
    name: "Paneer Paratha", sub: "Cottage Cheese Stuffed Bread",
    tag: "Rich, protein-packed paratha stuffed with crumbled paneer, herbs & mild spices! 🧀",
    e: "🫓", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "protein"],
    cal: 360, protein: 15, carbs: 42, fat: 15,
    subs: { "Paneer (crumbled)": "Tofu for vegan version" },
    ings: [
      { n: "Whole wheat flour (atta)", a: 1.5, u: "cups" }, { n: "Paneer (crumbled)", a: 150, u: "g" },
      { n: "Onion (finely chopped)", a: 1, u: "small" }, { n: "Green chillies", a: 1, u: "", spice: true },
      { n: "Cumin powder", a: 0.5, u: "tsp" }, { n: "Garam masala", a: 0.25, u: "tsp" },
      { n: "Desi ghee", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }, { n: "Fresh coriander", a: 2, u: "tbsp", f: "garnish" }
    ],
    steps: [
      { t: "Make dough", s: "Knead whole wheat flour with water into a soft dough and rest 10 min.", time: 10 },
      { t: "Mix paneer filling", s: "Combine crumbled paneer, finely chopped onion, chillies, cumin powder, garam masala, coriander, and salt." },
      { t: "Stuff & roll", s: "Stuff the paneer mix into dough balls and roll gently without tearing." },
      { t: "Cook with ghee", s: "Roast on a hot tawa with desi ghee until crisp and golden on both sides.", time: 4 }
    ],
    notes: "Great post-workout desi breakfast! Pairs wonderfully with mint chutney and chilled dahi."
  },
  {
    name: "Mooli Paratha", sub: "Radish Stuffed Flatbread",
    tag: "Flavorful Punjabi winter paratha with spiced grated radish and ajwain! 🌿",
    e: "🫓", base: 2, time: 25, diff: "Easy", tags: ["veg", "budget"],
    cal: 290, protein: 7, carbs: 45, fat: 9,
    subs: { "White radish (mooli)": "Turnip (shalgam)" },
    ings: [
      { n: "Whole wheat flour (atta)", a: 1.5, u: "cups" }, { n: "White radish (mooli, grated)", a: 1.5, u: "cups" },
      { n: "Green chillies", a: 2, u: "", spice: true }, { n: "Ajwain", a: 0.5, u: "tsp" },
      { n: "Turmeric", a: 0.25, u: "tsp" }, { n: "Oil or ghee", a: 2, u: "tbsp" },
      { n: "Salt", a: 0, u: "", f: "taste" }, { n: "Mooli leaves (chopped)", a: 2, u: "tbsp", f: "garnish" }
    ],
    steps: [
      { t: "Drain mooli", s: "Sprinkle salt on grated mooli, rest 5 min, then squeeze out all water firmly.", time: 5 },
      { t: "Season & knead", s: "Mix squeezed mooli with ajwain, chillies, turmeric, and chopped mooli leaves. Knead soft atta dough." },
      { t: "Roll & roast", s: "Stuff, roll gently, and roast on hot tawa with ghee/oil until crisp.", time: 5 }
    ],
    notes: "Use the squeezed mooli water to knead the dough — zero waste and extra flavour!"
  },
  {
    name: "Methi Paratha", sub: "Fenugreek Leaf Flatbread",
    tag: "Aromatic, healthy flatbread kneaded with fresh fenugreek leaves and spices! 🌱",
    e: "🫓", base: 2, time: "20 min", diff: "Super Easy", tags: ["veg", "budget"],
    cal: 270, protein: 8, carbs: 41, fat: 8,
    subs: { "Fresh methi leaves": "2 tbsp Kasuri methi" },
    ings: [
      { n: "Whole wheat flour (atta)", a: 1.5, u: "cups" }, { n: "Fresh methi leaves (chopped)", a: 1, u: "cup" },
      { n: "Besan (gram flour)", a: 2, u: "tbsp" }, { n: "Turmeric", a: 0.25, u: "tsp" },
      { n: "Red chilli powder", a: 0.5, u: "tsp", spice: true }, { n: "Curd (dahi)", a: 2, u: "tbsp" },
      { n: "Oil or ghee", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Mix ingredients", s: "Combine atta, besan, chopped methi, curd, turmeric, chilli powder, and salt." },
      { t: "Knead dough", s: "Add water little by little to form a smooth, non-sticky dough." },
      { t: "Roll & cook", s: "Roll into thin circles and cook on hot tawa with oil or ghee until golden.", time: 5 }
    ],
    notes: "Stays soft for hours — ideal for tiffin or travel!"
  },
  {
    name: "Onion Paratha", sub: "Pyaz Ka Paratha",
    tag: "Crunchy, sweet-spicy caramelized onion stuffed paratha — quick pantry favorite! 🧅",
    e: "🫓", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "budget"],
    cal: 300, protein: 7, carbs: 45, fat: 10,
    subs: { "Amchur": "Chaat masala" },
    ings: [
      { n: "Whole wheat flour", a: 1.5, u: "cups" }, { n: "Onions (thinly sliced)", a: 2, u: "medium" },
      { n: "Green chillies", a: 2, u: "", spice: true }, { n: "Red chilli powder", a: 0.5, u: "tsp", spice: true },
      { n: "Amchur", a: 0.5, u: "tsp" }, { n: "Ghee", a: 2, u: "tbsp" },
      { n: "Salt", a: 0, u: "", f: "taste" }, { n: "Coriander leaves", a: 2, u: "tbsp", f: "garnish" }
    ],
    steps: [
      { t: "Prepare dough", s: "Knead soft wheat dough and set aside for 10 min.", time: 10 },
      { t: "Season onions", s: "Mix sliced onions with chillies, red chilli powder, amchur, coriander, and salt." },
      { t: "Stuff & roast", s: "Stuff into dough, roll carefully, and cook on hot tawa with ghee until crisp.", time: 5 }
    ],
    notes: "Top with a dollop of white butter (makkhan) while piping hot!"
  },
  {
    name: "Mix Veg Paratha", sub: "Loaded Garden Paratha",
    tag: "Wholesome paratha packed with carrot, peas, potato & paneer — kid-friendly and filling! 🥕",
    e: "🫓", base: 3, time: "25 min", diff: "Easy", tags: ["veg", "protein"],
    cal: 330, protein: 10, carbs: 48, fat: 11,
    subs: { "Boiled potato": "Mashed sweet potato" },
    ings: [
      { n: "Whole wheat flour", a: 2, u: "cups" }, { n: "Boiled potato (mashed)", a: 1, u: "medium" },
      { n: "Carrot (finely grated)", a: 0.5, u: "cup" }, { n: "Green peas (boiled & mashed)", a: 0.5, u: "cup" },
      { n: "Paneer (crumbled)", a: 50, u: "g" }, { n: "Garam masala", a: 0.5, u: "tsp" },
      { n: "Green chilli", a: 1, u: "", spice: true }, { n: "Ghee", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Mix veggies", s: "Combine mashed potato, grated carrot, mashed peas, paneer, garam masala, chilli, and salt." },
      { t: "Knead & stuff", s: "Knead soft wheat dough, divide into balls, and stuff generously with the veggie mix." },
      { t: "Cook until golden", s: "Roll and roast on a hot tawa with ghee until crisp on both sides.", time: 6 }
    ],
    notes: "A great way to sneak veggies into breakfast!"
  },
  {
    name: "Cheesy Corn Paratha", sub: "Sweet Corn & Mozzarella Flatbread",
    tag: "Fusion paratha with juicy sweet corn, melted cheese & Italian-desi herbs! 🌽",
    e: "🧀", base: 2, time: "20 min", diff: "Easy", tags: ["veg"],
    cal: 380, protein: 13, carbs: 44, fat: 17,
    subs: { "Mozzarella cheese": "Processed cheese cubes" },
    ings: [
      { n: "Whole wheat flour", a: 1.5, u: "cups" }, { n: "Boiled sweet corn (crushed)", a: 0.75, u: "cup" },
      { n: "Mozzarella cheese (grated)", a: 0.75, u: "cup" }, { n: "Chilli flakes", a: 0.5, u: "tsp", spice: true },
      { n: "Oregano", a: 0.5, u: "tsp" }, { n: "Butter", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Prepare filling", s: "Mix crushed boiled corn, grated cheese, oregano, chilli flakes, and a pinch of salt." },
      { t: "Stuff & seal", s: "Place filling inside rolled wheat dough, seal tightly so cheese doesn't leak, and roll gently." },
      { t: "Toast in butter", s: "Cook on medium heat with butter until golden and cheese melts inside.", time: 5 }
    ],
    notes: "Serve immediately so you get that epic cheese pull!"
  },
  {
    name: "Dal Paratha", sub: "Leftover Dal Flatbread",
    tag: "Zero-waste protein paratha made by kneading leftover cooked dal right into atta! 🍲",
    e: "🫓", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "protein", "quick", "budget"],
    cal: 260, protein: 10, carbs: 42, fat: 6,
    subs: { "Leftover cooked dal": "Boiled mashed moong or masoor dal" },
    ings: [
      { n: "Whole wheat flour", a: 1.5, u: "cups" }, { n: "Leftover cooked dal", a: 1, u: "cup" },
      { n: "Onion (finely chopped)", a: 1, u: "small" }, { n: "Cumin seeds", a: 0.5, u: "tsp" },
      { n: "Red chilli powder", a: 0.5, u: "tsp", spice: true }, { n: "Ghee or oil", a: 1.5, u: "tbsp" },
      { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Knead with dal", s: "Mix atta, leftover dal, chopped onion, cumin, chilli powder, and salt. Knead without adding much water." },
      { t: "Roll & roast", s: "Roll into discs and cook on hot tawa with ghee until golden spots appear.", time: 5 }
    ],
    notes: "Works with any dal — toor, moong, or masoor!"
  },
  {
    name: "Bedmi Poori & Aloo", sub: "Mathura Style Crispy Poori",
    tag: "Spiced urad dal pooris served with tangy, hing-flavored potato curry — festive weekend treat! 🍛",
    e: "🥟", base: 3, time: "35 min", diff: "Medium", tags: ["veg"],
    cal: 450, protein: 11, carbs: 62, fat: 18,
    subs: { "Urad dal flour": "Soaked & ground urad dal" },
    ings: [
      { n: "Whole wheat flour", a: 1.5, u: "cups" }, { n: "Sooji (semolina)", a: 0.25, u: "cup" },
      { n: "Urad dal (soaked & ground)", a: 0.5, u: "cup" }, { n: "Fennel seeds (saunf)", a: 1, u: "tsp" },
      { n: "Boiled potatoes", a: 3, u: "medium" }, { n: "Tomatoes (chopped)", a: 2, u: "medium" },
      { n: "Hing (asafoetida)", a: 0.25, u: "tsp" }, { n: "Oil (for frying)", a: 1, u: "cup" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Make aloo sabzi", s: "Temper oil with hing and cumin, add tomatoes and spices, then add mashed boiled potatoes and water. Simmer 8 min.", time: 8 },
      { t: "Knead stiff dough", s: "Mix atta, sooji, ground urad dal, fennel, and salt into a stiff dough." },
      { t: "Fry pooris", s: "Roll small discs and deep fry in hot oil until puffed and crisp golden.", time: 6 }
    ],
    notes: "Adding sooji keeps the pooris crisp for much longer!"
  },
  {
    name: "Chole Bhature", sub: "Delhi's Iconic Sunday Breakfast",
    tag: "Fluffy fermented bhature paired with rich, spicy pindi chole — pure indulgence! 🤤",
    e: "🍛", base: 3, time: "45 min", diff: "Medium", tags: ["veg", "protein"],
    cal: 540, protein: 16, carbs: 72, fat: 21,
    subs: { "Maida": "Half maida, half whole wheat" },
    ings: [
      { n: "Boiled chickpeas (kabuli chana)", a: 2, u: "cups" }, { n: "Maida (all-purpose flour)", a: 2, u: "cups" },
      { n: "Curd (dahi)", a: 0.25, u: "cup" }, { n: "Onions (chopped)", a: 2, u: "medium" },
      { n: "Tomatoes (pureed)", a: 2, u: "medium" }, { n: "Chole masala", a: 2, u: "tbsp" },
      { n: "Red chilli powder", a: 1, u: "tsp", spice: true }, { n: "Oil (for frying)", a: 1.5, u: "cups" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Knead bhatura dough", s: "Mix maida, curd, pinch of baking soda, salt, and water. Knead soft and rest 30 min.", time: 30 },
      { t: "Cook chole", s: "Sauté onions, add tomato puree and chole masala. Add boiled chickpeas and simmer 12 min.", time: 12 },
      { t: "Fry bhature", s: "Roll oval discs and fry in smoking hot oil until puffed like balloons!", time: 5 }
    ],
    notes: "Serve with pickled onions, green chilli, and a glass of sweet lassi!"
  },
  {
    name: "Kulcha & Chana", sub: "Amritsari Street Classic",
    tag: "Soft, buttery tawa kulcha served with tangy, spiced white chickpeas! 🫓",
    e: "🫓", base: 2, time: "30 min", diff: "Medium", tags: ["veg", "protein"],
    cal: 420, protein: 14, carbs: 64, fat: 12,
    subs: { "Maida": "Atta for healthier kulcha" },
    ings: [
      { n: "Maida", a: 1.5, u: "cups" }, { n: "Curd", a: 3, u: "tbsp" },
      { n: "Baking powder", a: 0.5, u: "tsp" }, { n: "Boiled white chana", a: 1.5, u: "cups" },
      { n: "Onion & tomato (chopped)", a: 1, u: "cup" }, { n: "Chaat masala", a: 1, u: "tsp" },
      { n: "Butter", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Prep kulcha dough", s: "Mix maida, curd, baking powder, salt, and water. Rest 20 min.", time: 20 },
      { t: "Toss tangy chana", s: "Simmer boiled chana with onion, tomato, chaat masala, and lemon juice for 5 min.", time: 5 },
      { t: "Cook kulchas", s: "Roll thick discs, sprinkle sesame/coriander, and cook on covered tawa with butter.", time: 5 }
    ],
    notes: "Sprinkle nigella seeds (kalonji) on the kulcha for authentic dhaba flavour!"
  },
  {
    name: "Makki ki Roti & Sarson", sub: "Cornmeal Flatbread & Mustard Greens",
    tag: "Rustic Punjabi cornmeal roti paired with creamy mustard greens and white butter! 🌽",
    e: "🥬", base: 2, time: "40 min", diff: "Medium", tags: ["veg"],
    cal: 370, protein: 10, carbs: 50, fat: 15,
    subs: { "Sarson greens": "Spinach (palak) + bathua" },
    ings: [
      { n: "Makki ka atta (cornmeal)", a: 1.5, u: "cups" }, { n: "Sarson leaves (chopped)", a: 2, u: "cups" },
      { n: "Palak leaves (chopped)", a: 1, u: "cup" }, { n: "Ginger & garlic", a: 1, u: "tbsp" },
      { n: "Green chillies", a: 2, u: "", spice: true }, { n: "Butter or ghee", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Cook saag", s: "Boil sarson, palak, ginger, garlic, and chillies until soft. Blend coarsely and temper with butter.", time: 20 },
      { t: "Knead makki dough", s: "Use warm water to knead makki ka atta into a soft dough." },
      { t: "Pat & roast roti", s: "Pat between palms or parchment paper into a disc and roast on tawa with ghee.", time: 6 }
    ],
    notes: "Warm water is the secret to makki dough that doesn't crack!"
  },
  {
    name: "Missi Roti", sub: "Spiced Besan-Wheat Flatbread",
    tag: "Nutty, protein-rich Rajasthani/Punjabi roti made with besan, atta, and ajwain! 🌾",
    e: "🫓", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "protein", "quick", "budget"],
    cal: 250, protein: 10, carbs: 36, fat: 7,
    subs: { "Kasuri methi": "Fresh coriander" },
    ings: [
      { n: "Besan (gram flour)", a: 0.75, u: "cup" }, { n: "Whole wheat flour", a: 0.75, u: "cup" },
      { n: "Onion (finely chopped)", a: 1, u: "small" }, { n: "Kasuri methi", a: 1, u: "tbsp" },
      { n: "Ajwain", a: 0.5, u: "tsp" }, { n: "Turmeric", a: 0.25, u: "tsp" },
      { n: "Ghee", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Knead dough", s: "Combine besan, atta, onion, kasuri methi, ajwain, turmeric, and salt. Knead with water." },
      { t: "Roast on tawa", s: "Roll into medium-thick rotis and cook on tawa with ghee until crisp.", time: 5 }
    ],
    notes: "Amazing with plain dahi and mango pickle!"
  },
  {
    name: "Lachha Paratha", sub: "Flaky Layered Flatbread",
    tag: "Multi-layered, crispy flaky paratha brushed with ghee and ajwain! 🥐",
    e: "🥐", base: 2, time: "25 min", diff: "Medium", tags: ["veg"],
    cal: 340, protein: 7, carbs: 46, fat: 14,
    subs: { "Whole wheat flour": "Maida for restaurant style" },
    ings: [
      { n: "Whole wheat flour", a: 1.5, u: "cups" }, { n: "Desi ghee", a: 3, u: "tbsp" },
      { n: "Ajwain or cumin", a: 0.5, u: "tsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Knead & rest", s: "Knead soft wheat dough and rest 15 min.", time: 15 },
      { t: "Pleat layers", s: "Roll thin, brush with ghee, dust with flour, fold into fan pleats, coil into a spiral, and re-roll." },
      { t: "Crisp on tawa", s: "Cook on medium heat with ghee, gently pressing to separate the flaky layers.", time: 5 }
    ],
    notes: "Crush the hot paratha gently between your palms after cooking to open up all layers!"
  },
  {
    name: "Egg Paratha", sub: "Anda Paratha Roll",
    tag: "Crispy tawa paratha coated with spiced beaten egg — high-protein street breakfast! 🍳",
    e: "🍳", base: 2, time: "15 min", diff: "Easy", tags: ["protein", "quick", "budget"],
    cal: 350, protein: 16, carbs: 36, fat: 15,
    subs: { "Oil": "Butter" },
    ings: [
      { n: "Whole wheat flour", a: 1, u: "cup" }, { n: "Eggs", a: 2, u: "" },
      { n: "Onion (finely chopped)", a: 1, u: "small" }, { n: "Green chilli", a: 1, u: "", spice: true },
      { n: "Oil", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Cook paratha base", s: "Knead dough, roll 2 rotis, and half-cook them on a hot tawa." },
      { t: "Pour egg", s: "Beat eggs with onion, chilli, and salt. Pour half onto the tawa and place the paratha on top." },
      { t: "Flip & crisp", s: "Flip once egg sets, drizzle oil, and cook until golden. Roll up and serve!", time: 4 }
    ],
    notes: "Add a squirt of tomato ketchup and chaat masala before rolling!"
  },
  {
    name: "Keema Paratha", sub: "Spiced Mince Stuffed Paratha",
    tag: "Hearty, protein-rich paratha stuffed with spiced soya or chicken keema! 🍖",
    e: "🫓", base: 2, time: "30 min", diff: "Medium", tags: ["protein"],
    cal: 410, protein: 24, carbs: 42, fat: 16,
    subs: { "Minced chicken/mutton": "Soya granules keema for veg" },
    ings: [
      { n: "Whole wheat flour", a: 1.5, u: "cups" }, { n: "Cooked dry keema (chicken/soya)", a: 1, u: "cup" },
      { n: "Onion (chopped)", a: 1, u: "small" }, { n: "Garam masala", a: 0.5, u: "tsp" },
      { n: "Green chilli", a: 1, u: "", spice: true }, { n: "Ghee", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Cool keema filling", s: "Ensure cooked keema is completely dry and cooled; mix with chopped onion and garam masala." },
      { t: "Stuff & roll", s: "Stuff into soft wheat dough balls and roll gently." },
      { t: "Roast", s: "Cook on hot tawa with ghee until crisp and golden.", time: 5 }
    ],
    notes: "Make sure the keema has no gravy so the paratha doesn't tear!"
  },
  {
    name: "Bathua Paratha", sub: "Winter Greens Flatbread",
    tag: "Iron-rich winter paratha kneaded with tender bathua (lamb's quarters) greens! 🌿",
    e: "🌿", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "budget"],
    cal: 265, protein: 8, carbs: 41, fat: 8,
    subs: { "Bathua leaves": "Spinach (palak)" },
    ings: [
      { n: "Whole wheat flour", a: 1.5, u: "cups" }, { n: "Bathua leaves (blanched & chopped)", a: 1, u: "cup" },
      { n: "Green chilli", a: 1, u: "", spice: true }, { n: "Ajwain", a: 0.5, u: "tsp" },
      { n: "Ghee", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Blanch bathua", s: "Boil bathua leaves for 2 min, drain, and chop or puree.", time: 2 },
      { t: "Knead & cook", s: "Knead with atta, ajwain, chilli, and salt. Roll and roast with ghee.", time: 5 }
    ],
    notes: "Serve with bathua raita for a double dose of winter goodness!"
  },
  {
    name: "Palak Poori", sub: "Vibrant Green Spinach Poori",
    tag: "Puffed, bright-green spinach pooris that kids and adults both love! 💚",
    e: "🟢", base: 3, time: "25 min", diff: "Easy", tags: ["veg"],
    cal: 340, protein: 8, carbs: 44, fat: 15,
    subs: { "Spinach puree": "Beetroot puree for pink poori" },
    ings: [
      { n: "Whole wheat flour", a: 2, u: "cups" }, { n: "Spinach (blanched & pureed)", a: 1, u: "cup" },
      { n: "Ginger-chilli paste", a: 1, u: "tsp", spice: true }, { n: "Ajwain", a: 0.5, u: "tsp" },
      { n: "Oil (for frying)", a: 1, u: "cup" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Knead green dough", s: "Mix atta, spinach puree, ginger-chilli paste, ajwain, and salt into a stiff dough." },
      { t: "Deep fry", s: "Roll small circles and fry in hot oil until puffed and crisp.", time: 6 }
    ],
    notes: "Pairs wonderfully with jeera aloo or dahi!"
  },
  {
    name: "Ajwain Paratha", sub: "Carom Seed Triangle Paratha",
    tag: "Simple, comforting 5-ingredient flaky triangle paratha — great for digestion! 🫖",
    e: "🔺", base: 2, time: "12 min", diff: "Super Easy", tags: ["veg", "quick", "budget"],
    cal: 260, protein: 6, carbs: 40, fat: 9,
    subs: { "Ghee": "Oil or butter" },
    ings: [
      { n: "Whole wheat flour", a: 1.5, u: "cups" }, { n: "Ajwain (carom seeds)", a: 1, u: "tsp" },
      { n: "Ghee", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Knead dough", s: "Knead atta with salt, ajwain, and water." },
      { t: "Fold triangle", s: "Roll circle, brush ghee, fold in half, brush ghee, fold into a triangle, and roll." },
      { t: "Roast", s: "Cook on tawa with ghee until golden brown.", time: 4 }
    ],
    notes: "Best enjoyed hot with a cup of adrak chai!"
  },
  {
    name: "Stuffed Capsicum Paratha", sub: "Shimla Mirch & Potato Flatbread",
    tag: "Zesty paratha filled with crunchy bell pepper, potato & pav bhaji spices! 🫑",
    e: "🫑", base: 2, time: "25 min", diff: "Easy", tags: ["veg"],
    cal: 315, protein: 8, carbs: 48, fat: 10,
    subs: { "Pav bhaji masala": "Garam masala" },
    ings: [
      { n: "Whole wheat flour", a: 1.5, u: "cups" }, { n: "Capsicum (finely chopped)", a: 0.75, u: "cup" },
      { n: "Boiled potato (mashed)", a: 1, u: "medium" }, { n: "Pav bhaji masala", a: 1, u: "tsp" },
      { n: "Ghee", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Sauté stuffing", s: "Lightly sauté chopped capsicum 2 min so it loses raw crunch, mix with mashed potato, masala, and salt.", time: 2 },
      { t: "Stuff & cook", s: "Stuff into wheat dough, roll gently, and roast with ghee.", time: 5 }
    ],
    notes: "Sautéing capsicum first prevents tearing the paratha!"
  },
  {
    name: "Shakarkandi Paratha", sub: "Spiced Sweet Potato Flatbread",
    tag: "Naturally sweet and spicy paratha stuffed with roasted sweet potato and chaat masala! 🍠",
    e: "🍠", base: 2, time: "25 min", diff: "Easy", tags: ["veg", "sweet"],
    cal: 320, protein: 7, carbs: 54, fat: 9,
    subs: { "Sweet potato": "Regular boiled potato" },
    ings: [
      { n: "Whole wheat flour", a: 1.5, u: "cups" }, { n: "Boiled sweet potato (mashed)", a: 1, u: "cup" },
      { n: "Chaat masala", a: 1, u: "tsp" }, { n: "Red chilli powder", a: 0.5, u: "tsp", spice: true },
      { n: "Ghee", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Prep filling", s: "Mash boiled sweet potato with chaat masala, chilli powder, and salt." },
      { t: "Stuff & roast", s: "Stuff into dough balls, roll, and roast on hot tawa with ghee.", time: 5 }
    ],
    notes: "Rich in fiber and vitamin A — kids love the sweet-tangy taste!"
  },
  {
    name: "Sattu Paratha", sub: "Bihar's Roasted Gram Flour Paratha",
    tag: "Iconic Bihari protein paratha stuffed with tangy roasted chana sattu, garlic & mustard oil! 💪",
    e: "🫓", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "protein", "budget"],
    cal: 340, protein: 14, carbs: 46, fat: 11,
    subs: { "Mustard oil": "Pickle masala oil (achari tel)" },
    ings: [
      { n: "Whole wheat flour", a: 1.5, u: "cups" }, { n: "Sattu (roasted gram flour)", a: 0.75, u: "cup" },
      { n: "Onion & garlic (finely chopped)", a: 3, u: "tbsp" }, { n: "Lemon juice", a: 1, u: "tbsp" },
      { n: "Mustard oil", a: 1, u: "tbsp" }, { n: "Ajwain", a: 0.5, u: "tsp" },
      { n: "Ghee", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Make sattu masala", s: "Mix sattu, onion, garlic, lemon juice, mustard oil, ajwain, salt, and 1 tbsp water so it's crumbly." },
      { t: "Stuff & roast", s: "Stuff into wheat dough, roll gently, and roast with ghee until crisp.", time: 5 }
    ],
    notes: "Add a spoonful of mango pickle masala to the sattu stuffing for authentic Bihari magic!"
  },
  {
    name: "Besan Masala Roti", sub: "Spicy Gram Flour Skillet Bread",
    tag: "Quick, gluten-light spiced besan roti cooked right on the tawa! 🌾",
    e: "🫓", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "protein", "quick", "budget"],
    cal: 240, protein: 11, carbs: 32, fat: 7,
    subs: { "Besan": "Moong dal flour" },
    ings: [
      { n: "Besan", a: 1, u: "cup" }, { n: "Atta", a: 0.5, u: "cup" },
      { n: "Onion (chopped)", a: 1, u: "small" }, { n: "Green chilli", a: 1, u: "", spice: true },
      { n: "Cumin seeds", a: 0.5, u: "tsp" }, { n: "Oil", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Knead dough", s: "Mix all dry ingredients with onion, chilli, and water to form a soft dough." },
      { t: "Cook on tawa", s: "Roll and roast with oil until golden spots appear.", time: 4 }
    ],
    notes: "Great high-protein alternative to regular wheat roti!"
  },
  {
    name: "Tandoori Roti & Dal Tadka", sub: "Tawa Tandoori Combo",
    tag: "Smoky tawa-cooked tandoori roti paired with comforting yellow dal tadka! 🍲",
    e: "🍲", base: 2, time: "30 min", diff: "Medium", tags: ["veg", "protein"],
    cal: 390, protein: 15, carbs: 60, fat: 10,
    subs: { "Toor dal": "Moong dal" },
    ings: [
      { n: "Whole wheat flour", a: 1.5, u: "cups" }, { n: "Toor dal (cooked)", a: 1.5, u: "cups" },
      { n: "Garlic & cumin", a: 1, u: "tbsp" }, { n: "Red chilli", a: 2, u: "", spice: true },
      { n: "Ghee", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Temper dal", s: "Heat ghee, splutter cumin, garlic, and red chillies. Pour over hot cooked dal.", time: 5 },
      { t: "Make tawa tandoori roti", s: "Roll thick roti, wet one side with water, stick onto hot iron tawa, then invert tawa over flame to char.", time: 6 }
    ],
    notes: "Use an iron tawa (not non-stick) so the roti sticks when inverted!"
  },
  {
    name: "Bhature Chana", sub: "Quick Instant Bhatura",
    tag: "No-yeast instant bhatura with Eno/soda served with spicy black chana! 🍛",
    e: "🍛", base: 2, time: "25 min", diff: "Easy", tags: ["veg", "protein"],
    cal: 480, protein: 15, carbs: 68, fat: 17,
    subs: { "Black chana": "Kabuli chana" },
    ings: [
      { n: "Maida", a: 1.5, u: "cups" }, { n: "Curd", a: 3, u: "tbsp" },
      { n: "Baking soda", a: 0.25, u: "tsp" }, { n: "Boiled kala chana (spiced)", a: 1.5, u: "cups" },
      { n: "Oil (for frying)", a: 1, u: "cup" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Quick dough", s: "Knead maida, curd, baking soda, and salt. Rest 15 min.", time: 15 },
      { t: "Fry & serve", s: "Roll and fry in hot oil until puffed. Serve with spiced kala chana.", time: 5 }
    ],
    notes: "Resting for just 15 minutes gives super soft bhature!"
  },

  // ═══ 2. SOUTH INDIAN CLASSICS (25) ═══
  {
    name: "Masala Dosa", sub: "Crispy Potato-Stuffed Crepe",
    tag: "Golden, paper-thin fermented dosa stuffed with spiced yellow potato masala! 🥞",
    e: "🥞", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "south"],
    cal: 340, protein: 8, carbs: 56, fat: 10,
    subs: { "Dosa batter": "Instant rava-rice batter" },
    ings: [
      { n: "Fermented dosa batter", a: 2, u: "cups" }, { n: "Boiled potatoes (mashed)", a: 2, u: "medium" },
      { n: "Onion (sliced)", a: 1, u: "medium" }, { n: "Mustard seeds & curry leaves", a: 1, u: "tsp" },
      { n: "Turmeric", a: 0.5, u: "tsp" }, { n: "Green chilli", a: 1, u: "", spice: true },
      { n: "Ghee or oil", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Make aloo masala", s: "Temper mustard seeds, curry leaves, chilli, and onion. Add turmeric, salt, and mashed potato; cook 3 min.", time: 5 },
      { t: "Spread dosa", s: "Pour ladle of batter on hot tawa, spread thin in spirals, drizzle ghee." },
      { t: "Stuff & fold", s: "Place potato masala in center once golden, fold and serve with coconut chutney!", time: 3 }
    ],
    notes: "Sprinkle water on the tawa and wipe it right before pouring batter for even crispness!"
  },
  {
    name: "Onion Rava Dosa", sub: "Instant Lace Crispy Dosa",
    tag: "No-fermentation lacy semolina dosa studded with onions, cumin & black pepper! ✨",
    e: "🥞", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "south", "quick"],
    cal: 290, protein: 7, carbs: 46, fat: 9,
    subs: { "Rice flour": "Cornflour" },
    ings: [
      { n: "Rava (sooji)", a: 0.5, u: "cup" }, { n: "Rice flour", a: 0.5, u: "cup" },
      { n: "Maida", a: 2, u: "tbsp" }, { n: "Onion (finely chopped)", a: 1, u: "small" },
      { n: "Cumin & crushed pepper", a: 1, u: "tsp", spice: true }, { n: "Water", a: 2.25, u: "cups" },
      { n: "Oil", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Make thin batter", s: "Whisk rava, rice flour, maida, salt, cumin, pepper, and water into a watery buttermilk-like batter. Rest 10 min.", time: 10 },
      { t: "Pour from height", s: "Scatter chopped onions on hot tawa, pour batter from a height to create lacy holes, drizzle oil and crisp.", time: 4 }
    ],
    notes: "Stir the batter every time before pouring because rava settles at the bottom!"
  },
  {
    name: "Set Dosa", sub: "Soft Spongy Trio Dosa",
    tag: "Fluffy, pillowy thick dosas made with poha-infused batter — melts in your mouth! ☁️",
    e: "🥞", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "south", "quick"],
    cal: 280, protein: 7, carbs: 48, fat: 6,
    subs: { "Dosa batter": "Idli batter" },
    ings: [
      { n: "Thick dosa/idli batter", a: 2, u: "cups" }, { n: "Oil or ghee", a: 1.5, u: "tbsp" },
      { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Pour thick", s: "Pour a ladle of thick batter onto medium-hot tawa without spreading too thin." },
      { t: "Cover & steam", s: "Cover with a lid for 1–2 min until bubbles form on top and bottom is light golden.", time: 2 }
    ],
    notes: "Serve 3 small dosas as a 'set' with vegetable sagu and coconut chutney!"
  },
  {
    name: "Neer Dosa", sub: "Mangalorean Watery Rice Crepe",
    tag: "Delicate, gluten-free white rice crepes from coastal Karnataka — light as air! 🌊",
    e: "🥞", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "south", "budget"],
    cal: 210, protein: 4, carbs: 42, fat: 3,
    subs: { "Soaked raw rice": "Rice flour" },
    ings: [
      { n: "Raw rice (soaked 2 hrs)", a: 1, u: "cup" }, { n: "Grated coconut (optional)", a: 2, u: "tbsp" },
      { n: "Water", a: 2.5, u: "cups" }, { n: "Oil", a: 1, u: "tsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Grind thin", s: "Blend soaked rice and coconut into a smooth paste, then add water until thin like milk." },
      { t: "Swirl & fold", s: "Pour onto hot greased pan, swirl quickly, cover 45 sec, and fold into triangles.", time: 2 }
    ],
    notes: "No fermentation needed! Delicious with jaggery-coconut mix or spicy chutney."
  },
  {
    name: "Pesarattu", sub: "Andhra Green Moong Dosa",
    tag: "High-protein crispy dosa made from whole green moong dal, ginger & cumin! 💚",
    e: "🥞", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "protein", "south"],
    cal: 270, protein: 14, carbs: 40, fat: 6,
    subs: { "Whole green moong": "Yellow moong dal" },
    ings: [
      { n: "Whole green moong (soaked)", a: 1, u: "cup" }, { n: "Rice (soaked)", a: 2, u: "tbsp" },
      { n: "Ginger", a: 1, u: "inch" }, { n: "Green chillies", a: 2, u: "", spice: true },
      { n: "Onion (chopped)", a: 1, u: "small" }, { n: "Oil", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Grind batter", s: "Blend soaked green moong, rice, ginger, chillies, and salt into a smooth dosa batter." },
      { t: "Spread & top", s: "Spread on hot tawa, sprinkle chopped onions and cumin, drizzle oil and crisp.", time: 4 }
    ],
    notes: "Serve with ginger chutney (allam pachadi) or upma inside (MLA Pesarattu)!"
  },
  {
    name: "Adai Dosa", sub: "Multi-Lentil Protein Crepe",
    tag: "Hearty Tamil breakfast packed with 4 dals, curry leaves & red chillies! 💪",
    e: "🥞", base: 3, time: "25 min", diff: "Easy", tags: ["veg", "protein", "south"],
    cal: 310, protein: 15, carbs: 44, fat: 8,
    subs: { "Mixed dals": "Toor + chana + moong dal" },
    ings: [
      { n: "Mixed dals (toor, chana, urad, moong)", a: 1, u: "cup" }, { n: "Raw rice", a: 0.5, u: "cup" },
      { n: "Dried red chillies", a: 3, u: "", spice: true }, { n: "Fennel seeds", a: 0.5, u: "tsp" },
      { n: "Onion (chopped)", a: 1, u: "small" }, { n: "Oil", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Coarse grind", s: "Blend soaked dals, rice, red chillies, and fennel into a slightly coarse batter." },
      { t: "Cook thick", s: "Mix in chopped onion, pour thick dosas on tawa, and cook with oil until crisp.", time: 5 }
    ],
    notes: "Traditionally served with avial or a lump of jaggery & butter!"
  },
  {
    name: "Medu Vada", sub: "Crispy Lentil Donuts",
    tag: "Golden, crunchy urad dal fritters with fluffy centers, black pepper & curry leaves! 🍩",
    e: "🍩", base: 3, time: "30 min", diff: "Medium", tags: ["veg", "protein", "south"],
    cal: 320, protein: 11, carbs: 36, fat: 15,
    subs: { "Urad dal": "Add 2 tbsp rice flour for extra crunch" },
    ings: [
      { n: "Urad dal (soaked 3 hrs)", a: 1, u: "cup" }, { n: "Green chillies", a: 2, u: "", spice: true },
      { n: "Black peppercorns", a: 0.5, u: "tsp", spice: true }, { n: "Curry leaves", a: 8, u: "leaves" },
      { n: "Oil (for frying)", a: 1.5, u: "cups" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Whip fluffy batter", s: "Grind soaked urad dal with minimal ice-cold water until airy and fluffy. Mix in chillies, pepper, curry leaves, and salt." },
      { t: "Shape & fry", s: "Wet hands, shape into donuts with a hole, and deep fry on medium heat until golden brown.", time: 8 }
    ],
    notes: "Drop a tiny bit of batter in water — if it floats, it's airy enough for perfect vadas!"
  },
  {
    name: "Masala Vada", sub: "Paruppu Vadai",
    tag: "Crunchy chana dal fritters loaded with onions, fennel & mint — crispy tea-time hit! 🧆",
    e: "🧆", base: 3, time: "25 min", diff: "Easy", tags: ["veg", "protein", "south", "budget"],
    cal: 310, protein: 12, carbs: 38, fat: 12,
    subs: { "Chana dal": "Toor dal" },
    ings: [
      { n: "Chana dal (soaked 2 hrs)", a: 1, u: "cup" }, { n: "Onion (chopped)", a: 1, u: "medium" },
      { n: "Fennel seeds", a: 1, u: "tsp" }, { n: "Green chillies", a: 2, u: "", spice: true },
      { n: "Oil (for frying)", a: 1, u: "cup" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Pulse coarsely", s: "Pulse soaked chana dal without water so it stays coarse. Mix with onion, fennel, chillies, and salt." },
      { t: "Flatten & fry", s: "Shape into flat patties and deep fry until crunchy and golden.", time: 6 }
    ],
    notes: "Hold back 2 tbsp of whole soaked dal and mix it in for extra crunch!"
  },
  {
    name: "Rava Idli", sub: "Instant Semolina Idli",
    tag: "Soft, nutty steamed semolina cakes tempered with mustard seeds, cashews & curd! ☁️",
    e: "🥟", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "south", "quick"],
    cal: 260, protein: 7, carbs: 42, fat: 7,
    subs: { "Eno fruit salt": "1/2 tsp baking soda" },
    ings: [
      { n: "Bombay rava (sooji)", a: 1, u: "cup" }, { n: "Curd (dahi)", a: 1, u: "cup" },
      { n: "Mustard seeds & cashews", a: 1, u: "tbsp" }, { n: "Eno fruit salt", a: 1, u: "tsp" },
      { n: "Oil or ghee", a: 1, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Roast rava", s: "Lightly roast rava in ghee with mustard seeds and cashews for 3 min. Cool slightly.", time: 3 },
      { t: "Mix & steam", s: "Mix with curd, salt, and water. Stir in Eno right before pouring into greased moulds; steam 12 min.", time: 12 }
    ],
    notes: "Add grated carrots and coriander for colour and nutrition!"
  },
  {
    name: "Kanchipuram Idli", sub: "Spiced Temple Idli",
    tag: "Aromatic steamed idlis flavored with crushed black pepper, cumin, ginger & ghee! 🛕",
    e: "🥟", base: 3, time: "25 min", diff: "Easy", tags: ["veg", "south"],
    cal: 270, protein: 7, carbs: 44, fat: 7,
    subs: { "Idli batter": "2:1 rice-urad batter" },
    ings: [
      { n: "Idli batter", a: 2.5, u: "cups" }, { n: "Crushed black pepper", a: 1, u: "tsp", spice: true },
      { n: "Cumin seeds", a: 1, u: "tsp" }, { n: "Ginger (grated)", a: 1, u: "tsp" },
      { n: "Desi ghee", a: 2, u: "tbsp" }, { n: "Curry leaves", a: 10, u: "leaves" }
    ],
    steps: [
      { t: "Temper batter", s: "Heat ghee, splutter cumin, crushed pepper, ginger, and curry leaves. Fold into idli batter." },
      { t: "Steam", s: "Pour into greased bowls or idli moulds and steam for 15 min.", time: 15 }
    ],
    notes: "Tastes incredible even on its own without chutney!"
  },
  {
    name: "Thatte Idli", sub: "Plate-Sized Soft Idli",
    tag: "Bengaluru's giant plate-sized fluffy idli served with podi and melting ghee! 🍽️",
    e: "🍽️", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "south"],
    cal: 290, protein: 8, carbs: 50, fat: 6,
    subs: { "Thatte plates": "Small steel plates" },
    ings: [
      { n: "Fluffy idli batter", a: 2, u: "cups" }, { n: "Idli podi (gunpowder)", a: 1, u: "tbsp", spice: true },
      { n: "Desi ghee", a: 1.5, u: "tbsp" }
    ],
    steps: [
      { t: "Steam in plates", s: "Pour batter into greased flat steel plates and steam 12 min until springy.", time: 12 },
      { t: "Top with podi & ghee", s: "Drizzle melted ghee and sprinkle idli podi generously on top!" }
    ],
    notes: "Soaking 1/2 cup poha while grinding the batter makes Thatte Idli extra pillowy!"
  },
  {
    name: "Ven Pongal", sub: "Ghee-Pepper Rice & Lentil Mash",
    tag: "Comforting, melt-in-the-mouth South Indian rice and moong dal porridge with cashew tadka! 🍲",
    e: "🍲", base: 2, time: "25 min", diff: "Easy", tags: ["veg", "protein", "south"],
    cal: 360, protein: 11, carbs: 52, fat: 12,
    subs: { "Raw rice": "Millets or quinoa" },
    ings: [
      { n: "Raw rice", a: 0.75, u: "cup" }, { n: "Yellow moong dal", a: 0.25, u: "cup" },
      { n: "Black peppercorns", a: 1, u: "tsp", spice: true }, { n: "Cumin seeds", a: 1, u: "tsp" },
      { n: "Cashews", a: 10, u: "" }, { n: "Desi ghee", a: 2.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Pressure cook soft", s: "Cook rice and roasted moong dal with 4 cups water and salt for 4 whistles until mushy.", time: 15 },
      { t: "Ghee tadka", s: "Fry cashews, cumin, whole/crushed pepper, ginger, and curry leaves in ghee; pour over hot pongal.", time: 3 }
    ],
    notes: "Serve hot with sambar and coconut chutney!"
  },
  {
    name: "Sweet Pongal", sub: "Sakkarai Pongal",
    tag: "Festive jaggery, cardamom, and ghee-kissed rice & moong dal dessert breakfast! 🍮",
    e: "🍮", base: 3, time: "30 min", diff: "Easy", tags: ["veg", "south", "sweet"],
    cal: 390, protein: 8, carbs: 64, fat: 12,
    subs: { "Jaggery": "Brown sugar" },
    ings: [
      { n: "Raw rice", a: 0.75, u: "cup" }, { n: "Moong dal", a: 0.25, u: "cup" },
      { n: "Grated jaggery", a: 1, u: "cup" }, { n: "Cardamom powder", a: 0.5, u: "tsp" },
      { n: "Cashews & raisins", a: 2, u: "tbsp" }, { n: "Desi ghee", a: 3, u: "tbsp" }
    ],
    steps: [
      { t: "Cook rice & dal", s: "Pressure cook rice and moong dal with 3.5 cups water until soft.", time: 15 },
      { t: "Simmer with jaggery", s: "Melt jaggery with 1/4 cup water, strain into cooked rice-dal, and simmer 5 min.", time: 5 },
      { t: "Finish with ghee", s: "Stir in cardamom and ghee-roasted cashews and raisins." }
    ],
    notes: "A pinch of edible camphor (pachai karpooram) gives authentic temple flavour!"
  },
  {
    name: "Appam & Veg Stew", sub: "Kerala Lacy Hoppers & Coconut Stew",
    tag: "Bowl-shaped fermented rice hoppers with crisp edges and creamy coconut milk stew! 🥥",
    e: "🥥", base: 2, time: "30 min", diff: "Medium", tags: ["veg", "south"],
    cal: 350, protein: 7, carbs: 50, fat: 14,
    subs: { "Appam batter": "Instant coconut-rice batter" },
    ings: [
      { n: "Fermented appam batter", a: 2, u: "cups" }, { n: "Mixed veggies (carrot, potato, peas)", a: 1.5, u: "cups" },
      { n: "Coconut milk", a: 1, u: "cup" }, { n: "Whole spices (cloves, cardamom)", a: 4, u: "" },
      { n: "Coconut oil", a: 1, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Simmer veg stew", s: "Sauté whole spices in coconut oil, add veggies and thin coconut milk, simmer until tender, finish with thick coconut milk.", time: 12 },
      { t: "Swirl appams", s: "Pour batter into hot appachatti, swirl to coat sides, cover and cook 2 min.", time: 2 }
    ],
    notes: "Don't boil after adding thick coconut milk or it may curdle!"
  },
  {
    name: "Idiyappam & Coconut Milk", sub: "String Hoppers",
    tag: "Steamed rice-flour noodle nests served with sweetened cardamom coconut milk! 🍜",
    e: "🍜", base: 2, time: "25 min", diff: "Medium", tags: ["veg", "south", "sweet"],
    cal: 290, protein: 5, carbs: 52, fat: 8,
    subs: { "Coconut milk": "Vegetable kurma for savory" },
    ings: [
      { n: "Fine rice flour", a: 1.5, u: "cups" }, { n: "Boiling water", a: 1.5, u: "cups" },
      { n: "Coconut milk", a: 1, u: "cup" }, { n: "Sugar or jaggery", a: 2, u: "tbsp" },
      { n: "Cardamom", a: 0.25, u: "tsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Make hot dough", s: "Pour boiling water with salt into rice flour, stir and knead into a smooth warm dough." },
      { t: "Press & steam", s: "Press through an idiyappam maker onto idli plates and steam 6–8 min.", time: 7 },
      { t: "Serve", s: "Serve warm with sweet cardamom-infused coconut milk!" }
    ],
    notes: "Light, oil-free, and super easy on the stomach!"
  },
  {
    name: "Puttu & Kadala Curry", sub: "Kerala Steamed Rice Cakes",
    tag: "Cylindrical steamed rice-coconut cakes paired with spiced black chickpea curry! 🥥",
    e: "🥥", base: 2, time: "35 min", diff: "Medium", tags: ["veg", "protein", "south"],
    cal: 410, protein: 14, carbs: 64, fat: 11,
    subs: { "Puttu flour": "Coarse rice flour" },
    ings: [
      { n: "Puttu podi (coarse rice flour)", a: 1.5, u: "cups" }, { n: "Grated coconut", a: 0.75, u: "cup" },
      { n: "Boiled black chana (kadala)", a: 1.5, u: "cups" }, { n: "Onion & spices", a: 1, u: "cup" },
      { n: "Coconut oil", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Make kadala curry", s: "Cook boiled black chana with sautéed onion, coriander powder, chilli, and coconut oil for 10 min.", time: 10 },
      { t: "Steam puttu", s: "Sprinkle salted water into puttu flour until crumbly. Layer with coconut in puttu maker and steam 7 min.", time: 7 }
    ],
    notes: "You can also mash puttu with ripe banana and sugar for a sweet version!"
  },
  {
    name: "Onion Tomato Uttapam", sub: "Desi Veggie Pancake",
    tag: "Thick, savory fermented dosa topped with crunchy onions, juicy tomatoes & coriander! 🍅",
    e: "🍕", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "south", "quick"],
    cal: 280, protein: 7, carbs: 46, fat: 7,
    subs: { "Idli/dosa batter": "Instant suji-curd batter" },
    ings: [
      { n: "Thick dosa/idli batter", a: 2, u: "cups" }, { n: "Onion (finely chopped)", a: 1, u: "medium" },
      { n: "Tomato (finely chopped)", a: 1, u: "medium" }, { n: "Green chilli", a: 1, u: "", spice: true },
      { n: "Oil or ghee", a: 1.5, u: "tbsp" }, { n: "Coriander", a: 2, u: "tbsp", f: "garnish" }
    ],
    steps: [
      { t: "Pour & top", s: "Pour thick batter onto medium tawa. Scatter onion, tomato, chilli, and coriander; press lightly." },
      { t: "Flip & cook", s: "Drizzle oil, cook 2 min, flip carefully and cook 1 min more.", time: 3 }
    ],
    notes: "Looks like a desi pizza — kids love it!"
  },
  {
    name: "Oats Uttapam", sub: "Instant Healthy Oats Pancake",
    tag: "Fiber-rich instant uttapam made with powdered oats, curd & colorful veggies! 🌾",
    e: "🥣", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "quick", "south"],
    cal: 240, protein: 9, carbs: 38, fat: 6,
    subs: { "Rolled oats": "Instant oats" },
    ings: [
      { n: "Oats (powdered)", a: 1, u: "cup" }, { n: "Sooji (rava)", a: 0.25, u: "cup" },
      { n: "Curd", a: 0.5, u: "cup" }, { n: "Onion & carrot (chopped)", a: 0.75, u: "cup" },
      { n: "Oil", a: 1, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Mix batter", s: "Whisk powdered oats, sooji, curd, salt, and water. Rest 10 min.", time: 10 },
      { t: "Cook uttapam", s: "Pour thick rounds on greased tawa, top with veggies, and cook both sides.", time: 4 }
    ],
    notes: "Zero fermentation and super filling for weight-loss mornings!"
  },
  {
    name: "Poha Uttapam", sub: "Instant Flattened Rice Pancake",
    tag: "Soft, spongy instant uttapam blended from soaked poha, rava, and curd! 🍚",
    e: "🥞", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "south", "quick"],
    cal: 260, protein: 6, carbs: 45, fat: 6,
    subs: { "Curd": "Buttermilk" },
    ings: [
      { n: "Poha (soaked)", a: 1, u: "cup" }, { n: "Rava (sooji)", a: 0.5, u: "cup" },
      { n: "Curd", a: 0.5, u: "cup" }, { n: "Onion & capsicum (chopped)", a: 0.5, u: "cup" },
      { n: "Oil", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Blend smooth", s: "Blend soaked poha, rava, curd, salt, and water into a thick batter." },
      { t: "Cook on tawa", s: "Pour onto hot greased tawa, top with veggies, cover and cook 2 min per side.", time: 4 }
    ],
    notes: "Tastes just like fermented uttapam in a fraction of the time!"
  },
  {
    name: "Kuzhi Paniyaram", sub: "Crispy Spiced Batter Balls",
    tag: "Bite-sized golden dumplings cooked in a paniyaram pan with mustard-onion tadka! 🧆",
    e: "🧆", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "south", "quick"],
    cal: 250, protein: 6, carbs: 40, fat: 7,
    subs: { "Leftover idli batter": "Dosa batter" },
    ings: [
      { n: "Idli/dosa batter", a: 2, u: "cups" }, { n: "Onion (finely chopped)", a: 1, u: "small" },
      { n: "Mustard seeds & chana dal", a: 1, u: "tsp" }, { n: "Green chilli", a: 1, u: "", spice: true },
      { n: "Oil or ghee", a: 2, u: "tbsp" }
    ],
    steps: [
      { t: "Tadka into batter", s: "Sauté mustard seeds, chana dal, chilli, and onion in 1 tsp oil; mix into idli batter." },
      { t: "Cook in moulds", s: "Grease paniyaram pan cavities, pour batter 3/4 full, and turn with a skewer until crisp all around.", time: 6 }
    ],
    notes: "Best use for slightly sour leftover idli batter!"
  },
  {
    name: "Akki Roti", sub: "Karnataka Spiced Rice Flatbread",
    tag: "Crispy-edged rice flour flatbread studded with dill leaves, cumin, onion & grated carrot! 🌾",
    e: "🫓", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "south", "budget"],
    cal: 280, protein: 5, carbs: 48, fat: 8,
    subs: { "Dill leaves (sabbasige)": "Fresh coriander" },
    ings: [
      { n: "Rice flour", a: 1.5, u: "cups" }, { n: "Onion & carrot (finely chopped)", a: 0.75, u: "cup" },
      { n: "Cumin seeds", a: 1, u: "tsp" }, { n: "Green chillies", a: 2, u: "", spice: true },
      { n: "Oil", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Make soft dough", s: "Mix rice flour, veggies, cumin, chillies, salt, and warm water into a soft, pliable dough." },
      { t: "Pat & roast", s: "Pat thin directly onto a greased parchment or cool tawa, then roast with oil until crisp.", time: 5 }
    ],
    notes: "Gluten-free and super crunchy with spicy red chilli chutney!"
  },
  {
    name: "Ragi Dosa", sub: "Crispy Finger Millet Crepe",
    tag: "Calcium-rich, earthy finger millet instant dosa with cumin and onions! 💪",
    e: "🥞", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "south", "quick"],
    cal: 240, protein: 7, carbs: 42, fat: 5,
    subs: { "Curd": "Buttermilk" },
    ings: [
      { n: "Ragi (finger millet) flour", a: 1, u: "cup" }, { n: "Rice flour", a: 0.25, u: "cup" },
      { n: "Curd", a: 0.5, u: "cup" }, { n: "Onion (chopped)", a: 1, u: "small" },
      { n: "Cumin & pepper", a: 1, u: "tsp", spice: true }, { n: "Oil", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Whisk thin batter", s: "Whisk ragi flour, rice flour, curd, salt, cumin, pepper, and 2 cups water into a thin batter." },
      { t: "Pour & crisp", s: "Pour onto hot tawa like rava dosa, scatter onions, drizzle oil and crisp.", time: 4 }
    ],
    notes: "A powerhouse of calcium and iron!"
  },
  {
    name: "Lemon Rice", sub: "Chitranna",
    tag: "Zesty, bright-yellow tempered rice with peanuts, curry leaves & fresh lemon juice! 🍋",
    e: "🍚", base: 2, time: "12 min", diff: "Super Easy", tags: ["veg", "south", "quick", "budget"],
    cal: 310, protein: 6, carbs: 50, fat: 10,
    subs: { "Cooked rice": "Leftover cold rice works best" },
    ings: [
      { n: "Cooked rice", a: 2.5, u: "cups" }, { n: "Peanuts", a: 3, u: "tbsp" },
      { n: "Mustard seeds & chana dal", a: 1, u: "tsp" }, { n: "Turmeric", a: 0.5, u: "tsp" },
      { n: "Lemon juice", a: 2, u: "tbsp" }, { n: "Green chillies", a: 2, u: "", spice: true },
      { n: "Oil", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Make tadka", s: "Heat oil, roast peanuts, mustard seeds, chana dal, chillies, curry leaves, and turmeric.", time: 3 },
      { t: "Toss rice", s: "Turn off heat, toss in cooked rice, salt, and fresh lemon juice gently." }
    ],
    notes: "Always add lemon juice off the heat so it doesn't turn bitter!"
  },
  {
    name: "Tamarind Rice", sub: "Puliyogare",
    tag: "Tangy, spicy temple-style tamarind rice loaded with roasted peanuts & sesame! 🌶️",
    e: "🍚", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "south"],
    cal: 330, protein: 7, carbs: 52, fat: 11,
    subs: { "Tamarind pulp": "Store-bought puliyogare paste" },
    ings: [
      { n: "Cooked rice", a: 2.5, u: "cups" }, { n: "Thick tamarind pulp", a: 3, u: "tbsp" },
      { n: "Peanuts", a: 3, u: "tbsp" }, { n: "Jaggery", a: 1, u: "tsp" },
      { n: "Dried red chillies", a: 2, u: "", spice: true }, { n: "Sesame oil", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Simmer tamarind", s: "Heat sesame oil, roast peanuts, mustard, red chillies, and curry leaves. Add tamarind pulp, turmeric, jaggery, and simmer until thick.", time: 6 },
      { t: "Mix with rice", s: "Fold cooled rice into the tangy paste and mix evenly." }
    ],
    notes: "Tastes even better after resting 30 minutes!"
  },
  {
    name: "Curd Rice", sub: "Thayir Sadam",
    tag: "Cooling, creamy yogurt rice tempered with mustard, ginger & pomegranate jewels! 🥣",
    e: "🥣", base: 2, time: "10 min", diff: "Super Easy", tags: ["veg", "south", "quick", "budget"],
    cal: 260, protein: 8, carbs: 42, fat: 7,
    subs: { "Pomegranate seeds": "Grated cucumber or grapes" },
    ings: [
      { n: "Soft cooked rice", a: 2, u: "cups" }, { n: "Fresh curd (dahi)", a: 1, u: "cup" },
      { n: "Milk", a: 0.25, u: "cup" }, { n: "Mustard seeds & curry leaves", a: 1, u: "tsp" },
      { n: "Green chilli", a: 1, u: "", spice: true }, { n: "Pomegranate seeds", a: 2, u: "tbsp", f: "garnish" }
    ],
    steps: [
      { t: "Mash & mix", s: "Mash warm rice slightly, cool, and mix with curd, milk, and salt." },
      { t: "Temper & garnish", s: "Pour mustard-chilli-curry leaf tadka on top and garnish with pomegranate.", time: 2 }
    ],
    notes: "Adding a splash of milk keeps curd rice creamy and prevents it from turning sour!"
  },

  // ═══ 3. POHA, UPMA, KHICHDI & GRAIN BOWLS (25) ═══
  {
    name: "Indori Poha", sub: "Street Style Steamed Poha",
    tag: "Fennel-scented fluffy steamed poha topped with Ratlami sev, jeeravan masala & pomegranate! 🍚",
    e: "🍚", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "quick", "budget"],
    cal: 260, protein: 6, carbs: 44, fat: 7,
    subs: { "Jeeravan masala": "Chaat masala + roasted cumin" },
    ings: [
      { n: "Thick poha", a: 2, u: "cups" }, { n: "Fennel seeds (saunf)", a: 1, u: "tsp" },
      { n: "Mustard seeds", a: 0.5, u: "tsp" }, { n: "Turmeric & sugar", a: 1, u: "tsp" },
      { n: "Ratlami sev", a: 0.5, u: "cup" }, { n: "Onion (chopped)", a: 1, u: "small", f: "garnish" },
      { n: "Jeeravan masala", a: 1, u: "tsp", f: "garnish" }
    ],
    steps: [
      { t: "Soak & steam", s: "Rinse poha, toss with turmeric, sugar, and salt. Steam over simmering water for 3 min.", time: 3 },
      { t: "Tadka & top", s: "Pour mustard-fennel-curry leaf tadka over poha, then top generously with sev, raw onion, and jeeravan!" }
    ],
    notes: "Steaming instead of frying keeps Indori Poha extra soft and cloud-like!"
  },
  {
    name: "Kanda Batata Poha", sub: "Maharashtrian Onion-Potato Poha",
    tag: "Classic Mumbai-Pune breakfast with golden diced potatoes, onions, peanuts & coconut! 🥔",
    e: "🍚", base: 2, time: "18 min", diff: "Super Easy", tags: ["veg", "quick", "budget"],
    cal: 290, protein: 6, carbs: 46, fat: 9,
    subs: { "Fresh grated coconut": "Skip or use roasted peanuts" },
    ings: [
      { n: "Medium poha", a: 2, u: "cups" }, { n: "Potato (finely cubed)", a: 1, u: "medium" },
      { n: "Onion (chopped)", a: 1, u: "medium" }, { n: "Peanuts", a: 3, u: "tbsp" },
      { n: "Green chillies", a: 2, u: "", spice: true }, { n: "Oil", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Crisp potatoes", s: "Fry cubed potatoes and peanuts in oil with mustard seeds until tender and golden.", time: 5 },
      { t: "Toss poha", s: "Add onion, chillies, turmeric, and rinsed poha. Steam covered 2 min and finish with lemon!", time: 3 }
    ],
    notes: "Top with freshly grated coconut and sev for authentic Pune flavour!"
  },
  {
    name: "Sprouts Poha", sub: "Protein-Boosted Flattened Rice",
    tag: "Nutritious twist on classic poha loaded with crunchy steamed moong sprouts! 🌱",
    e: "🌱", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "protein", "quick"],
    cal: 250, protein: 11, carbs: 40, fat: 5,
    subs: { "Moong sprouts": "Mixed sprouts" },
    ings: [
      { n: "Poha", a: 1.5, u: "cups" }, { n: "Moong sprouts", a: 1, u: "cup" },
      { n: "Onion & tomato", a: 1, u: "cup" }, { n: "Green chilli", a: 1, u: "", spice: true },
      { n: "Oil", a: 1, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Sauté sprouts", s: "Temper mustard and curry leaves, sauté onion and sprouts for 3 min.", time: 3 },
      { t: "Mix poha", s: "Fold in rinsed poha, turmeric, salt, and lemon juice; heat 2 min.", time: 2 }
    ],
    notes: "Doubles the protein of regular poha!"
  },
  {
    name: "Egg Poha", sub: "Anda Poha",
    tag: "High-protein fusion of fluffy poha and spicy scrambled eggs — bachelor's dream! 🍳",
    e: "🍳", base: 2, time: "15 min", diff: "Super Easy", tags: ["protein", "quick", "budget"],
    cal: 330, protein: 15, carbs: 38, fat: 12,
    subs: { "Eggs": "Crumbled paneer" },
    ings: [
      { n: "Poha (rinsed)", a: 1.5, u: "cups" }, { n: "Eggs", a: 3, u: "" },
      { n: "Onion (chopped)", a: 1, u: "medium" }, { n: "Green chillies", a: 2, u: "", spice: true },
      { n: "Oil", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Scramble eggs", s: "Scramble eggs with a pinch of salt and pepper; set aside.", time: 2 },
      { t: "Make poha & fold", s: "Cook onion, chillies, turmeric, and poha for 3 min, then fold in scrambled eggs.", time: 3 }
    ],
    notes: "Sprinkle black pepper and lemon juice right before eating!"
  },
  {
    name: "Oats Poha", sub: "Quick Rolled Oats Poha",
    tag: "Low-GI, high-fiber breakfast made with rolled oats tossed in classic poha tadka! 🌾",
    e: "🥣", base: 2, time: "12 min", diff: "Super Easy", tags: ["veg", "quick"],
    cal: 230, protein: 8, carbs: 36, fat: 6,
    subs: { "Rolled oats": "Quick oats (use less water)" },
    ings: [
      { n: "Rolled oats", a: 1.5, u: "cups" }, { n: "Onion & peas", a: 0.75, u: "cup" },
      { n: "Peanuts", a: 2, u: "tbsp" }, { n: "Mustard & turmeric", a: 1, u: "tsp" },
      { n: "Oil", a: 1, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Sprinkle oats", s: "Sprinkle 3 tbsp water over rolled oats and toss lightly so they soften without getting mushy." },
      { t: "Toss in tadka", s: "Sauté peanuts, mustard, onion, and peas; add oats and cook 2 min.", time: 3 }
    ],
    notes: "Don't soak oats in a bowl — just sprinkle water so they stay fluffy!"
  },
  {
    name: "Vermicelli Upma", sub: "Semiya Upma",
    tag: "Non-sticky, flavorful roasted vermicelli tossed with veggies, mustard seeds & cashews! 🍜",
    e: "🍜", base: 2, time: "15 min", diff: "Easy", tags: ["veg", "quick", "south"],
    cal: 280, protein: 7, carbs: 46, fat: 8,
    subs: { "Roasted vermicelli": "Wheat semiya" },
    ings: [
      { n: "Roasted vermicelli (semiya)", a: 1.5, u: "cups" }, { n: "Mixed veggies (carrot, peas, onion)", a: 1, u: "cup" },
      { n: "Mustard seeds & urad dal", a: 1, u: "tsp" }, { n: "Green chilli", a: 1, u: "", spice: true },
      { n: "Water", a: 2, u: "cups" }, { n: "Oil", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Sauté veggies", s: "Temper mustard, urad dal, chilli, and curry leaves; sauté veggies 3 min.", time: 3 },
      { t: "Simmer semiya", s: "Add water and salt, bring to boil, stir in vermicelli and cook covered 4 min until water absorbs.", time: 5 }
    ],
    notes: "Dry roast semiya beforehand for 2 min so it never turns mushy!"
  },
  {
    name: "Ragi Upma", sub: "Finger Millet Porridge",
    tag: "Wholesome, warm savory ragi semolina upma with curry leaves and peanuts! 💪",
    e: "🥣", base: 2, time: "15 min", diff: "Easy", tags: ["veg", "south", "quick"],
    cal: 240, protein: 7, carbs: 40, fat: 6,
    subs: { "Ragi rava": "Ragi flour + sooji" },
    ings: [
      { n: "Ragi rava (or ragi flour)", a: 1, u: "cup" }, { n: "Onion (chopped)", a: 1, u: "small" },
      { n: "Peanuts", a: 2, u: "tbsp" }, { n: "Green chilli", a: 1, u: "", spice: true },
      { n: "Hot water", a: 2.5, u: "cups" }, { n: "Oil", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Make tadka", s: "Roast peanuts, mustard, chilli, and onion in oil.", time: 3 },
      { t: "Cook ragi", s: "Add hot water and salt, slowly stir in ragi rava to avoid lumps, and steam 4 min.", time: 4 }
    ],
    notes: "Finish with a squeeze of lemon and grated coconut!"
  },
  {
    name: "Broken Wheat Upma", sub: "Dalia / Lapsi Upma",
    tag: "Nutty cracked wheat cooked with veggies and South Indian tadka — diabetic-friendly! 🌾",
    e: "🌾", base: 2, time: "25 min", diff: "Easy", tags: ["veg", "budget"],
    cal: 260, protein: 9, carbs: 44, fat: 6,
    subs: { "Dalia (broken wheat)": "Quinoa" },
    ings: [
      { n: "Broken wheat (dalia)", a: 1, u: "cup" }, { n: "Mixed veggies", a: 1, u: "cup" },
      { n: "Mustard & jeera", a: 1, u: "tsp" }, { n: "Green chilli", a: 1, u: "", spice: true },
      { n: "Water", a: 2.5, u: "cups" }, { n: "Ghee", a: 1, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Roast dalia", s: "Roast dalia in ghee 3 min until nutty.", time: 3 },
      { t: "Pressure cook", s: "Add veggies, spices, salt, and water; pressure cook 2 whistles.", time: 10 }
    ],
    notes: "Fluff with a fork after releasing pressure!"
  },
  {
    name: "Bajra Khichdi", sub: "Rajasthani Pearl Millet Khichdi",
    tag: "Warm, earthy winter comfort bowl of pearl millet and moong dal topped with desi ghee! 🍲",
    e: "🍲", base: 2, time: "35 min", diff: "Medium", tags: ["veg", "protein", "budget"],
    cal: 340, protein: 12, carbs: 52, fat: 9,
    subs: { "Bajra": "Jowar or daliya" },
    ings: [
      { n: "Bajra (crushed/soaked)", a: 0.75, u: "cup" }, { n: "Yellow moong dal", a: 0.25, u: "cup" },
      { n: "Cumin & hing", a: 1, u: "tsp" }, { n: "Desi ghee", a: 2, u: "tbsp" },
      { n: "Water", a: 4, u: "cups" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Cook bajra & dal", s: "Pressure cook soaked bajra, moong dal, salt, and water for 5 whistles.", time: 20 },
      { t: "Ghee tadka", s: "Top with sizzling cumin-hing ghee tadka and serve with dahi or kadhi!" }
    ],
    notes: "Keeps the body warm on chilly mornings!"
  },
  {
    name: "Sabudana Khichdi", sub: "Non-Sticky Tapioca Pearls",
    tag: "Fluffy, pearl-like sabudana tossed with roasted peanuts, potatoes & cumin! ✨",
    e: "⚪", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "quick"],
    cal: 380, protein: 6, carbs: 64, fat: 12,
    subs: { "Peanuts": "Cashews" },
    ings: [
      { n: "Sabudana (soaked 4 hrs)", a: 1, u: "cup" }, { n: "Roasted peanut powder", a: 0.5, u: "cup" },
      { n: "Boiled potato (cubed)", a: 1, u: "medium" }, { n: "Cumin seeds", a: 1, u: "tsp" },
      { n: "Green chillies", a: 2, u: "", spice: true }, { n: "Ghee", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Coat sabudana", s: "Mix drained soaked sabudana with coarse peanut powder, salt, and a pinch of sugar." },
      { t: "Cook translucent", s: "Temper cumin and chillies in ghee, sauté potato, add sabudana and cook covered 4 min until pearls turn translucent.", time: 5 }
    ],
    notes: "Mix peanut powder with sabudana BEFORE cooking — guarantees zero stickiness!"
  },
  {
    name: "Sabudana Vada", sub: "Crispy Tapioca Fritters",
    tag: "Crunchy-outside, pillowy-inside sabudana & peanut patties — irresistible with green chutney! 🧆",
    e: "🧆", base: 3, time: "25 min", diff: "Medium", tags: ["veg"],
    cal: 360, protein: 7, carbs: 48, fat: 16,
    subs: { "Deep fry": "Air fry or pan-cook in appe pan" },
    ings: [
      { n: "Sabudana (soaked)", a: 1, u: "cup" }, { n: "Boiled potatoes (mashed)", a: 2, u: "medium" },
      { n: "Coarse peanut powder", a: 0.5, u: "cup" }, { n: "Green chillies & cumin", a: 2, u: "tsp", spice: true },
      { n: "Oil (for frying)", a: 1, u: "cup" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Shape patties", s: "Mash sabudana, potatoes, peanut powder, cumin, chillies, and salt together; shape into flat discs." },
      { t: "Fry golden", s: "Deep fry on medium-high heat until crisp and golden brown.", time: 6 }
    ],
    notes: "Drain sabudana really well so vadas don't burst in oil!"
  },
  {
    name: "Moong Dal Khichdi", sub: "Comfort One-Pot Bowl",
    tag: "Light, soothing, protein-rich rice and yellow moong dal khichdi with ghee tadka! 🍲",
    e: "🍲", base: 2, time: "20 min", diff: "Super Easy", tags: ["veg", "protein", "budget"],
    cal: 310, protein: 12, carbs: 50, fat: 7,
    subs: { "White rice": "Brown rice or millets" },
    ings: [
      { n: "Rice", a: 0.5, u: "cup" }, { n: "Yellow moong dal", a: 0.5, u: "cup" },
      { n: "Turmeric", a: 0.5, u: "tsp" }, { n: "Cumin & hing", a: 1, u: "tsp" },
      { n: "Desi ghee", a: 1.5, u: "tbsp" }, { n: "Water", a: 3.5, u: "cups" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Cook together", s: "Pressure cook washed rice and dal with turmeric, salt, and water for 3 whistles.", time: 12 },
      { t: "Tadka", s: "Pour sizzling cumin-garlic-hing ghee tadka over hot khichdi." }
    ],
    notes: "The ultimate comfort breakfast with curd, papad, and pickle!"
  },
  {
    name: "Quinoa Upma", sub: "Desi Superfood Upma",
    tag: "Fluffy protein-packed quinoa cooked with South Indian mustard-curry leaf tadka and veggies! 🥗",
    e: "🥗", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "protein"],
    cal: 270, protein: 10, carbs: 40, fat: 7,
    subs: { "Quinoa": "Couscous or bulgur" },
    ings: [
      { n: "Quinoa (rinsed)", a: 1, u: "cup" }, { n: "Mixed veggies (carrot, beans, peas)", a: 1, u: "cup" },
      { n: "Mustard & urad dal", a: 1, u: "tsp" }, { n: "Water", a: 2, u: "cups" },
      { n: "Oil", a: 1, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Sauté veggies", s: "Temper mustard, urad dal, and curry leaves; sauté veggies 3 min.", time: 3 },
      { t: "Simmer quinoa", s: "Add rinsed quinoa, water, and salt; simmer covered 12 min until fluffy.", time: 12 }
    ],
    notes: "Rinse quinoa well before cooking to remove natural bitterness!"
  },
  {
    name: "Makai Upma", sub: "Spiced Sweet Corn & Cornmeal",
    tag: "Vibrant golden cornmeal upma with sweet corn kernels, ginger & lemon! 🌽",
    e: "🌽", base: 2, time: "15 min", diff: "Easy", tags: ["veg", "quick"],
    cal: 260, protein: 6, carbs: 44, fat: 7,
    subs: { "Coarse cornmeal": "Sooji" },
    ings: [
      { n: "Coarse cornmeal (makai rava)", a: 1, u: "cup" }, { n: "Sweet corn", a: 0.5, u: "cup" },
      { n: "Onion & green chilli", a: 0.5, u: "cup", spice: true }, { n: "Hot water", a: 2.5, u: "cups" },
      { n: "Oil", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Roast cornmeal", s: "Dry roast cornmeal 3 min.", time: 3 },
      { t: "Cook with corn", s: "Sauté onion, chilli, and sweet corn; add hot water and stir in cornmeal for 5 min.", time: 5 }
    ],
    notes: "Top with grated paneer or sev for extra crunch!"
  },
  {
    name: "Poha Cutlet", sub: "Crispy Veg & Flattened Rice Patties",
    tag: "Golden pan-fried cutlets made from mashed potato, poha, peas & chaat masala! 🥙",
    e: "🥙", base: 3, time: "25 min", diff: "Easy", tags: ["veg", "budget"],
    cal: 270, protein: 6, carbs: 40, fat: 9,
    subs: { "Poha": "Breadcrumbs" },
    ings: [
      { n: "Poha (soaked & mashed)", a: 1, u: "cup" }, { n: "Boiled potatoes (mashed)", a: 2, u: "medium" },
      { n: "Boiled peas & carrot", a: 0.5, u: "cup" }, { n: "Chaat masala & chilli", a: 1, u: "tsp", spice: true },
      { n: "Oil (for shallow frying)", a: 3, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Shape cutlets", s: "Mix soaked poha, mashed potatoes, veggies, spices, and salt; shape into tikkis." },
      { t: "Shallow fry", s: "Pan-fry on medium heat with oil until crisp and golden on both sides.", time: 6 }
    ],
    notes: "Serve with mint chutney and hot masala chai!"
  },
  {
    name: "Murmura Chivda", sub: "Crispy Puffed Rice Mix",
    tag: "Light, crunchy 5-minute spiced puffed rice with peanuts, roasted chana & curry leaves! 🥣",
    e: "🥣", base: 3, time: "8 min", diff: "Super Easy", tags: ["veg", "quick", "budget"],
    cal: 190, protein: 5, carbs: 28, fat: 7,
    subs: { "Murmura": "Thin poha" },
    ings: [
      { n: "Murmura (puffed rice)", a: 4, u: "cups" }, { n: "Peanuts", a: 0.25, u: "cup" },
      { n: "Curry leaves & turmeric", a: 1, u: "tbsp" }, { n: "Oil", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Crisp tadka", s: "Roast peanuts and curry leaves in oil with turmeric and salt.", time: 3 },
      { t: "Toss murmura", s: "Add murmura and toss on low heat 3 min until extra crisp.", time: 3 }
    ],
    notes: "Store in an airtight jar for a whole week of quick snacks!"
  },
  {
    name: "Bhel Puri Breakfast Bowl", sub: "Sprouts & Puffed Rice Chaat",
    tag: "Tangy, crunchy street-style bhel loaded with sprouts, cucumber, tomato & mint chutney! 🥗",
    e: "🥗", base: 2, time: "10 min", diff: "Super Easy", tags: ["veg", "quick", "budget"],
    cal: 220, protein: 8, carbs: 36, fat: 5,
    subs: { "Tamarind chutney": "Lemon juice + chaat masala" },
    ings: [
      { n: "Murmura (puffed rice)", a: 2, u: "cups" }, { n: "Steamed sprouts", a: 0.75, u: "cup" },
      { n: "Onion, tomato & cucumber (chopped)", a: 1, u: "cup" }, { n: "Green & tamarind chutney", a: 3, u: "tbsp" },
      { n: "Sev (for topping)", a: 0.25, u: "cup", f: "garnish" }
    ],
    steps: [
      { t: "Toss fresh", s: "Combine murmura, sprouts, chopped veggies, chutneys, and chaat masala right before serving." },
      { t: "Garnish", s: "Top with sev and coriander and eat immediately!" }
    ],
    notes: "Zero cooking and super refreshing!"
  },
  {
    name: "Foxtail Millet Pongal", sub: "Thinai Ven Pongal",
    tag: "Gluten-free millet twist on classic Ven Pongal — light, nutty & packed with minerals! 🍲",
    e: "🍲", base: 2, time: "25 min", diff: "Easy", tags: ["veg", "protein", "south"],
    cal: 310, protein: 11, carbs: 44, fat: 10,
    subs: { "Foxtail millet": "Little millet (samai)" },
    ings: [
      { n: "Foxtail millet (thinai)", a: 0.75, u: "cup" }, { n: "Moong dal", a: 0.25, u: "cup" },
      { n: "Pepper & cumin", a: 1, u: "tsp", spice: true }, { n: "Ghee", a: 2, u: "tbsp" },
      { n: "Water", a: 3.5, u: "cups" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Cook millet & dal", s: "Pressure cook rinsed millet and dal with water and salt for 3 whistles.", time: 12 },
      { t: "Add tadka", s: "Pour ghee-roasted pepper, cumin, ginger, and curry leaves on top." }
    ],
    notes: "A great low-carb swap for rice pongal!"
  },
  {
    name: "Jowar Bhakri & Pitla", sub: "Maharashtrian Rustic Combo",
    tag: "Wholesome sorghum flatbread paired with creamy, garlicky spiced besan curry (pitla)! 🫓",
    e: "🫓", base: 2, time: "25 min", diff: "Medium", tags: ["veg", "protein", "budget"],
    cal: 330, protein: 12, carbs: 50, fat: 8,
    subs: { "Jowar flour": "Bajra flour" },
    ings: [
      { n: "Jowar (sorghum) flour", a: 1.5, u: "cups" }, { n: "Besan", a: 0.5, u: "cup" },
      { n: "Onion & garlic", a: 0.5, u: "cup" }, { n: "Green chilli", a: 2, u: "", spice: true },
      { n: "Oil", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Cook pitla", s: "Temper mustard, garlic, chilli, and onion; add water, whisk in besan lump-free, and simmer 6 min.", time: 6 },
      { t: "Pat & roast bhakri", s: "Knead jowar flour with hot water, pat into rounds, and roast on hot tawa.", time: 6 }
    ],
    notes: "Serve with thecha (crushed green chilli-garlic chutney)!"
  },
  {
    name: "Thalipeeth", sub: "Multigrain Spiced Flatbread",
    tag: "Flavorful Maharashtrian multigrain pancake made with bhajani/mixed flours, onion & sesame! 🌾",
    e: "🫓", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "protein"],
    cal: 290, protein: 9, carbs: 44, fat: 8,
    subs: { "Bhajani flour": "Atta + besan + jowar + rice flour" },
    ings: [
      { n: "Multigrain / Bhajani flour", a: 1.5, u: "cups" }, { n: "Onion (finely chopped)", a: 1, u: "medium" },
      { n: "Sesame seeds", a: 1, u: "tbsp" }, { n: "Green chilli & turmeric", a: 1, u: "tsp", spice: true },
      { n: "Oil or butter", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Knead soft dough", s: "Mix flours, onion, sesame, spices, coriander, salt, and water into a soft dough." },
      { t: "Pat & roast", s: "Pat onto greased parchment, poke small holes in the center, and cook on tawa with oil.", time: 5 }
    ],
    notes: "Eat with fresh dahi and white butter!"
  },
  {
    name: "Kothimbir Vadi", sub: "Crispy Coriander & Besan Squares",
    tag: "Savory steamed-then-crisped coriander & gram flour bites with sesame seeds! 🌿",
    e: "🟩", base: 3, time: "30 min", diff: "Medium", tags: ["veg", "protein"],
    cal: 240, protein: 9, carbs: 28, fat: 10,
    subs: { "Coriander": "Spinach + coriander mix" },
    ings: [
      { n: "Fresh coriander (chopped)", a: 2, u: "cups" }, { n: "Besan", a: 1, u: "cup" },
      { n: "Rice flour", a: 2, u: "tbsp" }, { n: "Sesame seeds", a: 1, u: "tbsp" },
      { n: "Oil", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Steam", s: "Mix coriander, besan, rice flour, spices, and water into thick batter; steam 15 min in greased tray.", time: 15 },
      { t: "Cut & crisp", s: "Cool, cut into squares, and shallow-fry with sesame seeds until golden.", time: 5 }
    ],
    notes: "Can be steamed ahead and crisped in 3 minutes in the morning!"
  },
  {
    name: "Khaman Dhokla", sub: "Spongy Gujarati Besan Cake",
    tag: "Light, airy, tangy-sweet steamed gram flour squares topped with mustard-curry leaf tadka! 🟨",
    e: "🟨", base: 3, time: "25 min", diff: "Easy", tags: ["veg", "protein"],
    cal: 230, protein: 9, carbs: 32, fat: 7,
    subs: { "Eno fruit salt": "1 tsp baking soda + lemon" },
    ings: [
      { n: "Besan (gram flour)", a: 1.5, u: "cups" }, { n: "Lemon juice & sugar", a: 2, u: "tbsp" },
      { n: "Eno fruit salt", a: 1, u: "tsp" }, { n: "Mustard seeds & green chillies", a: 2, u: "tsp", spice: true },
      { n: "Oil", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Whisk & steam", s: "Whisk besan, turmeric, lemon, sugar, salt, and water. Stir in Eno and steam 15 min.", time: 15 },
      { t: "Pour sweet tadka", s: "Temper mustard, chillies, and curry leaves in oil with 1/4 cup sugar-water; pour over cut dhokla!" }
    ],
    notes: "Pouring warm tadka water over dhokla keeps it juicy and spongy!"
  },
  {
    name: "Khandvi", sub: "Silky Besan Pinwheels",
    tag: "Delicate, melt-in-the-mouth rolled gram flour ribbons tempered with mustard & coconut! 🌀",
    e: "🌀", base: 2, time: "25 min", diff: "Medium", tags: ["veg", "protein"],
    cal: 210, protein: 8, carbs: 26, fat: 8,
    subs: { "Buttermilk": "1/2 cup curd + 1 cup water" },
    ings: [
      { n: "Besan", a: 0.5, u: "cup" }, { n: "Buttermilk (chaas)", a: 1.5, u: "cups" },
      { n: "Turmeric & ginger-chilli paste", a: 1, u: "tsp", spice: true }, { n: "Mustard seeds & sesame", a: 1, u: "tsp" },
      { n: "Grated coconut", a: 2, u: "tbsp", f: "garnish" }
    ],
    steps: [
      { t: "Cook smooth paste", s: "Whisk besan, buttermilk, turmeric, and salt; cook on low heat stirring continuously 7 min until thick.", time: 7 },
      { t: "Spread & roll", s: "Spread paper-thin on greased plates, cool 3 min, cut strips, roll up, and top with tadka!" }
    ],
    notes: "Work quickly while spreading before the batter cools!"
  },
  {
    name: "Handvo", sub: "Savory Gujarati Lentil Cake",
    tag: "Crispy-crusted, fluffy baked/pan-cooked lentil & bottle gourd cake with sesame tadka! 🥧",
    e: "🥧", base: 4, time: "35 min", diff: "Medium", tags: ["veg", "protein"],
    cal: 280, protein: 11, carbs: 40, fat: 8,
    subs: { "Handvo flour": "Rice + chana + toor + urad dal batter" },
    ings: [
      { n: "Handvo batter (or rava+besan+curd)", a: 2, u: "cups" }, { n: "Grated lauki (bottle gourd)", a: 1, u: "cup" },
      { n: "Sesame & mustard seeds", a: 1.5, u: "tbsp" }, { n: "Eno fruit salt", a: 1, u: "tsp" },
      { n: "Oil", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Mix veggies", s: "Fold grated lauki, ginger-chilli paste, turmeric, and Eno into batter." },
      { t: "Pan-bake crisp", s: "Pour into sizzling mustard-sesame tadka in a heavy pan; cook covered 10 min per side.", time: 20 }
    ],
    notes: "The sesame-crusted bottom is the best part!"
  },
  {
    name: "Lauki Muthia", sub: "Steamed Bottle Gourd Dumplings",
    tag: "Light, healthy Gujarati steamed lauki & whole wheat dumplings tossed in sesame tadka! 🥟",
    e: "🥟", base: 3, time: "25 min", diff: "Easy", tags: ["veg", "budget"],
    cal: 220, protein: 7, carbs: 34, fat: 6,
    subs: { "Lauki": "Zucchini or cabbage" },
    ings: [
      { n: "Grated lauki", a: 1.5, u: "cups" }, { n: "Whole wheat flour + besan", a: 1.5, u: "cups" },
      { n: "Turmeric & chilli", a: 1, u: "tsp", spice: true }, { n: "Mustard & sesame seeds", a: 1, u: "tbsp" },
      { n: "Oil", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Shape & steam", s: "Knead lauki with flours and spices into logs; steam 15 min.", time: 15 },
      { t: "Slice & temper", s: "Slice into discs and toss in mustard-sesame-curry leaf tadka.", time: 3 }
    ],
    notes: "Great with sweet-spicy mango chunda or green chutney!"
  },

  // ═══ 4. EGG, OMELETTE & HIGH-PROTEIN (25) ═══
  {
    name: "Masala Omelette", sub: "Desi Cafe Style Omelette",
    tag: "Fluffy 3-egg omelette packed with onion, tomato, green chillies & fresh coriander! 🍳",
    e: "🍳", base: 1, time: "8 min", diff: "Super Easy", tags: ["protein", "quick", "budget"],
    cal: 260, protein: 19, carbs: 5, fat: 18,
    subs: { "Butter": "Oil or ghee" },
    ings: [
      { n: "Eggs", a: 3, u: "" }, { n: "Onion & tomato (finely chopped)", a: 0.5, u: "cup" },
      { n: "Green chilli", a: 1, u: "", spice: true }, { n: "Turmeric & red chilli", a: 0.25, u: "tsp", spice: true },
      { n: "Butter", a: 1, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Beat frothy", s: "Whisk eggs with onion, tomato, chilli, spices, coriander, and salt until bubbly." },
      { t: "Cook & fold", s: "Pour into melted butter on medium heat, cook 2 min, fold and serve with toast!", time: 3 }
    ],
    notes: "Add 1 tbsp milk while beating for an extra fluffy omelette!"
  },
  {
    name: "Cheese Spinach Omelette", sub: "Palak Cheese Protein Fold",
    tag: "Cafe-style wilted spinach and melted cheddar omelette — low-carb & high-protein! 🧀",
    e: "🧀", base: 1, time: "10 min", diff: "Super Easy", tags: ["protein", "quick"],
    cal: 310, protein: 22, carbs: 3, fat: 23,
    subs: { "Cheddar cheese": "Mozzarella or feta" },
    ings: [
      { n: "Eggs", a: 3, u: "" }, { n: "Baby spinach (chopped)", a: 1, u: "cup" },
      { n: "Grated cheese", a: 0.25, u: "cup" }, { n: "Black pepper", a: 0.25, u: "tsp", spice: true },
      { n: "Butter", a: 1, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Wilt spinach", s: "Sauté spinach in butter for 1 min until wilted.", time: 1 },
      { t: "Pour eggs & cheese", s: "Pour beaten eggs over spinach, sprinkle cheese, fold and cook until melted.", time: 3 }
    ],
    notes: "Zero-carb powerhouse for busy mornings!"
  },
  {
    name: "Bread Omelette", sub: "Indian Street Classic",
    tag: "Toasted bread slices fused right into a spicy masala omelette — 5-minute hostel legend! 🍞",
    e: "🍞", base: 1, time: "7 min", diff: "Super Easy", tags: ["protein", "quick", "budget"],
    cal: 340, protein: 16, carbs: 28, fat: 18,
    subs: { "White bread": "Brown or multigrain bread" },
    ings: [
      { n: "Eggs", a: 2, u: "" }, { n: "Bread slices", a: 2, u: "slices" },
      { n: "Onion & green chilli (chopped)", a: 2, u: "tbsp", spice: true }, { n: "Butter", a: 1, u: "tbsp" },
      { n: "Chaat masala", a: 0.5, u: "tsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Dip bread in egg", s: "Pour beaten masala eggs onto buttered tawa, immediately dip both bread slices on top." },
      { t: "Flip & fold", s: "Flip once set, fold edges over bread, sprinkle chaat masala, and fold in half!", time: 3 }
    ],
    notes: "Add a slice of cheese inside before folding for next-level indulgence!"
  },
  {
    name: "French Toast (Sweet)", sub: "Cinnamon Vanilla Brioche Toast",
    tag: "Golden, custardy pan-toasted bread infused with cinnamon, vanilla & honey! 🍯",
    e: "🍞", base: 2, time: "10 min", diff: "Super Easy", tags: ["protein", "quick", "sweet"],
    cal: 320, protein: 12, carbs: 38, fat: 13,
    subs: { "Honey": "Maple syrup or powdered sugar" },
    ings: [
      { n: "Bread slices (thick)", a: 4, u: "slices" }, { n: "Eggs", a: 2, u: "" },
      { n: "Milk", a: 0.5, u: "cup" }, { n: "Cinnamon & vanilla", a: 0.5, u: "tsp" },
      { n: "Butter", a: 1.5, u: "tbsp" }, { n: "Honey (for drizzling)", a: 2, u: "tbsp", f: "garnish" }
    ],
    steps: [
      { t: "Whisk custard", s: "Beat eggs, milk, cinnamon, vanilla, and 1 tbsp sugar." },
      { t: "Dip & toast", s: "Dip bread slices briefly and toast in butter 2 min per side until golden.", time: 4 }
    ],
    notes: "Slightly stale bread absorbs the custard best without falling apart!"
  },
  {
    name: "Masala French Toast", sub: "Savory Bombay Toast",
    tag: "Spicy, savory Indian-style French toast dipped in chilli-coriander-turmeric egg batter! 🌶️",
    e: "🍞", base: 2, time: "10 min", diff: "Super Easy", tags: ["protein", "quick", "budget"],
    cal: 290, protein: 13, carbs: 28, fat: 14,
    subs: { "Bread": "Pav buns" },
    ings: [
      { n: "Bread slices", a: 4, u: "slices" }, { n: "Eggs", a: 2, u: "" },
      { n: "Milk", a: 2, u: "tbsp" }, { n: "Green chilli & coriander", a: 2, u: "tbsp", spice: true },
      { n: "Turmeric & red chilli", a: 0.5, u: "tsp", spice: true }, { n: "Butter or oil", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Beat spiced egg", s: "Whisk eggs, milk, spices, chilli, coriander, and salt in a shallow plate." },
      { t: "Pan-toast", s: "Coat bread slices and fry in butter until golden and crisp.", time: 4 }
    ],
    notes: "Serve with tomato ketchup or mint chutney!"
  },
  {
    name: "Boiled Egg Chaat", sub: "Spicy Anda Chaat",
    tag: "Sliced boiled eggs tossed with onion, tomato, tamarind, sev & chaat masala — zero oil! 🥚",
    e: "🥚", base: 2, time: "12 min", diff: "Super Easy", tags: ["protein", "quick", "budget"],
    cal: 210, protein: 14, carbs: 10, fat: 12,
    subs: { "Tamarind chutney": "Lemon juice" },
    ings: [
      { n: "Boiled eggs (quartered)", a: 4, u: "" }, { n: "Onion & tomato (finely chopped)", a: 0.5, u: "cup" },
      { n: "Chaat masala & black salt", a: 1, u: "tsp" }, { n: "Lemon juice", a: 1, u: "tbsp" },
      { n: "Sev & coriander", a: 2, u: "tbsp", f: "garnish" }
    ],
    steps: [
      { t: "Boil & slice", s: "Hard-boil eggs (9 min), peel, and slice into quarters.", time: 9 },
      { t: "Assemble chaat", s: "Arrange on a plate, top with onion, tomato, chaat masala, lemon, and sev." }
    ],
    notes: "High-protein street snack ready in minutes!"
  },
  {
    name: "Kolkata Egg Roll", sub: "Street Style Kathi Roll",
    tag: "Flaky lachha paratha layered with egg, crunchy pickled onions, lime & chaat masala! 🌯",
    e: "🌯", base: 2, time: "20 min", diff: "Easy", tags: ["protein"],
    cal: 420, protein: 16, carbs: 46, fat: 19,
    subs: { "Lachha paratha": "Frozen paratha or roti" },
    ings: [
      { n: "Parathas (cooked)", a: 2, u: "" }, { n: "Eggs", a: 2, u: "" },
      { n: "Sliced onion", a: 1, u: "medium" }, { n: "Cucumber strips", a: 0.5, u: "cup" },
      { n: "Chaat masala & lemon", a: 1, u: "tbsp" }, { n: "Oil", a: 2, u: "tbsp" }
    ],
    steps: [
      { t: "Coat paratha with egg", s: "Pour beaten egg onto oiled tawa, press paratha on top, flip and crisp.", time: 4 },
      { t: "Fill & roll", s: "Top with sliced onion, cucumber, green chilli, lemon juice, and chaat masala; roll tight!" }
    ],
    notes: "Wrap in parchment paper so you can eat it on the go!"
  },
  {
    name: "Desi Shakshuka", sub: "Eggs Poached in Spiced Tomato Masala",
    tag: "Runny eggs poached directly in a sizzling cumin-garlic tomato-capsicum masala! 🍳",
    e: "🍳", base: 2, time: "20 min", diff: "Easy", tags: ["protein"],
    cal: 290, protein: 16, carbs: 14, fat: 19,
    subs: { "Eggs": "Paneer cubes for veg" },
    ings: [
      { n: "Eggs", a: 4, u: "" }, { n: "Tomatoes (chopped)", a: 3, u: "medium" },
      { n: "Onion & capsicum", a: 1, u: "cup" }, { n: "Garlic & cumin", a: 1, u: "tbsp" },
      { n: "Red chilli & garam masala", a: 1, u: "tsp", spice: true }, { n: "Oil", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Simmer masala", s: "Sauté cumin, garlic, onion, and capsicum; add tomatoes and spices and cook until thick.", time: 8 },
      { t: "Poach eggs", s: "Make 4 wells, crack eggs in, cover and simmer 5 min until whites set.", time: 5 }
    ],
    notes: "Scoop up the saucy yolks with buttered pav or sourdough!"
  },
  {
    name: "Egg Bhurji Pav", sub: "Mumbai Tapri Style",
    tag: "Extra-masaledar creamy egg bhurji served with butter-toasted ladi pav! 🍞",
    e: "🍞", base: 2, time: "12 min", diff: "Super Easy", tags: ["protein", "quick"],
    cal: 410, protein: 19, carbs: 36, fat: 21,
    subs: { "Pav bhaji masala": "Garam masala" },
    ings: [
      { n: "Eggs", a: 4, u: "" }, { n: "Ladi pav", a: 4, u: "" },
      { n: "Onion & tomato (chopped)", a: 1.5, u: "cups" }, { n: "Pav bhaji masala", a: 1, u: "tsp" },
      { n: "Butter", a: 2, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Make bhurji", s: "Cook onion, tomato, and pav bhaji masala in butter; scramble eggs softly.", time: 6 },
      { t: "Toast pav", s: "Slit pav and toast with butter on the same tawa.", time: 2 }
    ],
    notes: "Adding 1/2 tsp pav bhaji masala gives authentic Mumbai street flavour!"
  },
  {
    name: "Half Fry Toast", sub: "Sunny Side Up & Pepper Toast",
    tag: "Crisp-edged sunny side up eggs with runny golden yolks on buttered toast! 🍳",
    e: "🍳", base: 1, time: "5 min", diff: "Super Easy", tags: ["protein", "quick", "budget"],
    cal: 270, protein: 14, carbs: 18, fat: 16,
    subs: { "Butter": "Olive oil" },
    ings: [
      { n: "Eggs", a: 2, u: "" }, { n: "Bread slices", a: 2, u: "slices" },
      { n: "Butter", a: 1, u: "tbsp" }, { n: "Black pepper & salt", a: 0.5, u: "tsp", spice: true }
    ],
    steps: [
      { t: "Toast bread", s: "Toast bread with butter until crisp." },
      { t: "Fry eggs", s: "Crack eggs onto buttered pan on low heat; cook 3 min until whites set and yolk stays runny.", time: 3 }
    ],
    notes: "Sprinkle chilli flakes and oregano for an upgraded cafe vibe!"
  },
  {
    name: "Poached Eggs on Avocado Toast", sub: "Cafe Protein Toast",
    tag: "Creamy mashed avocado with lemon & chilli flakes topped with velvety poached eggs! 🥑",
    e: "🥑", base: 1, time: "10 min", diff: "Medium", tags: ["protein", "quick"],
    cal: 360, protein: 15, carbs: 24, fat: 23,
    subs: { "Avocado": "Mashed edamame or hummus" },
    ings: [
      { n: "Ripe avocado", a: 0.5, u: "" }, { n: "Eggs", a: 2, u: "" },
      { n: "Sourdough/whole wheat toast", a: 2, u: "slices" }, { n: "Lemon juice & chilli flakes", a: 1, u: "tsp", spice: true }
    ],
    steps: [
      { t: "Mash avocado", s: "Mash avocado with lemon juice, salt, and chilli flakes; spread on toast." },
      { t: "Poach eggs", s: "Swirl simmering water with a drop of vinegar, slide eggs in, and poach 3 min.", time: 3 }
    ],
    notes: "Pat poached eggs dry on a paper towel before placing on toast!"
  },
  {
    name: "Scrambled Paneer Toast", sub: "Paneer Bhurji Open Toast",
    tag: "Spiced paneer bhurji piled onto crispy garlic-buttered toast — vegetarian protein bomb! 🧀",
    e: "🧀", base: 2, time: "12 min", diff: "Super Easy", tags: ["veg", "protein", "quick"],
    cal: 340, protein: 17, carbs: 26, fat: 18,
    subs: { "Paneer": "Tofu" },
    ings: [
      { n: "Paneer (crumbled)", a: 150, u: "g" }, { n: "Bread slices", a: 4, u: "slices" },
      { n: "Onion & tomato", a: 0.75, u: "cup" }, { n: "Turmeric & pav bhaji masala", a: 1, u: "tsp" },
      { n: "Butter", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Make paneer bhurji", s: "Sauté onion, tomato, and spices in butter; toss crumbled paneer for 3 min.", time: 5 },
      { t: "Pile on toast", s: "Spoon hot bhurji over buttered toast and garnish with coriander!" }
    ],
    notes: "Top with grated cheese and broil 1 min if you want it extra decadent!"
  },
  {
    name: "Protein Smoothie Bowl", sub: "Thick Berry & Banana Bowl",
    tag: "Spoonable frozen banana-berry protein bowl topped with chia seeds, almonds & granola! 🍓",
    e: "🍓", base: 1, time: "5 min", diff: "Super Easy", tags: ["veg", "protein", "quick", "sweet"],
    cal: 350, protein: 24, carbs: 46, fat: 8,
    subs: { "Protein powder": "3 tbsp Greek yogurt + 1 tbsp peanut butter" },
    ings: [
      { n: "Frozen banana", a: 1, u: "large" }, { n: "Mixed berries", a: 0.5, u: "cup" },
      { n: "Whey/plant protein powder", a: 1, u: "scoop" }, { n: "Milk or almond milk", a: 0.5, u: "cup" },
      { n: "Chia seeds & almonds", a: 2, u: "tbsp", f: "garnish" }
    ],
    steps: [
      { t: "Blend thick", s: "Blend frozen banana, berries, protein powder, and milk until thick and creamy." },
      { t: "Top & serve", s: "Pour into a bowl and decorate with chia seeds and sliced almonds." }
    ],
    notes: "Use minimal milk so it stays thick enough to eat with a spoon!"
  },
  {
    name: "Sattu Protein Shake", sub: "Desi Gym-Bro Cooler",
    tag: "Cooling, natural 20g-protein desi drink made with roasted chana sattu, lemon & roasted cumin! 💪",
    e: "🥤", base: 1, time: "3 min", diff: "Super Easy", tags: ["veg", "protein", "quick", "budget"],
    cal: 210, protein: 16, carbs: 28, fat: 4,
    subs: { "Water": "Buttermilk (chaas)" },
    ings: [
      { n: "Chana sattu", a: 4, u: "tbsp" }, { n: "Chilled water", a: 1.5, u: "cups" },
      { n: "Lemon juice", a: 1, u: "tbsp" }, { n: "Roasted cumin & black salt", a: 0.5, u: "tsp" }
    ],
    steps: [
      { t: "Whisk lump-free", s: "Mix sattu with a splash of water into a paste first, then top up with chilled water, lemon, cumin, and black salt." }
    ],
    notes: "Zero artificial supplements — pure traditional Indian plant protein!"
  },
  {
    name: "Sprouted Kala Chana Chaat", sub: "Crunchy Black Chickpea Salad",
    tag: "Zesty, high-fiber sprouted black chana tossed with cucumber, tomato, lemon & mint! 🥗",
    e: "🥗", base: 2, time: "10 min", diff: "Super Easy", tags: ["veg", "protein", "quick", "budget"],
    cal: 210, protein: 12, carbs: 34, fat: 3,
    subs: { "Kala chana sprouts": "Boiled kala chana" },
    ings: [
      { n: "Sprouted kala chana (lightly steamed)", a: 1.5, u: "cups" }, { n: "Onion, tomato & cucumber", a: 1, u: "cup" },
      { n: "Green chilli", a: 1, u: "", spice: true }, { n: "Chaat masala & lemon juice", a: 1.5, u: "tbsp" }
    ],
    steps: [
      { t: "Toss together", s: "Mix steamed kala chana sprouts with chopped veggies, chilli, chaat masala, and lemon juice." }
    ],
    notes: "Lightly steaming sprouts for 3 minutes makes them super easy to digest!"
  },
  {
    name: "Chickpea Chilla", sub: "Chole Flour Savory Crepe",
    tag: "Crisp, high-protein Kabuli chana flour pancakes stuffed with herbs and veggies! 🥞",
    e: "🥞", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "protein", "quick"],
    cal: 250, protein: 12, carbs: 36, fat: 6,
    subs: { "Chickpea flour": "Besan" },
    ings: [
      { n: "Chickpea flour", a: 1, u: "cup" }, { n: "Onion & spinach (chopped)", a: 0.75, u: "cup" },
      { n: "Cumin & turmeric", a: 0.5, u: "tsp" }, { n: "Oil", a: 1, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Make batter", s: "Whisk chickpea flour with water, spices, salt, and veggies into a pourable batter." },
      { t: "Cook crisp", s: "Spread on hot greased tawa and cook 2 min per side.", time: 4 }
    ],
    notes: "Great egg-free 'omelette' substitute!"
  },
  {
    name: "Tofu Bhurji", sub: "Vegan Protein Scramble",
    tag: "Plant-based scrambled tofu cooked with turmeric, onions, tomatoes & nutritional yeast/spices! 🌱",
    e: "🌱", base: 2, time: "12 min", diff: "Super Easy", tags: ["veg", "protein", "quick"],
    cal: 230, protein: 18, carbs: 9, fat: 14,
    subs: { "Firm tofu": "Paneer" },
    ings: [
      { n: "Firm tofu (crumbled)", a: 200, u: "g" }, { n: "Onion & tomato", a: 1, u: "cup" },
      { n: "Turmeric & garam masala", a: 1, u: "tsp" }, { n: "Green chilli", a: 1, u: "", spice: true },
      { n: "Oil", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Sauté masala", s: "Cook onion, tomato, chilli, and spices in oil for 4 min.", time: 4 },
      { t: "Scramble tofu", s: "Add crumbled tofu and cook 4 min until flavours absorb.", time: 4 }
    ],
    notes: "A pinch of black salt (kala namak) gives tofu an eggy aroma!"
  },
  {
    name: "Soya Keema Pav", sub: "High-Protein Veg Keema",
    tag: "Juicy, spiced soya granules cooked in rich onion-tomato masala with buttered pav! 💪",
    e: "🍞", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "protein", "budget"],
    cal: 380, protein: 24, carbs: 46, fat: 11,
    subs: { "Soya granules": "Minced mushrooms" },
    ings: [
      { n: "Soya granules (boiled & squeezed)", a: 1, u: "cup" }, { n: "Onion & tomato", a: 1.5, u: "cups" },
      { n: "Ginger-garlic paste & garam masala", a: 1, u: "tbsp" }, { n: "Ladi pav", a: 4, u: "" },
      { n: "Butter", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Cook keema", s: "Sauté onion, ginger-garlic, tomato, and spices; add boiled soya granules and simmer 6 min.", time: 8 },
      { t: "Serve with pav", s: "Serve hot with butter-toasted pav and lemon wedges!" }
    ],
    notes: "24g of protein per serving — tastes just like street keema!"
  },
  {
    name: "Grilled Chicken Sandwich", sub: "High-Protein Cafe Club",
    tag: "Juicy herb-grilled shredded chicken with light mayo, mustard & crunchy lettuce! 🥪",
    e: "🥪", base: 2, time: "15 min", diff: "Easy", tags: ["protein", "quick"],
    cal: 390, protein: 28, carbs: 32, fat: 16,
    subs: { "Mayonnaise": "Hung curd" },
    ings: [
      { n: "Cooked shredded chicken", a: 1.5, u: "cups" }, { n: "Bread slices", a: 4, u: "slices" },
      { n: "Yogurt/mayo & mustard", a: 2, u: "tbsp" }, { n: "Black pepper & oregano", a: 0.5, u: "tsp", spice: true },
      { n: "Butter", a: 1, u: "tbsp" }
    ],
    steps: [
      { t: "Mix filling", s: "Toss shredded chicken with mayo/yogurt, mustard, pepper, and salt." },
      { t: "Grill", s: "Spread between bread slices and grill with butter until crisp and golden.", time: 4 }
    ],
    notes: "Swap mayo for hung curd to keep it extra lean!"
  },
  {
    name: "Egg Muffin Cups", sub: "Baked Protein Bites",
    tag: "Meal-prep friendly baked egg & veggie cups — grab and go on busy mornings! 🧁",
    e: "🧁", base: 3, time: "20 min", diff: "Super Easy", tags: ["protein"],
    cal: 190, protein: 14, carbs: 4, fat: 13,
    subs: { "Oven": "Steam in idli moulds" },
    ings: [
      { n: "Eggs", a: 6, u: "" }, { n: "Bell pepper, onion & spinach", a: 1, u: "cup" },
      { n: "Grated cheese", a: 0.25, u: "cup" }, { n: "Pepper & salt", a: 0.5, u: "tsp", spice: true }
    ],
    steps: [
      { t: "Pour into muffin tin", s: "Divide chopped veggies into greased muffin cups, pour beaten eggs + cheese over." },
      { t: "Bake", s: "Bake at 180°C for 15 min (or steam in idli moulds 10 min) until set.", time: 15 }
    ],
    notes: "Stores in the fridge for 4 days — reheat in 30 seconds!"
  },
  {
    name: "Cottage Cheese & Fruit Bowl", sub: "Paneer-Yogurt Sweet Bowl",
    tag: "No-cook high-protein bowl of whipped curd/paneer, seasonal fruits, honey & walnuts! 🍇",
    e: "🍇", base: 1, time: "5 min", diff: "Super Easy", tags: ["veg", "protein", "quick", "sweet"],
    cal: 310, protein: 18, carbs: 28, fat: 14,
    subs: { "Hung curd": "Greek yogurt" },
    ings: [
      { n: "Hung curd or soft paneer", a: 0.75, u: "cup" }, { n: "Chopped fruits (apple, banana, berries)", a: 1, u: "cup" },
      { n: "Honey", a: 1, u: "tbsp" }, { n: "Walnuts & pumpkin seeds", a: 2, u: "tbsp", f: "garnish" }
    ],
    steps: [
      { t: "Whip & top", s: "Whisk hung curd with honey until silky, top with fresh fruit and crunchy nuts." }
    ],
    notes: "Sprinkle a pinch of cinnamon for extra warmth!"
  },
  {
    name: "Peanut Butter Banana Toast", sub: "Classic Pre-Workout Fuel",
    tag: "Crunchy toast slathered with creamy peanut butter, sliced banana, chia seeds & honey! 🍌",
    e: "🍌", base: 1, time: "4 min", diff: "Super Easy", tags: ["veg", "protein", "quick", "sweet", "budget"],
    cal: 340, protein: 12, carbs: 42, fat: 15,
    subs: { "Peanut butter": "Almond butter" },
    ings: [
      { n: "Whole wheat bread", a: 2, u: "slices" }, { n: "Peanut butter", a: 2, u: "tbsp" },
      { n: "Ripe banana (sliced)", a: 1, u: "" }, { n: "Chia seeds & honey", a: 1, u: "tsp", f: "garnish" }
    ],
    steps: [
      { t: "Toast & layer", s: "Toast bread crisp, spread peanut butter, layer banana slices, and drizzle honey & chia seeds." }
    ],
    notes: "Instant energy before a morning workout or commute!"
  },
  {
    name: "Rajma Salad Bowl", sub: "Mexican-Desi Protein Bowl",
    tag: "Hearty kidney bean breakfast salad with sweet corn, capsicum, avocado/curd & lime! 🥗",
    e: "🥗", base: 2, time: "10 min", diff: "Super Easy", tags: ["veg", "protein", "quick"],
    cal: 290, protein: 14, carbs: 46, fat: 6,
    subs: { "Rajma": "Black beans or chickpeas" },
    ings: [
      { n: "Boiled rajma (kidney beans)", a: 1.5, u: "cups" }, { n: "Sweet corn & capsicum", a: 0.75, u: "cup" },
      { n: "Onion & tomato", a: 0.5, u: "cup" }, { n: "Cumin, chilli & lemon juice", a: 1.5, u: "tbsp", spice: true }
    ],
    steps: [
      { t: "Toss bowl", s: "Combine boiled rajma, corn, veggies, cumin, chilli, lemon juice, and coriander." }
    ],
    notes: "Top with a spoonful of hung curd or salsa!"
  },
  {
    name: "Egg Drop Curry & Toast", sub: "Quick Muttai Curry",
    tag: "Light coconut-spiced curry with poached eggs served with crisp buttered toast! 🍛",
    e: "🍛", base: 2, time: "18 min", diff: "Easy", tags: ["protein"],
    cal: 360, protein: 17, carbs: 26, fat: 20,
    subs: { "Coconut milk": "Tomato-onion gravy" },
    ings: [
      { n: "Eggs", a: 3, u: "" }, { n: "Onion & tomato", a: 1, u: "cup" },
      { n: "Coconut milk", a: 0.75, u: "cup" }, { n: "Turmeric & garam masala", a: 1, u: "tsp" },
      { n: "Toast", a: 4, u: "slices" }
    ],
    steps: [
      { t: "Simmer curry", s: "Sauté onion, tomato, and spices; add coconut milk and simmer 4 min.", time: 6 },
      { t: "Drop eggs", s: "Crack eggs directly into simmering curry, cover 4 min until set, and serve with toast.", time: 4 }
    ],
    notes: "No boiling or peeling eggs required!"
  },
  {
    name: "Chicken Keema Paratha", sub: "Loaded Non-Veg Flatbread",
    tag: "Crispy ghee-roasted paratha stuffed with spicy minced chicken and fresh mint! 🍖",
    e: "🫓", base: 2, time: "30 min", diff: "Medium", tags: ["protein"],
    cal: 430, protein: 26, carbs: 42, fat: 17,
    subs: { "Chicken keema": "Egg bhurji stuffing" },
    ings: [
      { n: "Whole wheat flour", a: 1.5, u: "cups" }, { n: "Cooked dry chicken keema", a: 1, u: "cup" },
      { n: "Mint & coriander", a: 2, u: "tbsp" }, { n: "Garam masala", a: 0.5, u: "tsp" },
      { n: "Ghee", a: 2, u: "tbsp" }
    ],
    steps: [
      { t: "Mix filling", s: "Combine cooled dry chicken keema with chopped mint and garam masala." },
      { t: "Stuff & roast", s: "Stuff into wheat dough, roll gently, and roast with ghee until golden.", time: 5 }
    ],
    notes: "Serve with chilled raita and pickled onions!"
  },

  // ═══ 5. CHILLA, PANCAKES, CREPES & WAFFLES (25) ═══
  {
    name: "Oats Chilla", sub: "Savory Oats Gram Flour Crepe",
    tag: "Light, fiber-rich savory pancakes made with powdered oats, besan, veggies & ajwain! 🥞",
    e: "🥞", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "protein", "quick"],
    cal: 230, protein: 10, carbs: 32, fat: 7,
    subs: { "Oats": "Sooji" },
    ings: [
      { n: "Oats (powdered)", a: 1, u: "cup" }, { n: "Besan", a: 2, u: "tbsp" },
      { n: "Onion & tomato (chopped)", a: 0.75, u: "cup" }, { n: "Ajwain & turmeric", a: 0.5, u: "tsp" },
      { n: "Oil", a: 1, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Make batter", s: "Whisk powdered oats, besan, spices, veggies, salt, and water into a smooth batter." },
      { t: "Cook on tawa", s: "Pour ladles onto hot greased tawa and cook 2 min per side until golden.", time: 4 }
    ],
    notes: "Zero-guilt breakfast that keeps you full till lunch!"
  },
  {
    name: "Suji Chilla", sub: "Crispy Rava Vegetable Pancake",
    tag: "Golden, lacy semolina pancakes mixed with curd, capsicum, carrot & cumin! 🥕",
    e: "🥞", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "quick", "budget"],
    cal: 250, protein: 7, carbs: 40, fat: 7,
    subs: { "Curd": "Buttermilk" },
    ings: [
      { n: "Suji (semolina)", a: 1, u: "cup" }, { n: "Curd", a: 0.5, u: "cup" },
      { n: "Grated carrot & capsicum", a: 0.75, u: "cup" }, { n: "Green chilli", a: 1, u: "", spice: true },
      { n: "Oil", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Soak suji", s: "Whisk suji, curd, water, and salt; rest 10 min.", time: 10 },
      { t: "Cook crisp", s: "Stir in veggies and cook thin rounds on greased tawa until crisp.", time: 4 }
    ],
    notes: "Add 1 tbsp rice flour for extra crispy edges!"
  },
  {
    name: "Rice Flour Chilla", sub: "Chawal Ke Aate Ka Cheela",
    tag: "Gluten-free, super-crispy rice flour crepes flavored with cumin, onion & coriander! 🌾",
    e: "🥞", base: 2, time: "12 min", diff: "Super Easy", tags: ["veg", "quick", "budget"],
    cal: 240, protein: 4, carbs: 44, fat: 6,
    subs: { "Rice flour": "Jowar flour" },
    ings: [
      { n: "Rice flour", a: 1, u: "cup" }, { n: "Onion (finely chopped)", a: 1, u: "small" },
      { n: "Cumin & green chilli", a: 1, u: "tsp", spice: true }, { n: "Oil", a: 1.5, u: "tbsp" },
      { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Whisk thin", s: "Mix rice flour, onion, cumin, chilli, salt, and 1.5 cups water into a thin batter." },
      { t: "Swirl & crisp", s: "Pour onto hot oiled tawa and cook until edges lift and crisp.", time: 4 }
    ],
    notes: "Serve hot with garlic-tomato chutney!"
  },
  {
    name: "Palak Besan Chilla", sub: "Green Spinach Protein Crepe",
    tag: "Vibrant emerald-green spinach & besan pancakes — iron and protein in every bite! 💚",
    e: "💚", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "protein", "quick"],
    cal: 220, protein: 11, carbs: 26, fat: 7,
    subs: { "Spinach puree": "Finely chopped methi" },
    ings: [
      { n: "Besan", a: 1, u: "cup" }, { n: "Spinach (pureed)", a: 0.75, u: "cup" },
      { n: "Garlic & green chilli", a: 1, u: "tsp", spice: true }, { n: "Oil", a: 1, u: "tbsp" },
      { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Blend batter", s: "Whisk besan, spinach puree, garlic, chilli, salt, and water into smooth batter." },
      { t: "Cook", s: "Spread on hot tawa and cook 2 min per side with a brush of oil.", time: 4 }
    ],
    notes: "Roll up with paneer bhurji inside for a mega-protein wrap!"
  },
  {
    name: "Paneer Stuffed Chilla", sub: "Wedding-Style Besan Chilla",
    tag: "Crispy golden besan chilla stuffed with spiced paneer, beetroot & coriander — shaadi style! 🧀",
    e: "🧀", base: 2, time: "18 min", diff: "Easy", tags: ["veg", "protein"],
    cal: 310, protein: 16, carbs: 26, fat: 15,
    subs: { "Paneer": "Tofu" },
    ings: [
      { n: "Besan", a: 1, u: "cup" }, { n: "Grated paneer", a: 100, u: "g" },
      { n: "Grated beetroot & onion", a: 0.5, u: "cup" }, { n: "Chaat masala", a: 1, u: "tsp" },
      { n: "Oil or ghee", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Cook thin chilla", s: "Spread smooth besan batter thin on a hot tawa and crisp both sides." },
      { t: "Stuff & fold", s: "Top with paneer-beetroot-chaat masala mix, fold in half, and serve with tamarind chutney!", time: 4 }
    ],
    notes: "Just like Delhi wedding chaat counters!"
  },
  {
    name: "Zucchini & Carrot Chilla", sub: "Veggie-Loaded Savory Pancake",
    tag: "Juicy grated zucchini and carrot bound with besan and herbs — light & colorful! 🥒",
    e: "🥒", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "quick"],
    cal: 210, protein: 8, carbs: 28, fat: 6,
    subs: { "Zucchini": "Lauki (bottle gourd)" },
    ings: [
      { n: "Grated zucchini & carrot", a: 1.5, u: "cups" }, { n: "Besan", a: 0.75, u: "cup" },
      { n: "Rice flour", a: 2, u: "tbsp" }, { n: "Black pepper & cumin", a: 1, u: "tsp", spice: true },
      { n: "Oil", a: 1, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Mix veggies & flour", s: "Combine grated veggies with besan, rice flour, spices, and salt (add water only if needed)." },
      { t: "Pan-cook", s: "Spoon onto oiled skillet, flatten slightly, and cook 3 min per side.", time: 6 }
    ],
    notes: "Zucchini releases water, so add water sparingly!"
  },
  {
    name: "Jowar Chilla", sub: "Sorghum Millet Pancake",
    tag: "Earthy, gluten-free jowar flour chilla with curd, green chillies & sesame seeds! 🌾",
    e: "🌾", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "quick", "budget"],
    cal: 240, protein: 7, carbs: 38, fat: 6,
    subs: { "Jowar flour": "Bajra flour" },
    ings: [
      { n: "Jowar flour", a: 1, u: "cup" }, { n: "Curd", a: 0.25, u: "cup" },
      { n: "Onion & coriander", a: 0.5, u: "cup" }, { n: "Sesame seeds", a: 1, u: "tsp" },
      { n: "Oil", a: 1, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Whisk batter", s: "Mix jowar flour, curd, onion, sesame, salt, and water into a thick pourable batter." },
      { t: "Cook", s: "Spread on hot greased tawa and cook 2–3 min per side.", time: 5 }
    ],
    notes: "Great summer millet breakfast!"
  },
  {
    name: "Banana Oat Pancakes", sub: "Flourless 3-Ingredient Pancakes",
    tag: "Naturally sweet, fluffy pancakes blended from ripe bananas, oats & milk/eggs! 🍌",
    e: "🥞", base: 2, time: "12 min", diff: "Super Easy", tags: ["veg", "quick", "sweet"],
    cal: 280, protein: 9, carbs: 48, fat: 6,
    subs: { "Milk": "Almond or oat milk" },
    ings: [
      { n: "Ripe bananas", a: 2, u: "medium" }, { n: "Rolled oats", a: 1, u: "cup" },
      { n: "Milk", a: 0.5, u: "cup" }, { n: "Cinnamon & baking powder", a: 1, u: "tsp" },
      { n: "Butter or coconut oil", a: 1, u: "tbsp" }
    ],
    steps: [
      { t: "Blend smooth", s: "Blend bananas, oats, milk, cinnamon, and baking powder until smooth." },
      { t: "Cook pancakes", s: "Pour small rounds onto greased pan on low-medium heat; flip when bubbles form.", time: 5 }
    ],
    notes: "Zero refined sugar — top with honey and berries!"
  },
  {
    name: "Whole Wheat Jaggery Pancakes", sub: "Atta & Gud Pancakes",
    tag: "Wholesome Indian-style fluffy pancakes sweetened with jaggery and cardamom! 🍯",
    e: "🥞", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "quick", "sweet", "budget"],
    cal: 300, protein: 7, carbs: 52, fat: 7,
    subs: { "Jaggery": "Brown sugar" },
    ings: [
      { n: "Whole wheat flour (atta)", a: 1, u: "cup" }, { n: "Powdered jaggery", a: 3, u: "tbsp" },
      { n: "Milk", a: 1, u: "cup" }, { n: "Baking powder & cardamom", a: 1, u: "tsp" },
      { n: "Ghee", a: 1.5, u: "tbsp" }
    ],
    steps: [
      { t: "Whisk batter", s: "Dissolve jaggery in milk, whisk in atta, baking powder, and cardamom." },
      { t: "Cook in ghee", s: "Ladle onto greased pan and cook 2 min per side until golden.", time: 4 }
    ],
    notes: "Smells heavenly with elaichi and desi ghee!"
  },
  {
    name: "Buckwheat (Kuttu) Chilla", sub: "Fasting-Friendly Crepe",
    tag: "Nutty, gluten-free buckwheat pancakes with grated potato, cumin & rock salt! 🌿",
    e: "🥞", base: 2, time: "15 min", diff: "Easy", tags: ["veg", "quick"],
    cal: 260, protein: 7, carbs: 42, fat: 7,
    subs: { "Kuttu flour": "Singhara (water chestnut) flour" },
    ings: [
      { n: "Kuttu (buckwheat) flour", a: 1, u: "cup" }, { n: "Grated raw potato", a: 0.5, u: "cup" },
      { n: "Green chilli & cumin", a: 1, u: "tsp", spice: true }, { n: "Ghee", a: 1.5, u: "tbsp" },
      { n: "Sendha namak (rock salt)", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Mix batter", s: "Whisk kuttu flour, grated potato, chilli, cumin, rock salt, and water." },
      { t: "Crisp on tawa", s: "Cook on medium heat with ghee until crisp and golden.", time: 5 }
    ],
    notes: "Perfect for Navratri fasting or anytime gluten-free eating!"
  },
  {
    name: "Rajgira Paratha", sub: "Amaranth Flatbread",
    tag: "Soft, nutty amaranth & mashed potato flatbread — great with chilled peanut curd! 🥜",
    e: "🫓", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "protein"],
    cal: 290, protein: 8, carbs: 44, fat: 9,
    subs: { "Rajgira flour": "Kuttu flour" },
    ings: [
      { n: "Rajgira (amaranth) flour", a: 1, u: "cup" }, { n: "Boiled potato (mashed)", a: 1, u: "medium" },
      { n: "Crushed peanuts", a: 2, u: "tbsp" }, { n: "Ghee", a: 1.5, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Knead with potato", s: "Knead rajgira flour with mashed potato, peanuts, and salt (potato binds it!)." },
      { t: "Pat & roast", s: "Pat between plastic sheets and roast on tawa with ghee.", time: 5 }
    ],
    notes: "Amaranth is a complete plant protein!"
  },
  {
    name: "Eggless Chocolate Pancakes", sub: "Double Cocoa Breakfast",
    tag: "Rich, fluffy cafe-style cocoa pancakes topped with banana slices and choco chips! 🍫",
    e: "🍫", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "quick", "sweet"],
    cal: 340, protein: 8, carbs: 54, fat: 10,
    subs: { "Maida": "Whole wheat flour" },
    ings: [
      { n: "Flour (atta or maida)", a: 1, u: "cup" }, { n: "Cocoa powder", a: 2, u: "tbsp" },
      { n: "Sugar", a: 3, u: "tbsp" }, { n: "Milk", a: 1, u: "cup" },
      { n: "Baking powder", a: 1, u: "tsp" }, { n: "Butter", a: 1.5, u: "tbsp" }
    ],
    steps: [
      { t: "Mix dry & wet", s: "Whisk flour, cocoa, sugar, and baking powder; stir in milk and melted butter." },
      { t: "Cook fluffy", s: "Pour onto low-heat pan, dot with choco chips, and flip once bubbles pop.", time: 5 }
    ],
    notes: "Weekend treat that feels like dessert for breakfast!"
  },
  {
    name: "Apple Cinnamon Pancakes", sub: "Warm Spiced Grated Apple",
    tag: "Tender pancakes studded with sweet grated apple and warm cinnamon! 🍎",
    e: "🍎", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "quick", "sweet"],
    cal: 290, protein: 7, carbs: 48, fat: 8,
    subs: { "Apple": "Pear" },
    ings: [
      { n: "Whole wheat flour", a: 1, u: "cup" }, { n: "Apple (grated)", a: 1, u: "medium" },
      { n: "Milk", a: 0.75, u: "cup" }, { n: "Cinnamon & baking powder", a: 1.5, u: "tsp" },
      { n: "Butter", a: 1.5, u: "tbsp" }
    ],
    steps: [
      { t: "Fold in apple", s: "Whisk flour, milk, baking powder, cinnamon, and 2 tbsp sugar; fold in grated apple." },
      { t: "Cook", s: "Cook on buttered skillet 2 min per side until golden.", time: 5 }
    ],
    notes: "Drizzle with warm honey or maple syrup!"
  },
  {
    name: "Blueberry Yogurt Pancakes", sub: "Tangy Berry Pancakes",
    tag: "Extra-fluffy yogurt pancakes bursting with juicy blueberries! 🫐",
    e: "🫐", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "quick", "sweet"],
    cal: 310, protein: 9, carbs: 48, fat: 9,
    subs: { "Blueberries": "Chopped strawberries or mango" },
    ings: [
      { n: "Flour", a: 1, u: "cup" }, { n: "Curd / Greek yogurt", a: 0.5, u: "cup" },
      { n: "Milk", a: 0.5, u: "cup" }, { n: "Blueberries", a: 0.5, u: "cup" },
      { n: "Baking powder & sugar", a: 2, u: "tbsp" }, { n: "Butter", a: 1.5, u: "tbsp" }
    ],
    steps: [
      { t: "Whisk thick batter", s: "Mix flour, yogurt, milk, sugar, and baking powder." },
      { t: "Dot berries & cook", s: "Pour batter, press blueberries in, and cook 2 min per side.", time: 5 }
    ],
    notes: "Yogurt makes these pancakes ridiculously tender!"
  },
  {
    name: "Crispy Belgian Waffles", sub: "Golden Grid Waffles",
    tag: "Light, airy, crisp-pocketed waffles perfect with whipped cream, honey or fruit! 🧇",
    e: "🧇", base: 2, time: "15 min", diff: "Easy", tags: ["veg", "sweet"],
    cal: 360, protein: 8, carbs: 50, fat: 14,
    subs: { "Waffle iron": "Grill toaster" },
    ings: [
      { n: "Flour", a: 1, u: "cup" }, { n: "Milk", a: 0.75, u: "cup" },
      { n: "Melted butter", a: 3, u: "tbsp" }, { n: "Cornflour (for crispness)", a: 2, u: "tbsp" },
      { n: "Baking powder & sugar", a: 2, u: "tbsp" }
    ],
    steps: [
      { t: "Mix batter", s: "Whisk dry ingredients, then stir in milk, melted butter, and vanilla." },
      { t: "Crisp in waffle iron", s: "Pour into preheated greased waffle iron and cook 4 min until golden crisp.", time: 4 }
    ],
    notes: "Cornflour is the secret to bakery-style crispy waffles!"
  },
  {
    name: "Savory Herb Waffles", sub: "Cheesy Masala Waffle",
    tag: "Crispy savory waffles loaded with cheddar, corn, oregano & chilli flakes! 🧇",
    e: "🧇", base: 2, time: "15 min", diff: "Easy", tags: ["veg"],
    cal: 350, protein: 11, carbs: 38, fat: 17,
    subs: { "Cheddar": "Paneer + mozzarella" },
    ings: [
      { n: "Flour", a: 1, u: "cup" }, { n: "Milk", a: 0.75, u: "cup" },
      { n: "Grated cheese & sweet corn", a: 0.75, u: "cup" }, { n: "Oregano & chilli flakes", a: 1, u: "tsp", spice: true },
      { n: "Melted butter", a: 2, u: "tbsp" }
    ],
    steps: [
      { t: "Fold cheese & corn", s: "Mix flour, milk, butter, baking powder, cheese, corn, and herbs." },
      { t: "Cook crisp", s: "Cook in waffle maker for 4–5 min until golden.", time: 5 }
    ],
    notes: "Top with a fried egg or garlic dip!"
  },
  {
    name: "Malpua", sub: "Cardamom-Fennel Sweet Pancakes",
    tag: "Traditional crispy-edged, syrup-soaked Indian sweet pancakes with fennel & rabri! 🍯",
    e: "🍯", base: 3, time: "25 min", diff: "Medium", tags: ["veg", "sweet"],
    cal: 390, protein: 6, carbs: 58, fat: 15,
    subs: { "Khoya (mawa)": "2 tbsp milk powder" },
    ings: [
      { n: "Maida or atta", a: 1, u: "cup" }, { n: "Milk", a: 1, u: "cup" },
      { n: "Fennel seeds & cardamom", a: 1, u: "tsp" }, { n: "Sugar (for syrup)", a: 0.75, u: "cup" },
      { n: "Ghee (for shallow frying)", a: 0.5, u: "cup" }
    ],
    steps: [
      { t: "Make batter & syrup", s: "Whisk flour, milk, fennel, and cardamom into smooth batter. Simmer sugar + 1/2 cup water for 5 min.", time: 5 },
      { t: "Fry & dip", s: "Shallow-fry small discs in ghee until crisp edges form, then soak in warm syrup 2 min!", time: 6 }
    ],
    notes: "Garnish with slivered pistachios and rose petals!"
  },
  {
    name: "Sweet Puda (Meetha Cheela)", sub: "Punjabi Jaggery Crepe",
    tag: "Nostalgic rainy-morning Punjabi sweet wheat crepes flavored with fennel & jaggery! 🌧️",
    e: "🥞", base: 2, time: "12 min", diff: "Super Easy", tags: ["veg", "quick", "sweet", "budget"],
    cal: 270, protein: 6, carbs: 48, fat: 6,
    subs: { "Jaggery": "Sugar" },
    ings: [
      { n: "Whole wheat flour", a: 1, u: "cup" }, { n: "Jaggery (melted in 1 cup water)", a: 0.5, u: "cup" },
      { n: "Fennel seeds (saunf)", a: 1, u: "tsp" }, { n: "Ghee", a: 1.5, u: "tbsp" }
    ],
    steps: [
      { t: "Make sweet batter", s: "Whisk atta and fennel into cooled jaggery water until smooth." },
      { t: "Cook on tawa", s: "Spread thin on greased tawa and cook with ghee until caramelized.", time: 4 }
    ],
    notes: "Pairs amazingly with mango pickle (sweet + tangy combo)!"
  },
  {
    name: "Corn & Cheese Fritters", sub: "Crispy Sweet Corn Pakora",
    tag: "Golden pan-fried sweet corn, cheese & herb fritters — crunchy outside, gooey inside! 🌽",
    e: "🌽", base: 2, time: "15 min", diff: "Easy", tags: ["veg", "quick"],
    cal: 310, protein: 10, carbs: 34, fat: 15,
    subs: { "Cheese": "Grated paneer" },
    ings: [
      { n: "Sweet corn", a: 1, u: "cup" }, { n: "Grated cheese", a: 0.5, u: "cup" },
      { n: "Besan & rice flour", a: 0.5, u: "cup" }, { n: "Green chilli & coriander", a: 2, u: "tbsp", spice: true },
      { n: "Oil", a: 2, u: "tbsp" }
    ],
    steps: [
      { t: "Mix fritter batter", s: "Combine corn, cheese, flours, chilli, salt, and 2 tbsp water." },
      { t: "Pan-fry", s: "Drop spoonfuls onto oiled skillet and crisp 3 min per side.", time: 6 }
    ],
    notes: "Serve with sriracha or green chutney!"
  },
  {
    name: "Desi Cabbage Pancake", sub: "Patta Gobhi Cheela",
    tag: "Crunchy shredded cabbage, carrot & spring onion bound in a savory herb batter! 🥬",
    e: "🥬", base: 2, time: "15 min", diff: "Easy", tags: ["veg", "quick", "budget"],
    cal: 220, protein: 8, carbs: 28, fat: 8,
    subs: { "Eggs (optional)": "Besan + rice flour" },
    ings: [
      { n: "Shredded cabbage", a: 1.5, u: "cups" }, { n: "Grated carrot", a: 0.5, u: "cup" },
      { n: "Besan or flour", a: 0.5, u: "cup" }, { n: "Soy sauce or chaat masala", a: 1, u: "tsp" },
      { n: "Oil", a: 1.5, u: "tbsp" }
    ],
    steps: [
      { t: "Toss veggies", s: "Mix shredded cabbage, carrot, flour, spices, and minimal water." },
      { t: "Crisp in pan", s: "Press into a thick round in oiled pan and cook covered 4 min per side.", time: 8 }
    ],
    notes: "Drizzle with schezwan sauce or mayo for street-style flavour!"
  },
  {
    name: "Aloo Chilla", sub: "Instant Raw Potato Rosti",
    tag: "Crispy grated potato pancakes with black pepper, cumin & coriander — zero flour! 🥔",
    e: "🥔", base: 2, time: "15 min", diff: "Easy", tags: ["veg", "quick", "budget"],
    cal: 250, protein: 4, carbs: 38, fat: 9,
    subs: { "Cornflour": "Rice flour" },
    ings: [
      { n: "Raw potatoes (grated & squeezed)", a: 2, u: "medium" }, { n: "Cornflour", a: 2, u: "tbsp" },
      { n: "Black pepper & cumin", a: 1, u: "tsp", spice: true }, { n: "Oil or butter", a: 2, u: "tbsp" },
      { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Squeeze & mix", s: "Squeeze water from grated potatoes; mix with cornflour, pepper, cumin, and salt." },
      { t: "Crisp", s: "Flatten thin in hot buttered pan and fry until golden and crunchy.", time: 6 }
    ],
    notes: "Basically a desi hashbrown!"
  },
  {
    name: "Beetroot Chilla", sub: "Pink Power Pancake",
    tag: "Vibrant magenta beetroot & oats/besan pancakes — antioxidant-rich & gorgeous! 🩷",
    e: "🩷", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "protein", "quick"],
    cal: 220, protein: 9, carbs: 30, fat: 6,
    subs: { "Grated beetroot": "Beetroot puree" },
    ings: [
      { n: "Grated beetroot", a: 0.75, u: "cup" }, { n: "Besan", a: 0.75, u: "cup" },
      { n: "Oats (powdered)", a: 0.25, u: "cup" }, { n: "Ginger & chilli", a: 1, u: "tsp", spice: true },
      { n: "Oil", a: 1, u: "tbsp" }, { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Mix batter", s: "Whisk beetroot, besan, oats, ginger, chilli, salt, and water." },
      { t: "Cook", s: "Spread on hot tawa and cook 2 min per side.", time: 4 }
    ],
    notes: "Serve with white mint-yogurt dip for stunning colour contrast!"
  },
  {
    name: "Quinoa Chilla", sub: "High-Protein Supergrain Crepe",
    tag: "Crispy soaked-and-blended quinoa crepes loaded with spinach, ginger & cumin! 🌱",
    e: "🌱", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "protein"],
    cal: 240, protein: 11, carbs: 34, fat: 6,
    subs: { "Quinoa": "Moong dal" },
    ings: [
      { n: "Quinoa (soaked 2 hrs)", a: 1, u: "cup" }, { n: "Spinach & coriander", a: 0.5, u: "cup" },
      { n: "Ginger & green chilli", a: 1, u: "tsp", spice: true }, { n: "Oil", a: 1, u: "tbsp" },
      { n: "Salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Blend smooth", s: "Blend soaked quinoa with spinach, ginger, chilli, salt, and 1/2 cup water." },
      { t: "Crisp on tawa", s: "Spread like a dosa on hot greased tawa and cook until golden.", time: 4 }
    ],
    notes: "Complete amino acid profile and naturally gluten-free!"
  },
  {
    name: "Ragi Malt Pancake", sub: "Sweet Chocolate-Ragi Pancake",
    tag: "Healthy kids-favorite ragi-banana pancakes with a hint of cocoa and jaggery! 🍫",
    e: "🥞", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "quick", "sweet"],
    cal: 260, protein: 7, carbs: 44, fat: 6,
    subs: { "Cocoa": "Skip for classic ragi" },
    ings: [
      { n: "Ragi flour", a: 0.75, u: "cup" }, { n: "Whole wheat flour", a: 0.25, u: "cup" },
      { n: "Mashed banana & jaggery", a: 0.5, u: "cup" }, { n: "Milk", a: 0.75, u: "cup" },
      { n: "Ghee", a: 1, u: "tbsp" }
    ],
    steps: [
      { t: "Whisk batter", s: "Combine ragi, atta, mashed banana, jaggery, baking powder, and milk." },
      { t: "Cook", s: "Pour small pancakes onto greased pan and cook 2 min per side.", time: 4 }
    ],
    notes: "Rich in calcium and iron without tasting earthy!"
  },
  {
    name: "Uttapam Mini Pancakes", sub: "Bite-Sized Tiffin Uttapam",
    tag: "Cute coin-sized veggie uttapams — zero mess and perfect for kids' breakfast! 🪙",
    e: "🪙", base: 2, time: "12 min", diff: "Super Easy", tags: ["veg", "south", "quick"],
    cal: 250, protein: 6, carbs: 42, fat: 6,
    subs: { "Idli batter": "Dosa batter" },
    ings: [
      { n: "Idli/dosa batter", a: 1.5, u: "cups" }, { n: "Finely chopped carrot, corn & onion", a: 0.75, u: "cup" },
      { n: "Ghee", a: 1, u: "tbsp" }
    ],
    steps: [
      { t: "Drop mini rounds", s: "Spoon silver-dollar sized rounds onto greased tawa, top with veggies." },
      { t: "Flip & serve", s: "Cook 2 min per side with ghee until golden.", time: 4 }
    ],
    notes: "Serve with ketchup or coconut chutney!"
  },

  // ═══ 6. SANDWICHES, TOAST, ROLLS & STREET-STYLE (25) ═══
  {
    name: "Bombay Masala Toast", sub: "Mumbai Street Grilled Sandwich",
    tag: "Crispy buttered toast stuffed with spiced potato, green chutney, beetroot, cucumber & cheese! 🥪",
    e: "🥪", base: 2, time: "15 min", diff: "Easy", tags: ["veg", "quick"],
    cal: 380, protein: 10, carbs: 48, fat: 16,
    subs: { "Sandwich toaster": "Regular tawa with weight on top" },
    ings: [
      { n: "Bread slices", a: 4, u: "slices" }, { n: "Boiled potato masala", a: 1, u: "cup" },
      { n: "Green coriander chutney", a: 3, u: "tbsp" }, { n: "Sliced onion, tomato & cucumber", a: 1, u: "cup" },
      { n: "Butter & chaat masala", a: 2, u: "tbsp" }
    ],
    steps: [
      { t: "Layer sandwich", s: "Spread butter and green chutney on bread; layer potato masala, veggies, chaat masala, and optional cheese." },
      { t: "Grill crisp", s: "Toast in sandwich maker or on buttered tawa until golden brown.", time: 4 }
    ],
    notes: "Top with nylon sev and ketchup just like Mumbai stalls!"
  },
  {
    name: "Paneer Tikka Sandwich", sub: "Smoky Tandoori Grilled Toast",
    tag: "Juicy curd-and-tandoori-spiced paneer cubes grilled with capsicum & melted cheese! 🧀",
    e: "🥪", base: 2, time: "18 min", diff: "Easy", tags: ["veg", "protein"],
    cal: 410, protein: 19, carbs: 36, fat: 21,
    subs: { "Tandoori masala": "Chaat masala + chilli + garam masala" },
    ings: [
      { n: "Paneer (small cubes)", a: 150, u: "g" }, { n: "Hung curd", a: 2, u: "tbsp" },
      { n: "Tandoori/tikka masala", a: 1, u: "tsp", spice: true }, { n: "Bread slices", a: 4, u: "slices" },
      { n: "Capsicum & onion", a: 0.5, u: "cup" }, { n: "Butter", a: 1.5, u: "tbsp" }
    ],
    steps: [
      { t: "Sauté paneer tikka", s: "Marinate paneer in curd and spices; sauté with capsicum and onion 4 min.", time: 4 },
      { t: "Grill sandwich", s: "Stuff between buttered bread slices and grill until crisp.", time: 4 }
    ],
    notes: "Add mint-mayo inside for cafe-level creaminess!"
  },
  {
    name: "Corn Mayo Sandwich", sub: "Creamy Sweet Corn Toast",
    tag: "5-minute kid-favorite creamy sweet corn, pepper & oregano sandwich! 🌽",
    e: "🥪", base: 2, time: "8 min", diff: "Super Easy", tags: ["veg", "quick"],
    cal: 340, protein: 8, carbs: 38, fat: 17,
    subs: { "Mayonnaise": "Hung curd + pinch of sugar" },
    ings: [
      { n: "Boiled sweet corn", a: 1, u: "cup" }, { n: "Mayonnaise", a: 3, u: "tbsp" },
      { n: "Black pepper & oregano", a: 1, u: "tsp", spice: true }, { n: "Bread slices", a: 4, u: "slices" },
      { n: "Butter", a: 1, u: "tbsp" }
    ],
    steps: [
      { t: "Mix filling", s: "Stir boiled corn with mayo, pepper, oregano, and salt." },
      { t: "Toast", s: "Spread on bread and grill with butter until golden.", time: 3 }
    ],
    notes: "Add finely chopped capsicum for extra crunch!"
  },
  {
    name: "Aloo Matar Sandwich", sub: "Spiced Potato & Peas Toast",
    tag: "Comforting, budget-friendly desi toasted sandwich stuffed with spiced potato & green peas! 🥔",
    e: "🥪", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "quick", "budget"],
    cal: 330, protein: 8, carbs: 48, fat: 11,
    subs: { "Green peas": "Sweet corn" },
    ings: [
      { n: "Boiled potatoes (mashed)", a: 2, u: "medium" }, { n: "Boiled green peas", a: 0.5, u: "cup" },
      { n: "Chaat masala & chilli", a: 1, u: "tsp", spice: true }, { n: "Bread slices", a: 4, u: "slices" },
      { n: "Butter", a: 1.5, u: "tbsp" }
    ],
    steps: [
      { t: "Make filling", s: "Mash potatoes with peas, chaat masala, chilli, coriander, and salt." },
      { t: "Toast", s: "Spread generously on bread and toast with butter.", time: 4 }
    ],
    notes: "Great for using up leftover aloo-matar sabzi!"
  },
  {
    name: "Avocado Chilli Toast", sub: "Zesty smashed Avocado Toast",
    tag: "Creamy smashed avocado with lime, cherry tomatoes, chilli flakes & sesame! 🥑",
    e: "🥑", base: 1, time: "5 min", diff: "Super Easy", tags: ["veg", "quick"],
    cal: 300, protein: 7, carbs: 26, fat: 19,
    subs: { "Sourdough": "Multigrain toast" },
    ings: [
      { n: "Ripe avocado", a: 0.5, u: "" }, { n: "Bread slices", a: 2, u: "slices" },
      { n: "Lemon juice", a: 1, u: "tsp" }, { n: "Chilli flakes & sesame", a: 1, u: "tsp", spice: true }
    ],
    steps: [
      { t: "Toast & mash", s: "Toast bread crisp; mash avocado with lemon, salt, and chilli flakes on top." }
    ],
    notes: "Top with a drizzle of olive oil or poached egg!"
  },
  {
    name: "Mushroom Garlic Toast", sub: "Creamy Herb Mushrooms on Toast",
    tag: "Juicy button mushrooms sautéed in garlic butter and herbs over crusty toast! 🍄",
    e: "🍄", base: 2, time: "12 min", diff: "Easy", tags: ["veg", "quick"],
    cal: 290, protein: 9, carbs: 28, fat: 15,
    subs: { "Cream": "1 tbsp cheese spread" },
    ings: [
      { n: "Button mushrooms (sliced)", a: 200, u: "g" }, { n: "Garlic (minced)", a: 4, u: "cloves" },
      { n: "Butter", a: 1.5, u: "tbsp" }, { n: "Black pepper & thyme/oregano", a: 1, u: "tsp", spice: true },
      { n: "Bread slices", a: 4, u: "slices" }
    ],
    steps: [
      { t: "Sauté mushrooms", s: "Cook mushrooms in butter on high heat until browned; add garlic, herbs, pepper, and salt.", time: 6 },
      { t: "Serve on toast", s: "Spoon hot garlic mushrooms over crisp buttered toast!" }
    ],
    notes: "Cook mushrooms on high heat so they brown instead of steaming!"
  },
  {
    name: "Cucumber Mint Sandwich", sub: "Cool Picnic Club",
    tag: "Refreshing, no-cook cucumber, mint-coriander chutney & cream cheese sandwich! 🥒",
    e: "🥒", base: 2, time: "5 min", diff: "Super Easy", tags: ["veg", "quick", "budget"],
    cal: 250, protein: 7, carbs: 32, fat: 10,
    subs: { "Cream cheese": "Butter or hung curd" },
    ings: [
      { n: "Bread slices", a: 4, u: "slices" }, { n: "Cucumber (thinly sliced)", a: 1, u: "medium" },
      { n: "Green mint chutney", a: 2, u: "tbsp" }, { n: "Butter or cream cheese", a: 2, u: "tbsp" },
      { n: "Chaat masala", a: 0.5, u: "tsp" }
    ],
    steps: [
      { t: "Assemble", s: "Spread butter and mint chutney on bread, layer cucumber slices, sprinkle chaat masala, and slice into triangles." }
    ],
    notes: "Light, cooling, and ready in 5 minutes!"
  },
  {
    name: "Club Sandwich (Veg)", sub: "Triple-Decker Cafe Classic",
    tag: "3-layer toasted sandwich with coleslaw, cheese, cucumber, tomato & crisp lettuce! 🥪",
    e: "🥪", base: 2, time: "15 min", diff: "Easy", tags: ["veg"],
    cal: 440, protein: 12, carbs: 46, fat: 22,
    subs: { "Mayonnaise": "Hung curd" },
    ings: [
      { n: "Bread slices", a: 6, u: "slices" }, { n: "Shredded cabbage & carrot", a: 0.75, u: "cup" },
      { n: "Mayonnaise", a: 3, u: "tbsp" }, { n: "Cheese slices", a: 2, u: "" },
      { n: "Tomato & cucumber slices", a: 1, u: "cup" }
    ],
    steps: [
      { t: "Make coleslaw", s: "Toss shredded cabbage and carrot with mayo, pepper, and salt." },
      { t: "Stack & slice", s: "Toast 3 slices per person; layer coleslaw on bottom, cheese/tomato/cucumber on top, secure with toothpicks, and quarter!" }
    ],
    notes: "Serve with potato chips or fries for a full cafe brunch!"
  },
  {
    name: "Grilled Cheese & Tomato", sub: "Classic Melty Toastie",
    tag: "Golden butter-crusted bread oozing with melted cheddar, mozzarella & juicy tomato! 🧀",
    e: "🧀", base: 1, time: "8 min", diff: "Super Easy", tags: ["veg", "quick"],
    cal: 370, protein: 14, carbs: 28, fat: 22,
    subs: { "Cheddar": "Amul cheese slices" },
    ings: [
      { n: "Bread slices", a: 2, u: "slices" }, { n: "Grated cheese", a: 0.5, u: "cup" },
      { n: "Tomato slices", a: 3, u: "" }, { n: "Butter", a: 1, u: "tbsp" },
      { n: "Oregano & pepper", a: 0.5, u: "tsp", spice: true }
    ],
    steps: [
      { t: "Grill low & slow", s: "Layer cheese and tomato between bread, butter the outside, and toast on low heat until golden and melty.", time: 5 }
    ],
    notes: "Low heat ensures cheese melts completely before the bread burns!"
  },
  {
    name: "Bun Maska & Chai", sub: "Irani Cafe Classic",
    tag: "Pillow-soft sweet bun slathered with whipped salted butter, paired with hot masala chai! ☕",
    e: "☕", base: 2, time: "8 min", diff: "Super Easy", tags: ["veg", "quick", "budget"],
    cal: 310, protein: 6, carbs: 42, fat: 13,
    subs: { "Sweet bun": "Ladi pav or brioche" },
    ings: [
      { n: "Soft sweet buns", a: 2, u: "" }, { n: "Softened butter (maska)", a: 2, u: "tbsp" },
      { n: "Milk & water (for chai)", a: 2, u: "cups" }, { n: "Tea leaves, ginger & cardamom", a: 2, u: "tsp" },
      { n: "Sugar", a: 2, u: "tsp" }
    ],
    steps: [
      { t: "Brew chai", s: "Boil water with crushed ginger and cardamom, add tea leaves and sugar, then simmer with milk 3 min.", time: 5 },
      { t: "Slather bun", s: "Slit bun, toast lightly if desired, slather generously with butter, and dip into hot chai!" }
    ],
    notes: "Pure Mumbai/Pune nostalgia in 8 minutes!"
  },
  {
    name: "Vada Pav", sub: "Mumbai's Iconic Street Burger",
    tag: "Crispy spiced batata vada tucked inside buttered pav with fiery dry garlic chutney! 🍔",
    e: "🍔", base: 2, time: "25 min", diff: "Medium", tags: ["veg", "budget"],
    cal: 420, protein: 9, carbs: 58, fat: 17,
    subs: { "Deep fry": "Appam pan batata vada" },
    ings: [
      { n: "Boiled potatoes", a: 2, u: "medium" }, { n: "Besan (for batter)", a: 0.75, u: "cup" },
      { n: "Ladi pav", a: 4, u: "" }, { n: "Dry garlic chutney", a: 2, u: "tbsp", spice: true },
      { n: "Mustard, curry leaves & garlic", a: 1, u: "tbsp" }, { n: "Oil (for frying)", a: 1, u: "cup" }
    ],
    steps: [
      { t: "Make vada balls", s: "Temper mustard, curry leaves, garlic, chilli, and turmeric; mash into boiled potatoes and shape into balls." },
      { t: "Dip & fry", s: "Dip in thick besan batter and deep fry until golden. Serve in pav with garlic chutney and fried green chilli!", time: 8 }
    ],
    notes: "Sprinkle crispy besan chura (boondi bits) inside the pav!"
  },
  {
    name: "Kutchi Dabeli", sub: "Sweet, Spicy & Crunchy Pav",
    tag: "Spiced potato filling topped with pomegranate, roasted peanuts, sev & chutneys inside toasted pav! 🌺",
    e: "🍔", base: 2, time: "20 min", diff: "Easy", tags: ["veg"],
    cal: 390, protein: 8, carbs: 56, fat: 15,
    subs: { "Dabeli masala": "Garam masala + fennel + amchur" },
    ings: [
      { n: "Boiled potatoes (mashed)", a: 2, u: "medium" }, { n: "Dabeli masala", a: 2, u: "tbsp" },
      { n: "Tamarind & garlic chutney", a: 3, u: "tbsp", spice: true }, { n: "Ladi pav", a: 4, u: "" },
      { n: "Masala peanuts, sev & pomegranate", a: 0.75, u: "cup", f: "garnish" }, { n: "Butter", a: 2, u: "tbsp" }
    ],
    steps: [
      { t: "Cook dabeli potato", s: "Simmer mashed potato with dabeli masala, tamarind chutney, and 1/4 cup water until saucy.", time: 4 },
      { t: "Stuff & toast", s: "Fill pav with potato mix, chutneys, peanuts, and pomegranate; toast in butter and roll edges in sev!", time: 3 }
    ],
    notes: "Every bite has sweet, tangy, spicy, and crunchy textures!"
  },
  {
    name: "Samosa Pav", sub: "Crispy Samosa Sandwich",
    tag: "Hot crushed samosa tucked into soft pav with green & tamarind chutneys! 🥟",
    e: "🥟", base: 2, time: "10 min", diff: "Super Easy", tags: ["veg", "quick", "budget"],
    cal: 410, protein: 8, carbs: 54, fat: 18,
    subs: { "Ladi pav": "Burger buns" },
    ings: [
      { n: "Hot samosas", a: 2, u: "" }, { n: "Ladi pav", a: 2, u: "" },
      { n: "Green & tamarind chutney", a: 2, u: "tbsp" }, { n: "Dry garlic chutney", a: 1, u: "tbsp", spice: true }
    ],
    steps: [
      { t: "Assemble", s: "Slit pav, spread both chutneys and garlic chutney, press a hot samosa inside, and serve!" }
    ],
    notes: "The quickest college-canteen breakfast!"
  },
  {
    name: "Misal Pav", sub: "Fiery Sprouted Moth Bean Curry",
    tag: "Spicy Maharashtrian sprouted matki curry topped with crunchy farsan, onion & lemon! 🔥",
    e: "🔥", base: 2, time: "30 min", diff: "Medium", tags: ["veg", "protein"],
    cal: 430, protein: 15, carbs: 58, fat: 15,
    subs: { "Matki (moth beans)": "Moong sprouts" },
    ings: [
      { n: "Sprouted matki (moth beans)", a: 1.5, u: "cups" }, { n: "Onion, tomato & garlic", a: 1.5, u: "cups" },
      { n: "Goda/kolhapuri masala", a: 2, u: "tbsp", spice: true }, { n: "Farsan / chiwda", a: 0.75, u: "cup" },
      { n: "Ladi pav", a: 4, u: "" }, { n: "Oil", a: 2, u: "tbsp" }
    ],
    steps: [
      { t: "Make kat (gravy)", s: "Cook onion-tomato-garlic-coconut masala with spices; add boiled sprouts and simmer 10 min for spicy red tarri.", time: 12 },
      { t: "Top & serve", s: "Ladle misal into bowls, top with farsan, raw onion, coriander, and lemon; serve with pav!" }
    ],
    notes: "Keep a glass of buttermilk handy if you make it Kolhapuri-spicy!"
  },
  {
    name: "Ragda Pattice", sub: "Crispy Aloo Tikki & White Pea Curry",
    tag: "Golden potato patties swimming in warm spiced white pea ragda with chutneys & sev! 🍲",
    e: "🍲", base: 2, time: "30 min", diff: "Medium", tags: ["veg", "protein"],
    cal: 390, protein: 12, carbs: 62, fat: 11,
    subs: { "White peas": "Yellow matar or chickpeas" },
    ings: [
      { n: "Boiled white peas (ragda)", a: 1.5, u: "cups" }, { n: "Boiled potatoes (for pattice)", a: 2, u: "medium" },
      { n: "Turmeric, cumin & chilli", a: 1.5, u: "tsp", spice: true }, { n: "Green & tamarind chutney", a: 4, u: "tbsp" },
      { n: "Sev & onion", a: 0.5, u: "cup", f: "garnish" }
    ],
    steps: [
      { t: "Simmer ragda", s: "Simmer boiled white peas with turmeric, cumin, chilli, and salt for 8 min.", time: 8 },
      { t: "Crisp pattice & top", s: "Pan-fry mashed potato patties until golden, top with hot ragda, chutneys, onion, and sev!", time: 6 }
    ],
    notes: "Warm, tangy, and comforting!"
  },
  {
    name: "Veg Frankie", sub: "Mumbai Street Roll",
    tag: "Soft roti brushed with schezwan/chilli vinegar, stuffed with crispy aloo-veggie cutlet & onions! 🌯",
    e: "🌯", base: 2, time: "20 min", diff: "Easy", tags: ["veg"],
    cal: 360, protein: 8, carbs: 54, fat: 12,
    subs: { "Frankie masala": "Chaat masala + garam masala" },
    ings: [
      { n: "Rotis or parathas", a: 2, u: "" }, { n: "Boiled potatoes (mashed)", a: 2, u: "medium" },
      { n: "Frankie/chaat masala", a: 1.5, u: "tsp" }, { n: "Shredded cabbage & onion", a: 0.75, u: "cup" },
      { n: "Green chilli vinegar / schezwan", a: 2, u: "tbsp", spice: true }, { n: "Butter", a: 1, u: "tbsp" }
    ],
    steps: [
      { t: "Make aloo roll", s: "Cook spiced mashed potatoes into cylindrical patties and crisp in butter.", time: 5 },
      { t: "Roll tight", s: "Warm roti, place aloo patty, sprinkle frankie masala, onion, cabbage, and chilli vinegar; roll tight!" }
    ],
    notes: "Grate processed cheese on top before rolling for Cheese Frankie!"
  },
  {
    name: "Paneer Kathi Roll", sub: "Tandoori Paneer Wrap",
    tag: "Flaky paratha wrapped around smoky spiced paneer, crunchy bell peppers & mint chutney! 🌯",
    e: "🌯", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "protein"],
    cal: 420, protein: 18, carbs: 42, fat: 20,
    subs: { "Paratha": "Whole wheat roti" },
    ings: [
      { n: "Parathas", a: 2, u: "" }, { n: "Paneer strips", a: 150, u: "g" },
      { n: "Onion & capsicum strips", a: 1, u: "cup" }, { n: "Chaat masala & chilli", a: 1, u: "tsp", spice: true },
      { n: "Mint chutney", a: 2, u: "tbsp" }, { n: "Oil", a: 1.5, u: "tbsp" }
    ],
    steps: [
      { t: "Stir-fry paneer", s: "Sauté paneer, onion, and capsicum on high heat with spices for 4 min.", time: 4 },
      { t: "Wrap", s: "Spread mint chutney on warm paratha, pile paneer filling, squeeze lime, and roll!" }
    ],
    notes: "High-heat searing gives the veggies a nice smoky char!"
  },
  {
    name: "Masala Maggi", sub: "Pahadi Cafe Style Noodles",
    tag: "Steaming hot masala noodles sautéed with onion, tomato, green chillies & butter! 🍜",
    e: "🍜", base: 2, time: "10 min", diff: "Super Easy", tags: ["veg", "quick", "budget"],
    cal: 340, protein: 8, carbs: 48, fat: 13,
    subs: { "Butter": "Oil" },
    ings: [
      { n: "Maggi noodles (with tastemaker)", a: 2, u: "packs" }, { n: "Onion & tomato (chopped)", a: 0.75, u: "cup" },
      { n: "Green chilli", a: 1, u: "", spice: true }, { n: "Butter", a: 1, u: "tbsp" },
      { n: "Water", a: 2.5, u: "cups" }
    ],
    steps: [
      { t: "Sauté veggies", s: "Sauté onion, chilli, and tomato in butter 2 min.", time: 2 },
      { t: "Boil noodles", s: "Add water, tastemaker, and noodles; cook 3 min until saucy!", time: 3 }
    ],
    notes: "Add 1/4 tsp extra garam masala or maggi magic masala for hostel-canteen perfection!"
  },
  {
    name: "Vegetable Maggi", sub: "Loaded Veggie Noodles",
    tag: "Colorful masala noodles packed with sweet corn, peas, carrot & capsicum! 🥕",
    e: "🍜", base: 2, time: "12 min", diff: "Super Easy", tags: ["veg", "quick"],
    cal: 330, protein: 9, carbs: 50, fat: 11,
    subs: { "Mixed veggies": "Any leftover veggies" },
    ings: [
      { n: "Instant noodles + tastemaker", a: 2, u: "packs" }, { n: "Peas, corn, carrot & capsicum", a: 1, u: "cup" },
      { n: "Oil or butter", a: 1, u: "tbsp" }, { n: "Water", a: 2.5, u: "cups" }
    ],
    steps: [
      { t: "Cook veggies", s: "Sauté all chopped veggies in butter 3 min.", time: 3 },
      { t: "Simmer noodles", s: "Add water, tastemaker, and noodles; cook 3 min.", time: 3 }
    ],
    notes: "Top with a poached egg or grated cheese for extra protein!"
  },
  {
    name: "Cheese Corn Maggi", sub: "Creamy Cafe Noodles",
    tag: "Rich, cheesy, peppery instant noodles loaded with juicy sweet corn kernels! 🧀",
    e: "🧀", base: 2, time: "10 min", diff: "Super Easy", tags: ["veg", "quick"],
    cal: 410, protein: 12, carbs: 48, fat: 19,
    subs: { "Cheese slice": "Mozzarella" },
    ings: [
      { n: "Instant noodles + tastemaker", a: 2, u: "packs" }, { n: "Sweet corn", a: 0.5, u: "cup" },
      { n: "Cheese slices / grated cheese", a: 2, u: "" }, { n: "Oregano & chilli flakes", a: 1, u: "tsp", spice: true }
    ],
    steps: [
      { t: "Cook with corn", s: "Boil noodles with sweet corn and tastemaker for 3 min.", time: 3 },
      { t: "Melt cheese", s: "Stir in cheese, oregano, and chilli flakes until creamy!" }
    ],
    notes: "Add 2 tbsp milk at the end for extra silky sauce!"
  },
  {
    name: "Chilli Cheese Toast", sub: "Crispy Cafe Garlic Toast",
    tag: "Crunchy toasted bread topped with melted cheese, green chillies, capsicum & garlic butter! 🌶️",
    e: "🧀", base: 2, time: "10 min", diff: "Super Easy", tags: ["veg", "quick"],
    cal: 330, protein: 11, carbs: 28, fat: 19,
    subs: { "Oven": "Covered tawa on low heat" },
    ings: [
      { n: "Bread slices", a: 4, u: "slices" }, { n: "Grated mozzarella/cheddar", a: 0.75, u: "cup" },
      { n: "Finely chopped green chilli & capsicum", a: 3, u: "tbsp", spice: true }, { n: "Garlic butter", a: 2, u: "tbsp" }
    ],
    steps: [
      { t: "Mix topping", s: "Combine cheese, chilli, capsicum, and oregano." },
      { t: "Toast & melt", s: "Spread garlic butter on bread, pile cheese mix, and cook in covered pan 3 min until melted.", time: 3 }
    ],
    notes: "The ultimate 10-minute chai companion!"
  },
  {
    name: "Desi Bruschetta", sub: "Tomato Basil Garlic Bread",
    tag: "Crisp garlic-rubbed baguette/toast topped with fresh marinated tomato, onion & herbs! 🍅",
    e: "🍅", base: 2, time: "10 min", diff: "Super Easy", tags: ["veg", "quick"],
    cal: 240, protein: 6, carbs: 32, fat: 9,
    subs: { "Baguette": "Regular toasted bread" },
    ings: [
      { n: "Toasted bread slices", a: 4, u: "slices" }, { n: "Tomatoes (finely diced)", a: 1, u: "cup" },
      { n: "Garlic (minced)", a: 2, u: "cloves" }, { n: "Olive oil & oregano", a: 1.5, u: "tbsp" },
      { n: "Fresh basil or coriander", a: 2, u: "tbsp", f: "garnish" }
    ],
    steps: [
      { t: "Marinate tomatoes", s: "Toss diced tomatoes with garlic, olive oil, oregano, salt, and pepper." },
      { t: "Top crisp toast", s: "Spoon over hot toast right before eating so bread stays crunchy!" }
    ],
    notes: "Light, fresh, and great for summer mornings!"
  },
  {
    name: "Baked Beans on Toast", sub: "Quick English-Desi Toast",
    tag: "Warm, tangy tomato-baked beans spiced with a touch of cumin & chilli over buttered toast! 🥫",
    e: "🥫", base: 2, time: "8 min", diff: "Super Easy", tags: ["veg", "protein", "quick"],
    cal: 310, protein: 12, carbs: 48, fat: 7,
    subs: { "Canned baked beans": "Cooked white beans in tomato sauce" },
    ings: [
      { n: "Baked beans", a: 1, u: "can" }, { n: "Bread slices", a: 4, u: "slices" },
      { n: "Butter", a: 1, u: "tbsp" }, { n: "Chilli flakes & pepper", a: 0.5, u: "tsp", spice: true }
    ],
    steps: [
      { t: "Warm beans", s: "Heat baked beans in a small pan with chilli flakes and pepper for 3 min.", time: 3 },
      { t: "Serve on toast", s: "Pour over hot buttered toast (optional: top with a fried egg or cheese)!" }
    ],
    notes: "Super high in fiber and protein!"
  },
  {
    name: "Peanut Butter Jam Toast", sub: "Classic PB&J",
    tag: "Nostalgic, satisfying crunch of peanut butter and fruity jam on warm toast! 🍓",
    e: "🍓", base: 1, time: "3 min", diff: "Super Easy", tags: ["veg", "quick", "sweet", "budget"],
    cal: 320, protein: 10, carbs: 40, fat: 14,
    subs: { "Jam": "Mashed fresh berries" },
    ings: [
      { n: "Bread slices", a: 2, u: "slices" }, { n: "Peanut butter", a: 2, u: "tbsp" },
      { n: "Fruit jam", a: 1.5, u: "tbsp" }
    ],
    steps: [
      { t: "Toast & spread", s: "Toast bread, spread peanut butter on one slice and jam on the other, and sandwich together!" }
    ],
    notes: "Add sliced banana inside for extra potassium!"
  },
  {
    name: "Garlic Bread & Tomato Soup", sub: "Warm Comfort Combo",
    tag: "Velvety, roasted-style tomato soup served with crispy homemade garlic-herb toast! 🍅",
    e: "🍲", base: 2, time: "20 min", diff: "Easy", tags: ["veg"],
    cal: 300, protein: 7, carbs: 40, fat: 12,
    subs: { "Fresh tomatoes": "Canned crushed tomatoes" },
    ings: [
      { n: "Ripe tomatoes (chopped)", a: 4, u: "medium" }, { n: "Garlic & onion", a: 0.5, u: "cup" },
      { n: "Bread slices", a: 4, u: "slices" }, { n: "Butter & oregano", a: 2, u: "tbsp" },
      { n: "Black pepper & salt", a: 0.5, u: "tsp", spice: true }
    ],
    steps: [
      { t: "Simmer & blend soup", s: "Cook onion, garlic, and tomatoes 10 min, blend smooth, season with pepper and salt.", time: 12 },
      { t: "Toast garlic bread", s: "Brush bread with garlic-herb butter and toast crisp to dip!" }
    ],
    notes: "Cozy rainy-morning breakfast!"
  },

  // ═══ 7. SMOOTHIES, PORRIDGES, OATS & OVERNIGHT BOWLS (25) ═══
  {
    name: "Mango Lassi Smoothie", sub: "Golden Summer Yogurt Shake",
    tag: "Thick, creamy Alphonso mango & curd smoothie scented with cardamom and pistachios! 🥭",
    e: "🥭", base: 2, time: "5 min", diff: "Super Easy", tags: ["veg", "quick", "sweet"],
    cal: 240, protein: 7, carbs: 42, fat: 5,
    subs: { "Fresh mango": "Frozen mango chunks" },
    ings: [
      { n: "Ripe mango (cubed)", a: 1.5, u: "cups" }, { n: "Fresh curd (dahi)", a: 1, u: "cup" },
      { n: "Honey or sugar", a: 1.5, u: "tbsp" }, { n: "Cardamom powder", a: 0.25, u: "tsp" },
      { n: "Chopped pistachios", a: 1, u: "tbsp", f: "garnish" }
    ],
    steps: [
      { t: "Blend creamy", s: "Blend mango, chilled curd, honey, cardamom, and 3 ice cubes until velvety smooth." }
    ],
    notes: "Probiotic-rich and naturally sweet!"
  },
  {
    name: "Rose Badam Milk", sub: "Kesar Badam Thandai",
    tag: "Nourishing chilled almond milk infused with saffron, rose water & cardamom! 🌹",
    e: "🌹", base: 2, time: "10 min", diff: "Super Easy", tags: ["veg", "protein", "quick", "sweet"],
    cal: 220, protein: 8, carbs: 24, fat: 11,
    subs: { "Cow milk": "Oat or soy milk" },
    ings: [
      { n: "Almonds (soaked & peeled)", a: 16, u: "" }, { n: "Chilled milk", a: 2, u: "cups" },
      { n: "Honey or jaggery", a: 2, u: "tbsp" }, { n: "Cardamom & saffron", a: 0.25, u: "tsp" },
      { n: "Rose water", a: 0.5, u: "tsp" }
    ],
    steps: [
      { t: "Blend almonds", s: "Blend peeled almonds with 1/4 cup milk into a silky paste, then blend with remaining milk, sweetener, and cardamom." }
    ],
    notes: "Great brain food for kids and students!"
  },
  {
    name: "Masala Chai", sub: "Adrak Elaichi Kadak Chai",
    tag: "Soul-warming spiced Indian milk tea brewed with crushed ginger, cardamom & Assam leaves! ☕",
    e: "☕", base: 2, time: "8 min", diff: "Super Easy", tags: ["veg", "quick", "budget"],
    cal: 90, protein: 3, carbs: 12, fat: 3,
    subs: { "Sugar": "Jaggery (add after turning off heat)" },
    ings: [
      { n: "Water", a: 1, u: "cup" }, { n: "Milk", a: 1, u: "cup" },
      { n: "Assam tea leaves (chai patti)", a: 2, u: "tsp" }, { n: "Crushed ginger & cardamom", a: 1, u: "tbsp" },
      { n: "Sugar", a: 2, u: "tsp" }
    ],
    steps: [
      { t: "Boil spices", s: "Boil water with crushed ginger and cardamom for 2 min.", time: 2 },
      { t: "Simmer tea & milk", s: "Add tea leaves and sugar, boil 1 min, add milk and simmer 3 min until rich caramel colour!", time: 4 }
    ],
    notes: "Ladle-aerating the chai while simmering makes it extra frothy!"
  },
  {
    name: "South Indian Filter Coffee", sub: "Degree Kaapi",
    tag: "Strong, aromatic chicory-coffee decoction poured into frothy, steaming hot milk! ☕",
    e: "☕", base: 2, time: "10 min", diff: "Easy", tags: ["veg", "quick", "south"],
    cal: 110, protein: 4, carbs: 14, fat: 4,
    subs: { "Filter decoction": "Strong espresso + pinch of chicory" },
    ings: [
      { n: "Filter coffee decoction", a: 0.5, u: "cup" }, { n: "Full-fat hot milk", a: 1.5, u: "cups" },
      { n: "Sugar", a: 2, u: "tsp" }
    ],
    steps: [
      { t: "Froth & pour", s: "Add decoction and sugar to a davara-tumbler, pour hot milk from a height back and forth to build foam!" }
    ],
    notes: "The classic brass filter makes the best first-press decoction!"
  },
  {
    name: "Turmeric Latte", sub: "Haldi Doodh / Golden Milk",
    tag: "Immunity-boosting warm spiced milk with turmeric, black pepper, cinnamon & honey! ✨",
    e: "🥛", base: 1, time: "5 min", diff: "Super Easy", tags: ["veg", "quick", "sweet"],
    cal: 150, protein: 6, carbs: 16, fat: 6,
    subs: { "Dairy milk": "Coconut or almond milk" },
    ings: [
      { n: "Milk", a: 1, u: "cup" }, { n: "Turmeric (haldi)", a: 0.5, u: "tsp" },
      { n: "Black pepper (pinch)", a: 0.25, u: "tsp", spice: true }, { n: "Cinnamon & ginger", a: 0.25, u: "tsp" },
      { n: "Honey", a: 1, u: "tsp" }
    ],
    steps: [
      { t: "Simmer", s: "Simmer milk with turmeric, black pepper, cinnamon, and ginger for 3 min; stir in honey.", time: 3 }
    ],
    notes: "Black pepper boosts curcumin absorption from turmeric!"
  },
  {
    name: "Overnight Chia Pudding", sub: "Vanilla Coconut Chia Jar",
    tag: "Zero-cook creamy chia seed pudding soaked overnight and topped with fresh mango & nuts! 🥥",
    e: "🥣", base: 1, time: "5 min", diff: "Super Easy", tags: ["veg", "protein", "quick", "sweet"],
    cal: 290, protein: 9, carbs: 28, fat: 16,
    subs: { "Coconut milk": "Almond or regular milk" },
    ings: [
      { n: "Chia seeds", a: 3, u: "tbsp" }, { n: "Milk or coconut milk", a: 1, u: "cup" },
      { n: "Honey or maple syrup", a: 1, u: "tbsp" }, { n: "Vanilla extract", a: 0.25, u: "tsp" },
      { n: "Fresh fruit (for topping)", a: 0.5, u: "cup", f: "garnish" }
    ],
    steps: [
      { t: "Stir & chill", s: "Whisk chia seeds, milk, honey, and vanilla; stir again after 10 min, then refrigerate overnight." },
      { t: "Top", s: "Top with fresh fruit and nuts in the morning!" }
    ],
    notes: "Stirring twice prevents chia seeds from clumping at the bottom!"
  },
  {
    name: "Chocolate Overnight Oats", sub: "Brownie-Batter Oats Jar",
    tag: "Rich, fudgy cocoa-infused overnight oats with chia seeds and dark chocolate chips! 🍫",
    e: "🍫", base: 1, time: "5 min", diff: "Super Easy", tags: ["veg", "protein", "quick", "sweet"],
    cal: 340, protein: 12, carbs: 50, fat: 11,
    subs: { "Cocoa powder": "Protein chocolate powder" },
    ings: [
      { n: "Rolled oats", a: 0.5, u: "cup" }, { n: "Milk", a: 0.75, u: "cup" },
      { n: "Cocoa powder", a: 1, u: "tbsp" }, { n: "Chia seeds & honey", a: 2, u: "tbsp" }
    ],
    steps: [
      { t: "Mix in jar", s: "Stir oats, milk, cocoa powder, chia seeds, and honey in a jar; refrigerate overnight." }
    ],
    notes: "Add 1 tbsp peanut butter for a Reese's cup flavour!"
  },
  {
    name: "Mango Chia Oats", sub: "Tropical Overnight Oats",
    tag: "Creamy, sunshine-bright mango and yogurt overnight oats — no morning prep needed! 🥭",
    e: "🥭", base: 1, time: "5 min", diff: "Super Easy", tags: ["veg", "quick", "sweet"],
    cal: 310, protein: 10, carbs: 52, fat: 7,
    subs: { "Greek yogurt": "Regular curd" },
    ings: [
      { n: "Rolled oats", a: 0.5, u: "cup" }, { n: "Milk & yogurt", a: 0.75, u: "cup" },
      { n: "Mango puree + cubes", a: 0.5, u: "cup" }, { n: "Chia seeds", a: 1, u: "tbsp" }
    ],
    steps: [
      { t: "Layer & chill", s: "Mix oats, milk, yogurt, and chia; refrigerate overnight and top with fresh mango cubes!" }
    ],
    notes: "Grab-and-go breakfast for rushed mornings!"
  },
  {
    name: "Berry Protein Oats", sub: "Hot Creamy Berry Oatmeal",
    tag: "Warm, comforting oatmeal swirled with berries, protein powder/curd & flaxseeds! 🍓",
    e: "🍓", base: 1, time: "7 min", diff: "Super Easy", tags: ["veg", "protein", "quick", "sweet"],
    cal: 320, protein: 18, carbs: 46, fat: 7,
    subs: { "Berries": "Chopped apple or banana" },
    ings: [
      { n: "Rolled oats", a: 0.5, u: "cup" }, { n: "Milk or water", a: 1, u: "cup" },
      { n: "Mixed berries", a: 0.5, u: "cup" }, { n: "Protein powder or chia", a: 1, u: "scoop" }
    ],
    steps: [
      { t: "Simmer oats", s: "Cook oats in milk/water with berries 4 min until creamy; stir in protein powder off heat.", time: 4 }
    ],
    notes: "Stir protein powder in off the heat so it doesn't clump!"
  },
  {
    name: "Apple Cinnamon Porridge", sub: "Warm Spiced Oat Bowl",
    tag: "Cozy stovetop oatmeal simmered with diced apples, cinnamon, nutmeg & walnuts! 🍎",
    e: "🍎", base: 1, time: "10 min", diff: "Super Easy", tags: ["veg", "quick", "sweet"],
    cal: 300, protein: 8, carbs: 48, fat: 9,
    subs: { "Walnuts": "Almonds or pecans" },
    ings: [
      { n: "Rolled oats", a: 0.5, u: "cup" }, { n: "Apple (diced)", a: 1, u: "small" },
      { n: "Milk", a: 1, u: "cup" }, { n: "Cinnamon & jaggery", a: 1, u: "tbsp" },
      { n: "Walnuts", a: 1, u: "tbsp", f: "garnish" }
    ],
    steps: [
      { t: "Simmer apple & oats", s: "Cook diced apple, oats, milk, and cinnamon for 5 min until thick; top with jaggery and walnuts.", time: 5 }
    ],
    notes: "Tastes like warm apple pie in a bowl!"
  },
  {
    name: "Sweet Dalia Porridge", sub: "Meetha Dalia (Broken Wheat)",
    tag: "Traditional Indian broken wheat cooked in milk with cardamom, jaggery & almonds! 🌾",
    e: "🥣", base: 2, time: "20 min", diff: "Super Easy", tags: ["veg", "sweet", "budget"],
    cal: 280, protein: 9, carbs: 48, fat: 6,
    subs: { "Jaggery": "Sugar" },
    ings: [
      { n: "Broken wheat (dalia)", a: 0.5, u: "cup" }, { n: "Milk", a: 2, u: "cups" },
      { n: "Jaggery or sugar", a: 3, u: "tbsp" }, { n: "Ghee", a: 1, u: "tbsp" },
      { n: "Cardamom & almonds", a: 1, u: "tbsp" }
    ],
    steps: [
      { t: "Roast dalia", s: "Roast dalia in ghee 3 min until fragrant.", time: 3 },
      { t: "Cook in milk", s: "Add water/milk and simmer 12 min until soft; stir in jaggery and cardamom.", time: 12 }
    ],
    notes: "Super gentle on digestion and packed with whole-grain fiber!"
  },
  {
    name: "Sweet Ragi Malt", sub: "Nourishing Finger Millet Drink",
    tag: "Warm, velvety finger millet porridge/drink sweetened with jaggery and cardamom! 🥛",
    e: "🥛", base: 2, time: "10 min", diff: "Super Easy", tags: ["veg", "south", "quick", "sweet", "budget"],
    cal: 210, protein: 6, carbs: 38, fat: 4,
    subs: { "Milk": "Water + coconut milk" },
    ings: [
      { n: "Ragi flour", a: 4, u: "tbsp" }, { n: "Water & milk", a: 2, u: "cups" },
      { n: "Jaggery", a: 2, u: "tbsp" }, { n: "Cardamom powder", a: 0.25, u: "tsp" }
    ],
    steps: [
      { t: "Whisk & simmer", s: "Dissolve ragi flour in 1/2 cup water lump-free, pour into simmering water/milk, and cook 4 min stirring constantly.", time: 4 }
    ],
    notes: "Traditional South Indian energy drink for all ages!"
  },
  {
    name: "Sattu Sweet Drink", sub: "Gud Sattu Sharbat",
    tag: "Sweet, cooling UP/Bihar summer energy drink made with chana sattu, jaggery & milk/water! 🥤",
    e: "🥤", base: 1, time: "3 min", diff: "Super Easy", tags: ["veg", "protein", "quick", "sweet", "budget"],
    cal: 220, protein: 13, carbs: 34, fat: 3,
    subs: { "Jaggery": "Sugar" },
    ings: [
      { n: "Chana sattu", a: 3, u: "tbsp" }, { n: "Chilled water or milk", a: 1.5, u: "cups" },
      { n: "Powdered jaggery", a: 1.5, u: "tbsp" }, { n: "Cardamom", a: 0.25, u: "tsp" }
    ],
    steps: [
      { t: "Stir smooth", s: "Whisk sattu, jaggery, cardamom, and chilled water/milk until smooth!" }
    ],
    notes: "Instant summer cooler and protein boost!"
  },
  {
    name: "Banana Date Shake", sub: "No-Sugar Energy Shake",
    tag: "Creamy, naturally sweet shake blended from ripe bananas, soft dates, almonds & milk! 🍌",
    e: "🍌", base: 2, time: "5 min", diff: "Super Easy", tags: ["veg", "quick", "sweet"],
    cal: 270, protein: 7, carbs: 50, fat: 6,
    subs: { "Dates": "Honey" },
    ings: [
      { n: "Ripe bananas", a: 2, u: "" }, { n: "Soft pitted dates", a: 4, u: "" },
      { n: "Chilled milk", a: 2, u: "cups" }, { n: "Almonds & cinnamon", a: 1, u: "tbsp" }
    ],
    steps: [
      { t: "Blend", s: "Blend bananas, dates, almonds, cinnamon, and chilled milk until frothy!" }
    ],
    notes: "Soak dates in warm milk for 5 min if they're firm!"
  },
  {
    name: "Cafe Style Cold Coffee", sub: "Frothy Iced Coffee",
    tag: "Thick, frothy cafe-style cold coffee blended with chilled milk, cocoa & ice! 🧊",
    e: "🧋", base: 2, time: "4 min", diff: "Super Easy", tags: ["veg", "quick", "sweet"],
    cal: 190, protein: 6, carbs: 26, fat: 6,
    subs: { "Vanilla ice cream (optional)": "Frozen milk cubes" },
    ings: [
      { n: "Instant coffee", a: 2, u: "tbsp" }, { n: "Sugar", a: 2.5, u: "tbsp" },
      { n: "Chilled milk", a: 2, u: "cups" }, { n: "Ice cubes", a: 6, u: "" },
      { n: "Cocoa powder (garnish)", a: 0.5, u: "tsp", f: "garnish" }
    ],
    steps: [
      { t: "Blend frothy", s: "Blend coffee, sugar, chilled milk, and ice cubes on high for 30 sec until thick and foamy!" }
    ],
    notes: "Drizzle chocolate syrup inside the glass before pouring!"
  },
  {
    name: "Strawberry Lassi", sub: "Pink Yogurt Cooler",
    tag: "Refreshing sweet-tart strawberry yogurt smoothie with a hint of rose or cardamom! 🍓",
    e: "🍓", base: 2, time: "5 min", diff: "Super Easy", tags: ["veg", "quick", "sweet"],
    cal: 190, protein: 6, carbs: 32, fat: 4,
    subs: { "Fresh strawberries": "Frozen strawberries" },
    ings: [
      { n: "Strawberries (hulled)", a: 1, u: "cup" }, { n: "Fresh curd (dahi)", a: 1, u: "cup" },
      { n: "Honey or sugar", a: 2, u: "tbsp" }, { n: "Ice cubes", a: 4, u: "" }
    ],
    steps: [
      { t: "Blend smooth", s: "Blend strawberries, curd, honey, and ice until creamy pink!" }
    ],
    notes: "Top with chopped strawberries and mint!"
  },
  {
    name: "Dry Fruit Milkshake", sub: "Kaju Badam Pista Shake",
    tag: "Rich, royal breakfast shake loaded with soaked almonds, cashews, pistachios, figs & dates! 🌰",
    e: "🌰", base: 2, time: "8 min", diff: "Super Easy", tags: ["veg", "protein", "quick", "sweet"],
    cal: 340, protein: 11, carbs: 34, fat: 18,
    subs: { "Anjeer (figs)": "Raisins" },
    ings: [
      { n: "Mixed nuts (almonds, cashews, pistachios)", a: 0.25, u: "cup" }, { n: "Dates & figs (soaked)", a: 4, u: "" },
      { n: "Chilled milk", a: 2, u: "cups" }, { n: "Saffron & cardamom", a: 0.25, u: "tsp" }
    ],
    steps: [
      { t: "Blend rich", s: "Blend soaked nuts, dates, figs, saffron, and milk until completely smooth." }
    ],
    notes: "Soaking nuts and figs for 20 min makes the shake super silky!"
  },
  {
    name: "Avocado Spinach Smoothie", sub: "Creamy Green Detox",
    tag: "Silky-smooth green breakfast smoothie with avocado, baby spinach, banana & lemon! 🥑",
    e: "🥬", base: 1, time: "5 min", diff: "Super Easy", tags: ["veg", "quick"],
    cal: 260, protein: 5, carbs: 32, fat: 14,
    subs: { "Coconut water": "Almond milk" },
    ings: [
      { n: "Ripe avocado", a: 0.5, u: "" }, { n: "Baby spinach", a: 1, u: "cup" },
      { n: "Banana", a: 1, u: "small" }, { n: "Coconut water or milk", a: 1, u: "cup" },
      { n: "Lemon juice", a: 1, u: "tsp" }
    ],
    steps: [
      { t: "Blend green", s: "Blend all ingredients with ice until bright green and creamy!" }
    ],
    notes: "You can't even taste the spinach — just creamy banana-avocado!"
  },
  {
    name: "Papaya Ginger Smoothie", sub: "Gut-Healthy Morning Blend",
    tag: "Soothing tropical papaya smoothie with fresh ginger, turmeric & lime — great for digestion! 🧡",
    e: "🧡", base: 2, time: "5 min", diff: "Super Easy", tags: ["veg", "quick", "sweet"],
    cal: 160, protein: 4, carbs: 34, fat: 1,
    subs: { "Curd": "Coconut water" },
    ings: [
      { n: "Ripe papaya (cubed)", a: 2, u: "cups" }, { n: "Curd or coconut water", a: 1, u: "cup" },
      { n: "Fresh ginger", a: 0.5, u: "inch" }, { n: "Lemon juice & honey", a: 1, u: "tbsp" }
    ],
    steps: [
      { t: "Blend", s: "Blend papaya, curd, ginger, lemon, and honey with ice until smooth." }
    ],
    notes: "Rich in papain enzymes for happy digestion!"
  },
  {
    name: "Carrot Orange Zing Juice", sub: "Vitamin-C Sunrise Juice",
    tag: "Bright, refreshing carrot, orange & ginger morning booster! 🥕",
    e: "🍊", base: 2, time: "8 min", diff: "Super Easy", tags: ["veg", "quick"],
    cal: 120, protein: 2, carbs: 28, fat: 0,
    subs: { "Fresh oranges": "Sweet lime (mosambi)" },
    ings: [
      { n: "Carrots (peeled & chopped)", a: 2, u: "medium" }, { n: "Oranges (peeled)", a: 2, u: "" },
      { n: "Fresh ginger", a: 0.5, u: "inch" }, { n: "Water", a: 0.5, u: "cup" }
    ],
    steps: [
      { t: "Blend & strain", s: "Blend carrots, oranges, ginger, and water; strain through a sieve or drink with pulp!" }
    ],
    notes: "Instant immunity and skin-glow booster!"
  },
  {
    name: "Beetroot Amla Shot", sub: "Ruby Morning Tonic",
    tag: "Zesty, iron-and-vitamin-C packed beetroot, amla, ginger & mint morning shot! 🍷",
    e: "🍷", base: 2, time: "5 min", diff: "Super Easy", tags: ["veg", "quick"],
    cal: 65, protein: 2, carbs: 14, fat: 0,
    subs: { "Amla": "Lemon juice" },
    ings: [
      { n: "Beetroot (chopped)", a: 1, u: "small" }, { n: "Amla (deseeded)", a: 2, u: "" },
      { n: "Ginger & mint leaves", a: 1, u: "tbsp" }, { n: "Black salt & water", a: 0.75, u: "cup" }
    ],
    steps: [
      { t: "Blend & strain", s: "Blend everything with water, strain, sprinkle black salt, and serve chilled!" }
    ],
    notes: "Great pre-breakfast ritual!"
  },
  {
    name: "Coconut Water Chia Cooler", sub: "Hydrating Electrolyte Drink",
    tag: "Refreshing tender coconut water infused with swelled chia seeds, lime & mint! 🥥",
    e: "🥥", base: 1, time: "5 min", diff: "Super Easy", tags: ["veg", "quick"],
    cal: 95, protein: 3, carbs: 16, fat: 3,
    subs: { "Chia seeds": "Sabja (basil) seeds" },
    ings: [
      { n: "Tender coconut water", a: 1.5, u: "cups" }, { n: "Chia or sabja seeds", a: 1, u: "tbsp" },
      { n: "Lemon juice & mint", a: 1, u: "tsp" }
    ],
    steps: [
      { t: "Soak & stir", s: "Soak chia/sabja in coconut water for 10 min; add lime and mint!" }
    ],
    notes: "Sabja seeds swell in just 5 minutes and cool the body!"
  },
  {
    name: "Salted Caramel Oats", sub: "Warm Jaggery-Butter Oats",
    tag: "Creamy oatmeal topped with caramelized jaggery-butter banana slices and toasted pecans/walnuts! 🍯",
    e: "🥣", base: 1, time: "10 min", diff: "Super Easy", tags: ["veg", "quick", "sweet"],
    cal: 330, protein: 8, carbs: 50, fat: 11,
    subs: { "Jaggery": "Brown sugar" },
    ings: [
      { n: "Rolled oats", a: 0.5, u: "cup" }, { n: "Milk", a: 1, u: "cup" },
      { n: "Banana (sliced)", a: 1, u: "" }, { n: "Butter & jaggery", a: 1.5, u: "tbsp" },
      { n: "Pinch of sea salt", a: 0, u: "", f: "taste" }
    ],
    steps: [
      { t: "Cook oats", s: "Simmer oats in milk 4 min.", time: 4 },
      { t: "Caramelize banana", s: "Pan-sear banana slices in butter, jaggery, and a pinch of salt for 2 min; pile on oats!", time: 2 }
    ],
    notes: "That sweet-salty caramel banana topping is addictive!"
  },
  {
    name: "PB & Jelly Overnight Oats", sub: "Nutty Berry Jar",
    tag: "Creamy peanut butter overnight oats swirled with berry jam — tastes like a PB&J dessert! 🥜",
    e: "🥜", base: 1, time: "5 min", diff: "Super Easy", tags: ["veg", "protein", "quick", "sweet"],
    cal: 360, protein: 13, carbs: 46, fat: 14,
    subs: { "Jam": "Mashed strawberries" },
    ings: [
      { n: "Rolled oats", a: 0.5, u: "cup" }, { n: "Milk", a: 0.75, u: "cup" },
      { n: "Peanut butter", a: 1.5, u: "tbsp" }, { n: "Berry jam", a: 1.5, u: "tbsp" }
    ],
    steps: [
      { t: "Mix & swirl", s: "Whisk oats, milk, and peanut butter; swirl jam on top and chill overnight." }
    ],
    notes: "Zero morning effort, maximum flavour!"
  },
  {
    name: "Matcha Oat Latte", sub: "Green Tea Energy Latte",
    tag: "Earthy, antioxidant-rich ceremonial matcha whisked into frothy warm oat milk! 🍵",
    e: "🍵", base: 1, time: "4 min", diff: "Super Easy", tags: ["veg", "quick"],
    cal: 120, protein: 3, carbs: 18, fat: 3,
    subs: { "Oat milk": "Almond or cow milk" },
    ings: [
      { n: "Matcha green tea powder", a: 1, u: "tsp" }, { n: "Hot water", a: 2, u: "tbsp" },
      { n: "Warm oat milk", a: 1, u: "cup" }, { n: "Honey", a: 1, u: "tsp" }
    ],
    steps: [
      { t: "Whisk matcha", s: "Whisk matcha with hot water until smooth and frothy; pour warm frothed oat milk and honey over." }
    ],
    notes: "Calm, sustained focus without coffee jitters!"
  },

  // ═══ 8. SWEET HALWA, KHEER, LADOO & TRADITIONAL TREATS (25) ═══
  {
    name: "Aate Ka Halwa", sub: "Gurdwara Kada Prasad",
    tag: "Melt-in-the-mouth roasted whole wheat, desi ghee & sugar halwa — pure soul food! 🍮",
    e: "🍮", base: 3, time: "18 min", diff: "Easy", tags: ["veg", "sweet", "budget"],
    cal: 380, protein: 5, carbs: 52, fat: 18,
    subs: { "Sugar": "Jaggery" },
    ings: [
      { n: "Whole wheat flour (atta)", a: 1, u: "cup" }, { n: "Desi ghee", a: 0.75, u: "cup" },
      { n: "Sugar", a: 0.75, u: "cup" }, { n: "Hot water", a: 2.5, u: "cups" }
    ],
    steps: [
      { t: "Roast atta in ghee", s: "Roast atta in melted ghee on low heat stirring continuously 8–10 min until deep golden and nutty.", time: 9 },
      { t: "Add sugar & water", s: "Carefully stir in hot sugar-water and cook 3 min until ghee separates.", time: 3 }
    ],
    notes: "Equal parts atta, ghee, and sugar is the classic Gurdwara ratio!"
  },
  {
    name: "Moong Dal Halwa", sub: "Royal Winter Halwa",
    tag: "Rich, grainy golden moong dal slow-roasted in ghee with saffron, cardamom & almonds! ✨",
    e: "🍮", base: 4, time: "40 min", diff: "Medium", tags: ["veg", "protein", "sweet"],
    cal: 430, protein: 10, carbs: 50, fat: 22,
    subs: { "Milk": "Water" },
    ings: [
      { n: "Yellow moong dal (soaked & ground)", a: 1, u: "cup" }, { n: "Desi ghee", a: 0.75, u: "cup" },
      { n: "Milk", a: 2, u: "cups" }, { n: "Sugar", a: 0.75, u: "cup" },
      { n: "Cardamom & almonds", a: 2, u: "tbsp" }
    ],
    steps: [
      { t: "Slow-roast dal", s: "Roast coarse ground moong dal in ghee on low heat 20 min until golden and fragrant.", time: 20 },
      { t: "Simmer milk & sugar", s: "Add warm milk, saffron, and sugar; cook until thick and glossy.", time: 8 }
    ],
    notes: "Add 1 tbsp each of sooji and besan to the ghee first so the dal doesn't stick!"
  },
  {
    name: "Gajar Ka Halwa", sub: "Winter Red Carrot Halwa",
    tag: "Sweet red carrots slow-simmered in milk, ghee, cardamom & roasted cashews! 🥕",
    e: "🥕", base: 4, time: "40 min", diff: "Easy", tags: ["veg", "sweet"],
    cal: 340, protein: 7, carbs: 46, fat: 15,
    subs: { "Khoya (optional)": "Milk powder" },
    ings: [
      { n: "Red carrots (grated)", a: 4, u: "cups" }, { n: "Full-fat milk", a: 2.5, u: "cups" },
      { n: "Sugar", a: 0.5, u: "cup" }, { n: "Desi ghee", a: 3, u: "tbsp" },
      { n: "Cardamom & mixed nuts", a: 2, u: "tbsp" }
    ],
    steps: [
      { t: "Simmer in milk", s: "Cook grated carrots in milk 25 min until milk reduces completely.", time: 25 },
      { t: "Roast with ghee & sugar", s: "Add ghee, sugar, cardamom, and nuts; cook 8 min until glossy!", time: 8 }
    ],
    notes: "Serve warm with a scoop of vanilla ice cream for dessert!"
  },
  {
    name: "Badam Halwa", sub: "Rich Almond Halwa",
    tag: "Luxurious, saffron-infused ground almond & ghee pudding — festive morning indulgence! 🌰",
    e: "🌰", base: 3, time: "25 min", diff: "Easy", tags: ["veg", "protein", "sweet"],
    cal: 420, protein: 10, carbs: 36, fat: 28,
    subs: { "Whole almonds": "Almond flour" },
    ings: [
      { n: "Almonds (blanched & ground)", a: 1, u: "cup" }, { n: "Desi ghee", a: 0.33, u: "cup" },
      { n: "Sugar", a: 0.5, u: "cup" }, { n: "Saffron milk", a: 0.5, u: "cup" }
    ],
    steps: [
      { t: "Roast almond paste", s: "Cook ground almond paste in ghee 8 min; add saffron milk and sugar and stir until it leaves the pan.", time: 12 }
    ],
    notes: "Pulse blanched almonds slightly coarse for the best texture!"
  },
  {
    name: "Besan Halwa", sub: "Nutty Gram Flour Halwa",
    tag: "Quick 15-minute comforting besan halwa flavored with cardamom and desi ghee! 🍮",
    e: "🍮", base: 2, time: "15 min", diff: "Super Easy", tags: ["veg", "quick", "sweet", "budget"],
    cal: 350, protein: 8, carbs: 42, fat: 17,
    subs: { "Water": "Warm milk" },
    ings: [
      { n: "Besan", a: 1, u: "cup" }, { n: "Desi ghee", a: 0.5, u: "cup" },
      { n: "Sugar", a: 0.5, u: "cup" }, { n: "Warm water or milk", a: 1.5, u: "cups" },
      { n: "Cardamom", a: 0.5, u: "tsp" }
    ],
    steps: [
      { t: "Roast besan", s: "Roast besan in ghee on low heat 7 min until golden and aromatic.", time: 7 },
      { t: "Add liquid & sugar", s: "Stir in warm milk/water, sugar, and cardamom; cook 3 min until thick.", time: 3 }
    ],
    notes: "Great home remedy for sore throats too!"
  },
  {
    name: "Vermicelli Kheer (Seviyan)", sub: "Creamy Roasted Milk Pudding",
    tag: "Silky, cardamom-saffron milk pudding with ghee-roasted vermicelli, cashews & raisins! 🥣",
    e: "🥣", base: 3, time: "20 min", diff: "Super Easy", tags: ["veg", "sweet"],
    cal: 290, protein: 8, carbs: 44, fat: 9,
    subs: { "Sugar": "Condensed milk" },
    ings: [
      { n: "Thin vermicelli (seviyan)", a: 0.75, u: "cup" }, { n: "Full-fat milk", a: 3, u: "cups" },
      { n: "Sugar", a: 0.33, u: "cup" }, { n: "Ghee, cashews & raisins", a: 2, u: "tbsp" },
      { n: "Cardamom", a: 0.5, u: "tsp" }
    ],
    steps: [
      { t: "Roast seviyan", s: "Roast vermicelli, cashews, and raisins in ghee 3 min.", time: 3 },
      { t: "Simmer in milk", s: "Pour in milk and simmer 10 min until soft and creamy; stir in sugar and cardamom.", time: 10 }
    ],
    notes: "Delicious both piping hot and chilled!"
  },
  {
    name: "Sabudana Kheer", sub: "Pearl Tapioca Milk Pudding",
    tag: "Creamy, pearl-like sabudana simmered in sweet cardamom milk — fasting & festive favorite! ⚪",
    e: "⚪", base: 3, time: "20 min", diff: "Easy", tags: ["veg", "sweet"],
    cal: 310, protein: 7, carbs: 54, fat: 8,
    subs: { "Sugar": "Jaggery (add off heat)" },
    ings: [
      { n: "Sabudana (soaked 2 hrs)", a: 0.5, u: "cup" }, { n: "Milk", a: 3, u: "cups" },
      { n: "Sugar", a: 0.33, u: "cup" }, { n: "Cardamom & nuts", a: 1.5, u: "tbsp" }
    ],
    steps: [
      { t: "Simmer until translucent", s: "Boil milk, add soaked sabudana, and simmer 12 min stirring often until pearls turn clear.", time: 12 },
      { t: "Sweeten", s: "Add sugar, cardamom, and roasted nuts." }
    ],
    notes: "Always add sabudana to boiling milk so it never curdles!"
  },
  {
    name: "Rice Kheer", sub: "Chawal Ki Kheer",
    tag: "Slow-simmered basmati rice pudding infused with saffron, rose water & slivered almonds! 🍚",
    e: "🍚", base: 4, time: "35 min", diff: "Easy", tags: ["veg", "sweet"],
    cal: 320, protein: 8, carbs: 52, fat: 9,
    subs: { "Basmati rice": "Gobindobhog rice" },
    ings: [
      { n: "Basmati rice (soaked 30 min)", a: 0.25, u: "cup" }, { n: "Full-fat milk", a: 4, u: "cups" },
      { n: "Sugar", a: 0.5, u: "cup" }, { n: "Cardamom, saffron & nuts", a: 2, u: "tbsp" }
    ],
    steps: [
      { t: "Simmer slow", s: "Cook soaked rice in simmering milk on low heat 25 min, stirring occasionally until thick and creamy.", time: 25 },
      { t: "Finish", s: "Stir in sugar, cardamom, saffron, and nuts; chill or serve warm!" }
    ],
    notes: "Mash a few rice grains against the pot to make it extra creamy!"
  },
  {
    name: "Makhana Kheer", sub: "Foxnut Milk Pudding",
    tag: "Light, crunchy-then-creamy roasted lotus seeds simmered in saffron-cardamom milk! 🤍",
    e: "🥣", base: 2, time: "20 min", diff: "Super Easy", tags: ["veg", "protein", "sweet"],
    cal: 270, protein: 9, carbs: 36, fat: 10,
    subs: { "Sugar": "Dates paste" },
    ings: [
      { n: "Makhana (foxnuts)", a: 1.5, u: "cups" }, { n: "Milk", a: 2.5, u: "cups" },
      { n: "Ghee", a: 1, u: "tbsp" }, { n: "Sugar, cardamom & nuts", a: 3, u: "tbsp" }
    ],
    steps: [
      { t: "Roast & crush makhana", s: "Roast makhana in ghee 4 min until crisp; coarsely crush half of them.", time: 4 },
      { t: "Simmer", s: "Simmer in milk 10 min until thick; add sugar and cardamom.", time: 10 }
    ],
    notes: "Crushing half the makhana thickens the kheer naturally!"
  },
  {
    name: "Lauki Halwa", sub: "Dudhi Halwa",
    tag: "Delicate, vibrant green grated bottle gourd halwa cooked in milk, ghee & cardamom! 💚",
    e: "💚", base: 3, time: "30 min", diff: "Easy", tags: ["veg", "sweet"],
    cal: 280, protein: 6, carbs: 40, fat: 11,
    subs: { "Khoya": "2 tbsp milk powder" },
    ings: [
      { n: "Grated lauki (squeezed)", a: 3, u: "cups" }, { n: "Milk", a: 1.5, u: "cups" },
      { n: "Sugar", a: 0.33, u: "cup" }, { n: "Desi ghee", a: 2, u: "tbsp" },
      { n: "Cardamom & nuts", a: 1.5, u: "tbsp" }
    ],
    steps: [
      { t: "Sauté lauki", s: "Sauté grated lauki in ghee 4 min, then simmer with milk 15 min until absorbed.", time: 19 },
      { t: "Sweeten", s: "Add sugar, cardamom, and nuts; cook 4 min until glossy.", time: 4 }
    ],
    notes: "Taste the raw lauki first to make sure it isn't bitter!"
  },
  {
    name: "Besan Ladoo", sub: "Melt-in-Mouth Chickpea Truffles",
    tag: "Classic golden gram flour & ghee ladoos scented with cardamom and topped with pistachios! 🟡",
    e: "🟡", base: 4, time: "25 min", diff: "Easy", tags: ["veg", "protein", "sweet"],
    cal: 290, protein: 7, carbs: 34, fat: 15,
    subs: { "Boora (tagar)": "Powdered sugar" },
    ings: [
      { n: "Coarse besan", a: 1.5, u: "cups" }, { n: "Desi ghee", a: 0.5, u: "cup" },
      { n: "Powdered sugar / boora", a: 0.75, u: "cup" }, { n: "Cardamom & chopped nuts", a: 2, u: "tbsp" }
    ],
    steps: [
      { t: "Roast slow", s: "Roast besan in ghee on low flame 15 min until golden and fragrant; cool until warm.", time: 15 },
      { t: "Roll ladoos", s: "Mix in powdered sugar, cardamom, and nuts; roll into smooth round ladoos!" }
    ],
    notes: "Let the roasted besan cool to lukewarm before adding sugar so it doesn't melt!"
  },
  {
    name: "Rava Ladoo", sub: "Suji Coconut Ladoo",
    tag: "Soft, aromatic semolina and coconut ladoos bound with warm sugar syrup and ghee! ⚪",
    e: "⚪", base: 4, time: "20 min", diff: "Easy", tags: ["veg", "sweet", "budget"],
    cal: 260, protein: 5, carbs: 40, fat: 9,
    subs: { "Sugar syrup": "Condensed milk" },
    ings: [
      { n: "Fine sooji (rava)", a: 1.5, u: "cups" }, { n: "Desiccated coconut", a: 0.5, u: "cup" },
      { n: "Sugar", a: 0.75, u: "cup" }, { n: "Ghee, cashews & raisins", a: 3, u: "tbsp" }
    ],
    steps: [
      { t: "Roast rava", s: "Roast rava and coconut in ghee 6 min on low heat.", time: 6 },
      { t: "Bind & shape", s: "Pour 1-string sugar syrup (or warm milk) over rava, rest 5 min, and roll into ladoos!", time: 5 }
    ],
    notes: "Keeps well at room temperature for a week!"
  },
  {
    name: "Til Gud Ladoo", sub: "Sesame Jaggery Energy Bites",
    tag: "Crunchy, calcium-rich roasted white sesame & melted jaggery winter ladoos! 🤎",
    e: "🤎", base: 4, time: "15 min", diff: "Easy", tags: ["veg", "protein", "quick", "sweet"],
    cal: 220, protein: 6, carbs: 24, fat: 12,
    subs: { "White sesame": "Sesame + crushed peanuts" },
    ings: [
      { n: "White sesame seeds (til)", a: 1, u: "cup" }, { n: "Grated jaggery (gud)", a: 0.75, u: "cup" },
      { n: "Ghee", a: 1, u: "tsp" }, { n: "Cardamom", a: 0.5, u: "tsp" }
    ],
    steps: [
      { t: "Roast til", s: "Dry roast sesame seeds 4 min until puffed and nutty.", time: 4 },
      { t: "Melt jaggery & roll", s: "Melt jaggery with 1 tsp ghee until frothy, mix in sesame, and roll warm with greased palms!" }
    ],
    notes: "Roll while warm with wet/greased hands before the jaggery sets!"
  },
  {
    name: "Dry Fruit Energy Balls", sub: "No-Sugar Dates & Nuts Ladoo",
    tag: "Power-packed grab-and-go energy bites made with dates, almonds, walnuts, cashews & seeds! 💪",
    e: "⚡", base: 4, time: "12 min", diff: "Super Easy", tags: ["veg", "protein", "quick", "sweet"],
    cal: 240, protein: 6, carbs: 28, fat: 13,
    subs: { "Mixed nuts": "Peanuts + sunflower seeds" },
    ings: [
      { n: "Soft pitted dates", a: 1, u: "cup" }, { n: "Chopped almonds, cashews & walnuts", a: 1, u: "cup" },
      { n: "Pumpkin/melon seeds", a: 2, u: "tbsp" }, { n: "Ghee & cardamom", a: 1, u: "tbsp" }
    ],
    steps: [
      { t: "Roast nuts", s: "Lightly roast chopped nuts and seeds in ghee 3 min.", time: 3 },
      { t: "Blend dates & roll", s: "Pulse dates into a sticky paste, knead with nuts, and roll into bite-sized balls!" }
    ],
    notes: "One ball with morning chai or coffee keeps you energized for hours!"
  },
  {
    name: "Dates & Walnut Barfi", sub: "Khajoor Akhrot Roll",
    tag: "Fudgy, refined-sugar-free date and walnut fudge squares rolled in poppy seeds! 🟫",
    e: "🟫", base: 4, time: "15 min", diff: "Easy", tags: ["veg", "protein", "sweet"],
    cal: 230, protein: 5, carbs: 30, fat: 11,
    subs: { "Walnuts": "Almonds or pistachios" },
    ings: [
      { n: "Soft dates (deseeded)", a: 1.5, u: "cups" }, { n: "Walnuts (chopped)", a: 0.75, u: "cup" },
      { n: "Ghee", a: 1, u: "tbsp" }, { n: "Poppy seeds (khus khus)", a: 1, u: "tbsp", f: "garnish" }
    ],
    steps: [
      { t: "Soften dates", s: "Cook chopped dates in ghee 4 min until soft paste forms; fold in toasted walnuts.", time: 4 },
      { t: "Roll & slice", s: "Shape into a log, roll in poppy seeds, chill 30 min, and slice!" }
    ],
    notes: "Looks like a fancy mithai shop sweet with zero added sugar!"
  },
  {
    name: "Puran Poli", sub: "Sweet Lentil Stuffed Flatbread",
    tag: "Soft whole wheat flatbread stuffed with sweet cardamom-nutmeg chana dal puran & ghee! 🫓",
    e: "🫓", base: 3, time: "40 min", diff: "Medium", tags: ["veg", "protein", "sweet"],
    cal: 360, protein: 11, carbs: 62, fat: 8,
    subs: { "Chana dal": "Toor dal (Gujarat style)" },
    ings: [
      { n: "Chana dal (cooked & mashed)", a: 1, u: "cup" }, { n: "Grated jaggery", a: 0.75, u: "cup" },
      { n: "Whole wheat flour", a: 1.5, u: "cups" }, { n: "Cardamom & nutmeg", a: 0.5, u: "tsp" },
      { n: "Desi ghee", a: 3, u: "tbsp" }
    ],
    steps: [
      { t: "Cook puran", s: "Cook mashed chana dal and jaggery together 8 min until thick; add cardamom and nutmeg.", time: 8 },
      { t: "Stuff & roast", s: "Stuff into soft wheat dough, roll thin, and roast with generous desi ghee!", time: 6 }
    ],
    notes: "Serve hot with warm milk and extra ghee!"
  },
  {
    name: "Ukadiche Modak", sub: "Steamed Coconut-Jaggery Dumplings",
    tag: "Delicate steamed rice-flour dumplings filled with sweet jaggery, fresh coconut & cardamom! 🥟",
    e: "🥟", base: 4, time: "35 min", diff: "Medium", tags: ["veg", "sweet"],
    cal: 240, protein: 3, carbs: 42, fat: 7,
    subs: { "Fresh coconut": "Desiccated coconut + 2 tbsp milk" },
    ings: [
      { n: "Fine rice flour", a: 1, u: "cup" }, { n: "Fresh grated coconut", a: 1, u: "cup" },
      { n: "Grated jaggery", a: 0.75, u: "cup" }, { n: "Cardamom & ghee", a: 1, u: "tbsp" }
    ],
    steps: [
      { t: "Cook saran filling", s: "Simmer coconut and jaggery 5 min until moist and fragrant; add cardamom.", time: 5 },
      { t: "Shape & steam", s: "Knead rice flour with boiling water, shape cups, fill with saran, pleat, and steam 10 min!", time: 10 }
    ],
    notes: "Drizzle hot desi ghee over steamed modaks before eating!"
  },
  {
    name: "Shrikhand & Poori", sub: "Saffron Yogurt & Puffed Bread",
    tag: "Velvety, chilled saffron-cardamom hung curd dessert paired with hot, crisp pooris! 🥣",
    e: "🥣", base: 2, time: "20 min", diff: "Easy", tags: ["veg", "protein", "sweet"],
    cal: 410, protein: 12, carbs: 56, fat: 15,
    subs: { "Hung curd": "Greek yogurt" },
    ings: [
      { n: "Hung curd (chakka)", a: 1.5, u: "cups" }, { n: "Powdered sugar", a: 0.5, u: "cup" },
      { n: "Saffron & cardamom", a: 0.5, u: "tsp" }, { n: "Hot pooris (4–6)", a: 6, u: "" }
    ],
    steps: [
      { t: "Whip shrikhand", s: "Whisk hung curd, powdered sugar, saffron milk, and cardamom until silky smooth; chill." },
      { t: "Serve with pooris", s: "Pair chilled shrikhand with hot puffed wheat pooris!" }
    ],
    notes: "Classic Maharashtrian & Gujarati celebratory breakfast!"
  },
  {
    name: "Mishti Doi", sub: "Bengali Caramelized Sweet Yogurt",
    tag: "Rich, creamy caramelized-jaggery set yogurt with a subtle earthen sweetness! 🍮",
    e: "🍮", base: 3, time: "20 min", diff: "Medium", tags: ["veg", "protein", "sweet"],
    cal: 210, protein: 8, carbs: 28, fat: 7,
    subs: { "Clay pot": "Ceramic bowl" },
    ings: [
      { n: "Full-fat milk", a: 3, u: "cups" }, { n: "Date palm jaggery (or sugar)", a: 0.5, u: "cup" },
      { n: "Hung curd (starter)", a: 2, u: "tbsp" }
    ],
    steps: [
      { t: "Reduce & caramelize", s: "Simmer milk down by 1/3, stir in jaggery/caramelized sugar, and cool to lukewarm.", time: 15 },
      { t: "Set yogurt", s: "Whisk in starter curd, pour into bowls, and keep warm 6–8 hrs to set!" }
    ],
    notes: "Using hung curd as the starter makes Mishti Doi extra thick and scoopable!"
  },
  {
    name: "Jalebi & Dahi", sub: "Crispy Spirals & Cool Curd",
    tag: "North India's iconic Sunday morning combo — hot saffron-syrup jalebis with chilled dahi! 🌀",
    e: "🌀", base: 2, time: "25 min", diff: "Medium", tags: ["veg", "sweet"],
    cal: 420, protein: 6, carbs: 68, fat: 14,
    subs: { "Homemade jalebi": "Hot halwai jalebi" },
    ings: [
      { n: "Maida", a: 1, u: "cup" }, { n: "Curd & Eno", a: 3, u: "tbsp" },
      { n: "Sugar & saffron (for syrup)", a: 1, u: "cup" }, { n: "Fresh chilled dahi (for serving)", a: 1, u: "cup" },
      { n: "Ghee/oil (for frying)", a: 1, u: "cup" }
    ],
    steps: [
      { t: "Make syrup & batter", s: "Boil 1-string saffron sugar syrup. Whisk maida, curd, Eno, and water into smooth batter." },
      { t: "Pipe, fry & dip", s: "Pipe spirals into hot ghee/oil, fry crisp, and dip in warm syrup 30 sec. Serve with cool dahi!", time: 10 }
    ],
    notes: "The hot-sweet jalebi + cool-tangy dahi contrast is unbeatable!"
  },
  {
    name: "Coconut Barfi", sub: "Nariyal Barfi",
    tag: "Soft, snow-white 15-minute coconut fudge flavored with cardamom and rose! 🥥",
    e: "🥥", base: 4, time: "15 min", diff: "Super Easy", tags: ["veg", "quick", "sweet"],
    cal: 250, protein: 3, carbs: 30, fat: 14,
    subs: { "Condensed milk": "Milk + sugar" },
    ings: [
      { n: "Desiccated or fresh coconut", a: 2, u: "cups" }, { n: "Condensed milk", a: 0.75, u: "cup" },
      { n: "Cardamom powder", a: 0.5, u: "tsp" }, { n: "Ghee", a: 1, u: "tbsp" }
    ],
    steps: [
      { t: "Cook coconut mix", s: "Stir coconut, condensed milk, and cardamom in a pan 5 min until it leaves the sides.", time: 5 },
      { t: "Set & cut", s: "Press into greased tray, cool 20 min, and slice into squares!" }
    ],
    notes: "Only 3 main ingredients and foolproof every time!"
  },
  {
    name: "Rava Kesari", sub: "South Indian Saffron Sooji Halwa",
    tag: "Vibrant golden-orange semolina dessert infused with saffron, pineapple/cashews & ghee! 🟠",
    e: "🟠", base: 3, time: "15 min", diff: "Easy", tags: ["veg", "south", "quick", "sweet"],
    cal: 340, protein: 5, carbs: 50, fat: 14,
    subs: { "Saffron": "Pinch of turmeric or food colour" },
    ings: [
      { n: "Fine rava (sooji)", a: 1, u: "cup" }, { n: "Sugar", a: 1, u: "cup" },
      { n: "Hot water", a: 2.5, u: "cups" }, { n: "Desi ghee", a: 0.33, u: "cup" },
      { n: "Saffron, cardamom & cashews", a: 2, u: "tbsp" }
    ],
    steps: [
      { t: "Roast rava", s: "Fry cashews and roast rava in ghee 4 min.", time: 4 },
      { t: "Cook with saffron & sugar", s: "Stir in boiling saffron water, cook 3 min, then add sugar and remaining ghee until glossy!", time: 5 }
    ],
    notes: "Add chopped ripe pineapple while cooking for Pineapple Kesari!"
  },
  {
    name: "Bread Halwa", sub: "Shahi Double Ka Meetha",
    tag: "Rich, caramelized ghee-toasted bread simmered in cardamom-saffron milk and nuts! 🍞",
    e: "🍞", base: 3, time: "15 min", diff: "Super Easy", tags: ["veg", "quick", "sweet"],
    cal: 360, protein: 7, carbs: 46, fat: 17,
    subs: { "Ghee": "Half ghee, half oil" },
    ings: [
      { n: "Bread slices (cubed)", a: 5, u: "slices" }, { n: "Milk", a: 1.5, u: "cups" },
      { n: "Sugar", a: 0.5, u: "cup" }, { n: "Desi ghee", a: 3, u: "tbsp" },
      { n: "Cardamom & cashews", a: 2, u: "tbsp" }
    ],
    steps: [
      { t: "Toast bread crisp", s: "Fry or toast bread cubes in ghee until golden brown.", time: 4 },
      { t: "Simmer in milk", s: "Add milk, sugar, and cardamom; mash lightly and cook 5 min until halwa consistency!", time: 5 }
    ],
    notes: "Instant party dessert from leftover bread!"
  },
  {
    name: "Makhana Caramel Crunch", sub: "Sweet Roasted Foxnuts",
    tag: "Light, crispy puffed lotus seeds coated in caramelized jaggery and sesame! ✨",
    e: "🍿", base: 2, time: "10 min", diff: "Super Easy", tags: ["veg", "quick", "sweet"],
    cal: 190, protein: 4, carbs: 32, fat: 5,
    subs: { "Jaggery": "Honey" },
    ings: [
      { n: "Makhana (foxnuts)", a: 2, u: "cups" }, { n: "Grated jaggery", a: 0.33, u: "cup" },
      { n: "Ghee", a: 1, u: "tbsp" }, { n: "Sesame seeds", a: 1, u: "tbsp" }
    ],
    steps: [
      { t: "Crisp makhana", s: "Dry roast makhana 5 min until crunchy.", time: 5 },
      { t: "Coat in caramel", s: "Melt jaggery with ghee until bubbly, toss in makhana and sesame, and cool!" }
    ],
    notes: "Tastes like healthy Indian caramel popcorn!"
  },
  {
    name: "Rasgulla", sub: "Spongy Chenna Balls",
    tag: "Soft, juicy homemade cottage cheese spheres simmered in light cardamom sugar syrup! ⚪",
    e: "⚪", base: 4, time: "40 min", diff: "Medium", tags: ["veg", "protein", "sweet"],
    cal: 210, protein: 7, carbs: 38, fat: 4,
    subs: { "Lemon juice": "Vinegar (for curdling milk)" },
    ings: [
      { n: "Full-fat milk", a: 4, u: "cups" }, { n: "Lemon juice", a: 2, u: "tbsp" },
      { n: "Sugar", a: 1, u: "cup" }, { n: "Water", a: 4, u: "cups" },
      { n: "Cardamom", a: 2, u: "pods" }
    ],
    steps: [
      { t: "Make & knead chenna", s: "Curdle boiled milk with lemon juice, drain, and knead chenna 8 min until smooth; roll into crack-free balls.", time: 12 },
      { t: "Boil in syrup", s: "Drop into rolling boiling sugar-water syrup, cover and cook 12 min until doubled in size!", time: 12 }
    ],
    notes: "Kneading the chenna until smooth and non-greasy is the secret to spongy rasgullas!"
  }
];


