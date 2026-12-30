// ---------------------------------------------------------------------------
// QUICK SETTINGS
// ---------------------------------------------------------------------------
// Change this to true to show the Download CV button in the homepage hero.
// Change it back to false whenever you want to hide the CV button.
// mansory grid
const SHOW_CV_ON_HOMEPAGE = true;

// All images, GIFs, and the CV live inside this folder.
const A = "assets/";

// ---------------------------------------------------------------------------
// HOMEPAGE HERO CONTENT — EDIT THE TEXT, BUTTONS, AND STATS HERE
// ---------------------------------------------------------------------------
// These are the two main homepage button labels.
const HOME_HERO_BUTTONS = {
  work: "View Work",
  contact: "Get in Touch",
};

const HOME_HERO_STATS = [
  ["3+", "Years"],
  ["10+", "Clients"],
  ["TOP 1%", "Game Jam"],
  ["4", "Disciplines"],
];

// ---------------------------------------------------------------------------
// HOMEPAGE 3D PARTICLE EFFECT — CHANGE THE EFFECT HERE
// ---------------------------------------------------------------------------
// X = pointer movement from left to right.
// Y = pointer movement from top to bottom.
// Z = pointer movement speed, which pushes the particle camera in or out.
const HERO_3D_EFFECT = {
  desktopParticles: 66,
  mobileParticles: 34,
  perspective: 620,
  nearestZ: 180,
  farthestZ: 1050,
  depthSpeed: 0.7,
  mouseTiltX: 120,
  mouseTiltY: 78,
  mouseDepthStrength: 135,
  connectionDistance: 118,
};

// Homepage project cards. Edit this list to change their text or order.
// "branding" opens the category page; "eco" and "elie" are its case studies.
const projects = [
  {
    id: "cat",
    title: "Cat Catcher",
    tag: "Game UI · 2026",
    badge: "TOP 1% / ~2,000 entries",
    description:
      "Sole UX/UI designer and game artist for a competitive game jam. Concept, art direction, HUD, animation, menus, and interface states—shipped in 7 days.",
    accent: "#a855f7",
    image: "cat-catcher/logo.png",
  },
  {
    id: "slime",
    title: "Slime Rancher Mobile",
    tag: "Mobile UX/UI · 2025–2026",
    description:
      "Full UX/UI for a fan companion app — user research, competitive analysis, accessibility-compliant high-fidelity Figma prototype across 20+ screens.",
    accent: "#ec4899",
    image: "slime-rancher/slime-rancher-intro.png",
  },
  {
    id: "motion",
    title: "Motion Experiments",
    tag: "Motion Graphics · 2026",
    description:
      "After Effects studies exploring morphing forms, colour rhythm, and manual easing as expressive tools. Six seamless animated loops.",
    accent: "#d946ef",
    image: "motion/5.gif",
  },
  {
    id: "moonlake",
    title: "Moonlake AI",
    tag: "UX Research · 2025–2026",
    description:
      "Early-stage UX evaluation for an AI-powered Godot game engine. Identified friction in asset generation workflows and onboarding.",
    accent: "#00c8ff",
    image: "moonlake/moonlake.png",
  },
  {
    id: "dodo",
    title: "Dodo",
    tag: "Mobile App · 2025",
    description:
      "Personalized routine app spanning Study, Break, Medication, and Gym. Custom pixel-art illustrations, logo design, UX/UI, and front-end prototype.",
    accent: "#5c9e6b",
    image: "dodo/dodo1.png",
  },
  {
    id: "robuddy",
    title: "RoBuddy",
    tag: "Mobile UX/UI · NFC · Gamification",
    description:
      "A playful focus companion that links a mobile web app to custom 3D-printed NFC tags, timed tasks, restorative breaks, and buddy rewards.",
    accent: "#7656e8",
    image: "robuddy/robuddy-mockup2.png",
  },
  {
    id: "editorial",
    title: "Editorial Design",
    tag: "Book Design · Typography · Visual Storytelling",
    description:
      "Two independently conceived and glue-bound books: a wordless story built from Rijksmuseum artworks, and a typographic songbook shaped by 101 Adult Standards tracks.",
    accent: "#ef6848",
    image: "editorial/books/Magazine_Mockup_2.png",
  },
  {
    id: "polar",
    title: "Polar Flux",
    tag: "Game UI · Illustration · 2025",
    badge: "GitHub GameOff 2025",
    description:
      "Sole designer and illustrator on a global GitHub Game Jam. Full HUD, ability icons, character art, health bars, and menus — shipped in 9 days.",
    accent: "#ef4444",
    image: "polar-flux/polar-flux.png",
  },
  {
    id: "branding",
    title: "Branding & Copywriting",
    tag: "Brand Identity · Visual Systems",
    description:
      "Identity systems, campaign graphics, and copy across food, pet retail, property, and digital services — with full case studies for each.",
    accent: "#b7794f",
    image: "eco-brew/eco-brew-01.png",
  },
];

const caseStudies = {
  cat: {
    title: "Cat Catcher",
    label: "TOP 1% / ~2,000 entries · Game Jam 2026",
    subtitle: "UX UI Design · Game Art · Shipped in 7 days",
    accent: "#a855f7",
    gradient: "linear-gradient(135deg,#7c3aed,#d946ef)",
    hero: "cat-catcher/logo.png",
    showHeroTitle: false,
    layout: "cat",
    meta: [
      ["Role", "UX UI Designer · Game Artist"],
      ["Platform", "Web · Game Jam"],
      ["Duration", "7 days · 2026"],
      ["Contribution", "100% visual assets"],
    ],
    overviewTitle: "TOP 1% in 7 days — sole designer",
    overview:
      "A competitive game jam entry where I owned 100% of the visual production: concept, art direction, character and environment art, full HUD architecture, animation, menus, pause screen, game-over screen, and in-game credits — all shipped within 7 days.",
    overviewImage: "cat-catcher/logo.png",
    action: ["Play on itch.io", "https://ux-bymaryam.itch.io/cat-catcher"],
    galleryTitle: "Screenshot Gallery",
    gallery: [
      ["cat-catcher/1-1.png", "Town Level"],
      ["cat-catcher/2.png", "Cave Level"],
      ["cat-catcher/3.png", "Game Start"],
      ["cat-catcher/4-1.png", "Pause Menu"],
      ["cat-catcher/5-1.png", "Game Over"],
      ["cat-catcher/6-1.png", "Credits"],
    ],
    stats: [
      ["TOP 1%", "~2,000 international entries"],
      ["7 days", "Shipped within jam window"],
      ["100%", "Visual assets by Maryam"],
      ["6 screens", "Title · HUD · Pause · Game Over · Credits"],
    ],
    sections: [
      ["Overview", "Cat Catcher was a competitive game jam project where I was the sole UX/UI designer and game artist. I owned the visual direction and interface from concept through delivery. The project shipped in 7 days and ranked in the top 1% of approximately 2,000 entries."],
      ["Challenge", "The seven-day deadline left no time for an existing design system. I needed to establish a cohesive visual language while designing the game's core screens and feedback states."],
      ["Process", "I set a warm storybook palette and bold rounded typography, then mapped the HUD, health and score displays, and menu states around the gameplay priorities."],
      ["Deliverables", "I created the title screen, two level environments, character and enemy animation frames, HUD, pause menu, game-over screen, and credits."],
      ["Outcome", "The game shipped within the jam window and ranked in the top 1% of approximately 2,000 entries. I delivered the full visual system as the sole designer and artist."],
    ],
  },
  slime: {
    title: "Slime Rancher Mobile App",
    label: "Mobile UX/UI · 2025–2026",
    subtitle: "Research · Product Design · Accessible UI",
    accent: "#ec4899",
    gradient: "linear-gradient(135deg,#db2777,#d946ef)",
    hero: "slime-rancher/slime-rancher-intro.png",
    layout: "slime",
    meta: [
      ["Role", "UX/UI Designer · Researcher"],
      ["Platform", "iOS · Android"],
      ["Duration", "2025–2026"],
      ["Contribution", "End-to-end UX/UI"],
    ],
    overviewTitle: "Bringing Slime Rancher to mobile",
    overview:
      "A full UX/UI project for a fan companion app — from user research and competitive analysis to a WCAG-compliant high-fidelity Figma prototype across 20+ screens.",
    overviewImage: "slime-rancher/1.png",
    action: ["View Prototype", "https://www.figma.com/proto/8wNVJ3q92zWWl5Bwjiq4zU/Dodo%7CSlime-email%7CCalendar?node-id=2018-747"],
    galleryTitle: "Screen Details",
    gallery: [
      ["slime-rancher/2.gif", "iPhone Mockups"],
      ["slime-rancher/3.gif", "Mobile Showreel"],
      ["slime-rancher/4.png", "Welcome Screen"],
      ["slime-rancher/5-2.png", "Authentication Flow"],
      ["slime-rancher/6.png", "Onboarding"],
    ],
    sections: [
      ["Overview", "Slime Rancher has millions of players worldwide, yet no official mobile companion app. This project creates a complete mobile experience faithful to the game's playful identity."],
      ["Challenge", "Existing fan tools felt outdated and inconsistent. The design needed to support key companion tasks while keeping the playful game identity and accessibility in view."],
      ["Research", "Competitive review and persona-led task mapping covered onboarding, slime collection, events, and progress tracking. Discoverability and clear feedback informed the screen hierarchy."],
      ["Design", "Low-fidelity wireframes evolved into a high-fidelity prototype using rounded components, expressive typography, accessible contrast, and appropriate touch targets."],
      ["Outcome", "The 20+ screen interactive prototype connects onboarding, authentication, personalization, and collection features in a single companion experience."],
    ],
  },
  robuddy: {
    title: "RoBuddy",
    label: "Mobile UX/UI · NFC · Interactive Prototype",
    subtitle: "A focus app launched with a tap or scan",
    accent: "#7656e8",
    gradient: "linear-gradient(135deg,#7656e8,#f28ba8)",
    hero: "robuddy/robuddy-mockup.png",
    layout: "robuddy",
    caseClass: "case-robuddy",
    flowDiagram: "robuddy",
    meta: [
      ["Role", "UX/UI · Graphic · Front-End"],
      ["Platform", "Mobile-first web app"],
      ["Build", "HTML · CSS · JavaScript"],
      ["Interaction", "QR · NFC · 3D printing"],
    ],
    overviewTitle: "A playful way to begin a focus session",
    overview:
      "RoBuddy is a mobile focus app that opens when someone scans a QR code or taps a custom NFC tag. The buddy assigns a task, the user chooses a focus time, and a photo shows whether the task is complete. Short sound-based breaks and character rewards make the routine feel playful.",
    overviewImage: "robuddy/robuddy-mockup2.png",
    action: ["Try the RoBuddy prototype", "https://maryamseyidova.github.io/roBuddy/"],
    galleryTitle: "Project Gallery",
    galleryGroups: [
      { title: "Product Mockups", className: "mockups", items: [
        ["robuddy/robuddy-mockup.png", "RoBuddy App · Focus Task Mockup"],
        ["robuddy/robuddy-mockup2.png", "RoBuddy App · Phone Mockup"],
        ["robuddy/robuddy-mockup3.png", "RoBuddy App · Focus Session Mockup"],
      ]},
      { title: "App Screens", className: "screens", items: [
        ["robuddy/robuddy-task-start.jpg", "Home · Choose a Focus Duration"],
        ["robuddy/robuddy-task-pause.jpg", "Focus Session · Paused Timer State"],
        ["robuddy/robuddy-task-progress.jpg", "Focus Session · Task Progress"],
        ["robuddy/robuddy-shop.jpg", "Buddy Shop · Customization Rewards"],
      ]},
      { title: "Break Zone", className: "break-zone", items: [
        ["robuddy/robuddy-break-zone-desktop.png", "Break Zone · Desktop Experience"],
        ["robuddy/robuddy-break-zone-mobile.png", "Break Zone · Mobile Experience"],
      ]},
      { title: "Buddy Reactions", className: "character", items: [
        ["robuddy/robuddy-happy.png", "RoBuddy · Encouraging Expression"],
        ["robuddy/robuddy-bite.png", "RoBuddy · Playful Bite Expression"],
      ]},
      { title: "Process", className: "process", items: [
        ["robuddy/robuddy-sketch.jpg", "Early RoBuddy Flow Sketch"],
        ["robuddy/robuddy-nfc-blender.png", "NFC Tag · Blender Model"],
      ]},
      { title: "NFC Tags & Print", className: "tags", items: [
        ["robuddy/robuddy-nfc-logo.jpeg", "RoBuddy · NFC Tag Logo and Printed Tags"],
        ["robuddy/robuddy-nfc-stickers.jpg", "NFC Tags · Printed Character Stickers"],
        ["robuddy/robuddy-nfc-tags.jpg", "NFC Tags · 3D-Printed Objects"],
        ["robuddy/robuddy-nfc-print.jpg", "NFC Tag · Print Test"],
        ["robuddy/robuddy-nfc-closeup.jpg", "NFC Tag · Material Close-Up"],
        ["robuddy/robuddy-qr-tag.jpg", "RoBuddy · QR Entry Point"],
      ]},
    ],
    stats: [
      ["3", "Focus tasks per day"],
      ["QR + NFC", "Physical-to-digital entry"],
      ["HTML / CSS / JS", "Published web prototype"],
      ["3D printed", "Custom tag prototypes"],
    ],
    sections: [
      ["Concept", "RoBuddy makes it easier to start by suggesting one task at a time. The user chooses how long to focus, while the buddy adds encouragement and a little playful pressure."],
      ["Focus & Proof", "The user enters through QR or NFC, chooses a session length, and works through one of up to three buddy assigned daily tasks. At the end, they submit a photo showing the completed task. If the photo does not show the task clearly or no proof is submitted RoBuddy assigns a penalty task before the user can continue."],
      ["Break Zone", "After a completed task, the user moves to a short break with a playful sound instrument. Touching or dragging across interactive spots creates tones for a sensory reset before returning to the next task. It is designed as a calming interaction; any claim about changing brain waves would need separate evidence and testing."],
      ["Rewards & Character", "Completed tasks earn points for food, pats, shells, hats, and costumes. RoBuddy’s happy, focused, or mock-angry expressions make progress easy to read and give the character more personality."],
      ["NFC tags and the app", "I modeled the tags in Blender, prepared them for 3D printing, and fitted each printed tag with an NFC chip. Scanning the QR code or tapping a tag opens the web app."],
      ["Keeping the pressure fair", "RoBuddy pairs buddy-assigned tasks with playful, insistent reactions, while the user controls the timer and can pause or leave. The penalty task is part of the concept: it follows a missing or unclear photo. The interface should state what counts as proof and let users retry a rejected photo. Photos should be handled with care, and the tone should be tested to make sure it encourages focus without feeling harsh."],
    ],
  },
  "book-light": {
    title: "Book of Light",
    label: "Editorial Design · Image Narrative",
    subtitle: "A wordless story assembled from the Rijksmuseum archive",
    accent: "#c78954",
    gradient: "linear-gradient(135deg,#c78954,#e8d6b7)",
    hero: "editorial/books/black-intro.jpeg",
    heroFit: "contain",
    caseClass: "case-editorial-book case-book-light",
    layout: "editorial",
    meta: [["Role", "Editorial · Graphic Design"], ["Source", "Rijksmuseum collection"], ["Format", "Glue-bound book"]],
    overviewTitle: "I wanted light to tell the story without words",
    overview: "For this book, I explored how a sequence of paintings can carry a narrative on its own. I searched the Rijksmuseum archive for images connected by light, then arranged them to move from its first appearance through change and darkness, toward a final trace. With no explanatory text, the reader can make their own connections as the pages turn. I credited the artworks so each image leads back to its source. I chose a glue-bound format to hold the sequence as one continuous book.",
    overviewImage: "editorial/books/black-intro1.jpeg",
    artworkCredits: [
      ["Donker vertrek met lezende vrouw", "Johannes Christiaan Janson", "1778–1823"],
      ["Uitgedoofde kaars voor een open raam", "Vincent Laurensz. van der Vinne (II)", "1714"],
      ["Een hoofd in een lantaarn", "Odilon Redon", "1891"],
      ["Jonge sater met een fakkel", "Gerard de Lairesse", "1670–1680"],
      ["Fakkeloptocht door een stad", "Jacob Folkema", "1702–1767"],
      ["Jongeman met een toorts", "Lucas van Leyden", "1506–1510"],
      ["Ingang van een pyramide", "Leendert de Koningh", "1830"],
      ["Oude vrouw en jongen met kaarsen", "Paulus Pontius", "1616–1657"],
    ],
    galleryTitle: "Book and Image Sequence",
    gallery: [["editorial/books/black-intro.jpeg","Book of Light · Cover"],["editorial/books/black-intro1.jpeg","Opening spread"],["editorial/books/black1.jpeg","Light begins"],["editorial/books/black2.jpeg","Light gathers"],["editorial/books/black3.jpeg","Light shifts"],["editorial/books/black4.jpeg","Light fades"],["editorial/books/black5.jpeg","A memory remains"]],
    sections: [
      ["Starting with the archive", "I used the Rijksmuseum collection as both image source and starting point. I looked for artworks where light could create a visual connection, rather than relying on a written explanation."],
      ["Building a quiet sequence", "I arranged the images so the quality and presence of light change from page to page. The pacing leaves room to look, pause, and form a personal reading of the story."],
      ["Making the book", "I designed the pages as a continuous visual narrative and chose glue binding for the finished book. Each artwork is credited, connecting the sequence back to the Rijksmuseum archive."],
    ],
  },
  "adult-standards": {
    title: "A to Z · Adult Standards",
    label: "Editorial Design · Expressive Typography",
    subtitle: "101 songs, each interpreted as its own typographic cover",
    accent: "#7656a7",
    gradient: "linear-gradient(135deg,#7656a7,#e98575)",
    hero: "editorial/books/music-intro1.jpeg",
    heroFit: "contain",
    caseClass: "case-editorial-book case-adult-standards",
    layout: "editorial",
    meta: [["Role", "Editorial · Graphic Design"], ["Source", "Spotify 2000 dataset · Adult Standards"], ["Format", "Glue-bound book"]],
    overviewTitle: "I treated every song like a small world of its own",
    overview: "I used 101 Adult Standards songs from the Spotify 2000 dataset to make a book of individual typographic interpretations. Each page works like a music album cover: the lettering is the main image, arranged to connect with the song. I wanted the type to feel playful and expressive, with each letter acting almost like a character. Its scale, spacing, and movement change from song to song to suggest a mood or tell a small visual story. I brought the pages together as a glue-bound book so the individual designs also read as one collection.",
    overviewImage: "editorial/books/Magazine_Mockup_2.png",
    galleryTitle: "Song Pages and Book Mockups",
    gallery: [["editorial/books/music-intro1.jpeg","A to Z · Book cover"],["editorial/books/music-intro2.jpeg","A to Z · Cover detail"],["editorial/books/music1.jpeg","Song page · 01"],["editorial/books/music2.jpeg","Song page · 02"],["editorial/books/music3.jpeg","Song page · 03"],["editorial/books/music4.jpeg","Song page · 04"],["editorial/books/music5.jpeg","Song page · 05"],["editorial/books/music6.jpeg","Song page · 06"],["editorial/books/music7.jpeg","Song page · 07"],["editorial/books/Magazine_Mockup_3.png","Open book · Country Roads and Hello"],["editorial/books/Magazine_Mockup_5.png","Open book · Song pages"],["editorial/books/Magazine_Mockup_7.png","Data-led editorial spread"],["editorial/books/Magazine_Mockup_4.png","Turning page · Song spread"],["editorial/books/Magazine_Mockup_8.png","Open book · Song page"],["editorial/books/Apple_Watch_Ultra_Mockup_5.png","Cover adapted for Apple Watch"],["editorial/books/Apple_Watch_Ultra_Mockup_3.png","Cover detail on Apple Watch"],["editorial/books/Macbook_Air_M2_Mockup_1.png","Digital book mockup"]],
    sections: [
      ["Starting with the songs", "I built the project around 101 Adult Standards tracks from the Spotify 2000 dataset. I used the song and artist information as a prompt for making a distinct page for each track."],
      ["Letting letters act", "I wanted typography to do more than label a song. I played with letter scale, spacing, overlap, and position so the letters could feel like characters in a scene. Their arrangement responds to the music’s emotion, tension, and movement."],
      ["A cover for every track", "Each page works as an individual music cover, with its own typographic idea and visual rhythm. I then brought the pages together in one glue-bound book, balancing the personality of each song with a consistent editorial system."],
    ],
  },
  "experimental-posters": {
    title: "Experimental Posters",
    label: "Graphic Design · Typography · Poster Series",
    subtitle: "Type and image in playful, expressive compositions",
    accent: "#2868d8",
    gradient: "linear-gradient(135deg,#2868d8,#ed4b9b)",
    hero: "experimental-posters/design-r-1.png",
    heroFit: "contain",
    caseClass: "case-posters",
    meta: [
      ["Role", "Graphic Design · Typography"],
      ["Format", "Printed poster series"],
      ["Focus", "Composition · Type · Color"],
    ],
    overviewTitle: "A series of visual and typographic experiments",
    overview: "Experimental Posters brings together poster work exploring expressive type, image, color, and composition. The selection includes six Design R posters, three pages from A1 Punctuation Print, and page five from December A3 Calendar Poster.",
    overviewImage: "experimental-posters/a1-punctuation-01.png",
    galleryTitle: "Poster Series",
    galleryGroups: [
      { title: "Design R Posters", className: "design-r", items: [
        ["experimental-posters/design-r-1.png", "Coming Soon · Announcement Poster"],
        ["experimental-posters/design-r-2.png", "Species · Typographic Poster"],
        ["experimental-posters/design-r-3.png", "Species · Poster Variation"],
        ["experimental-posters/design-r-4.png", "Let’s Take Pictures · Poster"],
        ["experimental-posters/design-r-5.png", "Let’s Take Pictures · Color Variation"],
        ["experimental-posters/design-r-6.png", "Color Vision Deficiency · Poster"],
      ]},
      { title: "A1 Punctuation Print", className: "punctuation", items: [
        ["experimental-posters/a1-punctuation-01.png", "Play the Grid · Game Poster"],
        ["experimental-posters/a1-punctuation-02.png", "The Game of Holding · Poster"],
        ["experimental-posters/a1-punctuation-03.png", "December · Punctuation Calendar"],
      ]},
      { title: "December A3 Calendar Poster", className: "december", items: [
        ["experimental-posters/december-a3-page-05.png", "December A3 Poster · Page 5"],
      ]},
    ],
    sections: [
      ["Typography in motion", "These posters use scale, position, and contrast to give letterforms energy and a clear visual role. Type shifts between headline, image, and graphic element across the series."],
      ["Image, color, and composition", "Each poster combines its subject with a distinct composition and palette, from bright announcement graphics to restrained black and white typography. The gallery presents each work in full so its layout and details remain visible."],
    ],
  },
  polar: {
    title: "Polar Flux",
    label: "GitHub GameOff 2025 · Judged by Lee Reilly",
    subtitle: "Illustration · UI Design · UX Research · Shipped in 9 days",
    accent: "#ef4444",
    gradient: "linear-gradient(135deg,#dc2626,#f97316)",
    hero: "polar-flux/polar-flux.png",
    layout: "polar",
    meta: [
      ["Role", "Illustrator · UI Designer · UX Research"],
      ["Platform", "Web · GitHub GameOff"],
      ["Duration", "9 days · 2025"],
      ["Contribution", "100% UX/UI assets"],
    ],
    overviewTitle: "UX/UI lead on a global game jam",
    overview:
      "I led all UX/UI design — HUD architecture, ability icon system, health bar states, menus, UX flows and research — alongside a multidisciplinary team over 9 days.",
    overviewImage: "polar-flux/test-1.png",
    action: ["Play on itch.io", "https://samquist.itch.io/polar-flux"],
    galleryTitle: "HUD & UI System",
    gallery: [
      ["polar-flux/3-1.png", "Ability Icons & Portraits"],
      ["polar-flux/hud-polar-flux.png", "HUD in Context"],
      ["polar-flux/2-1.png", "Health Bar States"],
      ["polar-flux/1-2.png", "Research & Process"],
      ["polar-flux/game1.png", "Credits Open"],
      ["polar-flux/game2.png", "Menu Default"],
      ["polar-flux/game3.png", "Menu Light Variant"],
    ],
    stats: [
      ["9 days", "Shipped within jam window"],
      ["100%", "UX/UI design · UX flows · research"],
      ["3", "Ability icon sets"],
      ["5", "Health bar corruption states"],
    ],
    sections: [
      ["Overview", "Polar Flux is an action game created for GitHub Game Off 2025. I was the sole designer and illustrator responsible for character art, UI illustration, HUD, menus, and interactive states."],
      ["Problem", "A complete visual system for a 3D action game had to be designed and handed off in 9 days while engineering built the core mechanics."],
      ["Process", "Research into Hades informed a readable HUD. Hard edges, flat colours, and a red/teal palette established the visual language and corruption health states."],
      ["Design", "The UI kit included portraits, three ability icon sets, five corruption stages, timer displays, and complete menu button states."],
      ["Outcome", "Polar Flux shipped in the Game Off window with a cohesive identity and polished presence well above typical jam entries."],
    ],
  },
  dodo: {
    title: "Dodo",
    label: "Mobile App · 2025",
    subtitle: "Illustration · Logo · UI/UX · Front-End Development",
    accent: "#5c9e6b",
    gradient: "linear-gradient(135deg,#4a9e5c,#a3d977)",
    hero: "dodo/dodo1.png",
    showHeroTitle: false,
    meta: [
      ["Role", "Illustrator · Logo · UI/UX · Front-End"],
      ["Platform", "Mobile · iOS"],
      ["Year", "2025"],
      ["Contribution", "End-to-end design & build"],
    ],
    overviewTitle: '"Do" your four daily routines',
    overview:
      "Dodo integrates Study, Break, Medication and Gym into one warm, illustrated interface with pixel-art chibi characters designed from scratch and a working front-end prototype.",
    overviewImage: "dodo/dodo2.png",
    galleryTitle: "Screens",
    gallery: [
      ["dodo/dodo1.png", "Home Screen · Task Grid"],
      ["dodo/dodo2.png", "Task Scheduler · Design Process"],
    ],
    stats: [
      ["4", "Life domains — Study · Break · Meds · Gym"],
      ["5", "Illustration · Logo · UX · UI · Dev"],
      ["100%", "Research through coded prototype"],
    ],
    sections: [
      ["Overview", "Dodo is a personalized routine app spanning studying, breaks, medication, and exercise. I owned research, UX strategy, UI, illustration, logo, and front-end development."],
      ["Problem", "Existing productivity tools focus on one category or overwhelm users. Dodo integrates four habit types without visual or cognitive overload."],
      ["Research", "Habit formation research and competitive analysis revealed a gap for one playful tool combining health, study, rest, and fitness."],
      ["Design", "A 2×2 task grid gives each area a colour-coded card and unique pixel-art character, supported by a warm earthy visual system."],
      ["Outcome", "A complete shippable experience combines branded identity, an illustrated asset system, and a coded prototype."],
    ],
  },
  motion: {
    title: "Motion Experiments",
    label: "Motion Graphics · After Effects",
    subtitle: "",
    accent: "#d946ef",
    gradient: "linear-gradient(135deg,#a21caf,#f0abfc)",
    hero: "motion/1.gif",
    meta: [
      ["Medium", "After Effects · Motion Graphics"],
      ["Type", "Personal Experiments"],
      ["Year", "2025–2026"],
      ["Contribution", "100% — concept to render"],
    ],
    overviewTitle: "Shape, time, and colour as language",
    overview:
      "A collection of short After Effects studies in shape, timing, colour, and motion. Each animation develops an idea through hand-shaped keyframes, from bouncing forms to smooth morphs.",
    overviewImage: "motion/Morph.gif",
    galleryTitle: "Experiments",
    galleryClass: "motion-gallery",
    gallery: [
      ["motion/1.gif", "Study 01 · Form"],
      ["motion/2-1.gif", "Study 02 · Form & Space"],
      ["motion/3-1.gif", "Study 03 · Bounce & Timing"],
      ["motion/4.gif", "Study 04 · Rhythm"],
      ["motion/5.gif", "Study 05 · Energy"],
      ["motion/Morph.gif", "Morph Study"],
      ["motion/motion-open-day.mp4", "Open Day - Motion Graphics Animation & Sound"],
      ["motion/motion-procreate.mov", "GDA - Motion Graphic Study"],
      ["motion/ball-motion.mov", "Interactive Balls"],
      ["motion/frankelab-maryam.mp4", "FrankenLab · Motion Design at FOCUS"],
    ],
    sections: [
      ["Shape and timing", "These studies use simple forms to test how speed, pauses, and easing change the feeling of a movement."],
      ["How I worked", "I built each animation by adjusting the keyframes and timing by hand, then refined the colour and transitions until the loop felt clear."],
      ["Morphs and loops", "The morph studies reshape paths over time so one form can dissolve into another and return as a seamless loop."],
      ["Colour and rhythm", "Colour shifts mark changes in the motion and give each study its own visual rhythm."],
      ["What I learned", "Working frame by frame helped me make movement feel more intentional, a skill I can bring to interface feedback and transitions."],
    ],
  },
  // -----------------------------------------------------------------------
  // ECO BREW CASE STUDY — EDIT ECO BREW TEXT AND IMAGE ORDER HERE
  // -----------------------------------------------------------------------
  axe: {
    title: "Axe Digital Group",
    label: "Internship · Campaign Design",
    subtitle: "",
    accent: "#245ee8",
    gradient: "linear-gradient(125deg,#245ee8,#e64b57)",
    hero: "axe/axe-digital-banner.png",
    heroFit: "contain",
    showHeroTitle: false,
    layout: "branding",
    galleryClass: "creative-gallery",
    meta: [
      ["Role", "Graphic Design Intern"],
      ["Focus", "Campaign and social creative"],
      ["Sectors", "Property · Food · Beauty · Digital"],
      ["Scope", "Visuals · Layout · Promotional copy"],
    ],
    overviewTitle: "Campaign design across a varied client mix",
    overview:
      "A selection of campaign graphics created during my internship at Axe Digital Group. The work spans property listings, agency services, automotive, beauty, food, and home promotions. Each piece brings the main message, imagery, offer details, and response point into a clear social-first composition.",
    overviewImage: "axe/axe-houses-en.png",
    galleryTitle: "Campaign Gallery",
    gallery: [
      ["axe/axe-houses-en.png", "Property Campaign · English"],
      ["axe/axe-houses-lv.png", "Property Campaign · Latvian"],
      ["axe/axe-vr-campaign.jpg", "Virtual Reality Services"],
      ["axe/axe-campaign-lime-01.jpg", "Digital Services · Visual 01"],
      ["axe/axe-campaign-lime-02.jpg", "Digital Services · Visual 02"],
      ["axe/axe-campaign-sales.jpg", "Sales Campaign"],
      ["axe/axe-campaign-vehicle.png", "Automotive Promotion"],
      ["axe/axe-campaign-ppc.jpg", "PPC Services"],
      ["axe/axe-campaign-beauty.jpg", "Beauty Promotion"],
      ["axe/axe-campaign-home.jpg", "Home Promotion"],
      ["axe/axe-campaign-sushi.jpg", "Restaurant Promotion"],
      ["axe/axe-campaign-interior.jpg", "Marketing Services · Interior Campaign"],
    ],
    sections: [
      ["Context", "During my internship at Axe Digital Group, I contributed campaign graphics for a varied client mix. The supplied work includes property, food, beauty, automotive, home, and digital-marketing promotions."],
      ["Message Hierarchy", "Each graphic gives the headline a strong first read, then supports it with relevant imagery, service or offer details, and a clear contact or call-to-action area."],
      ["Visual Direction", "The gallery moves between distinct palettes and image styles to suit each subject, while keeping the promotional structure easy to scan across social formats."],
      ["Copy in the Creative", "Headlines and short supporting lines carry the main promise. I paired concise promotional language with visible service lists, pricing, or contact details where each design called for them."],
      ["Reflection", "This work strengthened my ability to move between client contexts, balance copy with imagery, and produce campaign-ready layouts during an agency internship."],
    ],
  },
  gulnar: {
    title: "GulNar Delights",
    flowDiagram: "gulnar",
    label: "Brand Identity · Logo Design",
    subtitle: "",
    accent: "#ee4a25",
    gradient: "linear-gradient(125deg,#ee4a25,#f59b58)",
    hero: "gulnar/gulnar-delights.png",
    heroFit: "contain",
    showHeroTitle: false,
    layout: "branding",
    galleryClass: "creative-gallery",
    meta: [
      ["Role", "Graphic Designer · Copywriter"],
      ["Focus", "Brand refresh · Social content"],
      ["Scope", "Logo · Profile · Posts · Copy"],
      ["Channels", "Instagram · NL · BE · DE"],
    ],
    overviewTitle: "From character logo to a clearer food brand",
    overview:
      "I refreshed GulNar Delights by simplifying its original chef-character logo into a more compact pomegranate-led wordmark. I then carried the updated identity through the Instagram profile, recurring food photography and campaign designs, with supporting bio, captions, descriptions, and comment copy.",
    overviewImage: "gulnar/gulnar-before-after.png",
    galleryTitle: "Identity, Profile & Content Gallery",
    galleryClass: "gulnar-gallery",
    gallery: [
      ["gulnar/gulnar-before-after.png", "GulNar Delights · Logo Before and After"],
      ["gulnar/gulnar-instagram-profile-after.png", "GulNar Delights · Instagram Profile After the Refresh"],
      ["gulnar/gulnar-brand-applications.png", "GulNar Delights · Social Posts and Brand Applications"],
    ],
    stats: [
      ["≈80%", "Reported follower growth"],
      ["Research-led", "Content workflow"],
      ["Stories · Posts · Reels", "Publishing formats"],
    ],
    sections: [
      ["Before & After", "The earlier logo used a detailed chef character and multiple decorative elements. I simplified the identity around a pomegranate symbol and a more legible GulNar Delights wordmark, making the mark easier to recognize at profile size and across food promotions."],
      ["Profile & Brand Consistency", "The refreshed mark became the anchor for the Instagram profile and a broader set of branded posts. The supplied applications show the logo adapted across promotional graphics, packaging mockups, and a storefront poster."],
      ["Content Workflow", "I used user research to shape a consistent publishing workflow, including post timing and a repeatable content structure. The plan covered regular food photography and branded content across stories, posts, and reels."],
      ["Copy & Engagement", "I refined profile messaging and wrote post captions, descriptions, and audience-facing messages to encourage interaction. The profile makes the cuisine, delivery locations across the Netherlands, Belgium, and Germany, and ordering route clear."],
      ["Reach", "Following the refreshed logo and consistent, research-led content workflow, the account grew its followers by 80%. The work combined considered timing, structured publishing, and messages designed to engage the audience."],
      ["Outcome", "A simpler, more recognizable logo and a steady social content system gave GulNar Delights a clearer presence across its profile, stories, posts, and reels."],
    ],
  },
  pluto: {
    title: "Pluto Zoo Market",
    label: "Social Campaign · Pet Retail",
    subtitle: "",
    accent: "#42aeb5",
    gradient: "linear-gradient(125deg,#248f9b,#ed865f)",
    hero: "pluto-zoo-market/pluto-zoo-market.jpg",
    heroFit: "contain",
    showHeroTitle: false,
    layout: "branding",
    galleryClass: "creative-gallery",
    meta: [
      ["Role", "Graphic Designer · Copy"],
      ["Channel", "Social Media"],
      ["Focus", "Pet Food Promotion"],
      ["Deliverable", "Campaign Graphic"],
    ],
    overviewTitle: "A friendly, product-led pet food promotion",
    overview:
      "A social promotional graphic for Pluto Zoo Market. It brings together pet-food imagery, a dog portrait, a quality badge, a short food-selection message, and direct contact details in one friendly composition.",
    overviewImage: "pluto-zoo-market/pluto-zoo-market.jpg",
    galleryTitle: "Campaign Gallery",
    gallery: [["pluto-zoo-market/pluto-zoo-market.jpg", "Pluto Zoo Market · Pet Food Promotion"]],
    sections: [
      ["Objective", "The graphic introduces the market and makes its pet-food offer immediately recognizable in a social feed."],
      ["Visual Hierarchy", "The headline leads, followed by the pet and food imagery. The quality badge adds a secondary point of attention, while the contact action and phone number sit at the bottom of the layout."],
      ["Tone and Color", "Warm cream, turquoise, and coral make the composition feel approachable. Rounded lettering and the dog portrait support a friendly pet-care tone."],
      ["Copywriting", "The short headline and supporting line focus on food choice. The contact details provide a direct next step without adding more copy to the visual."],
      ["Outcome", "One promotional graphic combines brand recognition, product context, a quality cue, and contact information in a single social-ready layout."],
    ],
  },
  eco: {
    title: "Eco Brew",
    label: "Brand Identity · Packaging · Copywriting",
    subtitle: "Sustainable coffee identity built for everyday ritual",
    accent: "#78a66a",
    gradient: "linear-gradient(135deg,#315b2c,#9bc487)",
    hero: "eco-brew/eco-brew-05.png",
    layout: "branding",
    meta: [
      ["Role", "Brand Designer · Copywriter"],
      ["Industry", "Coffee · Sustainable Retail"],
      ["Scope", "Identity · Packaging · Voice"],
      ["Contribution", "End-to-end brand system"],
    ],
    overviewTitle: "A grounded identity for a lower-impact coffee ritual",
    overview:
      "Eco Brew is a coffee identity shaped around circularity, warmth, and everyday accessibility. The system pairs a circular bean mark with earthy brown and botanical green, extending from takeaway cups to coasters and campaign-ready packaging mockups.",
    overviewImage: "eco-brew/eco-brew-01.png",
    galleryTitle: "Brand Applications",
    gallery: [
      ["eco-brew/eco-brew-02.png", "Primary Cup Application"],
      ["eco-brew/eco-brew-03.png", "Cup & Lid System"],
      ["eco-brew/eco-brew-04.png", "Coaster Pattern"],
      ["eco-brew/eco-brew-05.png", "Packaging Family"],
    ],
    stats: [
      ["01", "Circular brand mark"],
      ["02", "Core packaging colours"],
      ["05", "Presentation mockups"],
    ],
    sections: [
      ["Context", "Eco Brew needed an identity that could communicate sustainability without relying on familiar leaf icons or overly clinical eco language. The brand had to feel warm, practical, and immediately connected to coffee."],
      ["Positioning", "The concept frames sustainability as an everyday ritual rather than a sacrifice. Copy and visual direction focus on repetition, refilling, and the comfort of a familiar cup."],
      ["Identity", "A coffee bean sits inside a circular system that suggests reuse and continuous motion. Condensed lettering gives the mark a confident retail presence while the 1998 detail adds an established, neighbourhood feel."],
      ["Applications", "Brown and green cup variants, lids, and coasters demonstrate a flexible identity across disposable and reusable touchpoints. The restrained palette keeps production realistic and recognizable."],
      ["Outcome", "The final system balances an approachable coffee-shop personality with clear sustainability cues and enough flexibility for packaging, environmental graphics, and campaign copy."],
    ],
  },
  // -----------------------------------------------------------------------
  // ELIE ELIE CASE STUDY — EDIT ELIE ELIE TEXT AND IMAGE ORDER HERE
  // -----------------------------------------------------------------------
  elie: {
    title: "Elie Elie",
    label: "Brand Identity · Photography · Copywriting",
    subtitle: "A reflective identity for a photography studio",
    accent: "#7fa9b8",
    gradient: "linear-gradient(135deg,#315f73,#a8c4c9)",
    hero: "elie/elie-elie-01.png",
    layout: "branding",
    meta: [
      ["Role", "Brand Designer · Copywriter"],
      ["Industry", "Photography · Creative Services"],
      ["Scope", "Identity · Print · Signage"],
      ["Contribution", "End-to-end brand direction"],
    ],
    overviewTitle: "A wordmark built around reflection and framing",
    overview:
      "Elie Elie is a photography identity centered on mirrored typography, a subtle crescent lens detail, and quiet editorial composition. The system was designed to feel refined enough for portrait work while remaining memorable across signage and gift cards.",
    overviewImage: "elie/elie-elie-02.png",
    galleryTitle: "Identity Applications",
    galleryClass: "creative-gallery",
    gallery: [
      ["elie/elie-elie-03.png", "Gift Card — Styled Setting"],
      ["elie/elie-elie-04.png", "Exterior Studio Sign"],
      ["elie/elie-elie-05.png", "Printed Brand Card"],
      ["elie/elie-elie-01.png", "Primary Signage System"],
      ["elie/elie-3pic-animation.mp4", "Elie Elie · Three-Image Animation"],
    ],
    stats: [
      ["01", "Mirrored signature wordmark"],
      ["03", "Core brand applications"],
      ["360°", "Print and environmental identity"],
    ],
    sections: [
      ["Context", "A photography studio needs to communicate trust and creative distinction before a client ever steps in front of the camera. Elie Elie required an identity that felt personal, premium, and visually connected to image-making."],
      ["Concept", "Reflection became the central idea: photography reflects a subject while revealing a different perspective. The repeated name mirrors vertically, creating a distinctive composition that behaves like an image and its reflection."],
      ["Identity", "A fine-line wordmark, framing bracket, and crescent detail form the core mark. Soft blue, warm ivory, and charcoal create an understated editorial palette that lets photography remain central."],
      ["Copywriting", "The supporting language is intentionally warm and direct. Gift-card messaging turns a service into an experience, while short functional copy keeps contact and booking information easy to scan."],
      ["Outcome", "The system translates consistently across large-format signs, storefront applications, stationery, and gift cards while preserving the quiet, crafted tone of the studio."],
    ],
  },
  moonlake: {
    title: "Moonlake AI",
    label: "UX Research · Consultation · 2025–2026",
    subtitle: "UX evaluation with founder Siddharth Ahuja",
    accent: "#00c8ff",
    gradient: "linear-gradient(135deg,#0ea5e9,#67e8f9)",
    hero: "moonlake/moonlake.png",
    meta: [
      ["Role", "UX Researcher · Consultant"],
      ["Format", "Microsoft Teams · 1:1"],
      ["Year", "2025–2026"],
      ["With", "Siddharth Ahuja, Founder"],
    ],
    overviewTitle: "AI for indie game devs — a UX deep-dive",
    overview:
      "A structured UX review of an AI-assisted Godot tool, with targeted feedback on how it could better serve solo indie developers and game jam participants.",
    overviewImage: "moonlake/moonlake.png",
    galleryTitle: "UX Findings",
    findings: [
      ["Onboarding", "First-run friction is too high", "New users face an empty canvas with no scaffolding. A starter scene or generated first asset would lower perceived complexity."],
      ["Mental Model", "Prompting needs guardrails", "Task-specific suggested prompts would bridge the gap between AI capability and developer intent."],
      ["Workflow", "AI output lands outside the flow", "Generated assets should appear directly in the Godot Scene tree or FileSystem panel."],
      ["Value Clarity", "Solo developers are the key segment", "Jam participants need placeholder art, scripts, and geometry quickly; the positioning should speak directly to them."],
      ["Feedback Loop", "Users need a correction mechanism", "An inline correction field would help users refine output in context instead of starting over."],
    ],
    sections: [
      ["Context", "Moonlake AI integrates AI assistance into Godot. I joined the founder for a one-to-one evaluation and feedback session."],
      ["Research Approach", "The method combined first-impression walkthrough, competitive positioning, and persona-driven evaluation grounded in game jam experience."],
      ["Key Findings", "Friction appeared across onboarding, open-ended prompting, manual imports, diffuse positioning, and absent correction loops."],
      ["Recommendations", "Recommendations included immediate first-run value, scene-aware prompts, native integration, jam-speed positioning, and contextual corrections."],
      ["Reflection", "Combining UX methodology with hands-on game development context made the feedback more specific and actionable."],
    ],
  },
};

// ---------------------------------------------------------------------------
// COPYWRITING & WIREFRAME PLACEHOLDER CASE STUDIES
// ---------------------------------------------------------------------------
// HOW TO ADD AN IMAGE:
// 1. Put the image inside the relevant project folder in assets/.
// 2. Replace an empty string below with its path relative to assets/.
//    Example: hero: "copywriting/my-copywriting-cover.jpg"
// 3. Replace the placeholder text with your real project information.
//
// These projects already have working cards, routes, galleries, and complete
// case-study structures. Empty image values display a designed placeholder.
const editableCaseStudies = {
  "copywriting-01": {
    title: "Copywriting Project 01",
    label: "Copywriting · Brand Voice · Campaign",
    subtitle: "Replace this with a one-line description of the project",
    accent: "#c084fc",
    gradient: "linear-gradient(135deg,#7c3aed,#c084fc)",
    hero: "", // Add the hero image filename here.
    layout: "placeholder",
    meta: [
      ["Role", "Copywriter · Brand Strategist"],
      ["Client", "Add client or brand"],
      ["Scope", "Add deliverables"],
      ["Year", "Add year"],
    ],
    overviewTitle: "Add the project challenge or central idea",
    overview:
      "Replace this paragraph with a concise overview: what the client needed, what audience you wrote for, and what your contribution covered.",
    overviewImage: "", // Add the overview image filename here.
    galleryTitle: "Campaign & Copy Applications",
    gallery: [
      ["", "Add Campaign Image 01"],
      ["", "Add Campaign Image 02"],
      ["", "Add Campaign Image 03"],
      ["", "Add Campaign Image 04"],
    ],
    sections: [
      ["Context", "Describe the client, product, audience, and business context."],
      ["Challenge", "Explain the communication problem and what the copy needed to achieve."],
      ["Research", "Add audience insights, competitor findings, tone references, or keyword research."],
      ["Voice & Messaging", "Describe the tone of voice, message hierarchy, headlines, and supporting copy system."],
      ["Outcome", "Add the final deliverables, client response, results, or what you learned."],
    ],
  },
  "copywriting-02": {
    title: "Copywriting Project 02",
    label: "Copywriting · Content Design · Social",
    subtitle: "Replace this with the project's strongest one-line summary",
    accent: "#f472b6",
    gradient: "linear-gradient(135deg,#be185d,#f472b6)",
    hero: "", // Add the hero image filename here.
    layout: "placeholder",
    meta: [
      ["Role", "Copywriter · Content Designer"],
      ["Client", "Add client or brand"],
      ["Scope", "Add deliverables"],
      ["Year", "Add year"],
    ],
    overviewTitle: "Add the campaign or content objective",
    overview:
      "Replace this with a short overview of the content system, campaign, product launch, social series, email sequence, or other copywriting work.",
    overviewImage: "", // Add the overview image filename here.
    galleryTitle: "Copywriting Deliverables",
    gallery: [
      ["", "Add Deliverable 01"],
      ["", "Add Deliverable 02"],
      ["", "Add Deliverable 03"],
      ["", "Add Deliverable 04"],
    ],
    sections: [
      ["Brief", "Summarize the brief and the desired audience response."],
      ["Audience", "Describe the target audience, their needs, and the relevant insight."],
      ["Strategy", "Explain the core message, content structure, and channel strategy."],
      ["Execution", "Add examples of headlines, calls to action, long-form copy, or campaign variations."],
      ["Outcome", "Add measurable results, feedback, deliverables, or a reflection."],
    ],
  },
  "wireframe-01": {
    title: "Wireframe Project 01",
    label: "UX Architecture · User Flows · Wireframes",
    subtitle: "Replace this with the product and flow you designed",
    accent: "#818cf8",
    gradient: "linear-gradient(135deg,#4f46e5,#818cf8)",
    hero: "", // Add a wireframe overview image here.
    layout: "placeholder",
    meta: [
      ["Role", "UX Designer"],
      ["Platform", "Add web or mobile"],
      ["Scope", "Flows · IA · Wireframes"],
      ["Year", "Add year"],
    ],
    overviewTitle: "Add the main usability problem",
    overview:
      "Replace this with a concise description of the product, user problem, and the flow or information architecture explored through wireframes.",
    overviewImage: "", // Add a key flow or annotated wireframe here.
    galleryTitle: "Wireframes & User Flows",
    gallery: [
      ["", "Add User Flow"],
      ["", "Add Low-Fidelity Wireframes"],
      ["", "Add Annotated Screen"],
      ["", "Add Iteration or Final Flow"],
    ],
    sections: [
      ["Problem", "Describe the user problem, product constraint, and primary task."],
      ["Information Architecture", "Explain how content and features were grouped and prioritized."],
      ["User Flow", "Describe the primary path, decision points, edge cases, and navigation model."],
      ["Wireframes", "Explain important layout decisions and how the screens evolved through iteration."],
      ["Outcome", "Add testing observations, handoff details, next steps, or the final result."],
    ],
  },
  "wireframe-02": {
    title: "Wireframe Project 02",
    label: "Product UX · Interaction Design · Prototype",
    subtitle: "Replace this with a concise description of the experience",
    accent: "#38bdf8",
    gradient: "linear-gradient(135deg,#0369a1,#38bdf8)",
    hero: "", // Add a wireframe overview image here.
    layout: "placeholder",
    meta: [
      ["Role", "Product Designer"],
      ["Platform", "Add web or mobile"],
      ["Scope", "Research · Flows · Prototype"],
      ["Year", "Add year"],
    ],
    overviewTitle: "Add the workflow or interaction challenge",
    overview:
      "Replace this with an overview of the workflow, user need, and how the wireframes helped define the final product direction.",
    overviewImage: "", // Add a key flow or annotated wireframe here.
    galleryTitle: "UX Process",
    gallery: [
      ["", "Add Research or Flow"],
      ["", "Add Early Wireframes"],
      ["", "Add Revised Wireframes"],
      ["", "Add Prototype Screens"],
    ],
    sections: [
      ["Context", "Introduce the product, users, and project constraints."],
      ["Research", "Add the evidence or assumptions that informed the experience."],
      ["Flow Design", "Explain the journey, task model, and key interaction decisions."],
      ["Iteration", "Show what changed between versions and why."],
      ["Outcome", "Document the resulting prototype, validation, handoff, or next step."],
    ],
  },
};

// Experience timeline. The first value is the year shown in the left column.
const roles = [
  ["Now", "UX/UI Designer", "Freelance", "Full-time", "Jan 2024 – Present", "Remote", ["Led end-to-end UX/UI across 10+ international projects.", "Delivered 100% of visual assets for Cat Catcher — TOP 1% globally.", "Facilitated client feedback and distributed design reviews."]],
  ["2026", "UX Designer", "@SYNK", "Internship", "Jun – Aug 2026", "Remote", ["Led UX for an AI-powered product avatar.", "Translated complex AI requirements into cohesive product flows."]],
  ["2025", "UX Research & Product Feedback", "@MoonlakeAI", "Volunteer", "Dec 2025 – Jan 2026", "Remote", ["Evaluated AI asset generation, iteration, and onboarding.", "Identified friction affecting learnability and first-run use."]],
  ["2024", "Graphic & Product Designer", "Freelance", "Freelance", "Jan 2024 – May 2026", "Remote", ["Designed brand systems and performance campaigns.", "Created email, social, ad, and e-commerce assets."]],
  ["2023", "Graphic Designer", "@Axe Digital Group", "Internship", "Jun 2023 – Jan 2024", "Riga, Latvia", ["Built identities, campaigns, illustrations, and UI for real clients."]],
];

const skills = {
  "UX/UI": ["User Research", "Interaction Design", "Wireframing", "Prototyping", "User Flows", "Design Systems", "WCAG Accessibility", "Mobile-first"],
  Visual: ["Graphic Design", "Brand Identity", "Copywriting", "Game UI/HUD", "Social Visuals", "Email Design", "Performance Creatives", "Packaging"],
  Tools: ["Figma", "Illustrator", "Photoshop", "InDesign", "After Effects", "Premiere Pro", "Canva", "Affinity Designer"],
  "Dev & Workflow": ["HTML", "CSS", "JavaScript", "GitHub", "VS Code", "Jira", "Notion", "Agile/Scrum"],
};

const certs = [
  ["JS", "JSE Certified JavaScript", "OpenJS Foundation", "https://www.credly.com/badges/9fc485d4-9f72-412a-b6a5-71a199bef653/linked_in_profile"],
  ["GH", "GitHub Foundations", "Microsoft & GitHub", "https://learn.microsoft.com/en-us/users/maryamseyidova-8208/credentials/4ff42d964178f73"],
  ["IBM", "Enterprise Design Thinking", "IBM", "https://www.credly.com/badges/f0188eef-123e-43a8-bbfa-c962813d75b4/linked_in_profile"],
  ["IBM", "Artificial Intelligence Fundamentals", "IBM", "https://www.credly.com/users/maryam-seyidova"],
  ["PMI", "Predictive Project Management", "PMI", "https://www.credly.com/users/maryam-seyidova"],
  ["DC", "AI Fundamentals", "DataCamp", "https://www.datacamp.com/skill-verification/AIF0027543386116"],
  ["AZ", "Microsoft Azure AZ-900", "DataCamp & Microsoft", "https://www.datacamp.com/completed/statement-of-accomplishment/track/052750a2763ed52e1be347000795814716fb9552"],
  ["SQL", "SQL Associate", "DataCamp", "https://www.datacamp.com/certificate/SQA0018274359150"],
];

const app = document.querySelector("#app");
const header = document.querySelector("#site-header");
const menu = document.querySelector("#mobile-menu");
const menuToggle = document.querySelector("#menu-toggle");
let stopHeroEffect = () => {};

// Builds one reusable project card for the homepage grid.
function projectCard(project, featured = false) {
  const cover = project.image
    ? `<img src="${A + project.image}" alt="${project.title} project cover" loading="lazy">`
    : `<div class="asset-placeholder card-placeholder">
        <span class="placeholder-icon">＋</span>
        <strong>Add project cover</strong>
        <small>Place an image in assets/ and add its filename in script.js</small>
      </div>`;

  return `
    <article class="project-card ${featured ? "featured" : ""}" style="--accent:${project.accent}" data-project="${project.id}" tabindex="0">
      <div class="project-image">
        ${cover}
        ${project.badge ? `<span class="badge">${project.badge}</span>` : ""}
      </div>
      <div class="project-copy">
        <span class="tag">${project.tag}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <span class="view-link">View Case Study →</span>
      </div>
    </article>`;
}

function homePage() {
  const skillTickerItems = Object.values(skills).flat();
  const skillTicker = [...skillTickerItems, ...skillTickerItems]
    .map((skill) => `<a class="skill-ticker-item route-link" data-page="experience" href="#experience">${skill}<i aria-hidden="true"></i></a>`)
    .join("");

  return `
    <div class="page">
      <section class="hero">
        <!-- Interactive canvas stays behind the text and only appears on Home. -->
        <canvas class="hero-particles" id="hero-particles" aria-hidden="true"></canvas>
        <div class="hero-shapes" aria-hidden="true">
          <span class="hero-shape shape-star shape-star-mint"></span>
          <span class="hero-shape shape-star shape-star-coral"></span>
          <span class="hero-shape shape-burst"></span>
          <span class="hero-shape shape-blob"></span>
        </div>
        <div class="hero-mascots">
          <span class="hero-apple-trigger" tabindex="0" role="img" aria-label="Fun fact: apple trees start as seeds. Set a goal. Keep growing.">
            <img class="hero-apple" src="${A}shared/apple.png" alt="" />
            <span class="apple-fun-fact" aria-hidden="true"><strong>FUN FACT</strong>Apple trees start as seeds.<b>Set a goal. Keep growing.</b></span>
          </span>
          <img class="hero-apple hero-apple-secondary" src="${A}shared/apple.png" alt="" />
        </div>
        <p class="hero-intro">UX/UI & Graphic Designer creating digital products,<br class="desktop-only"> visual identities, and playful interfaces.</p>
        <h1 class="hero-name hero-name-primary">MARYAM</h1>
        <h1 class="hero-name surname">SEYIDOVA</h1>
        <div class="role-list" aria-label="Design disciplines">
          <span class="role-pill">UX/UI</span>
          <span class="role-pill">Graphic Design</span>
          <span class="role-pill">Branding</span>
          <span class="role-pill">Motion</span>
        </div>
        <div class="hero-kinetic" aria-label="Design, build, and ship">
          <span class="hero-kinetic-label">I</span>
          <span class="hero-kinetic-words" aria-hidden="true">
            <span>DESIGN</span>
            <span>BUILD</span>
            <span>SHIP</span>
          </span>
          <span class="hero-kinetic-label">WITH INTENTION</span>
        </div>
        <div class="hero-actions">
          <button class="button" id="view-work">${HOME_HERO_BUTTONS.work}</button>
          <a class="button button-outline" href="mailto:maryam.seyidova@gmail.com">${HOME_HERO_BUTTONS.contact}</a>
          ${
            SHOW_CV_ON_HOMEPAGE
              ? `<a class="button button-outline cv-button" href="${A}Maryam_Seyidova_CV.pdf" download>Download CV</a>`
              : ""
          }
        </div>
        <div class="stats-row hero-stats" aria-label="Career highlights">
          ${HOME_HERO_STATS.map(([value, label]) => `<div class="stat"><strong>${value}</strong><span>${label}</span></div>`).join("")}
        </div>
      </section>
      <section class="skill-ticker" aria-label="Skills and tools">
        <span class="skill-ticker-label">Skills & Tools</span>
        <div class="skill-ticker-window">
          <div class="skill-ticker-track">${skillTicker}</div>
        </div>
      </section>
      <section class="section container" id="work">
        <p class="eyebrow">Selected Work</p>
        <h2 class="section-title">Projects & <span class="gradient-text">Case Studies</span></h2>
        <div class="project-grid">
          ${projectCard(projects[0], true)}
          ${projects.slice(1).map((p) => projectCard(p)).join("")}
        </div>
      </section>
      <section class="section container">
        <div class="about-panel">
          <div>
            <p class="eyebrow">About</p>
            <h2>Designer who ships</h2>
            <p>UX/UI and graphic designer with 3+ years delivering brand identity, performance marketing creatives, AI product UX, game UI, and front-end development. I take projects from research and interaction design through visual systems, prototypes, and developer handoff.</p>
          </div>
          <div>
            ${["Game UI — TOP 1% out of ~2,000 entries at a global game jam", "Mobile-first — WCAG-compliant UX across 10+ international projects", "Brand systems — identity, email, social, and e-commerce", "AI-augmented — Midjourney, Firefly, Azure, GitHub certified"].map((x, i) => `<div class="about-point"><span>0${i + 1}</span>${x}</div>`).join("")}
          </div>
        </div>
      </section>
      <section class="section container">
        <p class="eyebrow">Disciplines</p>
        <div class="discipline-grid">
          ${[
            ["◈", "UX/UI Design", "User research · Wireframes · Prototyping · Design systems · WCAG"],
            ["◉", "Game UI", "HUD architecture · CTAs · Menus · Animation · Art direction"],
            ["◆", "Graphic Design", "Brand identity · Email · Social · E-commerce assets"],
            ["◐", "Motion", "After Effects · Premiere Pro · Generative workflows"],
          ].map(([icon, title, text]) => `<article class="discipline"><span class="icon">${icon}</span><h3>${title}</h3><p>${text}</p></article>`).join("")}
        </div>
      </section>
    </div>`;
}

// ---------------------------------------------------------------------------
// HOMEPAGE INTERACTIVE XYZ PARTICLE EFFECT
// ---------------------------------------------------------------------------
// This is a lightweight faux-3D scene made with the browser Canvas API.
// It uses real X, Y, and Z particle coordinates without Three.js or WebGL.
function startHeroParticles() {
  stopHeroEffect();

  const canvas = document.querySelector("#hero-particles");
  const hero = canvas?.closest(".hero");
  const context = canvas?.getContext("2d");
  if (!canvas || !hero || !context) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pointer = {
    x: -1000,
    y: -1000,
    normalizedX: 0,
    normalizedY: 0,
    lastX: 0,
    lastY: 0,
    lastTime: performance.now(),
    speed: 0,
    active: false,
  };
  const camera = { x: 0, y: 0, z: 0 };
  let particles = [];
  let frameId = 0;
  let width = 0;
  let height = 0;
  let pixelRatio = 1;

  // Each particle lives in 3D world space. Z controls its apparent depth.
  function createParticle() {
    return {
      x: (Math.random() - 0.5) * width * 2.1,
      y: (Math.random() - 0.5) * height * 2.1,
      z:
        HERO_3D_EFFECT.nearestZ +
        Math.random() * (HERO_3D_EFFECT.farthestZ - HERO_3D_EFFECT.nearestZ),
      vx: (Math.random() - 0.5) * 0.12,
      vy: (Math.random() - 0.5) * 0.12,
      baseSize: 1 + Math.random() * 1.8,
      hue: Math.random() > 0.72 ? 18 : 350,
    };
  }

  // Converts one XYZ particle into its 2D screen position.
  function projectParticle(particle) {
    const adjustedZ = Math.max(80, particle.z + camera.z);
    const scale = HERO_3D_EFFECT.perspective / adjustedZ;
    return {
      x: width / 2 + (particle.x - camera.x) * scale,
      y: height / 2 + (particle.y - camera.y) * scale,
      scale,
      depth: 1 - Math.min(1, adjustedZ / HERO_3D_EFFECT.farthestZ),
    };
  }

  function resizeCanvas() {
    const bounds = hero.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    // Fewer particles on small screens keeps the XYZ effect smooth.
    const particleCount =
      width < 600 ? HERO_3D_EFFECT.mobileParticles : HERO_3D_EFFECT.desktopParticles;
    particles = Array.from({ length: particleCount }, createParticle);
    if (reducedMotion) drawParticles(false);
  }

  function trackPointer(event) {
    const bounds = hero.getBoundingClientRect();
    const inside =
      event.clientX >= bounds.left &&
      event.clientX <= bounds.right &&
      event.clientY >= bounds.top &&
      event.clientY <= bounds.bottom;

    const now = performance.now();
    const localX = event.clientX - bounds.left;
    const localY = event.clientY - bounds.top;
    const elapsed = Math.max(16, now - pointer.lastTime);
    const travelled = Math.hypot(event.clientX - pointer.lastX, event.clientY - pointer.lastY);

    pointer.active = inside;
    pointer.x = inside ? localX : -1000;
    pointer.y = inside ? localY : -1000;
    pointer.normalizedX = inside ? localX / width - 0.5 : 0;
    pointer.normalizedY = inside ? localY / height - 0.5 : 0;

    // Pointer velocity becomes the Z input: fast movement briefly moves
    // the camera forward through the particle field.
    pointer.speed = inside ? Math.min(1, travelled / elapsed / 1.25) : 0;
    pointer.lastX = event.clientX;
    pointer.lastY = event.clientY;
    pointer.lastTime = now;
  }

  function drawParticles(animate = true) {
    context.clearRect(0, 0, width, height);

    if (animate) {
      // Smooth camera easing prevents abrupt movement.
      const targetX = pointer.normalizedX * HERO_3D_EFFECT.mouseTiltX;
      const targetY = pointer.normalizedY * HERO_3D_EFFECT.mouseTiltY;
      const targetZ = -pointer.speed * HERO_3D_EFFECT.mouseDepthStrength;
      camera.x += (targetX - camera.x) * 0.045;
      camera.y += (targetY - camera.y) * 0.045;
      camera.z += (targetZ - camera.z) * 0.07;
      pointer.speed *= 0.94;
    }

    const projectedParticles = particles.map(projectParticle);

    particles.forEach((particle, index) => {
      if (animate) {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.z -= HERO_3D_EFFECT.depthSpeed;

        // Recycle a particle at the back when it reaches the camera.
        if (particle.z < HERO_3D_EFFECT.nearestZ) {
          particle.z = HERO_3D_EFFECT.farthestZ;
          particle.x = (Math.random() - 0.5) * width * 2.1;
          particle.y = (Math.random() - 0.5) * height * 2.1;
        }
      }

      const projected = projectParticle(particle);
      projectedParticles[index] = projected;

      // Nearby particles connect only when they are also close on the Z axis.
      for (let otherIndex = index + 1; otherIndex < particles.length; otherIndex += 1) {
        const other = particles[otherIndex];
        const otherProjected = projectedParticles[otherIndex];
        const lineDistance = Math.hypot(
          projected.x - otherProjected.x,
          projected.y - otherProjected.y,
        );
        const depthDistance = Math.abs(particle.z - other.z);

        if (
          lineDistance < HERO_3D_EFFECT.connectionDistance &&
          depthDistance < 190
        ) {
          const lineAlpha =
            0.17 *
            (1 - lineDistance / HERO_3D_EFFECT.connectionDistance) *
            (0.35 + projected.depth);
          context.beginPath();
          context.moveTo(projected.x, projected.y);
          context.lineTo(otherProjected.x, otherProjected.y);
          context.strokeStyle = `rgba(202, 54, 65, ${lineAlpha})`;
          context.lineWidth = 0.5 + projected.depth * 0.6;
          context.stroke();
        }
      }

      const visibleSize = Math.max(0.7, particle.baseSize * projected.scale);
      const glowSize = visibleSize * (4.5 + projected.depth * 3);
      const alpha = 0.25 + projected.depth * 0.65;
      const glow = context.createRadialGradient(
        projected.x,
        projected.y,
        0,
        projected.x,
        projected.y,
        glowSize,
      );
      glow.addColorStop(0, `hsla(${particle.hue}, 92%, 84%, ${alpha})`);
      glow.addColorStop(0.22, `hsla(${particle.hue}, 86%, 68%, ${alpha * 0.65})`);
      glow.addColorStop(1, "rgba(202, 54, 65, 0)");
      context.beginPath();
      context.arc(projected.x, projected.y, glowSize, 0, Math.PI * 2);
      context.fillStyle = glow;
      context.fill();

      // Near particles receive a tiny bright core, increasing depth contrast.
      context.beginPath();
      context.arc(projected.x, projected.y, visibleSize * 0.55, 0, Math.PI * 2);
      context.fillStyle = `rgba(190, 40, 54, ${alpha * 0.72})`;
      context.fill();
    });

    if (animate) frameId = window.requestAnimationFrame(() => drawParticles(true));
  }

  resizeCanvas();
  if (!reducedMotion) {
    window.addEventListener("pointermove", trackPointer, { passive: true });
    window.addEventListener("resize", resizeCanvas);
    drawParticles(true);
  }

  // Called by the router before another page is shown to prevent background work.
  stopHeroEffect = () => {
    window.cancelAnimationFrame(frameId);
    window.removeEventListener("pointermove", trackPointer);
    window.removeEventListener("resize", resizeCanvas);
    stopHeroEffect = () => {};
  };
}

// Shared case-study layout. These gallery patterns mirror the original pages.
function renderCaseGallery(data) {
  if (data.bookJourneys) return "";
  if (data.findings) {
    return `<section class="gallery-section">
      <p class="eyebrow" style="color:var(--case-accent)">${data.galleryTitle}</p>
      <div class="finding-list">
        ${data.findings.map(([tag, title, body]) => `<article class="finding"><small>${tag}</small><h3>${title}</h3><p>${body}</p></article>`).join("")}
      </div>
    </section>`;
  }

  const mediaCard = ([image, label], extraClass = "") => `
    <figure class="media-card ${extraClass}">
      <div class="media-frame">
        ${
          image
            ? /\.(mp4|mov|webm)$/i.test(image)
              ? `<video controls preload="metadata" playsinline aria-label="${label}"><source src="${A + image}" type="${image.toLowerCase().endsWith(".mov") ? "video/quicktime" : image.toLowerCase().endsWith(".webm") ? "video/webm" : "video/mp4"}">Your browser does not support this video.</video><button class="media-expand" data-lightbox-video aria-label="Open ${label} full screen">⛶</button>`
              : `<img src="${A + image}" alt="${label}" loading="lazy" data-lightbox="true">`
            : `<div class="asset-placeholder gallery-placeholder">
                <span class="placeholder-icon">＋</span>
                <strong>${label}</strong>
                <small>Add an image filename in this project's gallery data</small>
              </div>`
        }
      </div>
      <figcaption class="card-label">${label}</figcaption>
    </figure>`;

  let rows = "";

  if (data.galleryGroups) {
    rows = `<div class="robuddy-gallery-groups">${data.galleryGroups.map((group, index) => `
      <section class="robuddy-gallery-group ${group.className ? `robuddy-gallery-group--${group.className}` : ""}">
        <h3>${group.title}</h3>
        <div class="gallery robuddy-gallery">${group.items.map((item) => mediaCard(item)).join("")}</div>
      </section>`).join("")}</div>`;
  } else if (data.layout === "cat") {
    rows = `
      <div class="gallery-row two">${data.gallery.slice(0, 2).map((item) => mediaCard(item)).join("")}</div>
      <div class="gallery-row one">${mediaCard(data.gallery[2])}</div>
      <div class="gallery-row three">${data.gallery.slice(3).map((item) => mediaCard(item)).join("")}</div>`;
  } else if (data.layout === "slime") {
    rows = `
      <div class="gallery-row one">${mediaCard(data.gallery[0], "media-wide")}</div>
      <div class="gallery-row one">${mediaCard(data.gallery[1], "media-wide")}</div>
      <div class="gallery-row three">${data.gallery.slice(2).map((item) => mediaCard(item)).join("")}</div>`;
  } else if (data.layout === "polar") {
    rows = `
      <div class="gallery-row one">${mediaCard(data.gallery[0], "media-wide")}</div>
      <div class="gallery-row two">${data.gallery.slice(1, 3).map((item) => mediaCard(item)).join("")}</div>
      <div class="gallery-row one">${mediaCard(data.gallery[3], "media-wide")}</div>
      <div class="gallery-row three">${data.gallery.slice(4).map((item) => mediaCard(item)).join("")}</div>`;
  } else if (data.galleryClass === "creative-gallery" || data.galleryClass === "gulnar-gallery") {
    rows = `<div class="gallery ${data.galleryClass}">${data.gallery.map((item) => mediaCard(item)).join("")}</div>`;
  } else if (data.layout === "branding" || data.layout === "placeholder") {
    rows = `
      <div class="gallery-row two branding-gallery-row">${data.gallery.slice(0, 2).map((item) => mediaCard(item)).join("")}</div>
      <div class="gallery-row two branding-gallery-row">${data.gallery.slice(2).map((item) => mediaCard(item)).join("")}</div>`;
  } else {
    rows = `<div class="gallery ${data.gallery.length === 2 ? "two" : ""} ${data.galleryClass || ""}">${data.gallery.map((item) => mediaCard(item)).join("")}</div>`;
  }

  return `<section class="gallery-section">
    <p class="eyebrow" style="color:var(--case-accent)">${data.galleryTitle}</p>
    <div class="case-gallery-stack">${rows}</div>
  </section>`;
}

function editorialBookSection(books) {
  return `<section class="editorial-books" aria-labelledby="editorial-books-title">
    <div class="editorial-books-heading"><p class="eyebrow">EDITORIAL PROJECTS</p><h2 id="editorial-books-title">Two books, two reader journeys</h2><p>Research direction and the intended reading flow for each book.</p></div>
    <div class="editorial-book-grid">${books.map((book) => `<article class="editorial-book">
      <div class="editorial-book-intro">
        <div class="editorial-book-preview"><img src="${A + book.image}" alt="${book.title} book cover" loading="lazy" data-lightbox="true"></div>
        <div class="editorial-book-title"><span>${book.number}</span><h3>${book.title}</h3><p>${book.format}</p></div>
      </div>
      <div class="editorial-book-research"><span>${book.researchTitle}</span><p>${book.research}</p></div>
      <div class="editorial-book-flow"><div class="editorial-book-flow-heading"><h4>Reader flow</h4><span>THE READING ORDER</span></div><ol>${book.flow.map((step, index) => `<li><span>${String(index + 1).padStart(2, "0")}</span><b>${step}</b>${index < book.flow.length - 1 ? `<i aria-hidden="true">→</i>` : ""}</li>`).join("")}</ol></div>
      <div class="editorial-book-gallery">${book.gallery.map(([image,label]) => `<figure class="media-card"><div class="media-frame"><img src="${A + image}" alt="${label}" loading="lazy" data-lightbox="true"></div><figcaption class="card-label">${label}</figcaption></figure>`).join("")}</div>
      ${book.artworkCredits ? `<section class="editorial-artwork-credits" aria-label="Artwork credits"><h4>Artwork credits · Rijksmuseum collection</h4><ol>${book.artworkCredits.map(([title, artist, dates]) => `<li><span>${title}</span><span>${artist} · ${dates}</span></li>`).join("")}</ol></section>` : ""}
    </article>`).join("")}</div>
  </section>`;
}

function gulnarFlowDiagram() {
  const steps = [
    ["01", "DISCOVER", "Sees a food post or reel", "Research-led topics and appealing food photography earn the first pause."],
    ["02", "EXPLORE", "Visits the profile", "A simplified logo and consistent visual structure make the account easy to recognize."],
    ["03", "CHECK", "Looks for food and delivery details", "Clear descriptions, stories, and profile copy answer what is offered and where it is delivered."],
    ["04", "CONNECT", "Starts a conversation", "Warm, direct copy invites people to message and makes the next step clear."],
    ["05", "RETURN", "Follows and comes back", "A steady rhythm of stories, posts, and reels keeps the brand visible between orders."],
  ];
  return `<section class="gulnar-flow" aria-labelledby="gulnar-flow-title">
    <div class="gulnar-flow-heading"><div><p class="eyebrow">UX · SOCIAL JOURNEY</p><h2 id="gulnar-flow-title">From scroll to conversation</h2></div><span class="flow-chip">CUSTOMER FLOW</span></div>
    <p class="gulnar-flow-intro">A social-first journey shaped by the refreshed identity, research-led content workflow, and clearer ordering messages.</p>
    <div class="gulnar-flow-steps">${steps.map(([number, label, action, design], i) => `<article class="gulnar-flow-step"><div class="flow-step-top"><span>${number}</span><small>${label}</small></div><h3>${action}</h3><div class="flow-design-note"><span>DESIGN RESPONSE</span><p>${design}</p></div>${i < steps.length - 1 ? `<i class="flow-arrow" aria-hidden="true">→</i>` : ""}</article>`).join("")}</div>
    <div class="gulnar-flow-footer"><span>CONTENT SYSTEM</span><p>Research → plan & timing → create → publish → engage</p><b>Stories&nbsp; · &nbsp;Posts&nbsp; · &nbsp;Reels</b></div>
  </section>`;
}

function roBuddyFlowDiagram() {
  const steps = [
    ["01", "OPEN", "Tap NFC or scan QR", "Tag opens the mobile web app.", "One physical tap reduces setup friction."],
    ["02", "SET", "Choose a focus duration", "RoBuddy assigns the task; the user sets the timer.", "Fewer choices make starting easier while time stays user-controlled."],
    ["03", "FOCUS", "Complete the task", "Timer and progress stay visible; capture a photo of the finished task.", "A clear finish point makes the commitment tangible."],
    ["04", "PROVE", "Submit a photo", "If the photo clearly shows the task, continue. If proof is missing or unclear, RoBuddy assigns a penalty task.", "The screen should explain what counts as proof."],
    ["05", "RESET", "Use the Break Zone", "Tap or drag the sound spots between focus sessions.", "A distinct break marks the transition to the next task."],
    ["06", "GROW", "Earn points and customize", "Completion unlocks buddy food, pats, shells, hats, and costumes.", "Visible rewards connect effort with character progression."],
  ];
  return `<section class="robuddy-flow" aria-labelledby="robuddy-flow-title">
    <div class="robuddy-flow-heading"><div><p class="eyebrow">UX · TASK JOURNEY</p><h2 id="robuddy-flow-title">A focus loop with a little personality</h2></div><span class="robuddy-flow-chip">USER FLOW · MOBILE</span></div>
    <p class="robuddy-flow-intro">Each step shows how the interaction works and why it belongs in the experience.</p>
    <div class="robuddy-flow-steps">${steps.map(([number, label, action, how, why], i) => `<article class="robuddy-flow-step"><div class="rb-step-top"><span>${number}</span><small>${label}</small></div><h3>${action}</h3><div class="rb-design-note"><span>HOW IT WORKS</span><p>${how}</p></div><div class="rb-why-note"><span>WHY</span><p>${why}</p></div>${i < steps.length - 1 ? `<i class="rb-flow-arrow" aria-hidden="true">→</i>` : ""}</article>`).join("")}</div>
    <div class="robuddy-flow-bottom"><div><small>DAILY RHYTHM</small><p>Up to 3 focus tasks · break between sessions · points for completion</p></div><div><small>THE DESIGN CHOICE</small><p>The buddy suggests the task. You choose the timer, and it does not let you leave unless you completed and submitted the given task.</p></div></div>
  </section>`;
}

function casePage(data) {
  const gallery = renderCaseGallery(data);
  const isBrandingProject = data.layout === "branding" || data.layout === "placeholder";
  const isEditorialProject = data.caseClass?.startsWith("case-editorial-book");
  const backPage = isBrandingProject ? "branding" : isEditorialProject ? "editorial" : "home";
  const backLabel = isBrandingProject ? "Branding & Copywriting" : isEditorialProject ? "Editorial Design" : "Work";
  const stats = data.stats
    ? `<section class="case-stats">${data.stats.map(([value, label], index) => `
        <div class="case-stat ${index === 0 ? "featured" : ""}">
          <strong>${value}</strong><span>${label}</span>
        </div>`).join("")}</section>`
    : "";
  const heroVisual = data.hero
    ? `<img class="case-hero-backdrop" src="${A + data.hero}" alt="" aria-hidden="true"><img class="case-hero-foreground" src="${A + data.hero}" alt="${data.title}">`
    : `<div class="asset-placeholder hero-placeholder">
        <span class="placeholder-icon">＋</span>
        <strong>Add hero image</strong>
        <small>Set the hero filename in this case study inside script.js</small>
      </div>`;
  const overviewVisual = data.overviewImage
    ? `<img src="${A + data.overviewImage}" alt="${data.overviewTitle}">`
    : `<div class="asset-placeholder overview-placeholder">
        <span class="placeholder-icon">＋</span>
        <strong>Add overview image</strong>
        <small>Set the overviewImage filename in script.js</small>
      </div>`;

  return `
    <div class="page ${data.caseClass || ""}" style="--case-accent:${data.accent};--case-gradient:${data.gradient}">
      <div class="container back-wrap"><button class="back-button route-link" data-page="${backPage}">← Back to ${backLabel}</button></div>
      <section class="case-hero ${data.heroFit === "contain" ? "case-hero-contained" : ""}">
        ${heroVisual}
        ${data.showHeroTitle === false && !data.subtitle ? "" : `<div class="case-hero-copy">
          <span class="case-pill">${data.label}</span>
          ${data.showHeroTitle === false ? "" : `<h1>${data.title}</h1>`}
          ${data.subtitle ? `<p>${data.subtitle}</p>` : ""}
        </div>`}
      </section>
      <div class="container">
        <section class="meta-grid">${data.meta.map(([label, value]) => `<div><small>${label}</small><strong>${value}</strong></div>`).join("")}</section>
        <section class="case-overview">
          <div><p class="eyebrow" style="color:var(--case-accent)">Project Overview</p><h2>${data.overviewTitle}</h2><p>${data.overview}</p>${data.action ? `<a class="button" target="_blank" rel="noreferrer" href="${data.action[1]}">${data.action[0]} →</a>` : ""}</div>
          <figure class="media-card"><div class="media-frame overview-media-frame">${overviewVisual}</div><figcaption class="card-label">${data.title} · Project Overview</figcaption></figure>
        </section>
        ${renderDesignDecisions(data)}
        ${data.flowDiagram === "robuddy" ? `<aside class="robuddy-proof-callout" aria-label="RoBuddy proof requirement"><span aria-hidden="true">!</span><div><small>PROOF REQUIREMENT</small><p><strong>If proof is missing or unclear, RoBuddy assigns a penalty task.</strong></p></div></aside>` : ""}
        ${stats}
        ${data.flowDiagram === "gulnar" ? gulnarFlowDiagram() : data.flowDiagram === "robuddy" ? roBuddyFlowDiagram() : ""}
        ${data.bookJourneys ? editorialBookSection(data.bookJourneys) : gallery}
        ${data.artworkCredits ? `<section class="editorial-artwork-credits" aria-label="Artwork credits"><h4>Artwork credits · Rijksmuseum collection</h4><ol>${data.artworkCredits.map(([title, artist, dates]) => `<li><span>${title}</span><span>${artist} · ${dates}</span></li>`).join("")}</ol></section>` : ""}
        <section class="case-study"><p class="eyebrow" style="color:var(--case-accent)">Case Study</p><div class="case-sections">${data.sections.map(([title, body], i) => `<article class="case-section"><span class="case-number">0${i + 1}</span><div><h3>${title}</h3><p>${body}</p></div></article>`).join("")}</div></section>
      </div>
    </div>`;
}

// Branding, campaign and copywriting portfolio gallery.
function brandingPage() {
  const brandingProjects = [
    {
      id: "eco",
      title: "Eco Brew",
      tag: "Coffee Brand · Packaging · Copywriting",
      description:
        "A warm sustainable coffee identity with a circular bean mark, earthy packaging palette, and practical retail applications.",
      accent: "#78a66a",
      image: "eco-brew/eco-brew-05.png",
    },
    {
      id: "elie",
      title: "Elie Elie",
      tag: "Photography · Identity · Copywriting",
      description:
        "A reflective photography identity translated across editorial gift cards, print collateral, and environmental signage.",
      accent: "#7fa9b8",
      image: "elie/elie-elie-01.png",
    },
    {
      id: "axe",
      title: "Axe Digital Group",
      tag: "Campaign Design · Internship",
      description: "A varied set of social-first promotions spanning property, food, beauty, automotive, and digital services.",
      accent: "#245ee8",
      image: "axe/axe-digital-banner.png",
    },
    {
      id: "gulnar",
      title: "GulNar Delights",
      tag: "Food Brand · Identity",
      description: "An expressive pomegranate-led identity with a distinctive script wordmark and vivid signature color.",
      accent: "#ee4a25",
      image: "gulnar/gulnar-delights.png",
    },
    {
      id: "pluto",
      title: "Pluto Zoo Market",
      tag: "Pet Retail · Social Campaign",
      description: "A friendly pet-food promotion balancing product imagery, a quality cue, clear messaging, and contact details.",
      accent: "#42aeb5",
      image: "pluto-zoo-market/pluto-zoo-market.jpg",
    },
    {
      id: "experimental-posters",
      title: "Experimental Posters",
      tag: "Graphic Design · Typography · Poster Series",
      description: "Poster experiments in expressive type, image, and color, presented across three distinct print collections.",
      accent: "#2868d8",
      image: "experimental-posters/design-r-1.png",
    },
  ];

  return `
    <div class="page branding-page">
      <header class="branding-hero container">
        <button class="back-button route-link" data-page="home">← Back to Work</button>
        <p class="eyebrow">Branding & Copywriting</p>
        <h1 class="page-title">Identities built from <span class="gradient-text">idea to application</span></h1>
        <p class="branding-intro">A gallery of identity systems, campaign graphics, and the words that help each idea connect with its audience.</p>
      </header>
      <section class="container portfolio-category-section">
        <div class="category-heading">
          <p class="eyebrow">Selected Work</p>
          <h2>Branding, campaigns & copy</h2>
        </div>
        <div class="branding-project-grid">
          ${brandingProjects.map((project) => projectCard(project)).join("")}
        </div>
      </section>
    </div>`;
}

// Editorial gallery opens each book as its own case study.
function editorialPage() {
  const editorialProjects = [
    { id:"book-light", title:"Book of Light", tag:"Image Narrative · Rijksmuseum Archive", description:"A glue-bound, wordless visual story built from artworks in the Rijksmuseum collection.", accent:"#c78954", image:"editorial/books/black-intro.jpeg" },
    { id:"adult-standards", title:"A to Z · Adult Standards", tag:"Expressive Typography · 101 Songs", description:"A glue-bound songbook where playful letters act like characters and every page interprets a song.", accent:"#7656a7", image:"editorial/books/Magazine_Mockup_2.png" },
  ];
  return `
    <div class="page branding-page editorial-page">
      <header class="branding-hero container">
        <button class="back-button route-link" data-page="home">← Back to Work</button>
        <p class="eyebrow">Editorial Design</p>
        <h1 class="page-title">Books built from <span class="gradient-text">image and type</span></h1>
        <p class="branding-intro">Two independent books, each with a different story, visual language, and reason for being.</p>
      </header>
      <section class="container portfolio-category-section">
        <div class="category-heading"><p class="eyebrow">Selected Work</p><h2>Two books · Two approaches</h2></div>
        <div class="branding-project-grid">${editorialProjects.map((project) => projectCard(project)).join("")}</div>
      </section>
    </div>`;
}

// Experience page, including the year hierarchy and connected timeline.
function experiencePage() {
  return `
    <div class="page narrow">
      <header class="page-header"><p class="eyebrow">Experience</p><h1 class="page-title">Experience & <span class="gradient-text">Credentials</span></h1><div class="header-stats">${[["3+", "Years experience"], ["10+", "International projects"], ["TOP 1%", "Global game jam"], ["4", "Design disciplines"]].map(([v, l]) => `<div><strong>${v}</strong><span>${l}</span></div>`).join("")}</div></header>
      <section class="subsection">
        <p class="eyebrow">Timeline</p>
        <div class="timeline">
          ${roles.map(([year, title, company, type, period, location, bullets], i) => `
            <div class="timeline-row">
              <div class="timeline-year">${year}</div>
              <div class="timeline-content ${i === roles.length - 1 ? "timeline-last" : ""}">
                <span class="timeline-dot ${i === 0 ? "current" : ""}"></span>
                <article class="role-card ${i === 0 ? "current" : ""}">
                  <div class="role-top">
                    <div class="role-identity">
                      <h3>${title}</h3>
                      <span class="company">${company}</span>
                      <span class="role-type ${i === 0 ? "current" : ""}">${i === 0 ? "Current" : type}</span>
                    </div>
                    <span class="period">${period}<br><small>${location}</small></span>
                  </div>
                  <ul>${bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>
                </article>
              </div>
            </div>`).join("")}
        </div>
      </section>
      <section class="subsection"><p class="eyebrow">Skills & Tools</p>${Object.entries(skills).map(([label, items]) => `<div class="skills-group"><strong>${label}</strong><div class="chips">${items.map((item) => `<span class="chip">${item}</span>`).join("")}</div></div>`).join("")}</section>
      <section class="subsection"><p class="eyebrow">Certifications</p><div class="cert-grid">${certs.map(([initials, name, issuer, url]) => `<a class="cert" href="${url}" target="_blank" rel="noreferrer"><span class="cert-badge">${initials}</span><span><strong>${name}</strong><small>${issuer}</small></span><span>↗</span></a>`).join("")}</div></section>
      <section><p class="eyebrow">Education</p><div class="education"><div class="education-row"><div><strong>Bachelor Graphic Design (HBO)</strong><small>ArtEZ Hogeschool voor de Kunsten</small></div><small>Arnhem, NL</small></div><div class="education-row"><div><strong>Graphic & Product Design (MBO)</strong><small>Riga School of Design and Art</small></div><small>Latvia</small></div></div></section>
    </div>`;
}

// Contact form is visual-only; submitting shows the confirmation state below.
function contactPage() {
  return `
    <div class="page container">
      <header class="page-header"><p class="eyebrow">Contact</p><h1 class="page-title">Let's <span class="gradient-text">work together</span></h1></header>
      <div class="contact-grid">
        <section class="glass-panel about-contact">
          <p class="eyebrow">About me</p>
          <h2>Design with purpose. Build with clarity.</h2>
          <p>I'm Maryam, a UX/UI and graphic designer with 3+ years of experience across digital products, game UI, and visual identity. I take work from research and user flows through polished prototypes and clear handoff. A game-jam project I designed ranked in the TOP 1%.</p>
          <p>I'm looking for a role where I can contribute, keep learning, and grow with a thoughtful team.</p>
          <div class="about-contact-facts">
            <div><small>Strengths</small><strong>Graphic Design · Product UX · Brand Systems · UI & Interactive design</strong></div>
            <div><small>Approach</small><strong>Research · Design Systems · Handoff</strong></div>
            <div><small>Languages</small><strong>English · Nederlands</strong></div>
          </div>
        </section>
        <aside class="contact-side">
          <div class="glass-panel contact-card"><p class="eyebrow"><strong>Location</strong></p><p>Zevenaar, Netherlands</p><p style="color:#22c55e;margin-top:5px"> Available for remote work</p></div>
          <div class="glass-panel contact-card"><p class="eyebrow"><strong>Email</strong></p><a href="mailto:maryam.seyidova@gmail.com">maryam.seyidova@gmail.com</a></div>
          <div class="glass-panel contact-card"><p class="eyebrow"><strong>Elsewhere</strong></p>${[["LinkedIn", "https://www.linkedin.com/in/maryam-seyidova/"], ["GitHub", "https://github.com/MaryamSeyidova"], ["itch.io", "https://ux-bymaryam.itch.io/cat-catcher"]].map(([label, url]) => `<a class="social-link" target="_blank" rel="noreferrer" href="${url}">${label}<span>↗</span></a>`).join("")}</div>
        </aside>
      </div>
    </div>`;
}

function closeMenu() {
  menu.classList.remove("open");
  menuToggle.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-hidden", "true");
}

// Lightweight page router. URLs use hashes, for example #experience.
function navigate(page, addHistory = true) {
  stopHeroEffect();
  const validPage =
    page === "home" ||
    page === "experience" ||
    page === "contact" ||
    page === "branding" ||
    page === "editorial" ||
    caseStudies[page] ||
    editableCaseStudies[page];
  const target = validPage ? page : "home";
  if (target === "home") app.innerHTML = homePage();
  else if (target === "experience") app.innerHTML = experiencePage();
  else if (target === "contact") app.innerHTML = contactPage();
  else if (target === "branding") app.innerHTML = brandingPage();
  else if (target === "editorial") app.innerHTML = editorialPage();
  else app.innerHTML = casePage(caseStudies[target] || editableCaseStudies[target]);

  if (target === "home") startHeroParticles();

  document.querySelectorAll(".nav-link").forEach((link) => {
    const activePage =
      caseStudies[target] || editableCaseStudies[target] || target === "branding" || target === "editorial"
        ? "home"
        : target;
    link.classList.toggle("active", link.dataset.page === activePage);
  });

  if (addHistory) history.pushState({ page: target }, "", `#${target}`);
  closeMenu();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Shared click handling keeps dynamically rendered page links working.
document.addEventListener("click", (event) => {
  const lightboxTarget = event.target.closest("[data-lightbox='true']");
  if (lightboxTarget) {
    openMediaLightbox(lightboxTarget);
    return;
  }
  const expandVideo = event.target.closest("[data-lightbox-video]");
  if (expandVideo) {
    openMediaLightbox(expandVideo.parentElement.querySelector("video"));
    return;
  }
  const lightboxCloseTarget = event.target.closest("[data-lightbox-close]");
  if (lightboxCloseTarget) {
    const expandedVideo = lightboxCloseTarget.classList.contains("media-lightbox-content")
      ? lightboxCloseTarget.querySelector("video")
      : null;
    if (expandedVideo && event.target !== lightboxCloseTarget) return;
    closeMediaLightbox();
    return;
  }
  const route = event.target.closest(".route-link");
  if (route) {
    event.preventDefault();
    navigate(route.dataset.page);
    return;
  }

  const card = event.target.closest("[data-project]");
  if (card) navigate(card.dataset.project);

  if (event.target.id === "view-work") {
    document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
  }
});

function openMediaLightbox(media) {
  let modal = document.querySelector(".media-lightbox");
  if (!modal) {
    modal = document.createElement("div");
    modal.className = "media-lightbox";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Full screen project image");
    document.body.append(modal);
  }
  const label = media.alt || media.getAttribute("aria-label") || "Project image";
  const isVideo = media.tagName === "VIDEO";
  const src = isVideo ? media.querySelector("source")?.src || media.currentSrc : media.currentSrc || media.src;
  modal.innerHTML = `<button class="media-lightbox-close" data-lightbox-close aria-label="Close full screen view">×</button><div class="media-lightbox-content" data-lightbox-close>${isVideo ? `<video src="${src}" controls autoplay playsinline aria-label="${label}"></video>` : `<img src="${src}" alt="${label}">`}</div><p>${label}</p>`;
  modal.classList.add("open");
  document.body.classList.add("lightbox-open");
  modal.querySelector(".media-lightbox-close").focus();
}

function closeMediaLightbox() {
  const modal = document.querySelector(".media-lightbox");
  if (!modal) return;
  modal.classList.remove("open");
  modal.querySelector("video")?.pause();
  document.body.classList.remove("lightbox-open");
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMediaLightbox();
  const card = event.target.closest("[data-project]");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    navigate(card.dataset.project);
  }
});

menuToggle.addEventListener("click", () => {
  const open = !menu.classList.contains("open");
  menu.classList.toggle("open", open);
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-hidden", String(!open));
});

window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 40));
window.addEventListener("popstate", () => navigate(location.hash.slice(1) || "home", false));
document.querySelector("#year").textContent = new Date().getFullYear();
navigate(location.hash.slice(1) || "home", false);

/* Additional design reasoning for selected projects. Original case studies remain intact. */
function renderDesignDecisions(data) {
  const notes = {
  "RoBuddy": [
    [
      "A single task to start",
      "robuddy/robuddy-task-start.jpg",
      "Focus duration screen",
      "I paired one buddy-assigned task with a timer the user can choose. This keeps the starting decision focused while preserving control over session length."
    ],
    [
      "Connecting the physical and digital",
      "robuddy/robuddy-nfc-closeup.jpg",
      "Custom NFC tag",
      "I designed the printed tags to open the web app with a tap, with a QR code as another entry point. The physical object gives the focus routine a tangible starting point."
    ]
  ],
  "Dodo": [
    [
      "Four routines, one home",
      "dodo/dodo1.png",
      "Home task grid",
      "I arranged Study, Break, Medication and Gym in a two-by-two grid. Colour and a distinct character help differentiate the four areas."
    ],
    [
      "A playful visual language",
      "dodo/dodo2.png",
      "Task scheduling",
      "I created pixel-art characters and a matching logo to carry the app’s playful identity into the routine screens and coded prototype."
    ]
  ],
  "Polar Flux": [
    [
      "Readable action feedback",
      "polar-flux/hud-polar-flux.png",
      "HUD in context",
      "I used a hard-edged visual language and a red and teal palette to distinguish interface elements and corruption health states. The HUD drew on my research into Hades."
    ],
    [
      "A consistent icon system",
      "polar-flux/3-1.png",
      "Ability icons and portraits",
      "I developed portraits and three ability icon sets alongside health and menu states, giving the game’s interface a consistent visual vocabulary within the nine-day deadline."
    ]
  ],
  "Motion Experiments": [
    [
      "Timing by hand",
      "",
      "",
      "I adjusted keyframes and easing manually to explore how speed and pauses change the character of a movement."
    ],
    [
      "Colour and looping forms",
      "",
      "",
      "I used colour shifts to mark rhythm and reshaped paths through each morph, bringing the forms back to their starting point for seamless loops."
    ]
  ],
  "Book of Light": [
    [
      "Choosing the images",
      "editorial/books/black-intro1.jpeg",
      "Opening spread",
      "I selected Rijksmuseum artworks connected by light, allowing the images to carry the narrative without explanatory text."
    ],
    [
      "Pacing the sequence",
      "editorial/books/black3.jpeg",
      "Light shifts",
      "I arranged the works around changes in light and darkness. The sequence leaves room for readers to pause and make their own connections."
    ]
  ],
  "A to Z · Adult Standards": [
    [
      "Letting letters act",
      "editorial/books/music1.jpeg",
      "Song page 01",
      "I varied scale, spacing and overlap to suggest the mood and movement of each track. The letterforms become the main image on each page."
    ],
    [
      "One collection, distinct covers",
      "editorial/books/music-intro1.jpeg",
      "Book cover",
      "I treated each of the 101 songs as an individual cover, then brought the pages together in a glue-bound book to connect the series."
    ]
  ],
  "Experimental Posters": [
    [
      "Type as image",
      "experimental-posters/design-r-1.png",
      "Design R poster",
      "I varied scale, position and contrast so letterforms could act as both headlines and graphic elements."
    ],
    [
      "Changing the visual tone",
      "experimental-posters/a1-punctuation-01.png",
      "A1 Punctuation Print",
      "I explored different palettes and compositions across the series, from bright announcement graphics to restrained black and white typography."
    ]
  ],
  "Axe Digital Group": [
    [
      "Message hierarchy",
      "axe/axe-houses-en.png",
      "Property campaign · English",
      "I gave the headline the first read, followed by property imagery and contact details. The Latvian version adapts the message for another language."
    ],
    [
      "Adapting to the client",
      "axe/axe-campaign-sushi.jpg",
      "Restaurant promotion",
      "I varied the palette and imagery for each client while keeping the offer and next step easy to find in the social layout."
    ]
  ],
  "Pluto Zoo Market": [
    [
      "Leading with the offer",
      "pluto-zoo-market/pluto-zoo-market.jpg",
      "Pet-food promotion",
      "I placed the headline first, supported it with pet and food imagery, and kept the contact action at the bottom of the layout."
    ],
    [
      "A friendly tone",
      "",
      "",
      "I paired rounded lettering with cream, turquoise and coral to support the approachable pet-care message. Short copy keeps the food selection and contact details clear."
    ]
  ],
  "Eco Brew": [
    [
      "A circular mark",
      "eco-brew/eco-brew-01.png",
      "Brand identity",
      "I placed a coffee bean inside a circular mark to suggest reuse and repetition. Condensed lettering gives the identity a clear presence on packaging."
    ],
    [
      "Extending the palette",
      "eco-brew/eco-brew-03.png",
      "Cup and lid system",
      "I carried earthy brown and botanical green across cups, lids and coasters to keep the everyday coffee ritual visually consistent."
    ]
  ],
  "Elie Elie": [
    [
      "Reflection as a concept",
      "elie/elie-elie-01.png",
      "Primary signage system",
      "I mirrored the studio name vertically and added a subtle crescent detail to connect the wordmark with photography and reflection."
    ],
    [
      "A quiet editorial palette",
      "elie/elie-elie-03.png",
      "Gift card",
      "I used soft blue, ivory and charcoal to keep the identity understated. Warm, direct copy gives the gift card a personal tone."
    ]
  ],
    "Cat Catcher": [
      ["HUD placement", "cat-catcher/1-1.png", "Gameplay HUD", "I positioned the health indicator in the upper-left corner and the score near the top centre to give players consistent reference points during gameplay."],
      ["Visual direction", "cat-catcher/2.png", "Cave level", "I used rounded typography, warm colours and playful illustrations to create a cohesive storybook identity across the game."],
      ["Pause and game-over screens", "cat-catcher/4-1.png", "Pause menu", "I used distinct panels and contrasting buttons to separate menu actions from gameplay and make the available actions easy to identify."]
    ],
    "Moonlake AI": [
      ["Onboarding", "moonlake/moonlake.png", "Evaluation context", "Observation · The initial workspace offered limited guidance for getting started. Recommendation · Introduce a starter scene or guided first action to help developers understand what the tool can do."],
      ["Asset workflow", "", "", "Observation · Generated assets required additional steps before they could be used in the existing Godot workflow. Recommendation · Explore placing generated assets directly in the Scene tree or FileSystem panel to reduce context switching."]
    ],
    "Slime Rancher Mobile App": [
      ["Onboarding", "slime-rancher/6.png", "Onboarding screen", "I structured onboarding to introduce the companion app’s features progressively, helping new users understand its purpose."],
      ["Visual consistency", "slime-rancher/4.png", "Welcome screen", "I used rounded components and expressive typography to reflect the game’s playful identity across mobile screens."],
      ["Mobile interaction", "slime-rancher/5-2.png", "Authentication flow", "I considered touch-target size, contrast and visual hierarchy when designing the prototype’s navigation and interface components."]
    ],
    "GulNar Delights": [
      ["Why I simplified the logo", "gulnar/gulnar-before-after.png", "Original and refreshed logo", "I replaced the detailed chef character with a compact pomegranate-led wordmark to improve recognition at smaller sizes, particularly for Instagram profile images and promotional graphics."],
      ["Why the identity extends to social", "gulnar/gulnar-instagram-profile-after.png", "Refreshed Instagram profile", "The refreshed identity created a consistent visual foundation for the brand’s profile, posts and packaging applications."]
    ]
  };
  const decisions = notes[data.title];
  if (!decisions) return "";
  return `<section class="design-notes" aria-labelledby="design-notes-title">
    <div class="design-notes-heading">
      <p class="eyebrow">Design notes</p>
      <h2 id="design-notes-title">The thinking behind the work</h2>
      <p>${data.title === "Moonlake AI" ? "Findings and recommendations from the one-to-one evaluation." : "A closer look at the choices behind the design."}</p>
    </div>
    <div class="design-notes-grid">
      ${decisions.map(([title, image, caption, body], i) => `<article class="design-note">
        ${image ? `<figure><img src="${A + image}" alt="${caption}" loading="lazy"><figcaption>${caption}</figcaption></figure>` : ""}
        <div class="design-note-copy"><span class="design-note-number">0${i + 1} · ${data.title === "Moonlake AI" ? "Finding" : "Decision"}</span><h3>${title}</h3>
          ${data.title === "Moonlake AI"
            ? body.split(" Recommendation · ").map((part, index) => `<p><strong>${index ? "Recommendation" : "Observation"}</strong>${part.replace(/^Observation · /, "")}</p>`).join("")
            : `<p><strong>Why this choice?</strong>${body}</p>`}
        </div>
      </article>`).join("")}
    </div>
  </section>`;
}
