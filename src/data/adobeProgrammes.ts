export type ProgrammeId = 'ps' | 'ai' | 'id' | 'ae' | 'pr' | 'lr';

export const INSPIRATION_ASSETS = {
  angelsSmoke: '/assets/aistudio/image_d928c67f.png',
  punkCat: '/assets/aistudio/image_95d3c08a.png',
  frenzyGallery: '/assets/aistudio/image_d357c250.png',
} as const;

export interface AdobeProgramme {
  id: ProgrammeId;
  code: string;
  name: string;
  shortName: string;
  discipline: string;
  engineType: string;
  tagline: string;
  mentorSummary: string;
  iconBg: string;
  iconFg: string;
  iconBorder: string;
  accentHex: string;
  deliverables: string[];
  essentialShortcut: {
    keys: string;
    label: string;
  };
  mentorTip: string;
  avoidUsingFor: string;
  pipelineOrder: number;
  pipelineRole: string;
  featuredAsset: string;
}

export interface ClientBrief {
  id: string;
  client: string;
  projectTitle: string;
  scenario: string;
  visualAsset: string;
  visualCaption: string;
  correctProgramme: ProgrammeId;
  successCritique: string;
  wrongHints: Partial<Record<ProgrammeId, string>>;
  defaultWrongHint: string;
}

export const ADOBE_PROGRAMMES: AdobeProgramme[] = [
  {
    id: 'ps',
    code: 'Ps',
    name: 'Adobe Photoshop',
    shortName: 'Photoshop',
    discipline: 'Raster Compositing & Retouching',
    engineType: 'Pixel-Based Layers',
    tagline: 'Sculpt light, volumetric mist, and impossible photo composites pixel by pixel.',
    mentorSummary:
      'Photoshop is your darkroom and collage table. Designers use non-destructive layer masks, blend modes, and atmospheric Gaussian blurs to merge separate photographs into one surreal, seamless image.',
    iconBg: '#001E36',
    iconFg: '#31A8FF',
    iconBorder: '#31A8FF',
    accentHex: '#0284C7',
    deliverables: ['Album & poster key art', 'Editorial retouching', 'Surreal composites', 'Mockups & textures'],
    essentialShortcut: {
      keys: 'Cmd + Alt + G',
      label: 'Create Clipping Mask',
    },
    mentorTip:
      'Never erase pixels permanently. Paint black or white on a Layer Mask so you can soften edges with white mist and revise anytime.',
    avoidUsingFor: 'Multi-page books or scalable brand logos that need crisp vector math.',
    pipelineOrder: 2,
    pipelineRole: 'Composite, mask & atmospheric retouch',
    featuredAsset: INSPIRATION_ASSETS.angelsSmoke,
  },
  {
    id: 'ai',
    code: 'Ai',
    name: 'Adobe Illustrator',
    shortName: 'Illustrator',
    discipline: 'Vector Geometry & Brand Systems',
    engineType: 'Mathematical Bezier Paths',
    tagline: 'Build razor-sharp logos, typography, and icons that scale from a lapel pin to a skyscraper.',
    mentorSummary:
      'Unlike pixels, Illustrator draws with anchor points and Bezier handles. Zoom in 64,000% and every spike, curve, and letterform stays mathematically sharp with zero pixel blur.',
    iconBg: '#330000',
    iconFg: '#FF9A00',
    iconBorder: '#FF9A00',
    accentHex: '#EA580C',
    deliverables: ['Brand marks & logos', 'Custom display type', 'Icon systems', 'Packaging dielines'],
    essentialShortcut: {
      keys: 'Cmd + Y',
      label: 'Toggle Outline Wireframe',
    },
    mentorTip:
      'Fewer anchor points make cleaner curves. Place points only at curve extrema and let the tangent handles do the graceful work.',
    avoidUsingFor: 'Heavy photographic retouching, smoke textures, or timeline video editing.',
    pipelineOrder: 3,
    pipelineRole: 'Draw vector marks, icons & custom type',
    featuredAsset: INSPIRATION_ASSETS.punkCat,
  },
  {
    id: 'id',
    code: 'Id',
    name: 'Adobe InDesign',
    shortName: 'InDesign',
    discipline: 'Editorial Grids & Print Publishing',
    engineType: 'Master Pages & Baseline Grids',
    tagline: 'Choreograph margins, Swiss grids, and flowing typography across books and lookbooks.',
    mentorSummary:
      'InDesign is the architect of long-form graphic design. It links your Photoshop photos and Illustrator logos onto strict column grids, handles contour text wraps, and exports press-ready CMYK PDFs with bleed.',
    iconBg: '#49021F',
    iconFg: '#FF3366',
    iconBorder: '#FF3366',
    accentHex: '#E11D48',
    deliverables: ['Fashion lookbooks', 'Art monographs', 'Magazines & zines', 'Brand guideline decks'],
    essentialShortcut: {
      keys: 'W',
      label: 'Toggle Guides & Print Preview',
    },
    mentorTip:
      'Lock body copy to a Baseline Grid and press W constantly—judging whitespace without magenta guide lines trains your editorial eye.',
    avoidUsingFor: 'Drawing intricate illustrations or animating motion reels.',
    pipelineOrder: 4,
    pipelineRole: 'Assemble grids, spreads & print layouts',
    featuredAsset: INSPIRATION_ASSETS.frenzyGallery,
  },
  {
    id: 'ae',
    code: 'Ae',
    name: 'Adobe After Effects',
    shortName: 'After Effects',
    discipline: 'Motion Graphics & 3D Spatial Compositing',
    engineType: 'Keyframe & Graph Editor',
    tagline: 'Give static posters gravity, 3D camera parallax, motion blur, and kinetic rhythm.',
    mentorSummary:
      'After Effects brings graphic design to life. Designers place artboards in 3D space, sculpt velocity curves with Easy Ease, and add depth-of-field white haze so typography and imagery move with editorial elegance.',
    iconBg: '#00005B',
    iconFg: '#9999FF',
    iconBorder: '#9999FF',
    accentHex: '#4F46E5',
    deliverables: ['Kinetic title sequences', '3D gallery reels', 'UI micro-prototypes', 'Visual effects & blur rigs'],
    essentialShortcut: {
      keys: 'F9',
      label: 'Apply Easy Ease Keyframe',
    },
    mentorTip:
      'Linear keyframes feel robotic. Open the Speed Graph and pull the handles so motion accelerates briskly and settles like silk.',
    avoidUsingFor: 'Cutting long 20-minute multi-camera interviews or print brochures.',
    pipelineOrder: 5,
    pipelineRole: 'Animate 3D motion, titles & optical blur',
    featuredAsset: INSPIRATION_ASSETS.frenzyGallery,
  },
  {
    id: 'pr',
    code: 'Pr',
    name: 'Adobe Premiere Pro',
    shortName: 'Premiere Pro',
    discipline: 'Non-Linear Video Editing & Pacing',
    engineType: 'Multi-Track Audio/Video Timeline',
    tagline: 'Cut footage to the beat, craft seamless transitions, and direct narrative pacing.',
    mentorSummary:
      'While After Effects animates individual shots, Premiere Pro assembles the whole story. Cut across video and audio tracks in real time, weave dip-to-white-blur dissolves, and synchronize visual edits to music.',
    iconBg: '#00005B',
    iconFg: '#EA77FF',
    iconBorder: '#9999FF',
    accentHex: '#9333EA',
    deliverables: ['Brand campaign films', 'Agency showreels', 'Social cutdowns', 'Documentary shorts'],
    essentialShortcut: {
      keys: 'C / V',
      label: 'Razor Cut & Selection Tool',
    },
    mentorTip:
      'Try a J-Cut—let the audio from the next scene enter a split second before the visual cuts. Your edits will immediately feel cinematic.',
    avoidUsingFor: 'Designing static vector logos or complex frame-by-frame typography rigs.',
    pipelineOrder: 6,
    pipelineRole: 'Cut showreels, rhythm & final film export',
    featuredAsset: INSPIRATION_ASSETS.angelsSmoke,
  },
  {
    id: 'lr',
    code: 'Lr',
    name: 'Adobe Lightroom',
    shortName: 'Lightroom',
    discipline: 'Color Grading & Photographic Lookbooks',
    engineType: 'Non-Destructive RAW Engine',
    tagline: 'Harmonize tone curves, milky highlights, and color palettes across entire photo shoots.',
    mentorSummary:
      'Lightroom is built for photography workflows at scale. Instead of editing one pixel layer at a time, you sculpt exposure, RGB tone curves, and misty highlight blooms, then sync that cohesive visual mood across 500 frames in one click.',
    iconBg: '#001E36',
    iconFg: '#31A8FF',
    iconBorder: '#31A8FF',
    accentHex: '#0369A1',
    deliverables: ['Cohesive campaign color grades', 'Editorial photo selects', 'Custom film presets', 'Monochrome tonal studies'],
    essentialShortcut: {
      keys: '\\',
      label: 'Toggle Before & After Grade',
    },
    mentorTip:
      'Lift the black point slightly on the Tone Curve and soften Clarity for an airy, white-haze editorial film finish without washing out skin tones.',
    avoidUsingFor: 'Adding winged figures into a scene or designing layout grids.',
    pipelineOrder: 1,
    pipelineRole: 'Cull, color-grade & harmonize raw photography',
    featuredAsset: INSPIRATION_ASSETS.punkCat,
  },
];

export const CLIENT_BRIEFS: ClientBrief[] = [
  {
    id: 'brief-1',
    client: 'Maison Lumière Paris',
    projectTitle: 'Volumetric Chiaroscuro Key Visual',
    scenario:
      'The art director photographed classical statues and rolling studio smoke separately. They need you to mask the wings cleanly, blend dense white mist between foreground knights and floating figures, and retouch lighting into one seamless poster.',
    visualAsset: INSPIRATION_ASSETS.angelsSmoke,
    visualCaption: 'Reference: Baroque monochrome composite & layered white smoke',
    correctProgramme: 'ps',
    successCritique:
      'Spot on. Photoshop excels at pixel-level masking, soft feathered brushes, and blend modes to weave smoke seamlessly around complex silhouettes.',
    wrongHints: {
      ai: 'Illustrator builds mathematical vectors—it cannot organically paint soft smoke masks or blend photographic light.',
      id: 'InDesign lays out pages and grids, not pixel-level photo compositing and smoke masking.',
      lr: 'Lightroom adjusts global tone and color, but it does not stack multi-photo layer composites with feathered masks.',
    },
    defaultWrongHint:
      'Close, but this task requires pixel-accurate layer masking and multi-image photo compositing. Look for the darkroom engine.',
  },
  {
    id: 'brief-2',
    client: 'Kitten Punk Eyewear',
    projectTitle: 'Scalable Emblem & Packaging Silhouette',
    scenario:
      'A rebellious streetwear eyewear label wants the spiky cat silhouette and chrome visor converted into a razor-sharp geometric brand mark that prints cleanly on a 12mm sunglass temple AND a 15-meter Tokyo billboard.',
    visualAsset: INSPIRATION_ASSETS.punkCat,
    visualCaption: 'Reference: Spiky silhouette & metallic wrap-around visor study',
    correctProgramme: 'ai',
    successCritique:
      'Exact match. Illustrator uses mathematical Bezier curves so the spiky emblem scales infinitely with zero pixelation from eyewear stamp to billboard.',
    wrongHints: {
      ps: 'A Photoshop raster file will blur or pixelate when enlarged to a 15-meter billboard unless built as pure vectors.',
      lr: 'Lightroom grades photos—it cannot trace or export infinite-scale vector logos.',
      pr: 'Premiere Pro edits video timelines rather than constructing scalable brand vectors.',
    },
    defaultWrongHint:
      'Remember: logos that scale from tiny hardware stamps to billboards must be drawn with resolution-independent Bezier vectors.',
  },
  {
    id: 'brief-3',
    client: 'Frenzy Editions Monograph',
    projectTitle: '48-Page Swiss Editorial Lookbook',
    scenario:
      'You have final retouched photography and vector logos ready. Now you must lay out a 48-page art book with a strict 6-column grid, automatic page numbers, text wrapping around statues, and press-ready 3mm CMYK bleed marks.',
    visualAsset: INSPIRATION_ASSETS.frenzyGallery,
    visualCaption: 'Reference: Stark-white gallery curation & editorial typography',
    correctProgramme: 'id',
    successCritique:
      'Textbook editorial instinct. InDesign is purpose-built for multi-page grids, master pages, contour text wrap, and commercial print specs.',
    wrongHints: {
      ps: 'Building 48 pages in Photoshop creates massive files and blurry text—always assemble multi-page print in a dedicated layout app.',
      ai: 'Illustrator handles single posters well, but lacks baseline grids, master pages, and long-form book pagination.',
      ae: 'After Effects outputs video frames, not CMYK print-ready publications with bleed.',
    },
    defaultWrongHint:
      'Think print architecture: master pages, baseline grids, flowing typography, and CMYK bleed belong to one specialist programme.',
  },
  {
    id: 'brief-4',
    client: 'Frenzy Paris Digital Showcase',
    projectTitle: 'Floating 3D Gallery Carousel Motion Reel',
    scenario:
      'The agency wants their white-void poster cards to orbit smoothly in 3D perspective with shallow white depth-of-field blur, kinetic typography reveals, and custom Easy Ease velocity curves for their homepage launch.',
    visualAsset: INSPIRATION_ASSETS.frenzyGallery,
    visualCaption: 'Reference: 3D tilted poster planes floating in luminous white space',
    correctProgramme: 'ae',
    successCritique:
      'Nailed it. After Effects gives you true 3D camera layers, motion blur, depth-of-field haze, and Speed Graph easing for bespoke motion design.',
    wrongHints: {
      pr: 'Premiere Pro cuts finished clips on a timeline, whereas building 3D orbiting planes and Easy Ease motion graphics lives in a compositing engine.',
      ps: 'Photoshop has minimal frame animation—it cannot animate 3D cameras with velocity curves and motion blur.',
      id: 'InDesign focuses on static editorial pages rather than 3D motion graphics.',
    },
    defaultWrongHint:
      'Whenever a brief asks for 3D planes, Easy Ease speed curves, and optical motion blur, reach for the motion compositing studio.',
  },
  {
    id: 'brief-5',
    client: 'Studio Noir Cinema',
    projectTitle: '30-Second Rhythm-Synced Director Showreel',
    scenario:
      'You just received 18 raw video clips and a pulsating electronic soundtrack. You need to slice rapid cuts on the beat, weave audio J-cuts, and place quick dip-to-white-blur transitions between fashion, baroque, and flash-lit scenes.',
    visualAsset: INSPIRATION_ASSETS.angelsSmoke,
    visualCaption: 'Reference: Multi-scene showreel pacing & dip-to-white cuts',
    correctProgramme: 'pr',
    successCritique:
      'Sharp director eye. Premiere Pro handles real-time multi-track cutting, audio waveform syncing, and rhythmic scene assembly effortlessly.',
    wrongHints: {
      ae: 'After Effects renders frame-by-frame for VFX and motion design—it gets bogged down editing multi-clip timelines with synced audio.',
      lr: 'Lightroom is for still photography catalogs, not rhythmic video cutting.',
    },
    defaultWrongHint:
      'Cutting multiple scenes to music with razor edits and timeline transitions is the heart of non-linear video editing.',
  },
  {
    id: 'brief-6',
    client: 'Flashpoint Magazine',
    projectTitle: 'Batch Color Grade 320 Flash Portraits',
    scenario:
      'A photographer just delivered 320 RAW portraits shot with harsh on-camera flash. They need a unified moody editorial grade—softened highlights, subtle milky white bloom, and balanced skin tones—synced across every shot in minutes.',
    visualAsset: INSPIRATION_ASSETS.punkCat,
    visualCaption: 'Reference: Raw flash portrait requiring tonal curve & milky bloom grade',
    correctProgramme: 'lr',
    successCritique:
      'Exactly right. Lightroom lets you craft one non-destructive RAW color recipe with tone curves and batch-sync it across hundreds of images instantly.',
    wrongHints: {
      ps: 'Opening 320 RAW photos one by one in Photoshop would take hours. Batch color grading and catalog syncing belong in Lightroom.',
      ai: 'Illustrator works on vector graphics rather than RAW camera exposure and color curves.',
    },
    defaultWrongHint:
      'When a photographer hands you hundreds of RAW photos that all need the same tonal mood and curve adjustments, pick the RAW grading catalog.',
  },
];

export function getProgrammeById(id: ProgrammeId): AdobeProgramme {
  return ADOBE_PROGRAMMES.find((p) => p.id === id) ?? ADOBE_PROGRAMMES[0];
}
