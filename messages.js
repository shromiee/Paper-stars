// ╔══════════════════════════════════════════════════════════════╗
// ║              PAPER STARS — YOUR MESSAGES                     ║
// ║                                                              ║
// ║  ★ EDIT THIS FILE to add your own star messages!             ║
// ║                                                              ║
// ║  HOW TO CHANGE A MESSAGE:                                    ║
// ║    Find the color below → edit the text inside quotes        ║
// ║    inside the  messages: [ ... ]  array.                     ║
// ║                                                              ║
// ║  HOW TO ADD MORE MESSAGES FOR A COLOR:                       ║
// ║    Add a new line:  "Your message here.",                    ║
// ║    inside that color's messages array.                       ║
// ║                                                              ║
// ║  HOW TO ADD A NEW COLOR:                                     ║
// ║    Copy one full color block { id: ... } and paste it        ║
// ║    before the final ];  Change all fields to match.          ║
// ║                                                              ║
// ║  HOW TO REMOVE A COLOR:                                      ║
// ║    Delete that entire color block including its comma.       ║
// ╚══════════════════════════════════════════════════════════════╝

const STAR_COLORS = [

  // ────────────────────────────────────────────────────────────
  //  PINK  ·  Edit the messages below for your pink stars
  // ────────────────────────────────────────────────────────────
  {
    id: "pink",
    name: "Pink",
    color: "#FF69B4",
    theme: "Love & Affection",       // ← change the theme label here
    messages: [                      // ← ADD / EDIT your messages here
      "You are deeply loved.",
      "Someone's heart lights up just thinking about you.",
      "The world is softer because you're in it.",
      "You deserve every bit of the love you give to others.",
      "You are someone's absolute favorite person.",
    ]
  },

  // ────────────────────────────────────────────────────────────
  //  YELLOW  ·  Edit the messages below for your yellow stars
  // ────────────────────────────────────────────────────────────
  {
    id: "yellow",
    name: "Yellow",
    color: "#FFD700",
    theme: "Joy & Sunshine",
    messages: [
      "Today holds something beautiful — keep your eyes open.",
      "Your smile is contagious. Use it often.",
      "Little joys are everywhere. You just found one.",
      "You bring sunshine into every room you enter.",
      "Happiness isn't far — it's hiding in small things.",
    ]
  },

  // ────────────────────────────────────────────────────────────
  //  BLUE  ·  Edit the messages below for your blue stars
  // ────────────────────────────────────────────────────────────
  {
    id: "blue",
    name: "Blue",
    color: "#64B5F6",
    theme: "Peace & Calm",
    messages: [
      "Breathe. Everything is going to be okay.",
      "You are allowed to rest. Rest is not giving up.",
      "Still waters run deep — and so do you.",
      "Peace finds those who seek it. Keep going.",
      "You don't have to figure it all out today.",
    ]
  },

  // ────────────────────────────────────────────────────────────
  //  GREEN  ·  Edit the messages below for your green stars
  // ────────────────────────────────────────────────────────────
  {
    id: "green",
    name: "Green",
    color: "#66BB6A",
    theme: "Hope & Growth",
    messages: [
      "You are growing, even when it doesn't feel like it.",
      "Every new beginning comes from another beginning's end.",
      "Your roots are deep. You will weather this storm.",
      "Something wonderful is quietly taking shape in your life.",
      "Growth is not always loud. Sometimes it whispers.",
    ]
  },

  // ────────────────────────────────────────────────────────────
  //  PURPLE  ·  Edit the messages below for your purple stars
  // ────────────────────────────────────────────────────────────
  {
    id: "purple",
    name: "Purple",
    color: "#AB47BC",
    theme: "Magic & Wonder",
    messages: [
      "There is magic in ordinary moments — you just witnessed one.",
      "You are more extraordinary than you realize.",
      "The universe has been quietly conspiring in your favor.",
      "Mystery is beautiful. Not everything needs an explanation.",
      "You carry stardust in your bones.",
    ]
  },

  // ────────────────────────────────────────────────────────────
  //  ORANGE  ·  Edit the messages below for your orange stars
  // ────────────────────────────────────────────────────────────
  {
    id: "orange",
    name: "Orange",
    color: "#FFA726",
    theme: "Energy & Courage",
    messages: [
      "You are braver than you believe.",
      "Take the leap — the net will appear.",
      "Your energy is magnetic. The world wants more of it.",
      "Adventure is calling. Say yes.",
      "Courage isn't the absence of fear — it's choosing to go anyway.",
    ]
  },

  // ────────────────────────────────────────────────────────────
  //  RED  ·  Edit the messages below for your red stars
  // ────────────────────────────────────────────────────────────
  {
    id: "red",
    name: "Red",
    color: "#EF5350",
    theme: "Passion & Strength",
    messages: [
      "You are stronger than the hardest thing you've faced.",
      "Passion like yours is rare. Never dim it.",
      "Your fire doesn't burn others — it lights the way.",
      "What you feel deeply matters. Honor it.",
      "Strength isn't the absence of struggle — you have both.",
    ]
  },

  // ────────────────────────────────────────────────────────────
  //  WHITE  ·  Edit the messages below for your white stars
  //  Note: textColor keeps the button label readable
  // ────────────────────────────────────────────────────────────
  {
    id: "white",
    name: "White",
    color: "#EFEFEF",
    textColor: "#333333",            // ← keep this for white/light colors
    theme: "Wishes & Dreams",
    messages: [
      "Make a wish — this one might just come true.",
      "Your dreams are valid. Don't stop reaching.",
      "A blank page is full of possibilities. So are you.",
      "Wish it. Want it. Work for it. Believe in it.",
      "The best chapters of your story are still unwritten.",
    ]
  },

];
