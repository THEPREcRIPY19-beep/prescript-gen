// ============================================================
//  PRESCRIPT GENERATOR — Project Moon flavored
//  Usage: generatePrescript(options?)
//  Returns: { text, parts }
// ============================================================

const WORDBANK = {

  triggers: [
    "When a light flickers",
    "When a siren passes",
    "When the room quiets",
    "When rain begins",
    "When eyes meet yours",
    "When a coin appears",
    "After this Prescript",
    "After eating alone",
    "After crossing a threshold",
    "Before you sleep",
    "Before you eat",
    "On the third day",
    "Until someone notices",
    "Until it feels right",
    "For seven encounters",
    "For three hours",
    "When your name echoes",
    "When a phone rings",
    "When someone waves wrongly",
    "When silence falls",
  ],

  actions: [
    "flip a coin",
    "knock three times",
    "bow slightly",
    "clap once",
    "whistle",
    "fold some paper",
    "tell a secret",
    "sit down",
    "face north",
    "apologize to nobody",
    "wait still",
    "walk backwards",
    "write a number",
    "draw a circle",
    "wave at nobody",
    "speak in questions",
    "sing one line",
    "give a false name",
    "leave silently",
    "bake something",
  ],

  targets: [
    "a stranger nearby",
    "your thirteenth neighbor",
    "a lost stranger",
    "a tired stranger",
    "the nearest child",
    "someone in uniform",
    "your neighbor",
    "an empty seat",
    "the nearest sign",
    "a door handle",
    "your own shadow",
    "a passing stranger",
    "a puddle",
    "your pocket",
    "the oldest nearby",
    "a stranger in red",
    "a couple nearby",
    "the person leaving",
    "the first speaker",
    "someone sitting alone",
  ],

  riders: [
    "Do not look back.",
    "Say nothing after.",
    "Tell no one.",
    "End with silence.",
    "End with a nod.",
    "Do not smile.",
    "Smile throughout.",
    "Use your left hand.",
    "Stay silent during.",
    "Leave immediately after.",
    "Leave no evidence.",
    "Keep count.",
    "Do not repeat this.",
    "Do not explain.",
    "Let no one watch.",
    "Let someone watch.",
    "Tell the truth if asked.",
    "Try again if needed.",
    "Leave one trace.",
    "Act normal after.",
  ],

  specifics: [
    "78 hours",
    "11 steps",
    "three times",
    "exactly once",
    "47 minutes",
    "nine paces",
    "in a doorway",
    "in silence",
    "at dawn",
    "at dusk",
    "at noon",
    "alone",
    "in a crowd",
    "with both hands",
    "twice at most",
    "from a distance",
    "from memory",
    "within earshot",
    "at the wrong time",
    "for one minute",
  ],

};

// ============================================================
//  HELPERS
// ============================================================

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function chance(probability) {
  return Math.random() < probability;
}

function cap(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ============================================================
//  SENTENCE TEMPLATES
// ============================================================

const TEMPLATES = [

  (p) => ({
    text: `${cap(p.trigger)}, ${p.action} ${p.target}. ${p.rider}`,
    parts: { trigger: p.trigger, action: p.action, target: p.target, rider: p.rider },
  }),

  (p) => ({
    text: `${cap(p.trigger)}, ${p.action} — ${p.specific}. ${p.rider}`,
    parts: { trigger: p.trigger, action: p.action, specific: p.specific, rider: p.rider },
  }),

  (p) => ({
    text: `${cap(p.trigger)}, ${p.action}, ${p.specific}. ${p.rider}`,
    parts: { trigger: p.trigger, action: p.action, specific: p.specific, rider: p.rider },
  }),

  (p) => ({
    text: `${cap(p.trigger)}, find ${p.target} and ${p.action}. ${p.rider}`,
    parts: { trigger: p.trigger, action: p.action, target: p.target, rider: p.rider },
  }),

  (p) => ({
    text: `${cap(p.trigger)}. ${cap(p.action)} ${p.target}, ${p.specific}. ${p.rider}`,
    parts: { trigger: p.trigger, action: p.action, target: p.target, specific: p.specific, rider: p.rider },
  }),

  (p) => ({
    text: `${cap(p.trigger)}, ${p.action}. Then approach ${p.target}. ${p.rider}`,
    parts: { trigger: p.trigger, action: p.action, target: p.target, rider: p.rider },
  }),

  (p) => ({
    text: `${cap(p.trigger)}, ${p.action} — ${p.specific} — toward ${p.target}. ${p.rider}`,
    parts: { trigger: p.trigger, action: p.action, specific: p.specific, target: p.target, rider: p.rider },
  }),

  (p) => ({
    text: `${cap(p.trigger)}, ${p.action} ${p.target}.`,
    parts: { trigger: p.trigger, action: p.action, target: p.target },
  }),

];

// ============================================================
//  MAIN GENERATOR
// ============================================================

function generatePrescript(options = {}) {
  const {
    includeRider    = chance(0.70),
    includeSpecific = chance(0.60),
    includeTarget   = chance(0.80),
    forceTemplate   = null,
  } = options;

  const parts = {
    trigger:  pick(WORDBANK.triggers),
    action:   pick(WORDBANK.actions),
    target:   includeTarget   ? pick(WORDBANK.targets)   : null,
    rider:    includeRider    ? pick(WORDBANK.riders)    : "",
    specific: includeSpecific ? pick(WORDBANK.specifics) : null,
  };

  const p = {
    ...parts,
    target:   parts.target   ?? pick(WORDBANK.targets),
    rider:    parts.rider    || pick(WORDBANK.riders),
    specific: parts.specific ?? pick(WORDBANK.specifics),
  };

  const template = forceTemplate !== null
    ? TEMPLATES[forceTemplate]
    : pick(TEMPLATES);

  const result = template(p);

  return {
    text: result.text,
    parts: result.parts,
  };
}

function generateBatch(count = 5, options = {}) {
  return Array.from({ length: count }, () => generatePrescript(options));
}

export { generatePrescript, generateBatch, WORDBANK, TEMPLATES };