// Word Alchemy — the word list.
//
// Every round is one compound word to brew from word parts. A round gives the
// player the correct parts plus four decoy parts; the player picks parts into
// the slots and brews. Some part pairs brew a *real* word that is NOT the
// answer ("false friends"): brewing one costs a flask, and the game says so.
// All pairs in a round were checked by hand: a pair is either the target, a
// listed false friend, or no word at all.
//
// Two-part rounds: parts has 2 entries, slots = 2.
// Three-part rounds: parts has 3 entries, slots = 3. falseFriends are pairs
// inside the tile set that brew a real word; falseTriples are whole triples
// that brew a real word other than the target.

export const TWO_PART_ROUNDS = [
  {
    id: "sunflower",
    word: "sunflower",
    parts: ["sun", "flower"],
    clue: "A tall yellow flower that turns to follow the sun",
    decoys: ["light", "shine", "day", "rain"],
    falseFriends: [
      { parts: ["sun", "light"], word: "sunlight" },
      { parts: ["sun", "shine"], word: "sunshine" },
      { parts: ["sun", "day"], word: "sunday" },
    ],
  },
  {
    id: "waterfall",
    word: "waterfall",
    parts: ["water", "fall"],
    clue: "Water that drops from a cliff into a pool below",
    decoys: ["proof", "melon", "side", "front"],
    falseFriends: [
      { parts: ["water", "proof"], word: "waterproof" },
      { parts: ["water", "melon"], word: "watermelon" },
      { parts: ["water", "side"], word: "waterside" },
      { parts: ["water", "front"], word: "waterfront" },
    ],
  },
  {
    id: "moonlight",
    word: "moonlight",
    parts: ["moon", "light"],
    clue: "The pale light that lets you see at night",
    decoys: ["shine", "star", "night", "cake"],
    falseFriends: [
      { parts: ["moon", "shine"], word: "moonshine" },
      { parts: ["moon", "cake"], word: "mooncake" },
      { parts: ["star", "light"], word: "starlight" },
    ],
  },
  {
    id: "firefly",
    word: "firefly",
    parts: ["fire", "fly"],
    clue: "A beetle that glows in the dark on summer nights",
    decoys: ["work", "wood", "bug", "light"],
    falseFriends: [
      { parts: ["fire", "work"], word: "firework" },
      { parts: ["fire", "wood"], word: "firewood" },
      { parts: ["fire", "bug"], word: "firebug" },
      { parts: ["wood", "work"], word: "woodwork" },
    ],
  },
  {
    id: "butterfly",
    word: "butterfly",
    parts: ["butter", "fly"],
    clue: "An insect with big colourful wings",
    decoys: ["cup", "cake", "milk", "bread"],
    falseFriends: [
      { parts: ["butter", "cup"], word: "buttercup" },
      { parts: ["butter", "cake"], word: "buttercake" },
      { parts: ["butter", "milk"], word: "buttermilk" },
      { parts: ["cup", "cake"], word: "cupcake" },
    ],
  },
  {
    id: "seahorse",
    word: "seahorse",
    parts: ["sea", "horse"],
    clue: "A tiny fish that swims upright, curled like a chess piece",
    decoys: ["shell", "shore", "port", "side"],
    falseFriends: [
      { parts: ["sea", "shell"], word: "seashell" },
      { parts: ["sea", "shore"], word: "seashore" },
      { parts: ["sea", "port"], word: "seaport" },
      { parts: ["sea", "side"], word: "seaside" },
      { parts: ["shore", "side"], word: "shoreside" },
      { parts: ["port", "side"], word: "portside" },
    ],
  },
  {
    id: "notebook",
    word: "notebook",
    parts: ["note", "book"],
    clue: "Paper pages bound together for writing in",
    decoys: ["shelf", "mark", "pad", "case"],
    falseFriends: [
      { parts: ["note", "pad"], word: "notepad" },
      { parts: ["book", "shelf"], word: "bookshelf" },
      { parts: ["book", "mark"], word: "bookmark" },
      { parts: ["book", "case"], word: "bookcase" },
    ],
  },
  {
    id: "keyboard",
    word: "keyboard",
    parts: ["key", "board"],
    clue: "You tap on it to type words on a computer",
    decoys: ["black", "snow", "card", "hole"],
    falseFriends: [
      { parts: ["key", "card"], word: "keycard" },
      { parts: ["key", "hole"], word: "keyhole" },
      { parts: ["black", "board"], word: "blackboard" },
      { parts: ["snow", "board"], word: "snowboard" },
      { parts: ["black", "hole"], word: "blackhole" },
    ],
  },
  {
    id: "rainbow",
    word: "rainbow",
    parts: ["rain", "bow"],
    clue: "Colours arched across the sky after the rain",
    decoys: ["drop", "storm", "coat", "check"],
    falseFriends: [
      { parts: ["rain", "drop"], word: "raindrop" },
      { parts: ["rain", "storm"], word: "rainstorm" },
      { parts: ["rain", "coat"], word: "raincoat" },
      { parts: ["rain", "check"], word: "raincheck" },
      { parts: ["coat", "check"], word: "coatcheck" },
    ],
  },
  {
    id: "popcorn",
    word: "popcorn",
    parts: ["pop", "corn"],
    clue: "It pops when heated, and you eat it at the movies",
    decoys: ["star", "cake", "dog", "over"],
    falseFriends: [
      { parts: ["pop", "star"], word: "popstar" },
      { parts: ["pop", "over"], word: "popover" },
      { parts: ["corn", "cake"], word: "corncake" },
      { parts: ["corn", "dog"], word: "corndog" },
    ],
  },
  {
    id: "cupcake",
    word: "cupcake",
    parts: ["cup", "cake"],
    clue: "A small cake baked in a cup, often with frosting",
    decoys: ["butter", "board", "pan", "top"],
    falseFriends: [
      { parts: ["butter", "cup"], word: "buttercup" },
      { parts: ["cup", "board"], word: "cupboard" },
      { parts: ["butter", "cake"], word: "buttercake" },
      { parts: ["cake", "pan"], word: "pancake" },
    ],
  },
  {
    id: "toothbrush",
    word: "toothbrush",
    parts: ["tooth", "brush"],
    clue: "It cleans your teeth every morning and night",
    decoys: ["paste", "ache", "pick", "fairy"],
    falseFriends: [
      { parts: ["tooth", "paste"], word: "toothpaste" },
      { parts: ["tooth", "ache"], word: "toothache" },
      { parts: ["tooth", "pick"], word: "toothpick" },
      { parts: ["tooth", "fairy"], word: "toothfairy" },
    ],
  },
  {
    id: "lighthouse",
    word: "lighthouse",
    parts: ["light", "house"],
    clue: "A tower whose lamp guides ships safely home",
    decoys: ["tree", "play", "work", "ghost"],
    falseFriends: [
      { parts: ["tree", "house"], word: "treehouse" },
      { parts: ["play", "house"], word: "playhouse" },
      { parts: ["house", "work"], word: "housework" },
    ],
  },
  {
    id: "snowman",
    word: "snowman",
    parts: ["snow", "man"],
    clue: "A man built out of snow, with a carrot nose",
    decoys: ["ball", "flake", "board", "storm"],
    falseFriends: [
      { parts: ["snow", "ball"], word: "snowball" },
      { parts: ["snow", "flake"], word: "snowflake" },
      { parts: ["snow", "board"], word: "snowboard" },
      { parts: ["snow", "storm"], word: "snowstorm" },
    ],
  },
  {
    id: "dragonfly",
    word: "dragonfly",
    parts: ["dragon", "fly"],
    clue: "An insect with long wings that hovers over ponds",
    decoys: ["fire", "butter", "cup", "tail"],
    falseFriends: [
      { parts: ["fire", "fly"], word: "firefly" },
      { parts: ["butter", "fly"], word: "butterfly" },
      { parts: ["butter", "cup"], word: "buttercup" },
    ],
  },
  {
    id: "starfish",
    word: "starfish",
    parts: ["star", "fish"],
    clue: "A star-shaped animal that lives on the sea floor",
    decoys: ["jelly", "cat", "sun", "light"],
    falseFriends: [
      { parts: ["star", "light"], word: "starlight" },
      { parts: ["jelly", "fish"], word: "jellyfish" },
      { parts: ["cat", "fish"], word: "catfish" },
      { parts: ["sun", "fish"], word: "sunfish" },
      { parts: ["sun", "light"], word: "sunlight" },
    ],
  },
  {
    id: "basketball",
    word: "basketball",
    parts: ["basket", "ball"],
    clue: "You bounce it and shoot it through a hoop",
    decoys: ["foot", "base", "eye", "snow"],
    falseFriends: [
      { parts: ["foot", "ball"], word: "football" },
      { parts: ["base", "ball"], word: "baseball" },
      { parts: ["eye", "ball"], word: "eyeball" },
      { parts: ["snow", "ball"], word: "snowball" },
    ],
  },
  {
    id: "handshake",
    word: "handshake",
    parts: ["hand", "shake"],
    clue: "You do this with your right hand when you meet someone",
    decoys: ["book", "made", "cuff", "out"],
    falseFriends: [
      { parts: ["hand", "book"], word: "handbook" },
      { parts: ["hand", "made"], word: "handmade" },
      { parts: ["hand", "cuff"], word: "handcuff" },
      { parts: ["hand", "out"], word: "handout" },
      { parts: ["shake", "out"], word: "shakeout" },
    ],
  },
  {
    id: "airport",
    word: "airport",
    parts: ["air", "port"],
    clue: "Where planes take off and land",
    decoys: ["sea", "plane", "craft", "line"],
    falseFriends: [
      { parts: ["air", "plane"], word: "airplane" },
      { parts: ["air", "craft"], word: "aircraft" },
      { parts: ["air", "line"], word: "airline" },
      { parts: ["sea", "port"], word: "seaport" },
      { parts: ["sea", "plane"], word: "seaplane" },
    ],
  },
  {
    id: "bookshelf",
    word: "bookshelf",
    parts: ["book", "shelf"],
    clue: "It holds your books against the wall",
    decoys: ["case", "mark", "note", "store"],
    falseFriends: [
      { parts: ["book", "case"], word: "bookcase" },
      { parts: ["book", "mark"], word: "bookmark" },
      { parts: ["note", "book"], word: "notebook" },
      { parts: ["book", "store"], word: "bookstore" },
    ],
  },
  {
    id: "jellyfish",
    word: "jellyfish",
    parts: ["jelly", "fish"],
    clue: "A sea creature that drifts and stings",
    decoys: ["star", "cat", "sun", "bean"],
    falseFriends: [
      { parts: ["jelly", "bean"], word: "jellybean" },
      { parts: ["star", "fish"], word: "starfish" },
      { parts: ["cat", "fish"], word: "catfish" },
      { parts: ["sun", "fish"], word: "sunfish" },
    ],
  },
  {
    id: "blackboard",
    word: "blackboard",
    parts: ["black", "board"],
    clue: "Teachers write on it with chalk",
    decoys: ["key", "snow", "white", "out"],
    falseFriends: [
      { parts: ["black", "out"], word: "blackout" },
      { parts: ["key", "board"], word: "keyboard" },
      { parts: ["snow", "board"], word: "snowboard" },
      { parts: ["white", "board"], word: "whiteboard" },
      { parts: ["snow", "white"], word: "snowwhite" },
      { parts: ["white", "out"], word: "whiteout" },
    ],
  },
  {
    id: "playground",
    word: "playground",
    parts: ["play", "ground"],
    clue: "Where children swing and slide outside",
    decoys: ["back", "camp", "fair", "work"],
    falseFriends: [
      { parts: ["play", "back"], word: "playback" },
      { parts: ["back", "ground"], word: "background" },
      { parts: ["camp", "ground"], word: "campground" },
      { parts: ["fair", "ground"], word: "fairground" },
      { parts: ["ground", "work"], word: "groundwork" },
    ],
  },
  {
    id: "daylight",
    word: "daylight",
    parts: ["day", "light"],
    clue: "The light you see by during the day",
    decoys: ["moon", "sun", "star", "birth"],
    falseFriends: [
      { parts: ["moon", "light"], word: "moonlight" },
      { parts: ["sun", "light"], word: "sunlight" },
      { parts: ["star", "light"], word: "starlight" },
      { parts: ["star", "birth"], word: "starbirth" },
    ],
  },
];

export const THREE_PART_ROUNDS = [
  {
    id: "jack-o-lantern",
    word: "jack-o-lantern",
    parts: ["jack", "o", "lantern"],
    clue: "A carved pumpkin with a candle glowing inside",
    decoys: ["fire", "fly", "bug", "wood"],
    falseFriends: [
      { parts: ["fire", "fly"], word: "firefly" },
      { parts: ["fire", "wood"], word: "firewood" },
      { parts: ["fire", "bug"], word: "firebug" },
    ],
    falseTriples: [],
  },
  {
    id: "merry-go-round",
    word: "merry-go-round",
    parts: ["merry", "go", "round"],
    clue: "It spins round and round at the fair, with painted horses",
    decoys: ["play", "fair", "back", "ground"],
    falseFriends: [
      { parts: ["play", "ground"], word: "playground" },
      { parts: ["back", "ground"], word: "background" },
      { parts: ["fair", "ground"], word: "fairground" },
      { parts: ["go", "round"], word: "go-round" },
      { parts: ["play", "back"], word: "playback" },
    ],
    falseTriples: [],
  },
  {
    id: "forget-me-not",
    word: "forget-me-not",
    parts: ["forget", "me", "not"],
    clue: "A small blue flower, a keepsake of remembering",
    decoys: ["never", "mind", "so", "say"],
    falseFriends: [
      { parts: ["never", "mind"], word: "nevermind" },
    ],
    falseTriples: [],
  },
  {
    id: "mother-in-law",
    word: "mother-in-law",
    parts: ["mother", "in", "law"],
    clue: "Your husband's or wife's mother",
    decoys: ["father", "sister", "brother", "son"],
    falseFriends: [
      { parts: ["in", "law"], word: "in-law" },
    ],
    falseTriples: [
      { parts: ["father", "in", "law"], word: "father-in-law" },
      { parts: ["sister", "in", "law"], word: "sister-in-law" },
      { parts: ["brother", "in", "law"], word: "brother-in-law" },
      { parts: ["son", "in", "law"], word: "son-in-law" },
    ],
  },
  {
    id: "father-in-law",
    word: "father-in-law",
    parts: ["father", "in", "law"],
    clue: "Your husband's or wife's father",
    decoys: ["mother", "sister", "brother", "son"],
    falseFriends: [
      { parts: ["in", "law"], word: "in-law" },
    ],
    falseTriples: [
      { parts: ["mother", "in", "law"], word: "mother-in-law" },
      { parts: ["sister", "in", "law"], word: "sister-in-law" },
      { parts: ["brother", "in", "law"], word: "brother-in-law" },
      { parts: ["son", "in", "law"], word: "son-in-law" },
    ],
  },
  {
    id: "sister-in-law",
    word: "sister-in-law",
    parts: ["sister", "in", "law"],
    clue: "Your husband's or wife's sister, or your brother's wife",
    decoys: ["mother", "father", "brother", "son"],
    falseFriends: [
      { parts: ["in", "law"], word: "in-law" },
    ],
    falseTriples: [
      { parts: ["mother", "in", "law"], word: "mother-in-law" },
      { parts: ["father", "in", "law"], word: "father-in-law" },
      { parts: ["brother", "in", "law"], word: "brother-in-law" },
      { parts: ["son", "in", "law"], word: "son-in-law" },
    ],
  },
];

/** Ranks shown on the end screen, by final score. */
export const RANKS = [
  { min: 1200, title: "Grand Word Alchemist", blurb: "The cauldron bows to you." },
  { min: 900, title: "Master Brewer", blurb: "Your words never fizzle." },
  { min: 600, title: "Journeyman Brewer", blurb: "A steady hand at the flask." },
  { min: 300, title: "Apprentice Alchemist", blurb: "The spark is there — keep stirring." },
  { min: 0, title: "Puddle Stirrer", blurb: "Every alchemist starts with smoke." },
];
