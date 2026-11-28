export type CourseCategory = 'Brows & Liner' | 'Lip & SMP' | 'Skin & Devices';

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  tuition: number;
  duration: string;
  accessPeriod: string;
  equipmentIncluded: string;
  kitHighlight: string;
  defaultSessionRate: number;
  summary: string;
  image: string;
  imageAlt: string;
  thinkificUrl: string;
  syllabusModules: {
    moduleNumber: string;
    title: string;
    detail: string;
  }[];
  kitContents: string[];
}

export interface TrustPillar {
  index: string;
  title: string;
  detail: string;
}

export interface Testimonial {
  id: string;
  name: string;
  track: string;
  location: string;
  outcome: string;
  quote: string;
  avatar?: string;
}

export interface LegalDocument {
  id: 'privacy' | 'terms' | 'accreditation';
  title: string;
  updated: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export type FaqCategory = 'Certification' | 'Kits & Hardware' | 'Payment Plans';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export const THINKIFIC_CATALOG_URL = 'https://thecentercourses.thinkific.com/collections';

export const BRAND_INFO = {
  shortName: 'The Center',
  fullName: 'The Center For Permanent and Corrective Cosmetics',
  tagline: 'Institute & Distributor for Esthetic Devices & Cosmetics',
  address: '6735 Conroy Windermere Rd Unit 213, Orlando, FL 32835',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=6735+Conroy+Windermere+Rd+Unit+213,+Orlando,+FL+32835',
  phoneDisplay: '1-754-777-9776',
  phoneHref: 'tel:+17547779776',
  email: 'Book@cfpacc.com',
  emailHref: 'mailto:Book@cfpacc.com',
  thinkificPortalUrl: THINKIFIC_CATALOG_URL,
  hours: 'Mon – Sat · 9:00 AM – 6:00 PM EST',
  footerCredit: '@Splashstudio · Design & Web Preview Sample',
};

export const TRUST_PILLARS: TrustPillar[] = [
  {
    index: '01.',
    title: 'AAM Board Certified Instruction',
    detail:
      'Led by Director Krista Thompson under American Academy of Micropigmentation standards—online globally with limited USA dates.',
  },
  {
    index: '02.',
    title: 'Starter Kit & Free Worldwide Shipping',
    detail:
      'Complete training comfortably in 48 hours with Alpha i, Halopen, Plamore Plasma Pen, and Permablend pigments shipped free.',
  },
  {
    index: '03.',
    title: 'Business-in-a-Box Launch Suite',
    detail:
      'Graduate with marketing flyers, video ads, starter photo portfolio, printed study manuals, and 24/7 Student Support App mentorship.',
  },
  {
    index: '04.',
    title: '1-Year Access & Mailed Certificate',
    detail:
      'Replay 4K procedural videos for 12 full months on Thinkific and receive an official foil-stamped Certificate of Specialization by mail.',
  },
];

export const COURSES: Course[] = [
  {
    id: 'bb-halopen',
    title: 'BB Halopen Course',
    category: 'Skin & Devices',
    tuition: 1500,
    duration: 'Online Certification + 1-Year Portal',
    accessPeriod: '1-Year Online Access',
    equipmentIncluded: 'Halopen Device + BB Halo Serums & Creams',
    kitHighlight: 'Halopen Device · BB Halo Serums & Cream · Business-in-a-Box',
    defaultSessionRate: 500,
    summary:
      'Become a Certified BB Halopen Practitioner. Use scientifically proven nano-needling with the Halopen to infuse proprietary tinted BB Halo serums and camouflage redness, pores, and hyperpigmentation.',
    image: '/assets/courses/bb_halopen.png',
    imageAlt: 'BB Halo Pen Contour treatment course banner from The Center',
    thinkificUrl: THINKIFIC_CATALOG_URL,
    syllabusModules: [
      {
        moduleNumber: '01',
        title: 'Epidermal Permeability & Nano-Channeling',
        detail: 'Maximizing BB Halo serum absorption with zero downtime and high client comfort.',
      },
      {
        moduleNumber: '02',
        title: 'Halopen Speed & Pass Calibration',
        detail: 'Adjusting oscillation rate across forehead, cheek, and periorbital tissue zones.',
      },
      {
        moduleNumber: '03',
        title: 'BB Halo Serum & Brightening Layering',
        detail: 'Customizing proprietary BB Halo serums and finishing creams by skin tone.',
      },
      {
        moduleNumber: '04',
        title: 'Package Pricing & Client Retention',
        detail: 'Building recurring monthly complexion memberships and multi-session treatment plans.',
      },
    ],
    kitContents: [
      'Halopen Precision Nano-Needling Device',
      'Sterile Sealed Nano Cartridges',
      'Proprietary BB Halo Serums & Finishing Cream Set',
      'Client Intake, Consent & Aftercare Guidebook',
      'Business-in-a-Box: Flyers, Video Ads, Starter Portfolio & 24/7 App',
      '1-Year Thinkific Access & Certificate of Specialization',
    ],
  },
  {
    id: 'brow-mapping',
    title: 'Brow Mapping Course',
    category: 'Brows & Liner',
    tuition: 500,
    duration: 'Focused Mastery Module + 1-Year Portal',
    accessPeriod: '1-Year Online Access',
    equipmentIncluded: 'Precision Mapping Kit & Digital Guides',
    kitHighlight: 'Mapping Calipers · Pre-Inked String · 1-Year Online Access',
    defaultSessionRate: 500,
    summary:
      'Master facial morphology, asymmetrical bone correction, and crisp architectural brow pre-draw outlines before every microblading or shading procedure.',
    image: '/assets/courses/brow_mapping.png',
    imageAlt: 'Brow Mapping precision measurement course banner from The Center',
    thinkificUrl: THINKIFIC_CATALOG_URL,
    syllabusModules: [
      {
        moduleNumber: '01',
        title: 'Cranial Landmarks & Golden Proportions',
        detail: 'Locating true bulb, arch apex, and tail termination points across varied face shapes.',
      },
      {
        moduleNumber: '02',
        title: 'Correcting Muscular & Orbital Asymmetry',
        detail: 'Balancing frontalis muscle movement with upright seated alignment checks.',
      },
      {
        moduleNumber: '03',
        title: '12-Minute String & Caliper Workflow',
        detail: 'Streamlining pre-draw speed so appointments remain calm and profitable.',
      },
      {
        moduleNumber: '04',
        title: 'Client Sign-Off & Photography Angles',
        detail: 'Capturing distortion-free alignment photos for client approval and portfolio posts.',
      },
    ],
    kitContents: [
      'Golden Ratio Brow Mapping Calipers',
      'Pre-Inked Precision Mapping Thread & Concealing Pencils',
      'Printable Facial Morphology Practice Workbook',
      '1-Year Thinkific Access & Certificate of Specialization',
    ],
  },
  {
    id: 'brow-correction',
    title: 'Brow Correction Course',
    category: 'Brows & Liner',
    tuition: 1500,
    duration: 'Advanced Corrective Training + 1-Year Portal',
    accessPeriod: '1-Year Online Access',
    equipmentIncluded: 'Alpha i PMU Machine + Needles & Permablend Set',
    kitHighlight: 'Alpha i PMU Machine · Needles · Permablend Pigment Set',
    defaultSessionRate: 600,
    summary:
      'Become an expert brow artist with the advanced skillset of brow correction. Includes the Alpha i PMU Machine, needles, and Permablend pigment set.',
    image: '/assets/courses/brow_correction.png',
    imageAlt: 'Brow Correction permanent makeup training banner from The Center',
    thinkificUrl: THINKIFIC_CATALOG_URL,
    syllabusModules: [
      {
        moduleNumber: '01',
        title: 'Pigment Oxidation & Undertone Diagnostics',
        detail: 'Identifying legacy carbon, iron oxide, and titanium dioxide shifts in healed work.',
      },
      {
        moduleNumber: '02',
        title: 'Neutralization Color Wheel Mastery',
        detail: 'Selecting warm orange, olive, and golden modifiers without over-saturating skin.',
      },
      {
        moduleNumber: '03',
        title: 'Alpha i Corrective Shading & Rebalancing',
        detail: 'Reshaping uneven arches and knowing when to neutralize vs. stage lifting first.',
      },
      {
        moduleNumber: '04',
        title: 'Multi-Session Corrective Client Plans',
        detail: 'Setting realistic healed expectations and pricing corrective packages profitably.',
      },
    ],
    kitContents: [
      'Alpha i Digital PMU Machine & Sterile Needles',
      'Permablend Brow Corrector & Neutralizer Pigment Set',
      'Corrective Undertone Swatch Reference Guide',
      'Practice Skins & Mapping Templates',
      'Business-in-a-Box: Flyers, Video Ads, Starter Portfolio & 24/7 App',
      '1-Year Thinkific Access & Certificate of Specialization',
    ],
  },
  {
    id: 'eyeliner-course',
    title: 'Eyeliner Course',
    category: 'Brows & Liner',
    tuition: 2500,
    duration: 'Clinical Micropigmentation + 1-Year Portal',
    accessPeriod: '1-Year Online Access',
    equipmentIncluded: 'Alpha i PMU Machine + Needles & Pigment Kit',
    kitHighlight: 'Alpha i PMU Machine · Needles · Permablend Liner Kit',
    defaultSessionRate: 650,
    summary:
      'Earn your permanent eyeliner treatment and lash enhancement micropigmentation techniques in our convenient online course with Alpha i PMU Machine included.',
    image: '/assets/courses/eyeliner.png',
    imageAlt: 'Permanent Eyeliner micropigmentation course banner from The Center',
    thinkificUrl: THINKIFIC_CATALOG_URL,
    syllabusModules: [
      {
        moduleNumber: '01',
        title: 'Ocular Safety & Three-Point Stretching',
        detail: 'Protecting the globe, topical numbing protocols, and taut lash-line anchoring.',
      },
      {
        moduleNumber: '02',
        title: 'Invisible Lash Line vs. Classic Wing',
        detail: 'Implanting pigment cleanly between cilia follicles without migration.',
      },
      {
        moduleNumber: '03',
        title: 'Pigment Chemistry for Cool & Warm Blacks',
        detail: 'Selecting hybrid vs. inorganic formulations to prevent blue-gray undertone shifts.',
      },
      {
        moduleNumber: '04',
        title: 'Healed Touch-Ups & Cross-Selling',
        detail: 'Pairing eyeliner services with brow clients to lift average ticket value.',
      },
    ],
    kitContents: [
      'Alpha i Digital PMU Machine & Precision Handpiece',
      'Permablend Eyeliner Black & Warm Espresso Modifiers',
      'Sterile 1RL & Tight-3RL Liner Cartridges',
      'Ocular Shields, Practice Eye Forms & Sterile Applicators',
      'Business-in-a-Box: Flyers, Video Ads, Starter Portfolio & 24/7 App',
      '1-Year Thinkific Access & Certificate of Specialization',
    ],
  },
  {
    id: 'fusion-brows',
    title: 'Fusion Brows Course',
    category: 'Brows & Liner',
    tuition: 1500,
    duration: 'Advanced Hybrid Certification + 1-Year Portal',
    accessPeriod: '1-Year Online Access',
    equipmentIncluded: 'Alpha i PMU Machine + Tina Davies & Permablend Kit',
    kitHighlight: 'Alpha i PMU Machine · Tina Davies Microblade · Permablend',
    defaultSessionRate: 600,
    summary:
      'Integrate Microblading and Ombré Powder Brows into one cohesive hybrid brow design. Includes the Alpha i PMU Machine, needles, Tina Davies microblade set, and Permablend pigments.',
    image: '/assets/courses/fusion_brows.png',
    imageAlt: 'Fusion Brows hybrid microblading and shading course banner from The Center',
    thinkificUrl: THINKIFIC_CATALOG_URL,
    syllabusModules: [
      {
        moduleNumber: '01',
        title: 'Golden Ratio Brow Architecture',
        detail: 'Precision string mapping for asymmetrical bone structure and natural arch balance.',
      },
      {
        moduleNumber: '02',
        title: 'Tina Davies Microblade Stroke Patterning',
        detail: 'Crisp manual hairstroke flow in the bulb and spine without dermal scarring.',
      },
      {
        moduleNumber: '03',
        title: 'Alpha i Ombré Shading Integration',
        detail: 'Blending seamless machine powder pixels behind hairstrokes for fuller dimension.',
      },
      {
        moduleNumber: '04',
        title: 'Healed Touch-Ups & Portfolio Capture',
        detail: 'Six-week perfecting protocols and high-converting studio photography.',
      },
    ],
    kitContents: [
      'Alpha i Digital PMU Machine & Sterile Needles',
      'Tina Davies Professional Microblade Set',
      'Permablend Brow Pigment Starter Collection',
      'Brow Mapping String, Calipers & Practice Skins',
      'Business-in-a-Box: Flyers, Video Ads, Starter Portfolio & 24/7 App',
      '1-Year Thinkific Access & Certificate of Specialization',
    ],
  },
  {
    id: 'fibroblast-plasma',
    title: 'Fibroblast Course',
    category: 'Skin & Devices',
    tuition: 4500,
    duration: 'Advanced Device Certification + 1-Year Portal',
    accessPeriod: '1-Year Online Access',
    equipmentIncluded: 'Plamore Plasma Pen + Student Starter Kit',
    kitHighlight: 'Plamore Plasma Pen · Precision Probes · Business-in-a-Box',
    defaultSessionRate: 1150,
    summary:
      'Learn Plasma Fibroblast non-invasive skin lift and tightening treatments for eyelids, neck, and facial rejuvenation. Course includes your student starter kit and Plamore Plasma Pen.',
    image: '/assets/courses/fibroblast.png',
    imageAlt: 'Plasma Fibroblast skin tightening course banner from The Center',
    thinkificUrl: THINKIFIC_CATALOG_URL,
    syllabusModules: [
      {
        moduleNumber: '01',
        title: 'Plasma Physics & Sublimation Science',
        detail: 'Understanding micro-arc thermal contraction, fibroblast stimulation, and collagen remodeling.',
      },
      {
        moduleNumber: '02',
        title: 'Upper/Lower Eyelid & Facial Zone Mapping',
        detail: 'Safe energy settings and dot-grid geometry around delicate periorbital and jawline tissue.',
      },
      {
        moduleNumber: '03',
        title: 'Fitzpatrick Risk Screening & PIH Prevention',
        detail: 'Contraindication screening, pre-conditioning regimens, and pigment-safe healing protocols.',
      },
      {
        moduleNumber: '04',
        title: 'Treatment Bundling & Client Retention',
        detail: 'Structuring $900–$1,200 lift packages with retail recovery serums and marketing assets.',
      },
    ],
    kitContents: [
      'Plamore Fibroblast Plasma Pen (Multi-Frequency Device)',
      'Sterile Fine-Point & Fractional Thermal Tips',
      'Pre-Treatment Prep & Post-Sublimation Recovery Kit',
      'Comprehensive Fitzpatrick & Contraindication Charts',
      'Business-in-a-Box: Flyers, Video Ads, Starter Portfolio & 24/7 App',
      '1-Year Thinkific Access & Certificate of Specialization',
    ],
  },
  {
    id: 'lip-blush',
    title: 'Lip Blush Course',
    category: 'Lip & SMP',
    tuition: 2500,
    duration: 'Self-Paced Certification + 1-Year Portal',
    accessPeriod: '1-Year Online Access',
    equipmentIncluded: 'Alpha i PMU Machine + Permablend Lip Kit',
    kitHighlight: 'Alpha i PMU Machine · Permablend Pigments · Business-in-a-Box',
    defaultSessionRate: 650,
    summary:
      'Master sheer watercolor lip blushing, dark lip melanin neutralization, and crisp vermilion border shaping with the Alpha i PMU Machine, Permablend pigments, and student support.',
    image: '/assets/courses/lip_blush.png',
    imageAlt: 'Lip Blush permanent makeup certification banner from The Center',
    thinkificUrl: THINKIFIC_CATALOG_URL,
    syllabusModules: [
      {
        moduleNumber: '01',
        title: 'Lip Anatomy & Undertone Diagnostics',
        detail: 'Assessing Fitzpatrick I–VI mucosal undertones, cool-blue neutralization, and scar-free stretch technique.',
      },
      {
        moduleNumber: '02',
        title: 'Permablend Pigment Formulation',
        detail: 'Mixing warm modifiers, rosewood blends, and velvet nudes for consistent healed tonal retention.',
      },
      {
        moduleNumber: '03',
        title: 'Alpha i Calibration & Pixelation',
        detail: 'Needle cartridge selection (1RL / 3RL), stroke speed control, and multi-pass saturation mapping.',
      },
      {
        moduleNumber: '04',
        title: 'Client Consults, Aftercare & Business Launch',
        detail: 'Consent templates, cold-sore prophylaxis guidance, and deploying your marketing flyers and video ads.',
      },
    ],
    kitContents: [
      'Alpha i Digital PMU Machine & Power Console',
      'Permablend Curated Lip Blush & Neutralizer Pigment Set',
      'Sterile Precision Membrane Cartridges (1RL & 3RL)',
      'Pre-Draw Pencils, Practice Skins & Mapping Calipers',
      'Business-in-a-Box: Flyers, Video Ads, Starter Portfolio & 24/7 App',
      '1-Year Thinkific Access & Certificate of Specialization',
    ],
  },
  {
    id: 'mastering-microblading',
    title: 'Mastering Microblading',
    category: 'Brows & Liner',
    tuition: 1500,
    duration: 'Comprehensive Certification + 1-Year Portal',
    accessPeriod: '1-Year Online Access',
    equipmentIncluded: 'Microblading Starter Kit & Permablend Pigments',
    kitHighlight: 'Microblade Handpieces · Tina Davies Blades · Permablend Set',
    defaultSessionRate: 600,
    summary:
      'Build precision hand-tool control, realistic hairstroke flow patterns, dermal depth consistency, and healed retention for natural manual microblading.',
    image: '/assets/courses/mastering_microblading.png',
    imageAlt: 'Mastering Microblading certification banner from The Center',
    thinkificUrl: THINKIFIC_CATALOG_URL,
    syllabusModules: [
      {
        moduleNumber: '01',
        title: 'Skin Layers & Blade Depth Precision',
        detail: 'Anchoring pigment strictly in the upper dermis without scarring or gray healing.',
      },
      {
        moduleNumber: '02',
        title: 'Natural Hairstroke Spine Flow',
        detail: 'Constructing crisp bulb transitions, overlapping upper-lower strokes, and feathery tails.',
      },
      {
        moduleNumber: '03',
        title: 'Pigment Selection & Fitzpatrick Matching',
        detail: 'Choosing warm and neutral modifiers for predictable long-term color retention.',
      },
      {
        moduleNumber: '04',
        title: 'Aftercare & 6-Week Perfecting Touch-Up',
        detail: 'Client healing workflows and capturing crisp healed portfolio results.',
      },
    ],
    kitContents: [
      'Ergonomic Microblading Handpieces & Sterile Blades',
      'Permablend Microblading Pigment Starter Set',
      'Brow Mapping Calipers, String & Practice Skins',
      'Business-in-a-Box: Flyers, Video Ads, Starter Portfolio & 24/7 App',
      '1-Year Thinkific Access & Certificate of Specialization',
    ],
  },
  {
    id: 'microneedling-course',
    title: 'Microneedling Course',
    category: 'Skin & Devices',
    tuition: 1500,
    duration: 'Clinical Skin Lab + 1-Year Portal',
    accessPeriod: '1-Year Online Access',
    equipmentIncluded: 'Halopen Microneedling Device + Needles & Serums',
    kitHighlight: 'Halopen Device · Needles · Peptide Serums · Business-in-a-Box',
    defaultSessionRate: 500,
    summary:
      'Earn your micro-needling certification with our convenient online course. Included with the course is the Halopen Microneedling device, needles, and clinical serums.',
    image: '/assets/courses/microneedling.png',
    imageAlt: 'Microneedling Halopen certification course banner from The Center',
    thinkificUrl: THINKIFIC_CATALOG_URL,
    syllabusModules: [
      {
        moduleNumber: '01',
        title: 'Collagen Induction & Wound Cascade',
        detail: 'Depth mapping from 0.25mm orbital zones to 1.5mm cheek scar remodeling.',
      },
      {
        moduleNumber: '02',
        title: 'Halopen Technique & Cross-Hatch Precision',
        detail: 'Gliding speeds, pinpoint erythema endpoints, and sterile serum delivery.',
      },
      {
        moduleNumber: '03',
        title: 'Corrective Protocols for Texture & Scarring',
        detail: 'Combining hyaluronic and peptide infusions safely across Fitzpatrick I–VI.',
      },
      {
        moduleNumber: '04',
        title: 'Series Packaging & Recurring Revenue',
        detail: 'Converting single facials into 3-session and 6-session corrective packages.',
      },
    ],
    kitContents: [
      'Halopen Automated Microneedling Device',
      'Sterile Sealed 12-Pin & Nano Needling Cartridges',
      'Clinical Peptide & Hyaluronic Infusion Serums',
      'Client Intake, Consent & Aftercare Guidebook',
      'Business-in-a-Box: Flyers, Video Ads, Starter Portfolio & 24/7 App',
      '1-Year Thinkific Access & Certificate of Specialization',
    ],
  },
  {
    id: 'ombre-powder-brows',
    title: 'Ombre Powder Brows Course',
    category: 'Brows & Liner',
    tuition: 1500,
    duration: 'Machine Shading Certification + 1-Year Portal',
    accessPeriod: '1-Year Online Access',
    equipmentIncluded: 'Alpha i PMU Machine + Permablend Brow Set',
    kitHighlight: 'Alpha i PMU Machine · Needles · Permablend Brow Pigments',
    defaultSessionRate: 600,
    summary:
      'Deliver soft, airbrushed ombré powder brows with calibrated pendulum shading, effortless gradient fronts, and crisp lower borders suited for every skin type.',
    image: '/assets/courses/ombre_powder_brows.png',
    imageAlt: 'Powder Brow ombré shading certification banner from The Center',
    thinkificUrl: THINKIFIC_CATALOG_URL,
    syllabusModules: [
      {
        moduleNumber: '01',
        title: 'Pendulum Motion & Pixel Density',
        detail: 'Controlling voltage, hand speed, and needle extension for velvety healed shading.',
      },
      {
        moduleNumber: '02',
        title: 'Soft Bulb Gradient & Crisp Tail Definition',
        detail: 'Layering airy front transitions without harsh boxy outlines.',
      },
      {
        moduleNumber: '03',
        title: 'Oily & Mature Skin Adjustments',
        detail: 'Adapting cartridge taper and pass count for high-retention healed results.',
      },
      {
        moduleNumber: '04',
        title: 'Client Consultations & Studio Launch',
        detail: 'Pricing ombré brow appointments and deploying your Business-in-a-Box marketing kit.',
      },
    ],
    kitContents: [
      'Alpha i Digital PMU Machine & Sterile Cartridges',
      'Permablend Ombré Brow Pigment Collection',
      'Mapping String, Calipers & Practice Pads',
      'Business-in-a-Box: Flyers, Video Ads, Starter Portfolio & 24/7 App',
      '1-Year Thinkific Access & Certificate of Specialization',
    ],
  },
  {
    id: 'rwnd-tattoo-lifting',
    title: 'RWND Saline Tattoo Lifting Course',
    category: 'Skin & Devices',
    tuition: 1500,
    duration: 'Corrective Removal Certification + 1-Year Portal',
    accessPeriod: '1-Year Online Access',
    equipmentIncluded: 'Alpha i PMU Machine + RWND Saline Lifting Kit',
    kitHighlight: 'Alpha i PMU Machine · RWND Saline Solution · Business-in-a-Box',
    defaultSessionRate: 550,
    summary:
      'Take your career to the expert level by learning how to lift unwanted permanent makeup and body pigment safely utilizing the RWND saline lifting method.',
    image: '/assets/courses/rwnd_tattoo_lifting.png',
    imageAlt: 'RWND Saline Tattoo Lifting certification banner from The Center',
    thinkificUrl: THINKIFIC_CATALOG_URL,
    syllabusModules: [
      {
        moduleNumber: '01',
        title: 'Osmotic Saline Extraction Science',
        detail: 'Understanding how hypertonic RWND solution draws encapsulated pigment to the surface.',
      },
      {
        moduleNumber: '02',
        title: 'Alpha i Safe Lifting Depth & Cartridges',
        detail: 'Preventing scarring while lifting saturated brow, liner, lip, and small tattoo pigment.',
      },
      {
        moduleNumber: '03',
        title: 'Healing Stages & Session Spacing',
        detail: 'Managing dry crust protection and 8-week tissue recovery intervals.',
      },
      {
        moduleNumber: '04',
        title: 'Removal-to-Correction Revenue Workflow',
        detail: 'Converting removal clients into fresh brow or lip correction bookings.',
      },
    ],
    kitContents: [
      'Alpha i Digital PMU Machine & Sterile Lifting Needles',
      'RWND Saline Tattoo Lifting Clinical Solution Set',
      'Post-Extraction Aftercare & Skin Soothing Balms',
      'Business-in-a-Box: Flyers, Video Ads, Starter Portfolio & 24/7 App',
      '1-Year Thinkific Access & Certificate of Specialization',
    ],
  },
  {
    id: 'scalp-micropigmentation',
    title: 'Scalp Micropigmentation Training',
    category: 'Lip & SMP',
    tuition: 2500,
    duration: 'SMP Practitioner Certification + 1-Year Portal',
    accessPeriod: '1-Year Online Access',
    equipmentIncluded: 'Alpha i SMP Machine + Starter Kit & Pigment Set',
    kitHighlight: 'Alpha i SMP Machine · Scalp Doctors Kit · Business-in-a-Box',
    defaultSessionRate: 900,
    summary:
      'SMP Training prepares you for a rewarding career providing scalp micropigmentation treatments. Included with the course is the Alpha i SMP Machine, starter kit, and pigment set.',
    image: '/assets/courses/scalp_micropigmentation.png',
    imageAlt: 'Scalp Micropigmentation SMP training banner from The Center',
    thinkificUrl: THINKIFIC_CATALOG_URL,
    syllabusModules: [
      {
        moduleNumber: '01',
        title: 'Hairline Design & Norwood Scale Planning',
        detail: 'Designing age-appropriate, feathered natural hairlines and crown density gradients.',
      },
      {
        moduleNumber: '02',
        title: 'Follicle Impression Depth Control',
        detail: 'Preventing pigment blowout through dermal-epidermal junction timing and dwell discipline.',
      },
      {
        moduleNumber: '03',
        title: 'Multi-Session Dilution & Blending',
        detail: 'Three-session layering strategy to match native stubble tone across all skin tones.',
      },
      {
        moduleNumber: '04',
        title: 'Scar Camouflage & High-Ticket Consultation',
        detail: 'FUE/FUT transplant scar blending and packaging multi-session client treatment plans.',
      },
    ],
    kitContents: [
      'Alpha i SMP Machine calibrated for Follicle Dot Matrix',
      'Dedicated SMP Pigment Dilution Set',
      'Micro-3RL & Single-Point Sterile SMP Needles',
      'Practice Scalp Forms & Calibration Guides',
      'Business-in-a-Box: Flyers, Video Ads, Starter Portfolio & 24/7 App',
      '1-Year Thinkific Access & Certificate of Specialization',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'lorrie-francis',
    name: 'Lorrie Francis',
    track: 'Certified Practitioner',
    location: 'Verified Academy Graduate',
    outcome: '5.0 Stars · Guidance by Director Krista Thompson',
    quote:
      'The Center For Permanent And Corrective Cosmetics provided me the knowledge and confidence to make my own business. The instructors are there to help students become subject-matter experts, and the guidance from the director, Miss Krista Thompson, is invaluable.',
  },
  {
    id: 'jennifer-molina',
    name: 'Jennifer Molina',
    track: 'Certified Practitioner',
    location: 'Verified Academy Graduate',
    outcome: '5.0 Stars · Responsive Admissions & Training',
    quote:
      'Before choosing The Center, I spent weeks researching academies. In the weeks leading up to training, I would call or text with questions and they always responded on time. A 5-star all-around training center—thank you for the knowledge, skills, and techniques!',
  },
  {
    id: 'kola-phillips',
    name: 'Kola Phillips',
    track: 'Microblading Practitioner',
    location: 'Verified Academy Graduate',
    outcome: '5.0 Stars · Detailed Hands-On Instruction',
    quote:
      "If you're looking for microblading training, The Center For Permanent And Corrective Cosmetics is the best! The environment is clean and totally welcoming, and every instructor explained every detail of the microblading process.",
  },
  {
    id: 'jayvee-marie',
    name: 'Jayvee Marie',
    track: 'Microneedling Course Graduate',
    location: 'Verified Online Graduate',
    outcome: '5.0 Verified Review · Equipped for Microneedling',
    avatar: '/assets/reviews/jayvee_marie.jpg',
    quote:
      "Enrolling in the Microneedling course at the Center of Permanent and Corrective Cosmetics was an absolute game-changer for me! The comprehensive curriculum and hands-on training gave me the confidence and tools to excel in this dynamic field.",
  },
  {
    id: 'mia-parker',
    name: 'Mia Parker',
    track: 'Mastering Microblading Graduate',
    location: 'Verified Graduate Review',
    outcome: '5.0 Verified Review · Thrilled Studio Clients',
    avatar: '/assets/reviews/mia_parker.jpg',
    quote:
      'I never thought I could master the art of microblading until I joined this course. The training, guidance, and support I received were truly exceptional. My confidence as a microblading artist has skyrocketed, and my clients are thrilled with the results!',
  },
  {
    id: 'jeanice-conquest',
    name: 'Jeanice Conquest',
    track: 'Training Class Graduate',
    location: 'Verified Facebook Review',
    outcome: '5.0 Stars · Post-Class Mentorship',
    quote:
      'Great class and Krista is very helpful even after the class. I will definitely take another class with her.',
  },
];

export const LEGAL_DOCUMENTS: Record<LegalDocument['id'], LegalDocument> = {
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    updated: 'Effective 2026',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'The Center For Permanent and Corrective Cosmetics collects contact details you voluntarily submit through admissions inquiries, distributor requests, or Thinkific course enrollment, including your name, phone number, email address, and selected certification track.',
      },
      {
        heading: 'How Information Is Used',
        body: 'Submitted details are used exclusively to respond to admissions questions, coordinate physical equipment and Permablend starter kit fulfillment, and grant 1-year online Thinkific portal and Student Support App access.',
      },
      {
        heading: 'Data Protection & Contact',
        body: 'We never sell or rent student or distributor information to third-party brokers. To update or request deletion of your records, email Book@cfpacc.com or call 1-754-777-9776.',
      },
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms & Conditions',
    updated: 'Effective 2026',
    sections: [
      {
        heading: 'Course Enrollment & Tuition',
        body: 'Tuition covers self-paced online instruction (completable in ~48 hours with 1-year Thinkific curriculum access), your designated physical device (Alpha i PMU Machine, Plamore Plasma Pen, or Halopen where included), Permablend pigments, printed study manuals, Business-in-a-Box marketing assets, and a mailed foil-stamped Certificate of Specialization.',
      },
      {
        heading: 'Kit Fulfillment & Equipment Warranty',
        body: 'Physical hardware and starter kits ship free worldwide or are prepared for local pickup at our Orlando, FL institute. Opened sterile needle cartridges and cosmetic pigments are non-returnable for health and safety compliance.',
      },
      {
        heading: 'Intellectual Property & Business-in-a-Box License',
        body: 'Enrolled graduates receive a commercial license to customize the included marketing flyers, vertical video ads, and starter portfolio templates for promoting their own independent studio services.',
      },
    ],
  },
  accreditation: {
    id: 'accreditation',
    title: 'Training & Licensing Disclosure',
    updated: 'Effective 2026',
    sections: [
      {
        heading: 'Board Certified Instruction & Certificate of Specialization',
        body: 'Programs follow American Academy of Micropigmentation (AAM) industry standards and are led by AAM Board Certified Instructor Krista Thompson. Graduates receive an accredited, foil-stamped Certificate of Specialization by mail upon completion.',
      },
      {
        heading: 'State & Municipal Licensing Responsibility',
        body: 'No previous experience is required to enroll; however, scope of practice, bloodborne pathogen certification, tattoo/PMU establishment registration, and oversight rules vary by state and country. Each student is responsible for verifying local regulatory requirements prior to practicing.',
      },
      {
        heading: 'Income & Payback Estimator Notice',
        body: 'The Procedure Payback / Income ROI Estimator is an educational planning model based on published industry procedure fees ($250–$1,500) and client volume. Individual revenue depends on local market pricing, licensing status, and studio marketing execution.',
      },
    ],
  },
};

export const FAQS: FaqItem[] = [
  {
    id: 'faq-where-attend',
    category: 'Certification',
    question: 'Where can I attend The Center training courses?',
    answer:
      'We currently offer self-paced Online Training worldwide across the globe, plus limited in-person training dates within the USA hosted at our Orlando, FL institute. Both options include virtual instructor assistance to support your technique.',
  },
  {
    id: 'faq-aam-membership',
    category: 'Certification',
    question: 'What is the American Academy of Micropigmentation (AAM) standard?',
    answer:
      'The American Academy of Micropigmentation (AAM) is a governing board for permanent makeup professionals that establishes the highest caliber of industry standards and clinical excellence. Our courses are led by AAM Board Certified Instructor and Director Krista Thompson.',
  },
  {
    id: 'faq-qualified',
    category: 'Certification',
    question: 'Am I qualified to become a PMU Artist at The Center?',
    answer:
      'No previous experience is needed to enroll in our training programs—we teach every foundational and advanced technique inside your chosen specialization course. Because licensing and bloodborne pathogen rules vary by state or country, each student is responsible for confirming local regulations in their chosen region of practice (call 1-754-777-9776 for general guidance).',
  },
  {
    id: 'faq-access-duration',
    category: 'Certification',
    question: 'How long will I have access to the online course and how fast can I finish?',
    answer:
      'Courses are designed to be completed comfortably in approximately 48 hours (2 full days) at your own pace. Your online Thinkific access, video demonstrations, and Course Study Manuals remain available 24/7 for 1 full year as you launch and serve clients.',
  },
  {
    id: 'faq-starter-kit',
    category: 'Kits & Hardware',
    question: 'Do you provide a student starter kit and free shipping for training?',
    answer:
      'Yes. Kit-inclusive enrollments provide everything you need to complete your course and begin performing treatments with FREE worldwide shipping at no extra cost—including your clinical device (Alpha i, Halopen, or Plamore Plasma Pen), needles, Permablend pigments, printed study manuals, and a mailed foil-stamped Certificate of Specialization. Where offered, a training-and-certification option without kit is also available.',
  },
  {
    id: 'faq-partner-brands',
    category: 'Kits & Hardware',
    question: 'Which professional brands are included and discounted for graduates?',
    answer:
      'Graduates gain exclusive discounted student pricing across our partner brands: Alpha i PMU Machines, BB Halo serums, Halopen microneedling devices, Plamore Plasma Pen, Permablend Pigments, Scalp Doctors SMP, and Tina Davies Microblades.',
  },
  {
    id: 'faq-whats-included',
    category: 'Kits & Hardware',
    question: "What's included in the Business-in-a-Box and Student Support suite?",
    answer:
      'Every full enrollment covers 7 core deliverables: (1) Complete Starter Kit Included, (2) 1-Year Online Access, (3) Marketing Materials (Flyers & Video Ads), (4) Starter Photo Portfolio, (5) Course Study Manuals, (6) 24/7 Ongoing Support via The Center App, and (7) Mailed Foil-Stamped Certification of Specialization.',
  },
  {
    id: 'faq-financing',
    category: 'Payment Plans',
    question: 'Do you accept PayPal Financing or installment payment plans?',
    answer:
      'Yes. We accept PayPal Financing and Shop Pay Installments directly at checkout—making it easy to finance your startup kit or enroll in more than one certification track. Contact Book@cfpacc.com or call 1-754-777-9776 if you need help setting up multi-course bundles.',
  },
  {
    id: 'faq-procedure-income',
    category: 'Payment Plans',
    question: 'How much does a PMU treatment earn and how fast do students recover tuition?',
    answer:
      'Average permanent makeup and corrective cosmetic procedures earn $250 to $1,500 per single session depending on service type and artist mastery, plus recurring annual touch-up appointments. Because hardware and starter supplies ship free with tuition, students commonly recoup their course investment within their first 2 to 4 clients.',
  },
];

