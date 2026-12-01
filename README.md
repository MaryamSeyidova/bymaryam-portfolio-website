# bymaryam-portfolio

A standalone HTML, CSS, and JavaScript version of Maryam Seyidova's portfolio.
It mirrors the portfolio experience from the React application while remaining
easy to copy, edit, and deploy without a framework or build step.

## Included pages and features

- Responsive homepage with animated hero, skills ticker, project grid, about
  section, and design disciplines
- Cat Catcher case study
- Slime Rancher Mobile case study
- Polar Flux case study
- Dodo mobile application case study
- Motion Experiments gallery
- Moonlake AI UX research case study
- Branding & Copywriting landing page
- Eco Brew brand identity, packaging, and copywriting case study
- Elie Elie photography identity and copywriting case study
- Two editable copywriting project and case-study placeholders
- Two editable wireframe/UX project and case-study placeholders
- Experience, skills, certifications, and education page
- Contact page with form success state and external profile links
- Fixed glass navigation, mobile menu, smooth scrolling, and browser
  back/forward navigation
- Original project images, GIF animations, and Maryam's CV
- Uploaded Eco Brew and Elie Elie presentation imagery

## Project structure

```text
bymaryam-portfolio/
├── index.html       # Accessible HTML shell and shared navigation
├── styles.css       # Complete visual system and responsive styling
├── script.js        # Page content, routing, and interactions
├── README.md        # Project documentation
└── assets/
    ├── axe/         # Axe Digital Group campaigns
    ├── cat-catcher/ # Cat Catcher game art
    ├── dodo/        # Dodo app screens
    ├── eco-brew/    # Eco Brew identity and packaging
    ├── editorial/   # Editorial book project
    ├── elie/        # Elie Elie identity and animation
    ├── gulnar/      # GulNar Delights identity
    ├── motion/      # Motion studies and videos
    ├── moonlake/    # Moonlake AI
    ├── pluto-zoo-market/ # Pluto Zoo Market campaign
    ├── polar-flux/  # Polar Flux game UI
    ├── robuddy/     # RoBuddy app and NFC project
    ├── shared/      # Shared site imagery
    ├── slime-rancher/ # Slime Rancher app screens
    └── Maryam_Seyidova_CV.pdf
```

## Run locally

No dependencies or build step are required. For reliable browser routing and
asset loading, serve the directory with a simple static server:

```bash
cd bymaryam-portfolio
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

You can also use the VS Code Live Server extension or any equivalent static
file server.

## Editing

- Change shared page markup in `index.html`.
- Change colors, typography, spacing, glass effects, and responsive behavior
  in `styles.css`.
- Change project content, case-study data, credentials, routes, and
  interactions in `script.js`.
- Project images and videos are grouped in `assets/<project-name>/`. Keep
  their filenames unchanged unless you also update their paths in `script.js`.

### Show or hide the homepage CV button

At the very top of `script.js`, find:

```js
const SHOW_CV_ON_HOMEPAGE = false;
```

- Use `false` to hide the CV button.
- Use `true` to show a **Download CV** button in the homepage hero.

The button uses `assets/Maryam_Seyidova_CV.pdf`. Keep that file in the assets
folder, even while the button is hidden, so it can be enabled at any time.

### Change the homepage introduction, buttons, and statistics

Near the top of `script.js`, find the clearly marked section:

```js
// HOMEPAGE HERO CONTENT — EDIT THE TEXT, BUTTONS, AND STATS HERE
```

Edit `HOME_HERO_SUMMARY` to change the introductory paragraph, edit
`HOME_HERO_BUTTONS` to rename the two buttons, and edit `HOME_HERO_STATS` to
change the four numbers and labels.

### Homepage interactive effect

The moving violet particle field is implemented in the
`startHeroParticles()` function in `script.js`. It uses the native Canvas API,
not Three.js. Find the clearly marked configuration block:

```js
// HOMEPAGE 3D PARTICLE EFFECT — CHANGE THE EFFECT HERE
const HERO_3D_EFFECT = { ... };
```

The particles have real X, Y, and Z coordinates. Horizontal pointer movement
controls X camera tilt, vertical movement controls Y camera tilt, and pointer
speed controls the Z push/pull effect. Its CSS is under the
`Interactive Canvas effect` comment in `styles.css`. The effect only runs on
the homepage, reduces its particle count on mobile, and respects the visitor's
reduced-motion preference.

### Edit the Branding & Copywriting projects

In `script.js`, search for either of these comments:

```js
// ECO BREW CASE STUDY — EDIT ECO BREW TEXT AND IMAGE ORDER HERE
// ELIE ELIE CASE STUDY — EDIT ELIE ELIE TEXT AND IMAGE ORDER HERE
```

Each project contains its title, metadata, overview, image gallery, statistics,
and five case-study sections. Reorder the `gallery` entries to change the image
order without changing the layout.

### Add a new copywriting or wireframe project

The Branding & Copywriting page includes four ready-to-use placeholders:

- Copywriting Project 01
- Copywriting Project 02
- Wireframe Project 01
- Wireframe Project 02

In `script.js`, search for:

```js
// COPYWRITING & WIREFRAME PLACEHOLDER CASE STUDIES
```

Every placeholder already has:

- A working project card
- A unique URL route
- A hero-image placeholder
- Project metadata
- An overview-image placeholder
- Four gallery-image placeholders
- Five editable case-study sections

To add an image:

1. Copy the image into the appropriate folder under `bymaryam-portfolio/assets/`.
2. Find the relevant project in `editableCaseStudies`.
3. Replace an empty image string with the path relative to `assets/`.

For example:

```js
hero: "copywriting/campaign-cover.jpg",
overviewImage: "copywriting/campaign-overview.jpg",
gallery: [
  ["copywriting/campaign-social-01.jpg", "Social Campaign"],
  ["copywriting/campaign-email-01.jpg", "Email Copy"],
  ["copywriting/campaign-headlines.jpg", "Headline Exploration"],
  ["copywriting/campaign-results.jpg", "Campaign Results"],
],
```

If an image value remains empty, the website intentionally displays a styled
placeholder explaining where the image should be added. Replace the placeholder
headings and paragraphs with your actual case-study content.

## Deployment

Upload the complete contents of `bymaryam-portfolio/` to any static host,
including GitHub Pages, Netlify, Cloudflare Pages, Vercel, or conventional web
hosting. Set the publish directory to `bymaryam-portfolio`.

## Technology

- Semantic HTML5
- Modern CSS with responsive layouts and animations
- Framework-free JavaScript
- Google Fonts: Azeret Mono and DM Sans
