/**
 * PORTFOLIO DATA & CONFIGURATION
 * ---------------------------------------------------------
 * Edit this file to customize your name, bio, contact info,
 * and replace placeholder projects with your real work!
 */

const PORTFOLIO_CONFIG = {
  designerName: "Aarav Verma",
  studioTag: "Visual & Brand Designer",
  location: "Mumbai / Remote",
  availability: "Open for freelance & studio roles",
  email: "hello@yourstudio.design",
  headline: "Visual storytelling across print, packaging, motion, and brand systems.",
  subheadline:
    "Multidisciplinary graphic designer crafting tactile packaging, crisp vector identities, surreal composites, cinematic edits, and scalable Canva brand kits.",
  socials: [
    { label: "Behance", url: "https://www.behance.net/" },
    { label: "Dribbble", url: "https://dribbble.com/" },
    { label: "Instagram", url: "https://www.instagram.com/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/" }
  ]
};

const DISCIPLINES = [
  {
    id: "photoshop",
    name: "Photoshop",
    badge: "Ps",
    accent: "#1E6091",
    summary: "Photo manipulation, high-end skin & product retouching, surreal key visuals, and CMYK print compositing.",
    skills: ["Multi-layer Compositing", "Frequency Separation", "Camera Raw Grading", "Smart Object Mockups"]
  },
  {
    id: "illustrator",
    name: "Illustrator",
    badge: "Ai",
    accent: "#C85A17",
    summary: "Custom logotypes, geometric brand systems, editorial vector illustrations, and infinitely scalable icon sets.",
    skills: ["Precision Bezier Pen Tool", "Grid-based Logos", "Pantone & CMYK Systems", "Vector Typography"]
  },
  {
    id: "packaging",
    name: "Package Design",
    badge: "Pkg",
    accent: "#2D6A4F",
    summary: "Structural dielines, tactile unboxing experiences, print-ready pre-press files, and photorealistic 3D mockups.",
    skills: ["Custom Dielines & Bleeds", "Foil & Deboss Specs", "3D Box & Bottle Mockups", "PDF/X-4 Pre-press"]
  },
  {
    id: "premiere",
    name: "Premiere Pro",
    badge: "Pr",
    accent: "#6D3B9E",
    summary: "Rhythm-driven commercial editing, Lumetri color grading, multi-format social reels, and clean audio mixing.",
    skills: ["Narrative & Reel Pacing", "Lumetri Color Grading", "Motion Graphics Templates", "4K & 9:16 Mastering"]
  },
  {
    id: "canva",
    name: "Canva",
    badge: "Cv",
    accent: "#008B8B",
    summary: "Client-ready brand kits, modular social media carousels, pitch decks, and fast-turnaround marketing systems.",
    skills: ["Locked Brand Kits", "30+ Template Systems", "Pitch & Lookbook Decks", "1-Click Team Handoff"]
  }
];

const PROJECTS = [
  {
    id: "verdant-conservatory",
    title: "Verdant Conservatory",
    subtitle: "Surreal Key Visual & Composite Campaign",
    discipline: "photoshop",
    disciplineLabel: "Photoshop",
    year: "2026",
    client: "Botanica Architectural Digest",
    role: "Lead Retoucher & Composite Artist",
    image: "assets/photoshop-showcase.jpg",
    deliverables: ["Hero Key Visual (300 DPI)", "16-Bit Color Grade", "Print Billboard Crop", "Social Story Cutdowns"],
    specs: [
      { label: "Canvas", value: "6000 × 3750 px (300 DPI)" },
      { label: "Layers", value: "48 Non-destructive Smart Layers" },
      { label: "Color Space", value: "Adobe RGB → CMYK Coated" }
    ],
    overview:
      "Created an atmospheric editorial key visual merging architectural photography, misty mountain plates, and volumetric glass lighting. Built entirely with non-destructive adjustment masks, custom atmospheric fog brushes, and matched rim-light color grading.",
    processNotes:
      "Started with 7 separate RAW plates. Matched perspective horizon lines, painted directional emerald bounce light across the glass mullions, and finished with subtle film grain so the composite holds up at billboard scale.",
    interactiveType: "beforeAfter"
  },
  {
    id: "solstice-and-form",
    title: "Solstice & Form",
    subtitle: "Modular Vector Identity & Editorial Illustration",
    discipline: "illustrator",
    disciplineLabel: "Illustrator",
    year: "2026",
    client: "Solstice Design Conference",
    role: "Brand & Vector Illustrator",
    image: "assets/illustrator-showcase.jpg",
    deliverables: ["Primary & Secondary Marks", "Geometric Poster Series", "Custom Icon Grid", "Brand Styleguide"],
    specs: [
      { label: "Format", value: "100% Vector (AI, EPS, SVG)" },
      { label: "Grid", value: "12-Column Swiss Modular" },
      { label: "Print Ink", value: "3-Spot Pantone + Uncoated" }
    ],
    overview:
      "Developed a Swiss-modernist vector identity system combining sharp architectural geometry with organic botanical curves. Every mark and poster illustration snaps to a strict mathematical ratio for effortless scaling from favicons to stage backdrops.",
    processNotes:
      "Constructed custom circular tangents using Pathfinder and Shape Builder tools, paired with warm terracotta and cobalt spot swatches calibrated for uncoated cotton stock.",
    interactiveType: "palette",
    palette: [
      { name: "Terracotta", hex: "#C85A32" },
      { name: "Cobalt Ink", hex: "#1F4E8C" },
      { name: "Warm Cream", hex: "#F4EFE6" },
      { name: "Deep Charcoal", hex: "#1B1B1A" }
    ]
  },
  {
    id: "terra-botanica",
    title: "Terra Botanica",
    subtitle: "Luxury Skincare Carton & Glass Bottle Packaging",
    discipline: "packaging",
    disciplineLabel: "Package Design",
    year: "2026",
    client: "Terra Botanica Apothecary",
    role: "Structural & Packaging Designer",
    image: "assets/packaging-showcase.jpg",
    deliverables: ["Custom Tuck-Box Dieline", "Amber Glass Label Wrap", "Foil & Deboss Plate", "3D Studio Mockups"],
    specs: [
      { label: "Substrate", value: "350gsm Fedrigoni Materica" },
      { label: "Finishes", value: "Blind Deboss + Matte Varnish" },
      { label: "Pre-Press", value: "3mm Bleed · PDF/X-4" }
    ],
    overview:
      "Designed a tactile, sustainable unboxing system featuring a glue-free interlocking inner cradle, frosted amber glass dropper bottle, and minimalist typographic hierarchy built for instant shelf clarity.",
    processNotes:
      "Engineered the structural dieline with separate cut, crease, and safety layers, validated physical tolerances via 1:1 paper prototypes, and rendered final travertine lighting scenes for pre-launch e-commerce.",
    interactiveType: "dieline"
  },
  {
    id: "neon-drift-tokyo",
    title: "Neon Drift: Tokyo",
    subtitle: "Commercial Brand Anthem & Lumetri Color Reel",
    discipline: "premiere",
    disciplineLabel: "Premiere Pro",
    year: "2026",
    client: "Velo Urban Mobility",
    role: "Video Editor & Colorist",
    image: "assets/premiere-showcase.jpg",
    deliverables: ["60s Hero Brand Film", "15s Vertical Reels (9:16)", "Custom Lumetri LUT", "SFX & Foley Stem Mix"],
    specs: [
      { label: "Master", value: "4K UHD · 23.976 fps" },
      { label: "Aspect", value: "2.39:1 Anamorphic Letterbox" },
      { label: "Codec", value: "Apple ProRes 422 HQ" }
    ],
    overview:
      "Edited and graded a high-energy nocturnal cycling commercial shot on Sony FX3 S-Log3. Built kinetic match-cuts synced to percussive synth hits and applied a split teal-and-amber cinema grade in Premiere Pro.",
    processNotes:
      "Organized multi-cam proxies, crafted speed-ramped transitions using optical flow, balanced dialogue/ambient street stems to -14 LUFS, and exported automated Aspect Ratio reframes for social distribution.",
    interactiveType: "timeline"
  },
  {
    id: "linen-and-light",
    title: "Linen & Light",
    subtitle: "Scalable Canva Brand Kit & 30-Piece Social System",
    discipline: "canva",
    disciplineLabel: "Canva",
    year: "2026",
    client: "Linen & Light Interiors",
    role: "Brand Systems & Template Designer",
    image: "assets/canva-showcase.jpg",
    deliverables: ["30+ Editable Social Templates", "Client Pitch Deck (24 Slides)", "Locked Canva Brand Kit", "Team Usage Guide"],
    specs: [
      { label: "Formats", value: "1:1, 4:5, 9:16, 16:9" },
      { label: "System", value: "Locked Fonts & Color Styles" },
      { label: "Handoff", value: "1-Click Template Links" }
    ],
    overview:
      "Empowered an interior design studio's non-designer marketing team to publish cohesive daily campaigns in minutes. Built custom typography pairings, drag-and-drop photo frames, and modular carousel grids inside Canva.",
    processNotes:
      "Imported custom vector SVG accents from Illustrator into Canva Brand Kit, locked structural margins so layouts never break on text edits, and delivered a loom walkthrough for the client team.",
    interactiveType: "canvaGrid"
  }
];
