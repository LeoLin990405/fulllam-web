import type { SiteData } from '../../types/siteData';
import { IMAGE_CATALOG } from '../imageCatalog';
import { DEFAULT_SPECTRUM_POINTS } from '../defaultSpectrum';
import { PALETTE } from '../../styles/palette';

export const EN_SITE_DATA: SiteData = {
  version: 1,
  updatedAt: '2026-03-04T08:00:00.000Z',
  brand: {
    name: 'FullLam',
    tagline: 'Advanced Optical Full Lamination Solutions & UV-Cut Spectrum Analytics',
    copyright: '© 2026 FullLam Technology. All rights reserved.',
  },
  hero: {
    badge: 'Optical Bonding & UV-Cut Engineering',
    title: 'Optical Full Lamination Technology',
    subtitle: 'Index-Matched Display Bonding · Superior Clarity & Zero-Parallax Touch',
    description:
      'By replacing internal air gaps with precision Optical Clear Adhesive (OCA) films or Optical Clear Resin (OCR), full lamination eliminates multi-interface Fresnel reflections—delivering superior outdoor contrast, impact durability, and ultra-slim module integration.',
    primaryCta: 'Explore Bonding Process',
    secondaryCta: 'View Optical Benefits',
    imageUrl: IMAGE_CATALOG.heroShowcase.url,
    imageAlt:
      'Multi-layer optical glass lens assembly illuminated by laser beam illustrating low-reflection optical interfaces',
    layers: [
      {
        id: 'cover-glass',
        name: 'Cover Glass (Cover Lens)',
        thickness: '0.55 - 1.1 mm',
        material: 'Chemically Strengthened Aluminosilicate / AR+AF Coating',
        role: 'Scratch protection, anti-reflection surface treatment, and unified bezel aesthetics',
        color: '#38bdf8',
      },
      {
        id: 'adhesive-layer',
        name: 'Optical Bonding Layer (OCA / OCR)',
        thickness: '25 - 250 μm',
        material: 'UV-Cut OCA Film / Curable OCR Resin',
        role: 'Refractive-index matching (n≈1.48) eliminating air-gap reflection and blocking UV-A',
        color: '#2563eb',
      },
      {
        id: 'touch-sensor',
        name: 'Touch Sensor Layer',
        thickness: '50 - 150 μm',
        material: 'ITO / Metal-Mesh Capacitive Touch Sensor',
        role: 'Zero-parallax multi-touch signal sensing with crisp optical coupling',
        color: '#0ea5e9',
      },
      {
        id: 'display-panel',
        name: 'Display Panel',
        thickness: '0.4 - 1.2 mm',
        material: 'AMOLED / LTPS-LCD / Micro-OLED',
        role: 'High-contrast, wide-gamut pixel illumination output',
        color: '#1e293b',
      },
    ],
  },
  benefits: [
    {
      id: 'optical-clarity',
      icon: 'eye',
      title: 'Superior Optical Clarity',
      metric: '+30% Contrast',
      description:
        'Eliminates air-gap interface reflections to boost effective contrast by up to 30%, revealing rich, true-to-life color depth.',
    },
    {
      id: 'touch-experience',
      icon: 'hand',
      title: 'Precision Touch Response',
      metric: '0 mm Parallax',
      description:
        'Direct optical coupling removes off-axis refractive parallax, delivering instantaneous and pinpoint stylus or finger accuracy.',
    },
    {
      id: 'durability',
      icon: 'shield',
      title: 'Structural Durability',
      metric: 'Dust · Moisture · Shock',
      description:
        'Full-surface structural adhesion reinforces cover glass impact resistance while sealing out dust, humidity, and vibration.',
    },
    {
      id: 'thinner-profile',
      icon: 'layers',
      title: 'Ultra-Slim Stack Profile',
      metric: '-50% Stack Reduction',
      description:
        'Removes air cavity and perimeter foam tape thickness, enabling sleeker, lighter industrial designs for mobile and wearable devices.',
    },
    {
      id: 'sunlight-readability',
      icon: 'sun',
      title: 'Sunlight Readability',
      metric: '<0.5% Internal Reflection',
      description:
        'Suppresses internal stray light haze so cockpit, outdoor kiosk, and handheld screens stay razor-sharp under direct sunlight.',
    },
    {
      id: 'condensation-prevention',
      icon: 'droplets',
      title: 'Zero Condensation & Fogging',
      metric: 'Zero Air Cavity',
      description:
        'With no enclosed air pocket for water vapor to condense, displays remain fog-free across rapid thermal and altitude cycling.',
    },
  ],
  comparison: {
    conventional: {
      title: 'Conventional Air-Gap Bonding',
      badge: 'Perimeter Tape + Air Gap',
      points: [
        'Air cavity creates 3 internal reflection interfaces, washing out blacks',
        'Reduced effective contrast and apparent luminance in bright ambient light',
        'Noticeable viewing-angle parallax degrades touch and stylus precision',
        'Thicker module profile vulnerable to dust ingress and condensation',
      ],
    },
    fullLamination: {
      title: 'Full Lamination (OCA / OCR)',
      badge: 'Zero-Gap Optical Coupling',
      points: [
        'No air cavity; internal Fresnel reflection loss approaches zero',
        'Higher contrast ratio, >92% visible transmittance, and faithful color',
        'Zero-parallax direct touch feel with tighter mechanical rigidity',
        'Thinner, lighter stack sealed against dust, moisture, and fogging',
      ],
    },
  },
  applications: [
    {
      id: 'smartphones',
      title: 'Smartphones & Tablets',
      category: 'Consumer Electronics',
      description:
        'Enables razor-thin flagship form factors with vivid high-contrast AMOLED visuals and responsive edge-to-edge touch control.',
      highlights: ['Ultra-Slim Integration', 'Transmittance >92%', 'Zero-Parallax Touch'],
      imageUrl: IMAGE_CATALOG.applications.smartphones.url,
      imageAlt: 'Smartphone OLED display resting on a notebook, showing a high-contrast dashboard interface',
    },
    {
      id: 'automotive',
      title: 'Automotive Smart Cockpits',
      category: 'Automotive',
      description:
        'Instrument clusters, curved center consoles, and passenger displays rely on optical bonding for sunlight readability, crash safety, and anti-fogging.',
      highlights: ['AEC-Grade Reliability', 'Curved OCR Bonding', 'Low Glare Readability'],
      imageUrl: IMAGE_CATALOG.applications.automotive.url,
      imageAlt: 'Modern electric vehicle panoramic automotive cockpit multi-display dashboard',
    },
    {
      id: 'medical',
      title: 'Medical Imaging & Diagnostics',
      category: 'Healthcare',
      description:
        'Surgical monitors, ultrasound systems, and patient vitals displays demand distortion-free grayscale accuracy and flush, wipeable glass surfaces.',
      highlights: ['Accurate Grayscale', 'Zero Distortion', 'Flush Cleanable Front'],
      imageUrl: IMAGE_CATALOG.applications.medical.url,
      imageAlt: 'Clinical hospital vital signs monitor with crisp anti-glare bonded display',
    },
    {
      id: 'industrial',
      title: 'Industrial HMI & Control Panels',
      category: 'Industrial Automation',
      description:
        'Rugged operator terminals withstand airborne particulates, washdowns, and continuous machinery vibration while staying legible.',
      highlights: ['High Vibration Resistance', 'IP-Sealed Stack', 'Wide-Temp Stability'],
      imageUrl: IMAGE_CATALOG.applications.industrial.url,
      imageAlt: 'Manufacturing engineer interacting with rugged industrial HMI touch control panel',
    },
    {
      id: 'aerospace',
      title: 'Aerospace & Marine Avionics',
      category: 'Avionics & Marine',
      description:
        'Glass-cockpit flight decks and marine bridge instruments require peak optical reliability across extreme pressure, thermal shock, and solar glare.',
      highlights: ['Altitude Anti-Fog', 'Direct-Sun Legibility', 'Extreme Shock Rated'],
      imageUrl: IMAGE_CATALOG.applications.aerospace.url,
      imageAlt: 'Commercial aircraft glass cockpit avionics flight instrumentation displays',
    },
    {
      id: 'arvr',
      title: 'AR / VR Near-Eye Optics',
      category: 'Spatial Computing',
      description:
        'Immersive pancake and waveguide optical stacks require ghost-free stray-light suppression, zero parallax, and minimal mass.',
      highlights: ['Zero Optical Parallax', 'Featherweight Stack', 'Ghosting Suppression'],
      imageUrl: IMAGE_CATALOG.applications.arvr.url,
      imageAlt: 'Mixed-reality headset pancake optical assembly and front cover glass unit',
    },
  ],
  bondingConfigs: [
    {
      id: 'cfg-cover-sensor',
      number: '01',
      title: 'Cover Lens ↔ Touch Sensor (G+F / G+G)',
      subtitle: 'Ultra-thin optical bonding · UV-Cut protection for polarizers & OLED emitters',
      description:
        'Designed for film or glass touch stacks requiring minimal total thickness and reliable 380–400 nm UV shielding using 25 μm bubble-free OCA film.',
      recommendedGrade: 'FL-OCA-25UV',
    },
    {
      id: 'cfg-module-display',
      number: '02',
      title: 'Touch Cover Assembly ↔ Display Panel',
      subtitle: 'High ink-step gap filling · Zero edge delamination or birefringence mura',
      description:
        'For flat or 2.5D modules featuring thick decorative ink bezels, compliant acrylic OCA films conform cleanly around step edges without trapped micro-bubbles.',
      recommendedGrade: 'FL-OCA-100G / FL-OCA-175F',
    },
    {
      id: 'cfg-curved-cockpit',
      number: '03',
      title: 'Large / 3D Curved Cover ↔ Automotive & Industrial LCD',
      subtitle: 'Liquid self-leveling · Thermal shock & vibration durability',
      description:
        'For multi-curved automotive pillar-to-pillar displays and deep bezel steps, precision OCR dispensing + UV curing delivers void-free optical coupling.',
      recommendedGrade: 'FL-OCR-200A',
    },
  ],
  products: [
    {
      id: 'grade-oca-25uv',
      code: 'FL-OCA-25UV',
      name: 'Ultra-Thin UV-Cut Optical Clear Film',
      adhesiveType: 'OCA',
      chemistry: 'UV-Blocking Modified Acrylic',
      thicknessUm: '25 μm',
      transmittance: '99.5% (420–780 nm)',
      uvCut: true,
      uvSpec: '≤ 4% @ 380 nm · λ50 ≈ 396 nm (UV-400)',
      applications: 'Foldable/flexible AMOLED, polarizer UV shielding, ultra-slim touch stacks',
      notes:
        'Matches the measured baseline data1.xlsx spectrum curve below, shielding sensitive OLED emitters and polarizers from UV-A degradation.',
      linkedToSpectrum: true,
    },
    {
      id: 'grade-oca-100g',
      code: 'FL-OCA-100G',
      name: 'General High-Clarity Flat Panel OCA',
      adhesiveType: 'OCA',
      chemistry: 'Acid-Free Optical Acrylic',
      thicknessUm: '100 μm',
      transmittance: '99.2% (400–780 nm)',
      uvCut: false,
      uvSpec: 'Broadband clear (>90% @ 380 nm)',
      applications: 'Smartphones, tablets, clinical medical touch monitors',
      notes:
        'Acid-free formulation prevents ITO and metal-mesh corrosion while maintaining <0.3% haze under damp-heat aging.',
    },
    {
      id: 'grade-oca-175f',
      code: 'FL-OCA-175F',
      name: 'High Step-Filling Thick OCA Film',
      adhesiveType: 'OCA',
      chemistry: 'High-Flow Crosslinked Acrylic',
      thicknessUm: '175 μm',
      transmittance: '99.0% (400–780 nm)',
      uvCut: false,
      uvSpec: 'Broadband clear (>88% @ 380 nm)',
      applications: '2.5D cover lenses, deep ink-step (≤60 μm) industrial HMIs',
      notes:
        'Engineered viscoelastic flow during autoclave lamination absorbs high bezel ink steps cleanly without liquid resin mess.',
    },
    {
      id: 'grade-ocr-200a',
      code: 'FL-OCR-200A',
      name: 'Automotive UV-Curable Optical Resin',
      adhesiveType: 'OCR',
      chemistry: 'Low-Shrinkage Urethane Acrylate (PUA)',
      thicknessUm: '200 μm (100–350 μm tunable)',
      transmittance: '99.1% (420–780 nm)',
      uvCut: true,
      uvSpec: 'Anti-yellowing UV-385 stabilized (Δb* < 0.3)',
      applications: '3D curved automotive cockpits, large marine & avionics displays',
      notes:
        'Ultra-low cure shrinkage (<1.2%) and compliant modulus pass 85°C/85%RH 1,000h and thermal shock qualification.',
    },
  ],
  technologies: {
    oca: {
      id: 'oca',
      shortName: 'OCA',
      fullName: 'OCA - Optical Clear Adhesive (Solid Optical Film)',
      badge: 'Film-Based Process',
      description:
        'OCA is a carrier-free solid optical film laminated under vacuum heat and pressure. With tight thickness control—including 25 μm UV-Cut barrier grades—it is the high-throughput standard for consumer and flat/2.5D display lines.',
      imageUrl: IMAGE_CATALOG.technologies.oca.url,
      imageAlt: 'Cleanroom semiconductor and precision optical film lamination facility',
      characteristics: [
        'Solid film format — clean die-cutting and automated roll/sheet handling',
        'Uniform thickness control (50–250 μm standard; 25 μm ultra-thin UV-Cut)',
        'Fast vacuum lamination takt time for high-volume standardized lines',
        'Ideal for flat and 2.5D micro-curved cover glass geometries',
        '>92% visible light transmittance with ultra-low haze (<0.3%)',
      ],
      processSteps: [
        {
          step: 1,
          title: 'Precision Film Alignment',
          detail: 'CCD vision systems align and pre-laminate the die-cut OCA sheet onto cover glass or sensor in a cleanroom.',
        },
        {
          step: 2,
          title: 'Vacuum Lamination',
          detail: 'Cover glass and display module are mated under deep vacuum to prevent trapped air pockets.',
        },
        {
          step: 3,
          title: 'Autoclave Debubbling',
          detail: 'Heat and pressure inside an autoclave dissolve micro-voids and maximize interfacial wetting.',
        },
        {
          step: 4,
          title: 'Optical Inspection',
          detail: 'Automated optical inspection (AOI) screens for particles, bubbles, and spectrophotometer %T verification.',
        },
      ],
    },
    ocr: {
      id: 'ocr',
      shortName: 'OCR',
      fullName: 'OCR - Optical Clear Resin (Liquid Optical Resin)',
      badge: 'Liquid-Based Process',
      description:
        'OCR (also known as LOCA) is a UV- or heat-curable liquid optical resin. Its superior flow leveling and ink-step gap filling make it ideal for 3D curved automotive displays, irregular bezels, and large-format panels.',
      imageUrl: IMAGE_CATALOG.technologies.ocr.url,
      imageAlt: 'Blue-violet laser beam passing through precision optical beam-splitting prisms',
      characteristics: [
        'Liquid resin format — effortlessly fills high ink steps and uneven cavities',
        'Conforms seamlessly to 3D complex curves, pillar-to-pillar, and irregular shapes',
        'Supports UV-dam pre-cure plus full-area UV or thermal crosslinking',
        'Exceptional refractive-index matching with >94% visible transmittance',
        'Preferred choice for large automotive CIDs, outdoor kiosks, and rugged HMIs',
      ],
      processSteps: [
        {
          step: 1,
          title: 'Precision Dispensing',
          detail: 'High-accuracy auger or slit-nozzle valves dispense void-free resin along calibrated patterns.',
        },
        {
          step: 2,
          title: 'Controlled Spread & Mating',
          detail: 'Controlled descent lets OCR wet out evenly across the active area while expelling boundary air.',
        },
        {
          step: 3,
          title: 'UV / Thermal Curing',
          detail: 'Edge UV dam-cure locks perimeter alignment before uniform main-area UV or low-temp curing.',
        },
        {
          step: 4,
          title: 'Reliability Verification',
          detail: 'Inspects fillet edge control, cure shrinkage stress, yellowing index, and damp-heat stability.',
        },
      ],
    },
  },
  comparisonTable: [
    {
      id: 'form-factor',
      feature: 'Form Factor',
      oca: 'Solid optical clear film',
      ocr: 'Liquid optical clear resin',
    },
    {
      id: 'surface-compat',
      feature: 'Surface Geometry',
      oca: 'Flat / 2.5D micro-curved',
      ocr: 'Flat / complex 3D curved',
    },
    {
      id: 'transmittance',
      feature: 'Light Transmittance (%T)',
      oca: '>92%',
      ocr: '>94%',
    },
    {
      id: 'gap-filling',
      feature: 'Step / Gap Filling',
      oca: 'Moderate',
      ocr: 'Superior',
    },
    {
      id: 'curing-method',
      feature: 'Bonding / Curing',
      oca: 'Vacuum + Autoclave heat/pressure',
      ocr: 'UV irradiation / Thermal cure',
    },
    {
      id: 'production-speed',
      feature: 'Line Throughput',
      oca: 'Fast (high-volume automated)',
      ocr: 'Moderate (dispense & cure cycle)',
    },
    {
      id: 'best-for',
      feature: 'Best Suited For',
      oca: 'Smartphones, tablets, wearables',
      ocr: 'Automotive curved & large displays',
    },
  ],
  stats: [
    {
      id: 'stat-transmittance',
      value: 92,
      suffix: '%+',
      label: 'Visible Transmittance',
      note: 'High optical transmission across 400–800 nm with minimal luminance loss',
    },
    {
      id: 'stat-contrast',
      value: 30,
      suffix: '%',
      label: 'Contrast Improvement',
      note: 'Eliminates hazy grey washout caused by internal air-gap reflections',
    },
    {
      id: 'stat-thickness',
      value: 50,
      suffix: '%',
      label: 'Stack Thickness Reduction',
      note: 'Removes air gap and dual-sided perimeter foam spacers',
    },
    {
      id: 'stat-clarity',
      value: 99,
      suffix: '.9%',
      label: 'Optical Purity',
      note: 'Class-100 cleanroom vacuum lamination and autoclave debubbling',
    },
  ],
  spectrum: {
    sectionTag: 'Optical Performance',
    sectionTitle: 'Measured Spectrum Transmittance Workbench',
    sectionSubtitle:
      'Preloaded with full-band empirical spectrophotometer data from data1.xlsx (190–800 nm, 1,221 data points) highlighting UV-Cut OCA-25μm ultraviolet blocking and visible clarity. Upload Excel/CSV files for instant live comparison.',
    chartTitle: 'UV-Cut OCA-25μm Transmittance',
    materialName: 'UV-Cut OCA-25um',
    thicknessUm: 25,
    minNm: 280,
    maxNm: 800,
    lineColor: PALETTE.cyan,
    showUvCutoffGuide: true,
    sourceFileName: 'data1.xlsx',
    points: DEFAULT_SPECTRUM_POINTS,
  },
  contact: {
    sectionTag: 'Contact Us',
    title: 'Engineering Support & Sample Consultation',
    description:
      'Discover how FullLam optical bonding solutions can elevate your display hardware. Contact our optical engineering team for OCA/OCR selection, UV-Cut film specs, and prototyping.',
    email: 'info@fulllam-tech.com',
    phone: '+1 (555) 123-4567',
    address: '123 Tech Boulevard, Silicon Valley, CA 94025',
    workingHours: 'Mon–Fri 09:00 - 18:00',
  },
};
