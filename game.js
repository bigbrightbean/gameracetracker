// --------------------
// WORD DATA
// --------------------
const wordSets = {
  controlled_or: [
    { word: "fort", parts: ["f", "or", "t"], image: "zimages/controlledr_or/fort" },
    { word: "porch", parts: ["p", "or", "ch"], image: "zimages/controlledr_or/porch" },
    { word: "short", parts: ["sh", "or", "t"], image: "zimages/controlledr_or/short" },
    { word: "sport", parts: ["sp", "or", "t"], image: "zimages/controlledr_or/sport" },
    { word: "stork", parts: ["st", "or", "k"], image: "zimages/controlledr_or/stork" },
    { word: "storm", parts: ["st", "or", "m"], image: "zimages/controlledr_or/storm" },
    { word: "sword", parts: ["s", "w", "or", "d"], image: "zimages/controlledr_or/sword" },
    { word: "thorn", parts: ["th", "or", "n"], image: "zimages/controlledr_or/thorn" },

    // -------------------------
    // ⭐ NEW WORDS — OR
    // -------------------------
    { word: "corn", parts: ["c", "or", "n"], image: "zimages/controlledr_or/corn" },              // new word
    { word: "fork", parts: ["f", "or", "k"], image: "zimages/controlledr_or/fork" },              // new word
    { word: "horn", parts: ["h", "or", "n"], image: "zimages/controlledr_or/horn" },              // new word
    { word: "north", parts: ["n", "or", "th"], image: "zimages/controlledr_or/north" },          // new word
    { word: "torch", parts: ["t", "or", "ch"], image: "zimages/controlledr_or/torch" },          // new word
    { word: "torn", parts: ["t", "or", "n"], image: "zimages/controlledr_or/torn" },              // new word
    { word: "worn", parts: ["w", "or", "n"], image: "zimages/controlledr_or/worn" },              // new word
    { word: "pork", parts: ["p", "or", "k"], image: "zimages/controlledr_or/pork" },              // new word
    { word: "cord", parts: ["c", "or", "d"], image: "zimages/controlledr_or/cord" },              // new word
    { word: "sort", parts: ["s", "or", "t"], image: "zimages/controlledr_or/sort" },              // new word
    { word: "snort", parts: ["sn", "or", "t"], image: "zimages/controlledr_or/snort" },          // new word
    { word: "stormy", parts: ["st", "or", "m", "y"], image: "zimages/controlledr_or/stormy" },   // new word

    // -------------------------
    // ⭐ EXTRA NEW WORDS — OR
    // -------------------------
    { word: "born", parts: ["b", "or", "n"], image: "zimages/controlledr_or/born" }, // new word
    { word: "form", parts: ["f", "or", "m"], image: "zimages/controlledr_or/form" }, // new word
    { word: "story", parts: ["st", "or", "y"], image: "zimages/controlledr_or/story" }, // new word
    { word: "store", parts: ["st", "or", "e"], image: "zimages/controlledr_or/store" }, // new word
    { word: "more", parts: ["m", "or", "e"], image: "zimages/controlledr_or/more" }, // new word
    { word: "ignore", parts: ["i", "g", "n", "or", "e"], image: "zimages/controlledr_or/ignore" }, // new word
    { word: "explore", parts: ["e", "x", "pl", "or", "e"], image: "zimages/controlledr_or/explore" }, // new word
    { word: "score", parts: ["sc", "or", "e"], image: "zimages/controlledr_or/score" }, // new word
    { word: "adore", parts: ["a", "d", "or", "e"], image: "zimages/controlledr_or/adore" } // new word
  ],

  controlled_ir: [
    { word: "dirt", parts: ["d", "ir", "t"], image: "zimages/controlledr_ir/dirt" },
    { word: "first", parts: ["f", "ir", "s", "t"], image: "zimages/controlledr_ir/first" },
    { word: "shirt", parts: ["sh", "ir", "t"], image: "zimages/controlledr_ir/shirt" },
    { word: "skirt", parts: ["sk", "ir", "t"], image: "zimages/controlledr_ir/skirt" },
    { word: "stir", parts: ["s", "t", "ir"], image: "zimages/controlledr_ir/stir" },
    { word: "third", parts: ["th", "ir", "d"], image: "zimages/controlledr_ir/third" },
    { word: "twirl", parts: ["tw", "ir", "l"], image: "zimages/controlledr_ir/twirl" },
    { word: "squirt", parts: ["squ", "ir", "t"], image: "zimages/controlledr_ir/squirt" },

    // -------------------------
    // ⭐ NEW WORDS — IR
    // -------------------------
    { word: "bird", parts: ["b", "ir", "d"], image: "zimages/controlledr_ir/bird" },              // new word
    { word: "girl", parts: ["g", "ir", "l"], image: "zimages/controlledr_ir/girl" },              // new word
    { word: "firm", parts: ["f", "ir", "m"], image: "zimages/controlledr_ir/firm" },              // new word
    { word: "chirp", parts: ["ch", "ir", "p"], image: "zimages/controlledr_ir/chirp" },          // new word
    { word: "birth", parts: ["b", "ir", "th"], image: "zimages/controlledr_ir/birth" },          // new word
    { word: "circle", parts: ["c", "ir", "c", "l", "e"], image: "zimages/controlledr_ir/circle" },   // new word
    { word: "dirty", parts: ["d", "ir", "t", "y"], image: "zimages/controlledr_ir/dirty" },      // new word
    { word: "thirst", parts: ["th", "ir", "s", "t"], image: "zimages/controlledr_ir/thirst" },       // new word
    { word: "swirl", parts: ["sw", "ir", "l"], image: "zimages/controlledr_ir/swirl" },          // new word
    { word: "thirty", parts: ["th", "ir", "t", "y"], image: "zimages/controlledr_ir/thirty" }, // new word
    { word: "dirty", parts: ["d", "ir", "t", "y"], image: "zimages/controlledr_ir/dirty" } // new word
  ],


  // --------------------
  // CONTROLLED R — AR
  // --------------------
  controlled_ar: [
    { word: "car", parts: ["c", "ar"], image: "zimages/controlledr_ar/car" },
    { word: "jar", parts: ["j", "ar"], image: "zimages/controlledr_ar/jar" },
    { word: "star", parts: ["st", "ar"], image: "zimages/controlledr_ar/star" },
    { word: "bar", parts: ["b", "ar"], image: "zimages/controlledr_ar/bar" },
    { word: "far", parts: ["f", "ar"], image: "zimages/controlledr_ar/far" },
    { word: "arm", parts: ["ar", "m"], image: "zimages/controlledr_ar/arm" },
    { word: "art", parts: ["ar", "t"], image: "zimages/controlledr_ar/art" },
    { word: "cart", parts: ["c", "ar", "t"], image: "zimages/controlledr_ar/cart" },
    { word: "card", parts: ["c", "ar", "d"], image: "zimages/controlledr_ar/card" },
    { word: "yard", parts: ["y", "ar", "d"], image: "zimages/controlledr_ar/yard" },
    { word: "hard", parts: ["h", "ar", "d"], image: "zimages/controlledr_ar/hard" },
    { word: "park", parts: ["p", "ar", "k"], image: "zimages/controlledr_ar/park" },
    { word: "dark", parts: ["d", "ar", "k"], image: "zimages/controlledr_ar/dark" },
    { word: "bark", parts: ["b", "ar", "k"], image: "zimages/controlledr_ar/bark" },
    { word: "shark", parts: ["sh", "ar", "k"], image: "zimages/controlledr_ar/shark" },
    { word: "spark", parts: ["sp", "ar", "k"], image: "zimages/controlledr_ar/spark" },
    { word: "farm", parts: ["f", "ar", "m"], image: "zimages/controlledr_ar/farm" },
    { word: "harp", parts: ["h", "ar", "p"], image: "zimages/controlledr_ar/harp" },
    { word: "sharp", parts: ["sh", "ar", "p"], image: "zimages/controlledr_ar/sharp" },
    { word: "scarf", parts: ["sc", "ar", "f"], image: "zimages/controlledr_ar/scarf" },
    { word: "barn", parts: ["b", "ar", "n"], image: "zimages/controlledr_ar/barn" },
    { word: "yarn", parts: ["y", "ar", "n"], image: "zimages/controlledr_ar/yarn" },
    { word: "chart", parts: ["ch", "ar", "t"], image: "zimages/controlledr_ar/chart" },
    { word: "smart", parts: ["sm", "ar", "t"], image: "zimages/controlledr_ar/smart" },
    { word: "start", parts: ["st", "ar", "t"], image: "zimages/controlledr_ar/start" },
    { word: "march", parts: ["m", "ar", "ch"], image: "zimages/controlledr_ar/march" },
    { word: "arch", parts: ["ar", "ch"], image: "zimages/controlledr_ar/arch" },
    { word: "tart", parts: ["t", "ar", "t"], image: "zimages/controlledr_ar/tart" }
  ],

  // --------------------
  // CONTROLLED R — ER
  // --------------------
  controlled_er: [
    { word: "her", parts: ["h", "er"], image: "zimages/controlledr_er/her" },
    { word: "fern", parts: ["f", "er", "n"], image: "zimages/controlledr_er/fern" },
    { word: "herd", parts: ["h", "er", "d"], image: "zimages/controlledr_er/herd" },
    { word: "perch", parts: ["p", "er", "ch"], image: "zimages/controlledr_er/perch" },
    { word: "verb", parts: ["v", "er", "b"], image: "zimages/controlledr_er/verb" },
    { word: "stern", parts: ["st", "er", "n"], image: "zimages/controlledr_er/stern" },
    { word: "clerk", parts: ["cl", "er", "k"], image: "zimages/controlledr_er/clerk" },
    { word: "germ", parts: ["g", "er", "m"], image: "zimages/controlledr_er/germ" },
    { word: "term", parts: ["t", "er", "m"], image: "zimages/controlledr_er/term" },
    { word: "serve", parts: ["s", "er", "v", "e"], image: "zimages/controlledr_er/serve" },
    { word: "nerve", parts: ["n", "er", "v", "e"], image: "zimages/controlledr_er/nerve" },
    { word: "swerve", parts: ["sw", "er", "v", "e"], image: "zimages/controlledr_er/swerve" },
    { word: "tiger", parts: ["t", "i", "g", "er"], image: "zimages/controlledr_er/tiger" },
    { word: "letter", parts: ["l", "e", "tt", "er"], image: "zimages/controlledr_er/letter" },
    { word: "butter", parts: ["b", "u", "tt", "er"], image: "zimages/controlledr_er/butter" },
    { word: "ladder", parts: ["l", "a", "dd", "er"], image: "zimages/controlledr_er/ladder" },
    { word: "hammer", parts: ["h", "a", "mm", "er"], image: "zimages/controlledr_er/hammer" },
    { word: "river", parts: ["r", "i", "v", "er"], image: "zimages/controlledr_er/river" },
    { word: "sister", parts: ["s", "i", "s", "t", "er"], image: "zimages/controlledr_er/sister" },
    { word: "winter", parts: ["w", "i", "n", "t", "er"], image: "zimages/controlledr_er/winter" },
    { word: "spider", parts: ["sp", "i", "d", "er"], image: "zimages/controlledr_er/spider" },
    { word: "flower", parts: ["fl", "ow", "er"], image: "zimages/controlledr_er/flower" },
    { word: "dinner", parts: ["d", "i", "nn", "er"], image: "zimages/controlledr_er/dinner" },
    { word: "number", parts: ["n", "u", "m", "b", "er"], image: "zimages/controlledr_er/number" },
    { word: "silver", parts: ["s", "i", "l", "v", "er"], image: "zimages/controlledr_er/silver" },
    { word: "zipper", parts: ["z", "i", "pp", "er"], image: "zimages/controlledr_er/zipper" },
    { word: "monster", parts: ["m", "o", "n", "st", "er"], image: "zimages/controlledr_er/monster" },
    { word: "finger", parts: ["f", "i", "ng", "er"], image: "zimages/controlledr_er/finger" }
  ],

  // --------------------
  // CONTROLLED R — UR
  // --------------------
  controlled_ur: [
    { word: "fur", parts: ["f", "ur"], image: "zimages/controlledr_ur/fur" },
    { word: "burn", parts: ["b", "ur", "n"], image: "zimages/controlledr_ur/burn" },
    { word: "turn", parts: ["t", "ur", "n"], image: "zimages/controlledr_ur/turn" },
    { word: "hurt", parts: ["h", "ur", "t"], image: "zimages/controlledr_ur/hurt" },
    { word: "curl", parts: ["c", "ur", "l"], image: "zimages/controlledr_ur/curl" },
    { word: "surf", parts: ["s", "ur", "f"], image: "zimages/controlledr_ur/surf" },
    { word: "church", parts: ["ch", "ur", "ch"], image: "zimages/controlledr_ur/church" },
    { word: "churn", parts: ["ch", "ur", "n"], image: "zimages/controlledr_ur/churn" },
    { word: "burp", parts: ["b", "ur", "p"], image: "zimages/controlledr_ur/burp" },
    { word: "purr", parts: ["p", "ur", "r"], image: "zimages/controlledr_ur/purr" },
    { word: "purse", parts: ["p", "ur", "s", "e"], image: "zimages/controlledr_ur/purse" },
    { word: "nurse", parts: ["n", "ur", "s", "e"], image: "zimages/controlledr_ur/nurse" },
    { word: "curve", parts: ["c", "ur", "v", "e"], image: "zimages/controlledr_ur/curve" },
    { word: "blur", parts: ["bl", "ur"], image: "zimages/controlledr_ur/blur" },
    { word: "curb", parts: ["c", "ur", "b"], image: "zimages/controlledr_ur/curb" },
    { word: "turtle", parts: ["t", "ur", "t", "l", "e"], image: "zimages/controlledr_ur/turtle" },
    { word: "purple", parts: ["p", "ur", "p", "l", "e"], image: "zimages/controlledr_ur/purple" },
    { word: "burger", parts: ["b", "ur", "g", "er"], image: "zimages/controlledr_ur/burger" },
    { word: "turkey", parts: ["t", "ur", "k", "ey"], image: "zimages/controlledr_ur/turkey" },
    { word: "turf", parts: ["t", "ur", "f"], image: "zimages/controlledr_ur/turf" },
    { word: "burst", parts: ["b", "ur", "s", "t"], image: "zimages/controlledr_ur/burst" },
    { word: "slurp", parts: ["sl", "ur", "p"], image: "zimages/controlledr_ur/slurp" },
    { word: "hurdle", parts: ["h", "ur", "d", "l", "e"], image: "zimages/controlledr_ur/hurdle" },
    { word: "return", parts: ["r", "e", "t", "ur", "n"], image: "zimages/controlledr_ur/return" },
    { word: "curly", parts: ["c", "ur", "l", "y"], image: "zimages/controlledr_ur/curly" },
    { word: "turnip", parts: ["t", "ur", "n", "i", "p"], image: "zimages/controlledr_ur/turnip" }
  ],


  // --------------------
  // LONG VOWELS
  // --------------------
  longvowels_a: [
    { word: "brake", parts: ["br", "a", "k", "e"], image: "zimages/longvowels/a_brake" },
    { word: "cape", parts: ["c", "a", "p", "e"], image: "zimages/longvowels/a_cape" },
    { word: "chase", parts: ["ch", "a", "s", "e"], image: "zimages/longvowels/a_chase" },
    { word: "crate", parts: ["cr", "a", "t", "e"], image: "zimages/longvowels/a_crate" },
    { word: "grade", parts: ["gr", "a", "d", "e"], image: "zimages/longvowels/a_grade" },
    { word: "lame", parts: ["l", "a", "m", "e"], image: "zimages/longvowels/a_lame" },
    { word: "mane", parts: ["m", "a", "n", "e"], image: "zimages/longvowels/a_mane" },
    { word: "pane", parts: ["p", "a", "n", "e"], image: "zimages/longvowels/a_pane" },
    { word: "paste", parts: ["p", "a", "s", "t", "e"], image: "zimages/longvowels/a_paste" },
    { word: "save", parts: ["s", "a", "v", "e"], image: "zimages/longvowels/a_save" },
    { word: "tape", parts: ["t", "a", "p", "e"], image: "zimages/longvowels/a_tape" },

    // -------------------------
    // ⭐ EXTRA NEW WORDS — A
    // -------------------------
    { word: "grape", parts: ["gr", "a", "p", "e"], image: "zimages/longvowels/a_grape" }, // new word
    { word: "shape", parts: ["sh", "a", "p", "e"], image: "zimages/longvowels/a_shape" }, // new word
    { word: "scale", parts: ["sc", "a", "l", "e"], image: "zimages/longvowels/a_scale" }, // new word
    { word: "plane", parts: ["pl", "a", "n", "e"], image: "zimages/longvowels/a_plane" } // new word
  ],


  // --------------------
  // LONG VOWEL — E  (e_e, open e, ee, ea)  — max 5 sounds
  // --------------------
  longvowels_e: [
    { word: "these", parts: ["th", "e", "s", "e"], image: "zimages/longvowels/e_these" },
    { word: "theme", parts: ["th", "e", "m", "e"], image: "zimages/longvowels/e_theme" },
    { word: "scene", parts: ["sc", "e", "n", "e"], image: "zimages/longvowels/e_scene" },
    { word: "me", parts: ["m", "e"], image: "zimages/longvowels/e_me" },
    { word: "he", parts: ["h", "e"], image: "zimages/longvowels/e_he" },
    { word: "we", parts: ["w", "e"], image: "zimages/longvowels/e_we" },
    { word: "she", parts: ["sh", "e"], image: "zimages/longvowels/e_she" },
    { word: "bee", parts: ["b", "ee"], image: "zimages/longvowels/e_bee" },
    { word: "tree", parts: ["tr", "ee"], image: "zimages/longvowels/e_tree" },
    { word: "feet", parts: ["f", "ee", "t"], image: "zimages/longvowels/e_feet" },
    { word: "seed", parts: ["s", "ee", "d"], image: "zimages/longvowels/e_seed" },
    { word: "sheep", parts: ["sh", "ee", "p"], image: "zimages/longvowels/e_sheep" },
    { word: "green", parts: ["gr", "ee", "n"], image: "zimages/longvowels/e_green" },
    { word: "queen", parts: ["qu", "ee", "n"], image: "zimages/longvowels/e_queen" },
    { word: "wheel", parts: ["wh", "ee", "l"], image: "zimages/longvowels/e_wheel" },
    { word: "teeth", parts: ["t", "ee", "th"], image: "zimages/longvowels/e_teeth" },
    { word: "cheese", parts: ["ch", "ee", "s", "e"], image: "zimages/longvowels/e_cheese" },
    { word: "sleep", parts: ["sl", "ee", "p"], image: "zimages/longvowels/e_sleep" },
    { word: "leaf", parts: ["l", "ea", "f"], image: "zimages/longvowels/e_leaf" },
    { word: "seal", parts: ["s", "ea", "l"], image: "zimages/longvowels/e_seal" },
    { word: "beach", parts: ["b", "ea", "ch"], image: "zimages/longvowels/e_beach" },
    { word: "peach", parts: ["p", "ea", "ch"], image: "zimages/longvowels/e_peach" },
    { word: "eat", parts: ["ea", "t"], image: "zimages/longvowels/e_eat" },
    { word: "sweet", parts: ["sw", "ee", "t"], image: "zimages/longvowels/e_sweet" },
    { word: "meat", parts: ["m", "ea", "t"], image: "zimages/longvowels/e_meat" },
    { word: "sea", parts: ["s", "ea"], image: "zimages/longvowels/e_sea" },
    { word: "team", parts: ["t", "ea", "m"], image: "zimages/longvowels/e_team" },
    { word: "dream", parts: ["dr", "ea", "m"], image: "zimages/longvowels/e_dream" }
  ],

  longvowels_i: [
    { word: "bride", parts: ["br", "i", "d", "e"], image: "zimages/longvowels/i_bride" },
    { word: "pine", parts: ["p", "i", "n", "e"], image: "zimages/longvowels/i_pine" },
    { word: "shine", parts: ["sh", "i", "n", "e"], image: "zimages/longvowels/i_shine" },
    { word: "spine", parts: ["sp", "i", "n", "e"], image: "zimages/longvowels/i_spine" },
    { word: "stripe", parts: ["str", "i", "p", "e"], image: "zimages/longvowels/i_stripe" },

    // -------------------------
    // ⭐ EXTRA NEW WORDS — I
    // -------------------------
    { word: "slide", parts: ["sl", "i", "d", "e"], image: "zimages/longvowels/i_slide" }, // new word
    { word: "smile", parts: ["sm", "i", "l", "e"], image: "zimages/longvowels/i_smile" }, // new word
    { word: "while", parts: ["wh", "i", "l", "e"], image: "zimages/longvowels/i_while" }, // new word
    { word: "bribe", parts: ["br", "i", "b", "e"], image: "zimages/longvowels/i_bribe" } // new word
  ],


  longvowels_o: [
    { word: "choke", parts: ["ch", "o", "k", "e"], image: "zimages/longvowels/o_choke" },
    { word: "dome", parts: ["d", "o", "m", "e"], image: "zimages/longvowels/o_dome" },
    { word: "globe", parts: ["gl", "o", "b", "e"], image: "zimages/longvowels/o_globe" },
    { word: "smoke", parts: ["sm", "o", "k", "e"], image: "zimages/longvowels/o_smoke" },
    { word: "stove", parts: ["st", "o", "v", "e"], image: "zimages/longvowels/o_stove" },

    // -------------------------
    // ⭐ EXTRA NEW WORDS — O
    // -------------------------
    { word: "rope", parts: ["r", "o", "p", "e"], image: "zimages/longvowels/o_rope" }, // new word
    { word: "stone", parts: ["st", "o", "n", "e"], image: "zimages/longvowels/o_stone" }, // new word
    { word: "phone", parts: ["ph", "o", "n", "e"], image: "zimages/longvowels/o_phone" }, // new word
    { word: "throne", parts: ["thr", "o", "n", "e"], image: "zimages/longvowels/o_throne" } // new word
  ],


  longvowels_u: [
    { word: "dune", parts: ["d", "u", "n", "e"], image: "zimages/longvowels/u_dune" },
    { word: "flute", parts: ["fl", "u", "t", "e"], image: "zimages/longvowels/u_flute" },
    { word: "mule", parts: ["m", "u", "l", "e"], image: "zimages/longvowels/u_mule" },
    { word: "mute", parts: ["m", "u", "t", "e"], image: "zimages/longvowels/u_mute" },
    { word: "plume", parts: ["pl", "u", "m", "e"], image: "zimages/longvowels/u_plume" },
    { word: "prune", parts: ["pr", "u", "n", "e"], image: "zimages/longvowels/u_prune" },
    { word: "tune", parts: ["t", "u", "n", "e"], image: "zimages/longvowels/u_tune" },
    
    // -------------------------
    // ⭐ EXTRA NEW WORDS — U
    // -------------------------
    { word: "cube", parts: ["c", "u", "b", "e"], image: "zimages/longvowels/u_cube" }, // new word
    { word: "cute", parts: ["c", "u", "t", "e"], image: "zimages/longvowels/u_cute" }, // new word
    { word: "huge", parts: ["h", "u", "g", "e"], image: "zimages/longvowels/u_huge" }, // new word
    { word: "rude", parts: ["r", "u", "d", "e"], image: "zimages/longvowels/u_rude" } // new word
  ],



  // --------------------
  // CONSONANT BLEND L
  // --------------------
  consonantblend_l: [
    { word: "blimp", parts: ["bl", "i", "m", "p"], image: "zimages/consonantblend_l/blimp" },
    { word: "clam", parts: ["cl", "a", "m"], image: "zimages/consonantblend_l/clam" },
    { word: "clap", parts: ["cl", "a", "p"], image: "zimages/consonantblend_l/clap" },
    { word: "clock", parts: ["cl", "o", "ck"], image: "zimages/consonantblend_l/clock" },
    { word: "flag", parts: ["fl", "a", "g"], image: "zimages/consonantblend_l/flag" },
    { word: "flame", parts: ["fl", "a", "m", "e"], image: "zimages/consonantblend_l/flame" },
    { word: "flap", parts: ["fl", "a", "p"], image: "zimages/consonantblend_l/flap" },
    { word: "floss", parts: ["fl", "o", "ss"], image: "zimages/consonantblend_l/floss" },
    { word: "glad", parts: ["gl", "a", "d"], image: "zimages/consonantblend_l/glad" },
    { word: "glass", parts: ["gl", "a", "ss"], image: "zimages/consonantblend_l/glass" },
    { word: "globe", parts: ["gl", "o", "b", "e"], image: "zimages/consonantblend_l/globe" },
    { word: "plug", parts: ["pl", "u", "g"], image: "zimages/consonantblend_l/plug" },
    { word: "sled", parts: ["sl", "e", "d"], image: "zimages/consonantblend_l/sled" },
    { word: "sleep", parts: ["sl", "ee", "p"], image: "zimages/consonantblend_l/sleep" },
    { word: "sleeve", parts: ["sl", "ee", "v", "e"], image: "zimages/consonantblend_l/sleeve" },
    { word: "slide", parts: ["sl", "i", "d", "e"], image: "zimages/consonantblend_l/slide" },
    { word: "slime", parts: ["sl", "i", "m", "e"], image: "zimages/consonantblend_l/slime" },


    { word: "black", parts: ["bl", "a", "ck"], image: "zimages/consonantblend_l/black" }, // new
    { word: "blast", parts: ["bl", "a", "s", "t"], image: "zimages/consonantblend_l/blast" }, // new
    { word: "blend", parts: ["bl", "e", "n", "d"], image: "zimages/consonantblend_l/blend" }, // new
    { word: "blink", parts: ["bl", "i", "n", "k"], image: "zimages/consonantblend_l/blink" }, // new
    { word: "block", parts: ["bl", "o", "ck"], image: "zimages/consonantblend_l/block" }, // new
    { word: "blaze", parts: ["bl", "a", "z", "e"], image: "zimages/consonantblend_l/blaze" }, // new

    { word: "cliff", parts: ["cl", "i", "ff"], image: "zimages/consonantblend_l/cliff" }, // new
    { word: "cling", parts: ["cl", "i", "ng"], image: "zimages/consonantblend_l/cling" }, // new
    { word: "clip", parts: ["cl", "i", "p"], image: "zimages/consonantblend_l/clip" }, // new
    { word: "climb", parts: ["cl", "i", "m", "b"], image: "zimages/consonantblend_l/climb" }, // new
    { word: "clown", parts: ["cl", "ow", "n"], image: "zimages/consonantblend_l/clown" }, // new
    { word: "close", parts: ["cl", "o", "s", "e"], image: "zimages/consonantblend_l/close" }, // new

    { word: "flake", parts: ["fl", "a", "k", "e"], image: "zimages/consonantblend_l/flake" }, // new
    { word: "fling", parts: ["fl", "i", "ng"], image: "zimages/consonantblend_l/fling" }, // new
    { word: "float", parts: ["fl", "oa", "t"], image: "zimages/consonantblend_l/float" }, // new
    { word: "flock", parts: ["fl", "o", "ck"], image: "zimages/consonantblend_l/flock" }, // new
    { word: "flute", parts: ["fl", "u", "t", "e"], image: "zimages/consonantblend_l/flute" }, // new
    { word: "flint", parts: ["fl", "i", "n", "t"], image: "zimages/consonantblend_l/flint" }, // new

    { word: "glove", parts: ["gl", "o", "v", "e"], image: "zimages/consonantblend_l/glove" }, // new
    { word: "glide", parts: ["gl", "i", "d", "e"], image: "zimages/consonantblend_l/glide" }, // new
    { word: "glow", parts: ["gl", "ow"], image: "zimages/consonantblend_l/glow" }, // new
    { word: "gleam", parts: ["gl", "ea", "m"], image: "zimages/consonantblend_l/gleam" }, // new
    { word: "glare", parts: ["gl", "a", "r", "e"], image: "zimages/consonantblend_l/glare" }, // new
    { word: "gloss", parts: ["gl", "o", "ss"], image: "zimages/consonantblend_l/gloss" }, // new

    { word: "place", parts: ["pl", "a", "c", "e"], image: "zimages/consonantblend_l/place" }, // new
    { word: "plant", parts: ["pl", "a", "n", "t"], image: "zimages/consonantblend_l/plant" }, // new
    { word: "plate", parts: ["pl", "a", "t", "e"], image: "zimages/consonantblend_l/plate" }, // new
    { word: "plank", parts: ["pl", "a", "n", "k"], image: "zimages/consonantblend_l/plank" }, // new
    { word: "pluck", parts: ["pl", "u", "ck"], image: "zimages/consonantblend_l/pluck" }, // new
    { word: "plain", parts: ["pl", "ai", "n"], image: "zimages/consonantblend_l/plain" }, // new

    { word: "slam", parts: ["sl", "a", "m"], image: "zimages/consonantblend_l/slam" }, // new
    { word: "slap", parts: ["sl", "a", "p"], image: "zimages/consonantblend_l/slap" }, // new
    { word: "slant", parts: ["sl", "a", "n", "t"], image: "zimages/consonantblend_l/slant" }, // new
    { word: "slick", parts: ["sl", "i", "ck"], image: "zimages/consonantblend_l/slick" }, // new
    { word: "slip", parts: ["sl", "i", "p"], image: "zimages/consonantblend_l/slip" }, // new
    { word: "sloth", parts: ["sl", "o", "th"], image: "zimages/consonantblend_l/sloth" } // new
  ],

  // --------------------
  // CONSONANT BLEND R
  // --------------------
  consonantblend_r: [
    { word: "braid", parts: ["br", "ai", "d"], image: "zimages/consonantblend_r/braid" },
    { word: "brick", parts: ["br", "i", "ck"], image: "zimages/consonantblend_r/brick" },
    { word: "broom", parts: ["br", "oo", "m"], image: "zimages/consonantblend_r/broom" },
    { word: "crate", parts: ["cr", "a", "t", "e"], image: "zimages/consonantblend_r/crate" },
    { word: "cross", parts: ["cr", "o", "ss"], image: "zimages/consonantblend_r/cross" },
    { word: "dress", parts: ["dr", "e", "ss"], image: "zimages/consonantblend_r/dress" },
    { word: "drill", parts: ["dr", "i", "ll"], image: "zimages/consonantblend_r/drill" },
    { word: "drink", parts: ["dr", "i", "n", "k"], image: "zimages/consonantblend_r/drink" },
    { word: "frame", parts: ["fr", "a", "m", "e"], image: "zimages/consonantblend_r/frame" },
    { word: "frost", parts: ["fr", "o", "s", "t"], image: "zimages/consonantblend_r/frost" },
    { word: "grill", parts: ["gr", "i", "ll"], image: "zimages/consonantblend_r/grill" },
    { word: "print", parts: ["pr", "i", "n", "t"], image: "zimages/consonantblend_r/print" },
    { word: "prize", parts: ["pr", "i", "z", "e"], image: "zimages/consonantblend_r/prize" },
    { word: "train", parts: ["tr", "ai", "n"], image: "zimages/consonantblend_r/train" },
    { word: "trash", parts: ["tr", "a", "sh"], image: "zimages/consonantblend_r/trash" },
    { word: "trunk", parts: ["tr", "u", "n", "k"], image: "zimages/consonantblend_r/trunk" },

    { word: "brag", parts: ["br", "a", "g"], image: "zimages/consonantblend_r/brag" }, // new
    { word: "brim", parts: ["br", "i", "m"], image: "zimages/consonantblend_r/brim" }, // new
    { word: "brush", parts: ["br", "u", "sh"], image: "zimages/consonantblend_r/brush" }, // new
    { word: "brass", parts: ["br", "a", "ss"], image: "zimages/consonantblend_r/brass" }, // new
    { word: "bread", parts: ["br", "ea", "d"], image: "zimages/consonantblend_r/bread" }, // new

    { word: "crab", parts: ["cr", "a", "b"], image: "zimages/consonantblend_r/crab" }, // new
    { word: "crack", parts: ["cr", "a", "ck"], image: "zimages/consonantblend_r/crack" }, // new
    { word: "crisp", parts: ["cr", "i", "s", "p"], image: "zimages/consonantblend_r/crisp" }, // new
    { word: "crow", parts: ["cr", "ow"], image: "zimages/consonantblend_r/crow" }, // new
    { word: "crust", parts: ["cr", "u", "s", "t"], image: "zimages/consonantblend_r/crust" }, // new

    { word: "drag", parts: ["dr", "a", "g"], image: "zimages/consonantblend_r/drag" }, // new
    { word: "drip", parts: ["dr", "i", "p"], image: "zimages/consonantblend_r/drip" }, // new
    { word: "droop", parts: ["dr", "oo", "p"], image: "zimages/consonantblend_r/droop" }, // new
    { word: "drain", parts: ["dr", "ai", "n"], image: "zimages/consonantblend_r/drain" }, // new
    { word: "draft", parts: ["dr", "a", "f", "t"], image: "zimages/consonantblend_r/draft" }, // new

    { word: "crab", parts: ["cr", "a", "b"], image: "zimages/consonantblend_r/crab" }, // new
    { word: "crack", parts: ["cr", "a", "ck"], image: "zimages/consonantblend_r/crack" }, // new
    { word: "crisp", parts: ["cr", "i", "s", "p"], image: "zimages/consonantblend_r/crisp" }, // new
    { word: "crow", parts: ["cr", "ow"], image: "zimages/consonantblend_r/crow" }, // new
    { word: "crust", parts: ["cr", "u", "s", "t"], image: "zimages/consonantblend_r/crust" }, // new

    { word: "drag", parts: ["dr", "a", "g"], image: "zimages/consonantblend_r/drag" }, // new
    { word: "drip", parts: ["dr", "i", "p"], image: "zimages/consonantblend_r/drip" }, // new
    { word: "droop", parts: ["dr", "oo", "p"], image: "zimages/consonantblend_r/droop" }, // new
    { word: "drain", parts: ["dr", "ai", "n"], image: "zimages/consonantblend_r/drain" }, // new
    { word: "draft", parts: ["dr", "a", "f", "t"], image: "zimages/consonantblend_r/draft" }, // new

    { word: "fry", parts: ["fr", "y"], image: "zimages/consonantblend_r/fry" }, // new
    { word: "fresh", parts: ["fr", "e", "sh"], image: "zimages/consonantblend_r/fresh" }, // new
    { word: "friend", parts: ["fr", "ie", "nd"], image: "zimages/consonantblend_r/friend" }, // new
    { word: "freight", parts: ["fr", "ei", "gh", "t"], image: "zimages/consonantblend_r/freight" }, // new
    { word: "fruit", parts: ["fr", "ui", "t"], image: "zimages/consonantblend_r/fruit" }, // new

    { word: "grab", parts: ["gr", "a", "b"], image: "zimages/consonantblend_r/grab" }, // new
    { word: "grain", parts: ["gr", "ai", "n"], image: "zimages/consonantblend_r/grain" }, // new
    { word: "grew", parts: ["gr", "ew"], image: "zimages/consonantblend_r/grew" }, // new
    { word: "grip", parts: ["gr", "i", "p"], image: "zimages/consonantblend_r/grip" }, // new
    { word: "groan", parts: ["gr", "oa", "n"], image: "zimages/consonantblend_r/groan" }, // new

    { word: "pram", parts: ["pr", "a", "m"], image: "zimages/consonantblend_r/pram" }, // new
    { word: "press", parts: ["pr", "e", "ss"], image: "zimages/consonantblend_r/press" }, // new
    { word: "pride", parts: ["pr", "i", "d", "e"], image: "zimages/consonantblend_r/pride" }, // new
    { word: "prank", parts: ["pr", "a", "n", "k"], image: "zimages/consonantblend_r/prank" }, // new
    { word: "prove", parts: ["pr", "o", "v", "e"], image: "zimages/consonantblend_r/prove" }, // new

    { word: "track", parts: ["tr", "a", "ck"], image: "zimages/consonantblend_r/track" }, // new
    { word: "trap", parts: ["tr", "a", "p"], image: "zimages/consonantblend_r/trap" }, // new
    { word: "tread", parts: ["tr", "ea", "d"], image: "zimages/consonantblend_r/tread" }, // new
    { word: "treat", parts: ["tr", "ea", "t"], image: "zimages/consonantblend_r/treat" }, // new
    { word: "trout", parts: ["tr", "ou", "t"], image: "zimages/consonantblend_r/trout" } // new
  ],

  // --------------------
  // CONSONANT BLEND S
  // --------------------
  consonantblend_s: [
    { word: "scab", parts: ["sc", "a", "b"], image: "zimages/consonantblend_s/scab" },
    { word: "scarf", parts: ["sc", "ar", "f"], image: "zimages/consonantblend_s/scarf" },
    { word: "scoop", parts: ["sc", "oo", "p"], image: "zimages/consonantblend_s/scoop" },
    { word: "skate", parts: ["sk", "a", "t", "e"], image: "zimages/consonantblend_s/skate" },
    { word: "skull", parts: ["sk", "u", "ll"], image: "zimages/consonantblend_s/skull" },
    { word: "skunk", parts: ["sk", "u", "n", "k"], image: "zimages/consonantblend_s/skunk" },
    { word: "smell", parts: ["sm", "e", "ll"], image: "zimages/consonantblend_s/smell" },
    { word: "smock", parts: ["sm", "o", "ck"], image: "zimages/consonantblend_s/smock" },
    { word: "sneeze", parts: ["sn", "ee", "z", "e"], image: "zimages/consonantblend_s/sneeze" },
    { word: "snip", parts: ["sn", "i", "p"], image: "zimages/consonantblend_s/snip" },
    { word: "snore", parts: ["sn", "or", "e"], image: "zimages/consonantblend_s/snore" },
    { word: "snout", parts: ["sn", "ou", "t"], image: "zimages/consonantblend_s/snout" },
    { word: "stack", parts: ["st", "a", "ck"], image: "zimages/consonantblend_s/stack" },
    { word: "stem", parts: ["st", "e", "m"], image: "zimages/consonantblend_s/stem" },
    { word: "sting", parts: ["st", "i", "ng"], image: "zimages/consonantblend_s/sting" },
    { word: "storm", parts: ["st", "or", "m"], image: "zimages/consonantblend_s/storm" },
    { word: "sweet", parts: ["sw", "ee", "t"], image: "zimages/consonantblend_s/sweet" },
    { word: "swim", parts: ["sw", "i", "m"], image: "zimages/consonantblend_s/swim" },

    { word: "scale", parts: ["sc", "a", "l", "e"], image: "zimages/consonantblend_s/scale" }, // new
    { word: "scold", parts: ["sc", "o", "l", "d"], image: "zimages/consonantblend_s/scold" }, // new
    { word: "scout", parts: ["sc", "ou", "t"], image: "zimages/consonantblend_s/scout" }, // new
    { word: "screen", parts: ["scr", "ee", "n"], image: "zimages/consonantblend_s/screen" }, // new
    { word: "scrap", parts: ["scr", "a", "p"], image: "zimages/consonantblend_s/scrap" }, // new

    { word: "skid", parts: ["sk", "i", "d"], image: "zimages/consonantblend_s/skid" }, // new
    { word: "skill", parts: ["sk", "i", "ll"], image: "zimages/consonantblend_s/skill" }, // new
    { word: "skip", parts: ["sk", "i", "p"], image: "zimages/consonantblend_s/skip" }, // new
    { word: "skirt", parts: ["sk", "ir", "t"], image: "zimages/consonantblend_s/skirt" }, // new
    { word: "skate", parts: ["sk", "a", "t", "e"], image: "zimages/consonantblend_s/skate" }, // new

    { word: "smart", parts: ["sm", "ar", "t"], image: "zimages/consonantblend_s/smart" }, // new
    { word: "smash", parts: ["sm", "a", "sh"], image: "zimages/consonantblend_s/smash" }, // new
    { word: "smirk", parts: ["sm", "ir", "k"], image: "zimages/consonantblend_s/smirk" }, // new
    { word: "smoke", parts: ["sm", "o", "k", "e"], image: "zimages/consonantblend_s/smoke" }, // new

    { word: "snack", parts: ["sn", "a", "ck"], image: "zimages/consonantblend_s/snack" }, // new
    { word: "snap", parts: ["sn", "a", "p"], image: "zimages/consonantblend_s/snap" }, // new
    { word: "snake", parts: ["sn", "a", "k", "e"], image: "zimages/consonantblend_s/snake" }, // new
    { word: "snoop", parts: ["sn", "oo", "p"], image: "zimages/consonantblend_s/snoop" }, // new
    { word: "snow", parts: ["sn", "ow"], image: "zimages/consonantblend_s/snow" }, // new

    { word: "space", parts: ["sp", "a", "c", "e"], image: "zimages/consonantblend_s/space" }, // new
    { word: "spade", parts: ["sp", "a", "d", "e"], image: "zimages/consonantblend_s/spade" }, // new
    { word: "spend", parts: ["sp", "e", "n", "d"], image: "zimages/consonantblend_s/spend" }, // new
    { word: "spice", parts: ["sp", "i", "c", "e"], image: "zimages/consonantblend_s/spice" }, // new
    { word: "spoon", parts: ["sp", "oo", "n"], image: "zimages/consonantblend_s/spoon" }, // new

    { word: "stage", parts: ["st", "a", "g", "e"], image: "zimages/consonantblend_s/stage" }, // new
    { word: "stair", parts: ["st", "ai", "r"], image: "zimages/consonantblend_s/stair" }, // new
    { word: "straw", parts: ["st", "r", "aw"], image: "zimages/consonantblend_s/straw" }, // new
    { word: "string", parts: ["st", "r", "i", "ng"], image: "zimages/consonantblend_s/string" }, // new
    { word: "stone", parts: ["st", "o", "n", "e"], image: "zimages/consonantblend_s/stone" }, // new

    { word: "swirl", parts: ["sw", "ir", "l"], image: "zimages/consonantblend_s/swirl" }, // new
    { word: "swing", parts: ["sw", "i", "ng"], image: "zimages/consonantblend_s/swing" }, // new
    { word: "swarm", parts: ["sw", "ar", "m"], image: "zimages/consonantblend_s/swarm" }, // new
    { word: "swipe", parts: ["sw", "i", "p", "e"], image: "zimages/consonantblend_s/swipe" }, // new
    { word: "swoop", parts: ["sw", "oo", "p"], image: "zimages/consonantblend_s/swoop" } // new
  ],

  // --------------------
  // DIAGRAPHS
  // --------------------
  diagraphs_ch: [
    { word: "beach", parts: ["b", "ea", "ch"], image: "zimages/diagraphs/ch/beach" },
    { word: "bunch", parts: ["b", "u", "n", "ch"], image: "zimages/diagraphs/ch/bunch" },
    { word: "chat", parts: ["ch", "a", "t"], image: "zimages/diagraphs/ch/chat" },
    { word: "cheek", parts: ["ch", "ee", "k"], image: "zimages/diagraphs/ch/cheek" },
    { word: "cheese", parts: ["ch", "ee", "s", "e"], image: "zimages/diagraphs/ch/cheese" },
    { word: "chest", parts: ["ch", "e", "s", "t"], image: "zimages/diagraphs/ch/chest" },
    { word: "chimp", parts: ["ch", "i", "m", "p"], image: "zimages/diagraphs/ch/chimp" },
    { word: "chip", parts: ["ch", "i", "p"], image: "zimages/diagraphs/ch/chip" },
    { word: "chop", parts: ["ch", "o", "p"], image: "zimages/diagraphs/ch/chop" },
    { word: "church", parts: ["ch", "ur", "ch"], image: "zimages/diagraphs/ch/church" },
    { word: "couch", parts: ["c", "ou", "ch"], image: "zimages/diagraphs/ch/couch" },
    { word: "lunch", parts: ["l", "u", "n", "ch"], image: "zimages/diagraphs/ch/lunch" },
    { word: "march", parts: ["m", "ar", "ch"], image: "zimages/diagraphs/ch/march" },
    { word: "peach", parts: ["p", "ea", "ch"], image: "zimages/diagraphs/ch/peach" },
    { word: "pinch", parts: ["p", "i", "n", "ch"], image: "zimages/diagraphs/ch/pinch" },
    { word: "punch", parts: ["p", "u", "n", "ch"], image: "zimages/diagraphs/ch/punch" },
    { word: "search", parts: ["s", "ear", "ch"], image: "zimages/diagraphs/ch/search" },
    { word: "teach", parts: ["t", "ea", "ch"], image: "zimages/diagraphs/ch/teach" },
    { word: "torch", parts: ["t", "or", "ch"], image: "zimages/diagraphs/ch/torch" },

    { word: "chin", parts: ["ch", "i", "n"], image: "zimages/diagraphs/ch/chin" }, // new
    { word: "chef", parts: ["ch", "e", "f"], image: "zimages/diagraphs/ch/chef" }, // new
    { word: "chess", parts: ["ch", "e", "ss"], image: "zimages/diagraphs/ch/chess" }, // new
    { word: "check", parts: ["ch", "e", "ck"], image: "zimages/diagraphs/ch/check" }, // new
    { word: "chick", parts: ["ch", "i", "ck"], image: "zimages/diagraphs/ch/chick" }, // new
    { word: "champ", parts: ["ch", "a", "m", "p"], image: "zimages/diagraphs/ch/champ" }, // new
    { word: "chunk", parts: ["ch", "u", "n", "k"], image: "zimages/diagraphs/ch/chunk" }, // new
    
    { word: "chase", parts: ["ch", "a", "s", "e"], image: "zimages/diagraphs/ch/chase" }, // new
    { word: "chore", parts: ["ch", "or", "e"], image: "zimages/diagraphs/ch/chore" }, // new
    { word: "chime", parts: ["ch", "i", "m", "e"], image: "zimages/diagraphs/ch/chime" }, // new

    { word: "chain", parts: ["ch", "ai", "n"], image: "zimages/diagraphs/ch/chain" }, // new
    { word: "chair", parts: ["ch", "air"], image: "zimages/diagraphs/ch/chair" }, // new
    { word: "chart", parts: ["ch", "ar", "t"], image: "zimages/diagraphs/ch/chart" }, // new
    { word: "cheap", parts: ["ch", "ea", "p"], image: "zimages/diagraphs/ch/cheap" }, // new
    { word: "cheat", parts: ["ch", "ea", "t"], image: "zimages/diagraphs/ch/cheat" }, // new

    { word: "chew", parts: ["ch", "ew"], image: "zimages/diagraphs/ch/chew" }, // new
    { word: "chili", parts: ["ch", "i", "l", "i"], image: "zimages/diagraphs/ch/chili" }, // new
    { word: "churn", parts: ["ch", "ur", "n"], image: "zimages/diagraphs/ch/churn" }, // new

    { word: "bench", parts: ["b", "e", "n", "ch"], image: "zimages/diagraphs/ch/bench" }, // new
    { word: "branch", parts: ["br", "a", "n", "ch"], image: "zimages/diagraphs/ch/branch" }, // new
    { word: "catch", parts: ["c", "a", "t", "ch"], image: "zimages/diagraphs/ch/catch" }, // new
    { word: "cinch", parts: ["c", "i", "n", "ch"], image: "zimages/diagraphs/ch/cinch" }, // new
    { word: "ditch", parts: ["d", "i", "t", "ch"], image: "zimages/diagraphs/ch/ditch" }, // new
    { word: "finch", parts: ["f", "i", "n", "ch"], image: "zimages/diagraphs/ch/finch" }, // new
    { word: "hatch", parts: ["h", "a", "t", "ch"], image: "zimages/diagraphs/ch/hatch" }, // new
    { word: "latch", parts: ["l", "a", "t", "ch"], image: "zimages/diagraphs/ch/latch" }, // new
    { word: "match", parts: ["m", "a", "t", "ch"], image: "zimages/diagraphs/ch/match" }, // new
    { word: "stretch", parts: ["str", "e", "t", "ch"], image: "zimages/diagraphs/ch/stretch" } // new
  ],

  diagraphs_ng: [
    { word: "bang", parts: ["b", "a", "ng"], image: "zimages/diagraphs/ng/bang" },
    { word: "fang", parts: ["f", "a", "ng"], image: "zimages/diagraphs/ng/fang" },
    { word: "gong", parts: ["g", "o", "ng"], image: "zimages/diagraphs/ng/gong" },
    { word: "king", parts: ["k", "i", "ng"], image: "zimages/diagraphs/ng/king" },
    { word: "long", parts: ["l", "o", "ng"], image: "zimages/diagraphs/ng/long" },
    { word: "lung", parts: ["l", "u", "ng"], image: "zimages/diagraphs/ng/lung" },
    { word: "pong", parts: ["p", "o", "ng"], image: "zimages/diagraphs/ng/pong" },
    { word: "ring", parts: ["r", "i", "ng"], image: "zimages/diagraphs/ng/ring" },
    { word: "rung", parts: ["r", "u", "ng"], image: "zimages/diagraphs/ng/rung" },
    { word: "sing", parts: ["s", "i", "ng"], image: "zimages/diagraphs/ng/sing" },
    { word: "song", parts: ["s", "o", "ng"], image: "zimages/diagraphs/ng/song" },
    { word: "spring", parts: ["sp", "r", "i", "ng"], image: "zimages/diagraphs/ng/spring" },
    { word: "sting", parts: ["st", "i", "ng"], image: "zimages/diagraphs/ng/sting" },
    { word: "string", parts: ["str", "i", "ng"], image: "zimages/diagraphs/ng/string" },
    { word: "strong", parts: ["str", "o", "ng"], image: "zimages/diagraphs/ng/strong" },
    { word: "swing", parts: ["sw", "i", "ng"], image: "zimages/diagraphs/ng/swing" },
    { word: "tong", parts: ["t", "o", "ng"], image: "zimages/diagraphs/ng/tong" },
    { word: "wing", parts: ["w", "i", "ng"], image: "zimages/diagraphs/ng/wing" },

    { word: "hang", parts: ["h", "a", "ng"], image: "zimages/diagraphs/ng/hang" }, // new
    { word: "sang", parts: ["s", "a", "ng"], image: "zimages/diagraphs/ng/sang" }, // new
    { word: "sung", parts: ["s", "u", "ng"], image: "zimages/diagraphs/ng/sung" }, // new
    { word: "gang", parts: ["g", "a", "ng"], image: "zimages/diagraphs/ng/gang" }, // new

    { word: "clang", parts: ["cl", "a", "ng"], image: "zimages/diagraphs/ng/clang" }, // new
    { word: "slang", parts: ["sl", "a", "ng"], image: "zimages/diagraphs/ng/slang" }, // new
    { word: "cling", parts: ["cl", "i", "ng"], image: "zimages/diagraphs/ng/cling" }, // new
    { word: "sling", parts: ["sl", "i", "ng"], image: "zimages/diagraphs/ng/sling" }, // new
    { word: "fling", parts: ["fl", "i", "ng"], image: "zimages/diagraphs/ng/fling" }, // new
    { word: "flung", parts: ["fl", "u", "ng"], image: "zimages/diagraphs/ng/flung" }, // new

    { word: "bring", parts: ["br", "i", "ng"], image: "zimages/diagraphs/ng/bring" }, // new
    { word: "wring", parts: ["wr", "i", "ng"], image: "zimages/diagraphs/ng/wring" }, // new
    { word: "wrong", parts: ["wr", "o", "ng"], image: "zimages/diagraphs/ng/wrong" }, // new
    { word: "stung", parts: ["st", "u", "ng"], image: "zimages/diagraphs/ng/stung" }, // new
    { word: "sprung", parts: ["spr", "u", "ng"], image: "zimages/diagraphs/ng/sprung" }, // new

    { word: "thong", parts: ["th", "o", "ng"], image: "zimages/diagraphs/ng/thong" }, // new
    { word: "along", parts: ["a", "l", "o", "ng"], image: "zimages/diagraphs/ng/along" }, // new
    { word: "young", parts: ["y", "ou", "ng"], image: "zimages/diagraphs/ng/young" }, // new
    { word: "sitting", parts: ["s", "i", "tt", "i", "ng"], image: "zimages/diagraphs/ng/sitting" }, // new    
    { word: "ping", parts: ["p", "i", "ng"], image: "zimages/diagraphs/ng/ping" }, // new
    { word: "zing", parts: ["z", "i", "ng"], image: "zimages/diagraphs/ng/zing" } // new
  ],

  diagraphs_sh: [
    { word: "blush", parts: ["bl", "u", "sh"], image: "zimages/diagraphs/sh/blush" },
    { word: "cash", parts: ["c", "a", "sh"], image: "zimages/diagraphs/sh/cash" },
    { word: "ship", parts: ["sh", "i", "p"], image: "zimages/diagraphs/sh/ship" },
    { word: "shrimp", parts: ["sh", "r", "i", "m", "p"], image: "zimages/diagraphs/sh/shrimp" },
    { word: "shrug", parts: ["sh", "r", "u", "g"], image: "zimages/diagraphs/sh/shrug" },

    { word: "shock", parts: ["sh", "o", "ck"], image: "zimages/diagraphs/sh/shock" }, // new
    { word: "shook", parts: ["sh", "oo", "k"], image: "zimages/diagraphs/sh/shook" }, // new
    { word: "shoot", parts: ["sh", "oo", "t"], image: "zimages/diagraphs/sh/shoot" }, // new
    { word: "shack", parts: ["sh", "a", "ck"], image: "zimages/diagraphs/sh/shack" }, // new
    { word: "shell", parts: ["sh", "e", "ll"], image: "zimages/diagraphs/sh/shell" }, // new
    { word: "shelf", parts: ["sh", "e", "l", "f"], image: "zimages/diagraphs/sh/shelf" }, // new
    { word: "shrub", parts: ["sh", "r", "u", "b"], image: "zimages/diagraphs/sh/shrub" }, // new

    { word: "shade", parts: ["sh", "a", "d", "e"], image: "zimages/diagraphs/sh/shade" }, // new
    { word: "shake", parts: ["sh", "a", "k", "e"], image: "zimages/diagraphs/sh/shake" }, // new
    { word: "shine", parts: ["sh", "i", "n", "e"], image: "zimages/diagraphs/sh/shine" }, // new
    { word: "shrine", parts: ["sh", "r", "i", "n", "e"], image: "zimages/diagraphs/sh/shrine" }, // new

    { word: "sharp", parts: ["sh", "ar", "p"], image: "zimages/diagraphs/sh/sharp" }, // new
    { word: "sheep", parts: ["sh", "ee", "p"], image: "zimages/diagraphs/sh/sheep" }, // new
    { word: "sheet", parts: ["sh", "ee", "t"], image: "zimages/diagraphs/sh/sheet" }, // new
    { word: "shirt", parts: ["sh", "ir", "t"], image: "zimages/diagraphs/sh/shirt" }, // new
    { word: "shore", parts: ["sh", "or", "e"], image: "zimages/diagraphs/sh/shore" }, // new
    { word: "short", parts: ["sh", "or", "t"], image: "zimages/diagraphs/sh/short" }, // new
    { word: "shout", parts: ["sh", "ou", "t"], image: "zimages/diagraphs/sh/shout" }, // new

    { word: "shrink", parts: ["sh", "r", "i", "n", "k"], image: "zimages/diagraphs/sh/shrink" }, // new
    { word: "shrill", parts: ["sh", "r", "i", "ll"], image: "zimages/diagraphs/sh/shrill" }, // new
    { word: "shuffle", parts: ["sh", "u", "ff", "l", "e"], image: "zimages/diagraphs/sh/shuffle" }, // new

    { word: "shower", parts: ["sh", "ow", "er"], image: "zimages/diagraphs/sh/shower" }, // new
    { word: "shimmer", parts: ["sh", "i", "mm", "er"], image: "zimages/diagraphs/sh/shimmer" }, // new
    { word: "shiver", parts: ["sh", "i", "v", "er"], image: "zimages/diagraphs/sh/shiver" } // new
  ],

  diagraphs_th: [
    { word: "bath", parts: ["b", "a", "th"], image: "zimages/diagraphs/th/bath" },
    { word: "earth", parts: ["ear", "th"], image: "zimages/diagraphs/th/earth" },
    { word: "moth", parts: ["m", "o", "th"], image: "zimages/diagraphs/th/moth" },
    { word: "sloth", parts: ["sl", "o", "th"], image: "zimages/diagraphs/th/sloth" },
    { word: "thick", parts: ["th", "i", "ck"], image: "zimages/diagraphs/th/thick" },
    { word: "thief", parts: ["th", "ie", "f"], image: "zimages/diagraphs/th/thief" },
    { word: "think", parts: ["th", "i", "n", "k"], image: "zimages/diagraphs/th/think" },
    { word: "thorn", parts: ["th", "or", "n"], image: "zimages/diagraphs/th/thorn" },
    { word: "three", parts: ["th", "r", "ee"], image: "zimages/diagraphs/th/three" },
    { word: "thumb", parts: ["th", "u", "m", "b"], image: "zimages/diagraphs/th/thumb" },
    { word: "tooth", parts: ["t", "oo", "th"], image: "zimages/diagraphs/th/tooth" },

    { word: "thank", parts: ["th", "a", "n", "k"], image: "zimages/diagraphs/th/thank" }, // new
    { word: "thin", parts: ["th", "i", "n"], image: "zimages/diagraphs/th/thin" }, // new
    { word: "thing", parts: ["th", "i", "ng"], image: "zimages/diagraphs/th/thing" }, // new
    { word: "then", parts: ["th", "e", "n"], image: "zimages/diagraphs/th/then" }, // new
    { word: "them", parts: ["th", "e", "m"], image: "zimages/diagraphs/th/them" }, // new
    { word: "thirst", parts: ["th", "ir", "s", "t"], image: "zimages/diagraphs/th/thirst" }, // new

    { word: "throb", parts: ["th", "r", "o", "b"], image: "zimages/diagraphs/th/throb" }, // new
    { word: "thud", parts: ["th", "u", "d"], image: "zimages/diagraphs/th/thud" }, // new
    { word: "thug", parts: ["th", "u", "g"], image: "zimages/diagraphs/th/thug" }, // new
    { word: "thumbs", parts: ["th", "u", "m", "b", "s"], image: "zimages/diagraphs/th/thumbs" }, // new
    { word: "thump", parts: ["th", "u", "m", "p"], image: "zimages/diagraphs/th/thump" }, // new
    { word: "thunder", parts: ["th", "u", "n", "d", "er"], image: "zimages/diagraphs/th/thunder" }, // new

    { word: "thatch", parts: ["th", "a", "t", "ch"], image: "zimages/diagraphs/th/thatch" }, // new
    { word: "thatch", parts: ["th", "a", "t", "ch"], image: "zimages/diagraphs/th/thatch" }, // new
    { word: "thaw", parts: ["th", "aw"], image: "zimages/diagraphs/th/thaw" }, // new
    { word: "thrice", parts: ["th", "r", "i", "c", "e"], image: "zimages/diagraphs/th/thrice" }, // new

    { word: "there", parts: ["th", "ere"], image: "zimages/diagraphs/th/there" }, // new
    { word: "these", parts: ["th", "e", "s", "e"], image: "zimages/diagraphs/th/these" }, // new
    { word: "they", parts: ["th", "ey"], image: "zimages/diagraphs/th/they" }, // new

    { word: "thrice", parts: ["th", "r", "i", "c", "e"], image: "zimages/diagraphs/th/thrice" }, // new
    { word: "throw", parts: ["th", "r", "ow"], image: "zimages/diagraphs/th/throw" }, // new
    { word: "thinker", parts: ["th", "i", "n", "k", "er"], image: "zimages/diagraphs/th/thinker" }, // new

    { word: "throne", parts: ["th", "r", "o", "n", "e"], image: "zimages/diagraphs/th/throne" }, // new
    { word: "throat", parts: ["th", "r", "oa", "t"], image: "zimages/diagraphs/th/throat" }, // new
    { word: "thrive", parts: ["th", "r", "i", "v", "e"], image: "zimages/diagraphs/th/thrive" } // new
  ]
};







/* =========================================================================== */
/* ⭐⭐⭐⭐⭐ PHONICS ENGINE — SAME AS SEA BLAST ⭐⭐⭐⭐⭐ */
/* =========================================================================== */

/* one set ("?set=diagraphs_ch") or a mix ("?set=diagraphs_ch,longvowels_a") */
const urlParams = new URLSearchParams(window.location.search)
const selectedSets = (urlParams.get("set") || "controlled_or")
  .split(",")
  .map(s => s.trim())
  .filter(s => wordSets[s])

/* join the chosen sets, skipping repeated words */
let words = []
const seenWords = new Set()
selectedSets.forEach(setName=>{
  wordSets[setName].forEach(w=>{
    if(!seenWords.has(w.word)){
      seenWords.add(w.word)
      words.push(w)
    }
  })
})
if(words.length === 0) words = wordSets.controlled_or

let currentIndex = 0
let selectedLetters = []
let currentWord = null
let isBoardLocked = false

const imageEl   = document.getElementById("image")
const lettersEl = document.getElementById("letters")
const blendBtn  = document.getElementById("blendBtn")

function loadImage(basePath){

  const placeholder = "zimages/zplaceholder.png"
  imageEl.src = placeholder

  let loaded = false
  ;[".png",".jpg",".jpeg"].forEach(ext=>{
    const img = new Image()
    img.onload = ()=>{
      if(!loaded){
        loaded = true
        imageEl.src = basePath + ext
      }
    }
    img.src = basePath + ext
  })
}

function loadWord(wordObj){

  if(isBoardLocked) return

  currentWord = wordObj
  lettersEl.innerHTML = ""
  selectedLetters = []

  loadImage(wordObj.image)

  wordObj.parts.forEach((part,index)=>{
    const btn = document.createElement("button")
    btn.className = "letter-btn"
    btn.innerText = part
    btn.onclick = ()=>selectLetter(btn,index)
    lettersEl.appendChild(btn)
  })

  blendBtn.disabled = true
  blendBtn.classList.remove("ready")
}

function selectLetter(btn,index){

  if(isBoardLocked) return
  if(btn.classList.contains("selected")) return

  btn.classList.add("selected")
  selectedLetters.push(index)

  if(selectedLetters.length === currentWord.parts.length){
    blendBtn.disabled = false
    blendBtn.classList.add("ready")
  }
}

blendBtn.onclick = ()=>{

  if(isBoardLocked || !gameStarted || gameOver) return

  blendBtn.classList.remove("ready")
  blendBtn.disabled = true

  document.querySelectorAll(".letter-btn").forEach(btn=>{
    btn.classList.remove("selected")
    btn.classList.add("blended")
  })

  /* 🔒 lock the word, 🎲 wake up the dice */
  isBoardLocked = true
  setTimeout(activateDice, 800)
}

/* HEADER BUTTONS */

document.getElementById("shuffleBtn").onclick = ()=>{
  if(isBoardLocked) return
  currentIndex = Math.floor(Math.random()*words.length)
  loadWord(words[currentIndex])
}

document.getElementById("prevWordBtn").onclick = ()=>{
  if(isBoardLocked) return
  currentIndex--
  if(currentIndex < 0) currentIndex = words.length - 1
  loadWord(words[currentIndex])
}

document.getElementById("nextWordBtn").onclick = ()=>{
  if(isBoardLocked) return
  currentIndex++
  if(currentIndex >= words.length) currentIndex = 0
  loadWord(words[currentIndex])
}

document.getElementById("mainMenuBtn").onclick = ()=>{
  window.location.href = "main.html"
}

/* =========================================================================== */
/* ⭐ PHONICS ENGINE END */
/* =========================================================================== */
















/* =========================================================================== */
/* 🏁 RACE ENGINE */
/* =========================================================================== */

/* ===================== */
/* 🎯 SETTINGS — tweak here */
/* ===================== */

const ROWS = 6
const COLS = 9

const STAR_RATE  = 0.17   // ⭐ ~17% of road tiles  → spin + cartwheel 2 tiles forward
const HEART_RATE = 0.12   // 💜 ~12% of road tiles  → electric dash 3 tiles forward
const STAR_JUMP  = 2
const HEART_JUMP = 3

const PINK_RATE = 0.20   // 💖 ~20% of road tiles → fire boost 1 tile forward
const PINK_JUMP = 1

/* 🎲 no rigging — every roll is a fair 1–6 */

const STEP_MS = 420       // time to drive one tile

/* most vehicle emojis face LEFT, so flip them when driving right */
const FLIP_WHEN_DRIVING_RIGHT = true

const vehicleEmojis = ["🚁","🚜","🚒","🚎","🚑","🚕","🚗","🚂","🚌","🛵"]
const kidColors = ["#ff595e","#ff924c","#ffca3a","#8ac926","#1982c4","#6a4c93","#f15bb5"]

/* ===================== */
/* 🧠 STATE */
/* ===================== */

let players = []
let usedEmojis = new Set()
let trackPath = []        // [{r,c,key}]
let tileEls = []          // every grid tile element
let specialAt = {}        // path index → "star" | "heart"
let carLayer = null
let currentPlayer = 0
let finishedPlayers = []
let diceState = "off"     // off | ready | rolling
let gameStarted = false
let gameOver = false

/* ===================== */
/* 📦 DOM */
/* ===================== */

const racetrack = document.getElementById("racetrack")
const dice = document.getElementById("dice")
const diceStage = document.getElementById("diceStage")
const bigWrap = document.getElementById("bigWrap")
const bigDice = document.getElementById("bigDice")
const rollLabel = document.getElementById("rollLabel")
const diceSound = document.getElementById("diceSound")
const turnEmoji = document.getElementById("turnEmoji")
const turnText = document.getElementById("turnText")
const popup = document.getElementById("playerPopup")
const startRaceBtn = document.getElementById("startRaceBtn")
const animalChoicesDiv = document.getElementById("animalChoices")
const playerCountBtns = document.getElementById("playerCountBtns")

const wait = ms => new Promise(r => setTimeout(r, ms))


/* ===================================================== */
/* 👥 PLAYER POPUP (same as before) */
/* ===================================================== */

function initPlayerPopup(){
  popup.style.display = "flex"
  players = []
  usedEmojis.clear()
  playerCountBtns.innerHTML = ""
  animalChoicesDiv.innerHTML = ""
  startRaceBtn.disabled = true

  for(let i = 2; i <= 8; i++){
    const btn = document.createElement("button")
    btn.textContent = i
    btn.className = "player-num-btn"
    btn.onclick = ()=>{
      playerCountBtns.querySelectorAll("button").forEach(b=>b.classList.remove("selected"))
      btn.classList.add("selected")
      renderVehicleChoices(i)
    }
    playerCountBtns.appendChild(btn)
  }
}

function renderVehicleChoices(count){
  animalChoicesDiv.innerHTML = ""
  players = new Array(count).fill(null)
  usedEmojis.clear()
  startRaceBtn.disabled = true

  for(let i = 0; i < count; i++){
    const row = document.createElement("div")
    row.className = "player-row"
    const label = document.createElement("span")
    label.textContent = `Player ${i + 1}: `
    row.appendChild(label)

    vehicleEmojis.forEach(emoji=>{
      const btn = document.createElement("button")
      btn.textContent = emoji
      btn.onclick = ()=>toggleEmojiSelection(i, btn, emoji)
      row.appendChild(btn)
    })
    animalChoicesDiv.appendChild(row)
  }
}

function toggleEmojiSelection(playerIndex, btn, emoji){

  if(players[playerIndex] && players[playerIndex].emoji === emoji){
    players[playerIndex] = null
    btn.classList.remove("selected")
    usedEmojis.delete(emoji)
    updateDisabledButtons()
    startRaceBtn.disabled = true
    return
  }

  if(players[playerIndex]) usedEmojis.delete(players[playerIndex].emoji)
  if(usedEmojis.has(emoji)) return

  players[playerIndex] = { emoji }
  btn.parentElement.querySelectorAll("button").forEach(b => b.classList.remove("selected"))
  btn.classList.add("selected")
  usedEmojis.add(emoji)
  updateDisabledButtons()
  if(players.every(p => p && p.emoji)) startRaceBtn.disabled = false
}

function updateDisabledButtons(){
  document.querySelectorAll("#animalChoices button").forEach(btn=>{
    btn.disabled = usedEmojis.has(btn.textContent) && !btn.classList.contains("selected")
  })
}

startRaceBtn.onclick = ()=>{
  popup.style.display = "none"
  startGame()
}


/* ===================================================== */
/* 🛣️ TRACK GENERATION */
/* ===================================================== */

function generatePath(){

  const dirs = [{r:0,c:1},{r:1,c:0},{r:0,c:-1},{r:-1,c:0}]
  const inBounds = (r,c) => r >= 0 && r < ROWS && c >= 0 && c < COLS
  let best = null

  for(let attempt = 0; attempt < 300; attempt++){

    const grid = Array.from({length:ROWS}, ()=>Array(COLS).fill(0))
    const startR = Math.floor(Math.random()*(ROWS-2)) + 1
    const startC = Math.floor(Math.random()*(COLS-2)) + 1
    let dir = Math.floor(Math.random()*4)
    const path = [{r:startR, c:startC}]
    grid[startR][startC] = 1

    for(let i = 0; i < 200; i++){
      const last = path[path.length-1]
      const d = dirs[dir]
      const nr = last.r + d.r, nc = last.c + d.c

      if(!inBounds(nr,nc) || grid[nr][nc]){
        dir = (dir + 1) % 4
        continue
      }

      /* don't touch the road we already built (except the tile we came from) */
      const touching = dirs.filter(x =>
        inBounds(nr+x.r, nc+x.c) && grid[nr+x.r][nc+x.c] &&
        !(nr+x.r === last.r && nc+x.c === last.c)
      )
      if(touching.length > 0){
        dir = (dir + 1) % 4
        if(i > 120) break
        continue
      }

      grid[nr][nc] = 1
      path.push({r:nr, c:nc})

      if(Math.random() < 0.3) dir = (dir + (Math.random() < 0.5 ? 1 : 3)) % 4
    }

    if(!best || path.length > best.length) best = path
    if(path.length >= 24 && path.length <= 32) return path
  }
  return best
}

function sidesOf(k){
  const here = trackPath[k]
  const sides = []
  ;[trackPath[k-1], trackPath[k+1]].forEach(n=>{
    if(!n) return
    if(n.c < here.c) sides.push("l")
    if(n.c > here.c) sides.push("r")
    if(n.r < here.r) sides.push("t")
    if(n.r > here.r) sides.push("b")
  })
  return sides
}

function buildTrack(){

  racetrack.innerHTML = ""
  tileEls = []
  specialAt = {}

  /* ⚡ short track = first 15–18 tiles of a full road (quicker game) */
  let path = generatePath()
  if(shortTrack) path = path.slice(0, 15 + Math.floor(Math.random()*4))
  trackPath = path.map(p => ({...p, key: p.r*COLS + p.c}))
  const indexOfKey = {}
  trackPath.forEach((p,k) => indexOfKey[p.key] = k)
  const last = trackPath.length - 1

  /* ⭐ 💜 choose special tiles (never next to each other, not near start/end) */
  const candidates = []
  for(let k = 3; k <= last - 3; k++) candidates.push(k)
  candidates.sort(()=>Math.random() - 0.5)
  const roadCount = last - 1
  const wantHearts = Math.max(1, Math.round(roadCount * HEART_RATE))
  const wantStars  = Math.max(2, Math.round(roadCount * STAR_RATE))
  const free = k => !specialAt[k] && !specialAt[k-1] && !specialAt[k+1]
  let h = 0, s = 0
  candidates.forEach(k=>{
    if(h < wantHearts && free(k)){ specialAt[k] = "heart"; h++ }
  })
  candidates.forEach(k=>{
    if(s < wantStars && free(k)){ specialAt[k] = "star"; s++ }
  })

  /* 💖 sparkling pink hearts fill some gaps */
  const pinkSpots = []
  for(let k = 2; k <= last - 2; k++) if(!specialAt[k]) pinkSpots.push(k)
  pinkSpots.sort(()=>Math.random() - 0.5)
  pinkSpots.slice(0, Math.round(roadCount * PINK_RATE)).forEach(k => specialAt[k] = "pink")

  for(let r = 0; r < ROWS; r++){
    for(let c = 0; c < COLS; c++){

      const key = r*COLS + c
      const div = document.createElement("div")
      div.className = "tile"

      if(key in indexOfKey){

        const k = indexOfKey[key]

        if(k === 0){
          div.classList.add("start")
          div.innerHTML = `<span class="flag">🏁</span>`
        }else if(k === last){
          div.classList.add("end")
          div.innerHTML = `<span class="trophy">🏆</span>`
        }else{
          div.classList.add("path")
          sidesOf(k).forEach(side=>{
            const lane = document.createElement("span")
            lane.className = "lane lane-" + side
            div.appendChild(lane)
          })
          if(specialAt[k]){
            div.classList.add("special", specialAt[k])
            const icon = document.createElement("span")
            icon.className = "special-icon"
            icon.textContent = { star:"⭐", heart:"💜", pink:"💖" }[specialAt[k]]
            if(specialAt[k] === "pink"){
              icon.style.animationDuration = (0.9 + Math.random()*1.4) + "s"
              icon.style.animationDelay = (-Math.random()*2) + "s"
            }
            div.appendChild(icon)
          }
        }

      }else{

        div.classList.add("grass")
        div.style.setProperty("--tw", (2 + Math.random()*2) + "s")
        div.style.setProperty("--td", (-Math.random()*3) + "s")

        if(Math.random() < 0.28){
          const deco = ["🌳","🌴","🌲","🏠","🏡","🌻","🌷","🌼","🍄"]
          const span = document.createElement("span")
          span.className = "deco"
          span.textContent = deco[Math.floor(Math.random()*deco.length)]
          span.style.animationDuration = (1.4 + Math.random()*1.6) + "s"
          span.style.animationDelay = (-Math.random()*2) + "s"
          div.appendChild(span)
        }
      }

      racetrack.appendChild(div)
      tileEls.push(div)
    }
  }

  carLayer = document.createElement("div")
  carLayer.id = "carLayer"
  racetrack.appendChild(carLayer)
}


/* ===================================================== */
/* 🚗 CARS */
/* ===================================================== */

function tileCenter(k){
  const t = tileEls[trackPath[k].key]
  return { x: t.offsetLeft + t.offsetWidth/2, y: t.offsetTop + t.offsetHeight/2 }
}

function placeCars(){

  carLayer.innerHTML = ""

  players.forEach(p=>{
    p.position = 0
    p.finished = false
    p.rank = null
    p.rolls = 0
    p.moving = false

    const car  = document.createElement("div");  car.className = "car"
    const fx   = document.createElement("div");  fx.className = "car-fx"
    const flip = document.createElement("div");  flip.className = "car-flip"
    const emo  = document.createElement("span"); emo.className = "car-emoji"
    emo.textContent = p.emoji
    flip.appendChild(emo); fx.appendChild(flip); car.appendChild(fx)
    carLayer.appendChild(car)

    p.el = car; p.fx = fx; p.flip = flip
    setFacing(p, FLIP_WHEN_DRIVING_RIGHT ? -1 : 1)
  })

  layoutCars()
}

function setFacing(p, f){
  p.face = f
  p.flip.style.transform = `scaleX(${f})`
}

/* spread cars that share a tile so you can see them all */
function layoutCars(){

  const groups = {}
  players.forEach(p=>{
    if(p.moving) return
    ;(groups[p.position] = groups[p.position] || []).push(p)
  })

  Object.entries(groups).forEach(([pos, list])=>{
    const c = tileCenter(+pos)
    const n = list.length
    list.forEach((p,i)=>{
      let ox = 0, oy = 0
      if(n > 1){
        const a = (i / n) * Math.PI * 2 - Math.PI/2
        ox = Math.cos(a) * 26
        oy = Math.sin(a) * 22
      }
      p.el.style.left = (c.x + ox) + "px"
      p.el.style.top  = (c.y + oy) + "px"
      p.el.style.setProperty("--s", n === 1 ? 1 : n === 2 ? 0.58 : 0.46)
    })
  })
}

window.addEventListener("resize", ()=>{ if(gameStarted) layoutCars() })

function updateTurnUI(){

  const p = players[currentPlayer]
  if(!p) return

  turnEmoji.textContent = p.emoji
  turnText.textContent = "'s turn"

  players.forEach((q,i)=>{
    q.el.classList.toggle("my-turn", i === currentPlayer && !q.finished)
  })
}


/* ===================================================== */
/* 🎲 DICE FACES */
/* ===================================================== */

const PIPS = { 1:[5], 2:[1,9], 3:[1,5,9], 4:[1,3,7,9], 5:[1,3,5,7,9], 6:[1,3,4,6,7,9] }
const faceColors = { 1:"#ff595e", 2:"#ff924c", 3:"#8ac926", 4:"#1982c4", 5:"#6a4c93", 6:"#f15bb5" }

function setFace(el, n){
  el.dataset.face = n
  el.style.setProperty("--pip", faceColors[n])
  let html = ""
  for(let i = 1; i <= 9; i++){
    html += `<span class="pip${PIPS[n].includes(i) ? " on" : ""}"></span>`
  }
  el.innerHTML = html
}

setFace(dice, 1)
setFace(bigDice, 1)

function activateDice(){
  if(gameOver) return
  diceState = "ready"
  dice.className = "dice active"
  turnText.textContent = " tap the dice!"
}

function disableDice(){
  diceState = "off"
  dice.className = "dice off"
}

dice.onclick = ()=>{
  if(diceState !== "ready") return
  diceState = "rolling"
  dice.className = "dice"
  turnText.textContent = "'s turn"
  rollDice()
}


/* ===================================================== */
/* 🎲 DICE RESULT */
/* ===================================================== */

function chooseRoll(p){
  return 1 + Math.floor(Math.random()*6)      // fair dice, every number equally likely
}


/* ===================================================== */
/* 🎲 BIG DICE ROLL (3x size, rhythmic bounce, real-dice slow down) */
/* ===================================================== */

function bounce(el, height, ms, rot){
  return el.animate([
    { transform:"translateY(0) scale(1.1,0.9) rotate(0deg)", easing:"cubic-bezier(.2,.7,.4,1)" },
    { transform:`translateY(${-height}px) scale(0.96,1.05) rotate(${rot}deg)`, offset:0.5, easing:"cubic-bezier(.6,0,.8,.3)" },
    { transform:"translateY(0) scale(1.1,0.9) rotate(0deg)" }
  ], { duration:ms }).finished
}

function randomFaceNot(n){
  let f
  do{ f = 1 + Math.floor(Math.random()*6) }while(f === n)
  return f
}

async function rollDice(){

  const p = players[currentPlayer]
  const result = chooseRoll(p)

  try{ diceSound.currentTime = 0; diceSound.play().catch(()=>{}) }catch(e){}

  /* ✈️ small dice → 3x big dice in the middle */
  rollLabel.textContent = ""
  rollLabel.classList.remove("show")
  coverField(diceStage)
  diceStage.classList.add("show")
  bigDice.className = "dice big rolling"
  setFace(bigDice, randomFaceNot(0))

  const from = dice.getBoundingClientRect()
  const to = bigDice.getBoundingClientRect()
  const dx = (from.left + from.width/2) - (to.left + to.width/2)
  const dy = (from.top + from.height/2) - (to.top + to.height/2)
  const s = from.width / to.width

  await bigWrap.animate([
    { transform:`translate(${dx}px, ${dy}px) scale(${s})` },
    { transform:"translate(0,0) scale(1)" }
  ], { duration:450, easing:"cubic-bezier(.2,.9,.3,1.2)", fill:"forwards" }).finished

  /* 🎵 rhythmic bounces — face changes every hop */
  let face = +bigDice.dataset.face
  for(let i = 0; i < 7; i++){
    face = randomFaceNot(face)
    setFace(bigDice, face)
    await bounce(bigDice, 110, 300, i % 2 ? 7 : -7)
  }

  /* 🐢 slowing down like a real dice: 4 smaller, slower bounces */
  const slow = [ {h:80, ms:340}, {h:50, ms:380}, {h:26, ms:430}, {h:10, ms:480} ]
  for(let j = 0; j < slow.length; j++){
    if(j === 0){
      let f
      do{ f = 1 + Math.floor(Math.random()*6) }while(f === result || f === face)
      setFace(bigDice, face = f)
    }
    if(j === 1) setFace(bigDice, result)   // last 3 bounces show the real number
    await bounce(bigDice, slow[j].h, slow[j].ms, j % 2 ? 4 : -4)
  }

  /* 🎉 landed */
  bigDice.className = "dice big landed"
  rollLabel.innerHTML = `${p.emoji} rolled <b>${result}</b>!`
  rollLabel.classList.add("show")
  burstDots(bigDice, 60)
  setTimeout(()=>burstDots(bigDice, 40), 900)
  await wait(3100)    // final number stays up 2s longer

  /* ↩️ shrink back */
  await bigWrap.animate([
    { transform:"translate(0,0) scale(1)" },
    { transform:`translate(${dx}px, ${dy}px) scale(${s})` }
  ], { duration:380, easing:"ease-in", fill:"forwards" }).finished

  diceStage.classList.remove("show")
  bigWrap.getAnimations().forEach(a=>a.cancel())
  setFace(dice, result)

  await moveTurn(p, result)
}


/* ===================================================== */
/* 🎊 BURST / SMOKE / EFFECT HELPERS */
/* ===================================================== */

/* 🎉 confetti raining down the whole screen */
function confettiRain(colors, ms){
  const loop = setInterval(()=>{
    for(let i = 0; i < 16; i++){
      const c = document.createElement("div")
      c.className = "confetti-piece"
      c.style.background = colors[Math.floor(Math.random()*colors.length)]
      c.style.left = Math.random()*100 + "vw"
      const w = 8 + Math.random()*10
      c.style.width = w + "px"
      c.style.height = w * (0.6 + Math.random()*0.8) + "px"
      c.style.setProperty("--drift", (Math.random() - 0.5) * 220 + "px")
      c.style.setProperty("--spin", (Math.random()*900 + 360) * (Math.random() < 0.5 ? -1 : 1) + "deg")
      const dur = 1.8 + Math.random()*1.4
      c.style.animationDuration = dur + "s"
      document.body.appendChild(c)
      setTimeout(()=>c.remove(), dur*1000 + 50)
    }
  }, 100)
  setTimeout(()=>clearInterval(loop), ms)
}

const yellowConfetti = ["#ffe600","#ffd000","#fff176","#9b5de5","#c77dff","#ffffff"]   // gold + purple

function burstDots(el, count, colors){
  const r = el.getBoundingClientRect()
  const cx = r.left + r.width/2, cy = r.top + r.height/2
  for(let i = 0; i < count; i++){
    const d = document.createElement("div")
    d.className = "burst-dot"
    const size = 10 + Math.random()*16
    d.style.width = size + "px"
    d.style.height = size + "px"
    const pal = colors || kidColors
    d.style.background = pal[Math.floor(Math.random()*pal.length)]
    d.style.left = cx + "px"
    d.style.top = cy + "px"
    const a = (i / count) * Math.PI * 2 + Math.random()*0.3
    const dist = 160 + Math.random()*200
    d.style.setProperty("--x", Math.cos(a)*dist + "px")
    d.style.setProperty("--y", Math.sin(a)*dist + "px")
    const dur = 0.8 + Math.random()*0.6
    d.style.animationDuration = dur + "s"
    document.body.appendChild(d)
    setTimeout(()=>d.remove(), dur*1000 + 50)
  }
}

/* 💨 smoke puffs out of the back of the vehicle */
function puffSmoke(p, dx, dy, ms){
  const len = Math.hypot(dx, dy) || 1
  const bx = -dx / len, by = -dy / len    // "behind" direction
  const layerR = carLayer.getBoundingClientRect()

  for(let i = 0; i < 4; i++){
    setTimeout(()=>{
      if(!p.el.isConnected) return
      const r = p.el.getBoundingClientRect()
      const x = r.left + r.width/2 - layerR.left + bx*34 + (Math.random()*10 - 5)
      const y = r.top + r.height/2 - layerR.top + by*34 + 12 + (Math.random()*8 - 4)
      const s = document.createElement("div")
      s.className = "smoke"
      const size = 16 + Math.random()*14
      s.style.width = size + "px"
      s.style.height = size + "px"
      s.style.left = x + "px"
      s.style.top = y + "px"
      s.style.setProperty("--mx", bx*40 + "px")
      s.style.setProperty("--my", by*40 - 14 + "px")
      carLayer.appendChild(s)
      setTimeout(()=>s.remove(), 1000)
    }, i * ms / 4)
  }
}

/* drive one tile */
async function stepTo(p, k, ms = STEP_MS, smoke = true){
  const from = tileCenter(p.position)
  const to = tileCenter(k)
  const dx = to.x - from.x, dy = to.y - from.y

  if(dx !== 0) setFacing(p, (dx > 0) === FLIP_WHEN_DRIVING_RIGHT ? -1 : 1)

  p.position = k
  p.el.style.transitionDuration = ms + "ms"
  p.el.style.left = to.x + "px"
  p.el.style.top = to.y + "px"
  p.el.style.setProperty("--s", 1)

  p.fx.animate([
    { transform:"translateY(0) rotate(0)" },
    { transform:`translateY(-12px) rotate(${dx >= 0 ? -4 : 4}deg)`, offset:0.4 },
    { transform:"translateY(0) rotate(0)" }
  ], { duration:ms })

  if(smoke) puffSmoke(p, dx, dy, ms)
  await wait(ms + 40)
}

function addTileFx(k, className, ms){
  const c = tileCenter(k)
  const fx = document.createElement("div")
  fx.className = className
  fx.style.left = c.x + "px"
  fx.style.top = c.y + "px"
  carLayer.appendChild(fx)
  setTimeout(()=>fx.remove(), ms)
  return fx
}


/* ===================================================== */
/* 🪧 SPECIAL TILE POPUP — white box over the race field */
/* ===================================================== */

const fieldOverlay = document.createElement("div")
fieldOverlay.id = "fieldOverlay"
document.body.appendChild(fieldOverlay)

/* fixed overlays sit exactly on top of the race field */
function coverField(el){
  const r = racetrack.getBoundingClientRect()
  el.style.left = r.left + "px"
  el.style.top = r.top + "px"
  el.style.width = r.width + "px"
  el.style.height = r.height + "px"
}

const SPECIALS = {
  star:   { icon:"⭐", title:"WOW!",       steps:STAR_JUMP,   fx:"rainbow" },
  heart:  { icon:"💜", title:"SUPER ZAP!", steps:HEART_JUMP,  fx:"zap" },
  pink:   { icon:"💖", title:"SPECIAL!",   steps:PINK_JUMP,   fx:"fire" }
}

async function specialPopup(type){

  const s = SPECIALS[type]
  coverField(fieldOverlay)
  fieldOverlay.innerHTML = `
    <div class="sp-rays ${s.fx}"></div>
    <div class="sp-box sp-${s.fx}">
      <div class="sp-icon">${s.icon}</div>
      <div class="sp-title">${s.title}</div>
      <div class="sp-steps"><span class="sp-num">+${s.steps}</span> step${s.steps === 1 ? "" : "s"}</div>
    </div>`
  fieldOverlay.classList.add("show")

  const box = fieldOverlay.querySelector(".sp-box")
  if(type === "star") burstDots(box, 50)
  if(type === "heart") burstEmoji(box, ["⚡","✨","⚡"], 22)
  if(type === "pink") burstEmoji(box, ["🔥","🔥","✨"], 22)

  await wait(2000)

  fieldOverlay.classList.add("hide")
  await wait(300)
  fieldOverlay.className = ""
  fieldOverlay.innerHTML = ""
}

function burstEmoji(el, list, count){
  const r = el.getBoundingClientRect()
  const cx = r.left + r.width/2, cy = r.top + r.height/2
  for(let i = 0; i < count; i++){
    const d = document.createElement("div")
    d.className = "burst-dot emoji"
    d.textContent = list[Math.floor(Math.random()*list.length)]
    d.style.fontSize = (28 + Math.random()*26) + "px"
    d.style.left = cx + "px"
    d.style.top = cy + "px"
    const a = (i / count) * Math.PI * 2 + Math.random()*0.4
    const dist = 150 + Math.random()*170
    d.style.setProperty("--x", Math.cos(a)*dist + "px")
    d.style.setProperty("--y", Math.sin(a)*dist + "px")
    const dur = 0.9 + Math.random()*0.6
    d.style.animationDuration = dur + "s"
    document.body.appendChild(d)
    setTimeout(()=>d.remove(), dur*1000 + 50)
  }
}


/* ===================================================== */
/* ⭐ STAR — spin + rainbow, then high cartwheel 2 tiles */
/* ===================================================== */

async function starBonus(p){

  const last = trackPath.length - 1
  addTileFx(p.position, "rainbow-rays", 2600)

  p.fx.animate([
    { transform:"rotate(0deg) scale(1)" },
    { transform:"rotate(360deg) scale(1.3)", offset:0.5 },
    { transform:"rotate(720deg) scale(1)" }
  ], { duration:1300, easing:"ease-in-out" })

  await specialPopup("star")

  const target = Math.min(p.position + STAR_JUMP, last)
  const from = tileCenter(p.position), to = tileCenter(target)

  p.position = target
  p.el.style.transition = "none"
  p.el.style.left = to.x + "px"
  p.el.style.top = to.y + "px"

  const peak = Math.max(Math.min(from.y, to.y) - 240, -60)   // high, but stays near the field
  const ms = 2300                                    // 3 big spins in the air
  const cartwheel = p.fx.animate([
    { transform:"rotate(0deg) scale(1)" },
    { transform:"rotate(-360deg) scale(1.6)", offset:0.33 },
    { transform:"rotate(-720deg) scale(1.8)", offset:0.6 },
    { transform:"rotate(-1080deg) scale(1)" }
  ], { duration:ms, easing:"ease-in-out" })
  await p.el.animate([
    { left:from.x + "px", top:from.y + "px", easing:"cubic-bezier(.3,0,.6,1)" },
    { left:(from.x + to.x)/2 + "px", top:peak + "px", offset:0.5, easing:"cubic-bezier(.4,0,.7,1)" },
    { left:to.x + "px", top:to.y + "px" }
  ], { duration:ms }).finished
  await cartwheel.finished

  p.el.style.transition = ""
  burstDots(p.el, 24)
}


/* ===================================================== */
/* 💜 PURPLE HEART — star rays, then electric dash 3 tiles */
/* ===================================================== */

function lightningTrail(a, b){
  const len = Math.hypot(b.x - a.x, b.y - a.y)
  const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI
  const streak = document.createElement("div")
  streak.className = "zap-streak"
  streak.style.left = a.x + "px"
  streak.style.top = a.y + "px"
  streak.style.width = len + "px"
  streak.style.transform = `rotate(${ang}deg)`
  carLayer.appendChild(streak)
  setTimeout(()=>streak.remove(), 1100)

  /* ⚡ lots of lightning shooting out of the trail */
  for(let i = 0; i < 12; i++){
    setTimeout(()=>{
      const z = document.createElement("div")
      z.className = "zap-shot"
      z.textContent = "⚡"
      const t = Math.random()
      z.style.left = (a.x + (b.x - a.x)*t) + "px"
      z.style.top  = (a.y + (b.y - a.y)*t) + "px"
      z.style.fontSize = (30 + Math.random()*34) + "px"
      const ang2 = Math.random() * Math.PI * 2
      const dist = 60 + Math.random()*120
      z.style.setProperty("--x", Math.cos(ang2)*dist + "px")
      z.style.setProperty("--y", Math.sin(ang2)*dist + "px")
      z.style.setProperty("--r", (Math.random()*80 - 40) + "deg")
      carLayer.appendChild(z)
      setTimeout(()=>z.remove(), 900)
    }, i * 25)
  }
}

async function heartBonus(p){

  const last = trackPath.length - 1
  addTileFx(p.position, "gold-rays", 2400)
  p.el.classList.add("electric")

  p.fx.animate([
    { transform:"scale(1)" }, { transform:"scale(1.25)" }, { transform:"scale(1)" },
    { transform:"scale(1.25)" }, { transform:"scale(1)" }
  ], { duration:1300 })

  confettiRain(yellowConfetti, 2600)     // 💜 +3 is the best boost — celebrate!
  await specialPopup("heart")

  for(let i = 0; i < HEART_JUMP && p.position < last; i++){
    const a = tileCenter(p.position), b = tileCenter(p.position + 1)
    lightningTrail(a, b)
    await stepTo(p, p.position + 1, 300, false)
  }

  burstDots(p.el, 50, yellowConfetti)
  confettiRain(yellowConfetti, 1500)
  await wait(600)
  p.el.classList.remove("electric")
}


/* ===================================================== */
/* 💖 PINK HEART — grows 3x, bursts into flames, +1 tile */
/* ===================================================== */

function shootFlames(p, count){
  const layerR = carLayer.getBoundingClientRect()
  const r = p.el.getBoundingClientRect()
  const cx = r.left + r.width/2 - layerR.left
  const cy = r.top + r.height/2 - layerR.top

  for(let i = 0; i < count; i++){
    const f = document.createElement("div")
    const isEmoji = Math.random() < 0.45
    f.className = "flame" + (isEmoji ? " emoji" : "")
    if(isEmoji){
      f.textContent = "🔥"
      f.style.fontSize = (44 + Math.random()*46) + "px"
    }else{
      const size = 24 + Math.random()*36
      f.style.width = size + "px"
      f.style.height = size + "px"
      f.style.setProperty("--c", ["#ff3d00","#ff6d00","#ff9100","#ffc400"][Math.floor(Math.random()*4)])
    }
    f.style.left = cx + "px"
    f.style.top = cy + "px"
    const a = Math.random() * Math.PI * 2
    const dist = 150 + Math.random()*200
    f.style.setProperty("--x", Math.cos(a)*dist + "px")
    f.style.setProperty("--y", Math.sin(a)*dist - 40 + "px")
    const dur = 0.6 + Math.random()*0.6
    f.style.animationDuration = dur + "s"
    carLayer.appendChild(f)
    setTimeout(()=>f.remove(), dur*1000 + 50)
  }
}

async function fireBonus(p){

  const last = trackPath.length - 1
  addTileFx(p.position, "fire-rays", 2400)

  await specialPopup("pink")

  /* 🔥 grow 3x and catch fire */
  p.el.classList.add("on-fire")
  p.el.style.zIndex = 40
  const grow = p.fx.animate([
    { transform:"scale(1)" },
    { transform:"scale(3.3)", offset:0.7 },
    { transform:"scale(3)" }
  ], { duration:600, easing:"cubic-bezier(.3,1.4,.5,1)", fill:"forwards" })

  shootFlames(p, 30)
  const flameLoop = setInterval(()=>shootFlames(p, 18), 120)
  await grow.finished
  await wait(500)

  /* 🚗 roar forward while flaming */
  for(let i = 0; i < PINK_JUMP && p.position < last; i++){
    const from = tileCenter(p.position), to = tileCenter(p.position + 1)
    const dx = to.x - from.x
    if(dx !== 0) setFacing(p, (dx > 0) === FLIP_WHEN_DRIVING_RIGHT ? -1 : 1)
    p.position++
    p.el.style.transitionDuration = "800ms"
    p.el.style.left = to.x + "px"
    p.el.style.top = to.y + "px"
    await wait(850)
  }

  await wait(300)
  clearInterval(flameLoop)
  shootFlames(p, 30)

  /* 🟠 shrink back with warm orange glow on the tile + around the vehicle */
  await p.fx.animate([
    { transform:"scale(3)" },
    { transform:"scale(1)" }
  ], { duration:450, easing:"ease-in", fill:"forwards" }).finished
  grow.cancel()
  p.fx.getAnimations().forEach(a=>a.cancel())

  p.el.classList.remove("on-fire")
  p.el.classList.add("fire-glow")
  addTileFx(p.position, "fire-ring", 1800)
  await wait(1600)
  p.el.classList.remove("fire-glow")
  p.el.style.zIndex = ""
}


/* ===================================================== */
/* 🎯 LANDING — glow the final tile + wiggle */
/* ===================================================== */

async function landHighlight(p){
  const tile = tileEls[trackPath[p.position].key]
  tile.classList.add("landed-glow")
  p.fx.animate([
    { transform:"rotate(0) scale(1)" },
    { transform:"rotate(-14deg) scale(1.2)" },
    { transform:"rotate(12deg) scale(1.2)" },
    { transform:"rotate(-8deg) scale(1.1)" },
    { transform:"rotate(5deg) scale(1.05)" },
    { transform:"rotate(0) scale(1)" }
  ], { duration:800, easing:"ease-in-out" })
  await wait(1400)
  tile.classList.remove("landed-glow")
}


/* ===================================================== */
/* 🚗 ONE TURN */
/* ===================================================== */

async function moveTurn(p, steps){

  const last = trackPath.length - 1
  p.moving = true
  layoutCars()

  for(let s = 0; s < steps && p.position < last; s++){
    await stepTo(p, p.position + 1)
  }

  /* ⭐ 💜 💖 bonus (once per turn) */
  const special = specialAt[p.position]
  if(special && p.position < last){
    await wait(250)
    if(special === "star") await starBonus(p)
    else if(special === "heart") await heartBonus(p)
    else await fireBonus(p)
  }

  p.moving = false
  layoutCars()
  await landHighlight(p)

  if(p.position >= last) await finishPlayer(p)

  endTurn()
}


/* ===================================================== */
/* 🏆 FINISH */
/* ===================================================== */

async function finishPlayer(p){

  p.finished = true
  finishedPlayers.push(p)
  p.rank = finishedPlayers.length
  p.el.classList.add("finished")
  p.el.classList.remove("my-turn")

  const medal = ["🥇","🥈","🥉"][p.rank - 1] || "🏅"
  const toast = document.createElement("div")
  toast.className = "popup finish-toast"
  toast.innerHTML = `<div class="popup-content toast-box">
      <div class="toast-car">${p.emoji}</div>
      <div class="toast-text">${medal} Finished #${p.rank}!</div>
    </div>`
  document.body.appendChild(toast)
  burstDots(toast.querySelector(".toast-box"), 80)
  setTimeout(()=>burstDots(toast.querySelector(".toast-box"), 80), 600)
  if(p.rank === 1) confettiRain(kidColors, 10000)   // 🏆 winner: 10 seconds of confetti
  await wait(2600)
  toast.remove()

  /* only one car left racing → it takes the last place */
  const racing = players.filter(q => !q.finished)
  if(racing.length <= 1){
    racing.forEach(q=>{
      q.finished = true
      finishedPlayers.push(q)
      q.rank = finishedPlayers.length
    })
    gameOver = true
    showRankingPopup()
  }
}

function showRankingPopup(){
  const pop = document.createElement("div")
  pop.className = "popup"
  pop.innerHTML = `
    <div class="popup-content results">
      <h2>🏁 Race Results</h2>
      ${finishedPlayers.map(p => `<p class="rank-row">${["🥇","🥈","🥉"][p.rank-1] || p.rank + "."} <span>${p.emoji}</span></p>`).join("")}
      <div class="results-btns">
        <button id="playAgainBtn">🔄 Play Again</button>
        <button onclick="window.location.href='main.html'">Back to Main Menu</button>
      </div>
    </div>`
  document.body.appendChild(pop)
  burstDots(pop.querySelector(".popup-content"), 90)
  confettiRain(kidColors, 10000)
  pop.querySelector("#playAgainBtn").onclick = ()=>{
    pop.remove()
    newRace()
  }
}


/* ===================================================== */
/* 🛑 END GAME BUTTON — closest to the 🏆 wins */
/* ===================================================== */

document.getElementById("endGameBtn").onclick = ()=>{

  if(!gameStarted || gameOver) return
  if(diceState === "rolling") return          // wait until the move finishes
  if(!confirm("End the race now? The vehicle closest to the 🏆 wins!")) return

  gameOver = true
  disableDice()

  /* everyone still racing is ranked by how close they are to the trophy */
  players
    .filter(q => !q.finished)
    .sort((a, b) => b.position - a.position)
    .forEach(q=>{
      q.finished = true
      finishedPlayers.push(q)
      q.rank = finishedPlayers.length
      q.el.classList.remove("my-turn")
    })

  showRankingPopup()
}


/* ===================================================== */
/* 🔁 TURNS */
/* ===================================================== */

function endTurn(){

  if(gameOver) return

  do{
    currentPlayer = (currentPlayer + 1) % players.length
  }while(players[currentPlayer].finished)

  disableDice()
  updateTurnUI()

  /* ➡️ next word (teacher can still use ← Previous / Next →) */
  isBoardLocked = false
  currentIndex = (currentIndex + 1) % words.length
  loadWord(words[currentIndex])
}

let shortTrack = false     // ⚡ set by the Short Track button

function newRace(){
  gameOver = false
  finishedPlayers = []
  currentPlayer = 0
  buildTrack()
  placeCars()
  disableDice()
  setFace(dice, 1)
  updateTurnUI()
  isBoardLocked = false
  loadWord(words[currentIndex])
}

function startGame(){
  gameStarted = true
  newRace()
}

/* 🔄 SHUFFLE TRACK — new road, everyone back to the start */
document.getElementById("shuffleTrackBtn").onclick = ()=>{
  if(!gameStarted || diceState === "rolling") return
  shortTrack = false
  newRace()
}

/* ⚡ SHUFFLE SHORT TRACK — shorter road for a quicker game */
document.getElementById("shortTrackBtn").onclick = ()=>{
  if(!gameStarted || diceState === "rolling") return
  shortTrack = true
  newRace()
}


/* ===================================================== */
/* 💨 IDLE SMOKE — the active vehicle puffs smoke from its back */
/* ===================================================== */

function idlePuff(p){
  const layerR = carLayer.getBoundingClientRect()
  const r = p.el.getBoundingClientRect()
  const back = (p.face || 1)     // emoji faces left → back is on the right
  const sc = parseFloat(p.el.style.getPropertyValue("--s")) || 1
  const s = document.createElement("div")
  s.className = "smoke idle"
  const size = (30 + Math.random()*24) * sc
  s.style.width = size + "px"
  s.style.height = size + "px"
  s.style.left = (r.left + r.width/2 - layerR.left + back*44*sc) + "px"
  s.style.top  = (r.top + r.height/2 - layerR.top + 22*sc + (Math.random()*8 - 4)) + "px"
  s.style.setProperty("--mx", back*(80 + Math.random()*60) + "px")
  s.style.setProperty("--my", -(20 + Math.random()*30) + "px")
  s.style.animationDuration = "1.5s"
  carLayer.appendChild(s)
  setTimeout(()=>s.remove(), 1550)
}

setInterval(()=>{
  if(!gameStarted || gameOver || !carLayer) return
  const p = players[currentPlayer]
  if(!p || !p.el || p.moving || p.finished) return
  if(Math.random() < 0.55) idlePuff(p)
  if(Math.random() < 0.2) setTimeout(()=>idlePuff(p), 120)
}, 260)


/* ===================================================== */
/* 🚀 INIT */
/* ===================================================== */

loadWord(words[currentIndex])
initPlayerPopup()

/* =========================================================================== */
/* 🏁 RACE ENGINE END */
/* =========================================================================== */
