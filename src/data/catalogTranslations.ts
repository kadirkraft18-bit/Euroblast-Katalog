import {
  CATALOG_CATEGORIES,
  CATALOG_PRODUCTS,
  type CatalogCategory,
  type CatalogProduct,
  type CategoryId,
  type ProductVariantRow,
} from './catalogData';

export type Language = 'tr' | 'en';

export interface ProductTranslation {
  name: string;
  code?: string;
  specs: [string, string, string];
  description: string;
  variants?: ProductVariantRow[];
  keywords?: string[];
}

export interface CategoryTranslation {
  label: string;
  shortLabel: string;
  pdfRange: string;
  description: string;
}

export const CATEGORY_TRANSLATIONS_EN: Record<CategoryId, CategoryTranslation> = {
  all: {
    label: 'Full Catalog',
    shortLabel: 'All',
    pdfRange: 'p. 1–90',
    description: 'Complete Euroblast 2026 product portfolio',
  },
  'kumlama-makineleri': {
    label: 'Blasting Machines',
    shortLabel: 'Machines',
    pdfRange: 'p. 5–17',
    description: 'Full-automatic, semi-automatic, manual, double-chamber, and cabinet blasting systems.',
  },
  'kumlama-holleri': {
    label: 'Blast Rooms',
    shortLabel: 'Blast Rooms',
    pdfRange: 'p. 18–19',
    description: 'Turnkey blast rooms with cyclonic separators and automatic abrasive recovery.',
  },
  'seyyar-ekipmanlar': {
    label: 'Portable Equipment & Valves',
    shortLabel: 'Valves & Equip.',
    pdfRange: 'p. 20–27, 40–45',
    description: 'Abrasive metering valves, remote control valves, pipe cleaners, and couplings.',
  },
  'nozullar-hortumlar': {
    label: 'Nozzles & Hoses',
    shortLabel: 'Nozzles & Hoses',
    pdfRange: 'p. 28–39, 58',
    description: 'Silicon carbide, boron carbide, and tungsten carbide venturi nozzles and blast hoses.',
  },
  'koruyucu-donanim': {
    label: 'Personal Protective Equipment',
    shortLabel: 'PPE & Air',
    pdfRange: 'p. 46–57',
    description: 'CE-certified blast helmets, suede suits, breathing air filters, and air conditioners.',
  },
  'kabin-ekipmanlari': {
    label: 'Cabinet Equipment',
    shortLabel: 'Cabinet Parts',
    pdfRange: 'p. 60–64',
    description: 'Suction and pressure blast guns, flanged boron carbide nozzles, and cabinet gloves.',
  },
  asindiricilar: {
    label: 'Abrasives',
    shortLabel: 'Abrasives',
    pdfRange: 'p. 65–72',
    description: 'Aluminum oxide, glass beads, garnet sand, steel shot/grit, and waterjet media.',
  },
  'endustriyel-sistemler': {
    label: 'Industrial Systems',
    shortLabel: 'Industrial',
    pdfRange: 'p. 74–81',
    description: 'Abrasive recovery vacuums, dehumidifiers, dust collectors, heaters, and compressors.',
  },
  'boya-ekipmanlari': {
    label: 'Painting Equipment',
    shortLabel: 'Painting',
    pdfRange: 'p. 82–87',
    description: 'Pneumatic and electric airless paint sprayers, Graco systems, guns, and painter PPE.',
  },
  'olcum-cihazlari': {
    label: 'Measuring Instruments',
    shortLabel: 'Testing',
    pdfRange: 'p. 89',
    description: 'Coating thickness, metal hardness, and ISO 8503 surface roughness test instruments.',
  },
};

export const PRODUCT_TRANSLATIONS_EN: Record<string, ProductTranslation> = {
  // 1. BLASTING MACHINES
  'tam-otomatik-seyyar': {
    name: 'Full-Automatic Portable Blasting Machine',
    specs: [
      'Working Pressure: 6–12 bar · Hydrostatic Test: 18 bar',
      'Air Consumption: 4.5 m³/min · Output: 37 m²/h',
      'Capacity: 50 / 100 / 200 / 300 / 500 / 1000 L · SA 3 grade',
    ],
    description:
      'Features a pneumatic abrasive metering valve synchronized with the deadman trigger and 0.5 ms fast valve response for automatic depressurization. All spare parts are stocked and delivered with a complete PPE kit.',
    variants: [
      { code: 'EB-OTO-50', model: '50 Liter Full-Automatic', detail: 'Compact portable body, 6–12 bar, CE certified' },
      { code: 'EB-OTO-100', model: '100 Liter Full-Automatic', detail: 'Mid-scale field blasting, 15m hose + 30m twinline' },
      { code: 'EB-OTO-200', model: '200 Liter Full-Automatic', detail: 'Industrial standard, RCS 200 + EBPT valve included' },
      { code: 'EB-OTO-300/1000', model: '300 / 500 / 1000 Liter', detail: 'Heavy-industry capacity, custom silos above 1000 L' },
    ],
    keywords: ['automatic', 'blast pot', 'portable', 'sandblasting', 'machine', 'pneumatic', 'trigger'],
  },
  'yari-otomatik-seyyar': {
    name: 'Semi-Automatic Portable Blasting Machine',
    specs: [
      'Working Pressure: 6–12 bar · Temp: 0–50 °C',
      'Air Consumption: 4.5 m³/min · Steel Grit Valve',
      'Remote Control: Pneumatic / Electric · SA 3 finish',
    ],
    description:
      'Equipped with a wear-resistant steel grit metering valve and a safety-locked remote control trigger for demanding field environments and maximum operator safety.',
    variants: [
      { code: 'EB-YO-50', model: '50 / 100 Liter', detail: 'Wear-resistant steel grit valve, CE certified' },
      { code: 'EB-YO-200', model: '200 / 300 Liter', detail: 'Pneumatic or electric remote control option' },
      { code: 'EB-YO-500', model: '500 / 1000 Liter', detail: 'Compatible with steel shot, grit, and mineral abrasives' },
    ],
    keywords: ['semi-automatic', 'grit valve', 'portable', 'blast pot', 'blasting', 'pneumatic'],
  },
  'manuel-seyyar': {
    name: 'Manual Portable Blasting Machine',
    specs: [
      'Working Pressure: 6–12 bar · Hydrostatic Test: 18 bar',
      'Manual Abrasive Metering Valve · Output: 37 m²/h',
      'Capacity: 50–1000 L · Steel shot, grit & mineral media',
    ],
    description:
      'Delivers reliable, economical surface preparation using a heavy-duty next-generation manual abrasive metering valve and safe manual air depressurization.',
    keywords: ['manual', 'blasting', 'portable', 'blast pot', 'economical', 'steel grit'],
  },
  'double-chamber': {
    name: 'Double-Chamber Blasting Machine',
    specs: [
      'Capacity: 300 L Dual Chamber (150 L upper + 150 L lower)',
      '24/7 Continuous Blasting · Valve Response: 0.5 ms',
      'Air Consumption: 7.5 m³/min · Automation & robot ready',
    ],
    description:
      'Continuous feeding from the upper to the lower chamber allows uninterrupted 24/7 blasting as long as the trigger is held. Integrated PLC timers enable direct connection to robotic blasting lines.',
    keywords: ['double chamber', 'dual tank', 'continuous', 'jungeblast', 'robotic', 'automation', '300l'],
  },
  'contracor-manuel': {
    name: 'Contracor Manual Blast Pots',
    specs: [
      'Tank Capacity: 25 / 50 / 100 / 200 L · Max: 10 bar',
      'Performance: 15 m²/hour · SA-3.0 cleanliness grade',
      'Standard CAF-0 / CAF-3 moisture trap · Max grain: 3.5 mm',
    ],
    description:
      'Engineered in Germany by Contracor for steel structures, bridges, tanks, and concrete surfaces. Standard CAF moisture separators remove oil and condensate from compressed air.',
    variants: [
      { code: 'Z-25', model: '25 Liter Pot', detail: 'Dia: 306 mm · Height: 960 mm · Weight: 46 kg' },
      { code: 'Z-50', model: '50 Liter Pot', detail: 'Dia: 415 mm · Height: 1180 mm · Weight: 73 kg' },
      { code: 'Z-100', model: '100 Liter Pot', detail: 'Dia: 508 mm · Height: 1226 mm · Weight: 105 kg' },
      { code: 'Z-200', model: '200 Liter Pot', detail: 'Dia: 609 mm · Height: 1480 mm · Weight: 135 kg' },
    ],
    keywords: ['contracor', 'z-25', 'z-50', 'z-100', 'z-200', 'caf-0', 'caf-3', 'manual', 'blast pot'],
  },
  'contracor-otomatik': {
    name: 'Contracor Automatic Blast Pots',
    specs: [
      'Capacity Options: 25, 50, 100 and 200 Liters',
      'RCV Auto Valve + Twinline Air Hose + DMH Handle',
      'Standard CAF-0 moisture separator for dry, oil-free air',
    ],
    description:
      'Complete automatic Contracor blast pot series with RCV remote control valve, twin-line control hose, and deadman handle to maximize operator safety and air savings.',
    keywords: ['contracor', 'automatic', 'rcv', 'dmh', 'blast pot', 'caf-0'],
  },
  'vakumlu-seyyar': {
    name: 'Suction-Fed Portable Blasting Set',
    specs: [
      'Principle: Venturi suction vacuum inside the gun',
      'Low Impact Velocity · Ideal for delicate substrates',
      'Applications: Aluminum molds, wood, glass & thin sheet',
    ],
    description:
      'Compressed air creates a vacuum inside the gun to draw abrasive from the hopper. Ideal for cleaning delicate aluminum, wood, and glass surfaces without distortion.',
    keywords: ['suction', 'vacuum', 'portable', 'aluminum', 'wood', 'glass', 'delicate', 'gun'],
  },
  'educt-o-matic': {
    name: 'Educt-O-Matic Closed-Circuit Blaster',
    specs: [
      'Air Requirement: Only 2.5 m³/min at 6 bar',
      'Closed-Circuit Vacuum · Dust bag & 6 attachments',
      'Compact single-trigger control · Dust-free spot blasting',
    ],
    description:
      'Portable closed-circuit blasting tool that blasts and simultaneously vacuums spent media into a dust bag. Ideal for weld seams and localized repair work.',
    keywords: ['educt-o-matic', 'closed circuit', 'dust-free', 'portable', 'contracor', 'spot'],
  },
  'brs-geri-donusum': {
    name: 'BRS Vacuum Recovery Blasting System',
    specs: [
      'Power: 3.0 kW (BRS-3) / 5.5 kW (BRS-5) · 380V',
      'Cyclone Reclaimer (R-350 / R-400) · Jet-Pulse filter',
      'Filter Area: 7.5–11.0 m² · 5 m vacuum & blast hose',
    ],
    description:
      'Integrated mobile dust-free blasting unit that recovers spent abrasive instantly, cleans it via a cyclone separator, and recycles it continuously for enclosed worksites.',
    variants: [
      { code: 'BRS-3', model: 'CBS-25 + R-350 Cyclone', detail: '1800×550×1820 mm · SBC-5 nozzle · 7.5 m² filter · 3.0 kW' },
      { code: 'BRS-5', model: 'CBS-50 + R-400 Cyclone', detail: '1800×550×2050 mm · SBC-6.5 nozzle · 11.0 m² filter · 5.5 kW' },
    ],
    keywords: ['brs-3', 'brs-5', 'recovery', 'recycling', 'cyclone', 'jet-pulse', 'closed circuit'],
  },
  'yeni-nesil-kabin': {
    name: 'Next-Generation Suction Blast Cabinet',
    specs: [
      'Precision Abrasive Metering Valve · Boron Carbide Nozzle',
      '0.37 kW Centrifugal Fan · Active Jet-Pulse Cartridge Filter',
      '30W LED Floodlight · Dual-door U-clamp ergonomic body',
    ],
    description:
      'Ergonomic suction blast cabinet featuring a precision abrasive flow valve, shielded pneumatic foot pedal, and self-cleaning active Jet-Pulse dust collection system.',
    keywords: ['cabinet', 'suction cabinet', 'jet pulse', 'boron carbide', 'foot pedal', 'next gen'],
  },
  'basincli-kabin': {
    name: 'Pressure Blast Cabinet & Turntable',
    specs: [
      'Media Compatibility: Steel shot, steel grit & heavy media',
      'Optional Loading Hopper and Heavy-Duty Turntable',
      'Custom cabinet sizes available for component dimensions',
    ],
    description:
      'Pressure blast cabinets engineered for heavy metal parts and castings requiring high cleaning speeds. Optional track-mounted loading hoppers and turntables simplify handling.',
    keywords: ['pressure cabinet', 'turntable', 'hopper', 'steel grit', 'steel shot'],
  },

  // 2. BLAST ROOMS
  'kumlama-odasi': {
    name: 'Turnkey Blast Rooms & Halls',
    code: 'CUSTOM PROJECT',
    specs: [
      'Components: Cyclone Separator, Dust Collector, Blast Pot',
      'Floor: Automatic abrasive recovery hopper & service pit',
      'Protection: Rubber-lined walls & high-lumen lighting',
    ],
    description:
      'Custom-engineered manual or automatic recovery turnkey blast rooms for heavy steel structures, railcars, construction machinery, and marine components.',
    keywords: ['blast room', 'blast hall', 'turnkey', 'cyclone', 'recovery', 'rubber lined'],
  },

  // 3. PORTABLE EQUIPMENT & VALVES
  'smv-grit-vanasi': {
    name: 'SMV Steel Grit Metering Valve',
    specs: [
      'Flow Control: Precision manual abrasive adjustment',
      'Internal Design: Replaceable wear-resistant rubber sleeve',
      'No media-to-body contact · Compatible with all grits',
    ],
    description:
      'Superior body design keeps abrasive media flowing strictly through the replaceable rubber sleeve with zero contact against the valve housing for extended service life.',
    keywords: ['smv', 'steel grit valve', 'valve', 'rubber sleeve', 'jungeblast'],
  },
  'ebpt-pnomatik-vana': {
    name: 'EBPT Pneumatic Abrasive Metering Valve',
    specs: [
      'Control: Pneumatic shut-off synchronized with trigger',
      'Benefit: Instant cut-off prevents hose clogging',
      'Use: Automatic blast pots & robotic blasting lines',
    ],
    description:
      'Stops abrasive flow instantaneously when the deadman trigger is released, preventing media buildup inside the hose. Ready for both portable automatic pots and robotic lines.',
    keywords: ['ebpt', 'pneumatic valve', 'metering valve', 'robotic', 'jungeblast'],
  },
  'rcs-200-valf': {
    name: 'RCS 200 Remote Control Valve',
    specs: [
      'Response: Ultra-fast tank pressurization on trigger press',
      'Compatibility: High performance paired with EBPT valve',
      'Service: Full piston, diaphragm & seal kits in stock',
    ],
    description:
      'Rapidly pressurizes the blast pot when triggered and vents immediately on release for safe operation. Every internal spare part is stocked under exact part numbers.',
    keywords: ['rcs 200', 'remote control valve', 'valve', 'diaphragm', 'jungeblast'],
  },
  'rch-kumanda-kolu': {
    name: 'RCH-III & RCH Mini Remote Control Handle',
    specs: [
      'Energy Savings: Zero air loss while trigger is idle',
      'Safety: Latch lock stops blasting immediately if dropped',
      'Models: Compact RCH Mini and heavy-duty RCH-III',
    ],
    description:
      'Provides rapid start/stop response for automatic and semi-automatic blast pots. Eliminates idle air leakage to reduce compressor energy costs.',
    keywords: ['rch-iii', 'rch mini', 'trigger', 'remote handle', 'deadman', 'energy saving'],
  },
  'contracor-sgv-fsv': {
    name: 'Contracor FSV & SGV Abrasive Flow Valves',
    specs: [
      'FSV (Flat Sand Valve): Garnet, glass beads, aluminum oxide',
      'SGV (Steel Grit Valve): Steel shot and heavy steel grit',
      'Maintenance: Replaceable wear seal in the flow path',
    ],
    description:
      'Application-specific Contracor metering valves engineered for optimum sealing: FSV for mineral abrasives and SGV for aggressive metallic grits.',
    keywords: ['fsv', 'sgv', 'contracor', 'metering valve', 'grit', 'sand valve'],
  },
  'contracor-rcv-dmh': {
    name: 'Contracor RCV Valve & DMH Deadman Handle',
    specs: [
      'RCV Valve: Compressed air supply & exhaust control',
      'DMH Handle: Safety deadman lever clamped to nozzle',
      'Connection: Synchronized twin-line control hose',
    ],
    description:
      'Pressing the DMH handle pressurizes the pot to start blasting; releasing the handle closes the RCV valve automatically and halts the blast immediately.',
    keywords: ['rcv', 'dmh', 'deadman handle', 'contracor', 'remote control'],
  },
  'boru-ici-temizleme': {
    name: 'Internal Pipe Cleaning Tools (JBPBT1 / PBT)',
    specs: [
      'Pipe Range: 50–300 mm (JBPBT1) · 75–914 mm (PBT)',
      'Head: Rotating dual tungsten carbide nozzle head',
      'Centering: Adjustable wheeled carriage mechanism',
    ],
    description:
      'Self-centering rotary blasting attachments designed to remove rust and coatings uniformly at 360° inside pipelines.',
    variants: [
      { code: 'JBPBT1', model: 'JungeBlast JBPBT1', detail: 'Stainless carriage for Ø 50 – 300 mm pipes' },
      { code: 'PBT-1', model: 'Contracor PBT-1', detail: 'For Ø 75 – 300 mm pipes · 12.5 mm tungsten carbide tip' },
      { code: 'PBT-2', model: 'Contracor PBT-2 Rotoblast', detail: 'Ø 304.8 – 914.4 mm · 6.5 / 8.0 / 9.5 mm nozzle options' },
    ],
    keywords: ['pipe cleaner', 'internal pipe', 'jbpbt1', 'pbt-1', 'pbt-2', 'rotoblast'],
  },
  'hizli-baglanti': {
    name: 'Nozzle Holders & Quick Couplings',
    specs: [
      'Hose Sizes: 1/2" (13×27) – 1 1/2" (38×56 mm)',
      'Nozzle Holder (MHE): Includes gasket and screws',
      'Couplings (CQT/CQP): Cast metal and nylon quick-lock',
    ],
    description:
      'Nylon nozzle holders, C-type gaskets, and cast-metal or polymer claw couplings engineered for leak-free, safe rapid blast hose connections.',
    variants: [
      { code: '102029–33', model: 'MHE-0 / 3/4 / 1 / 2 / 3', detail: 'Nozzle holders for 1/2" (13×27mm) to 1 1/2" (38×56mm)' },
      { code: '34000–04', model: 'CQT-0 / 3/4 / 1 / 2 / 3', detail: 'Cast metal quick couplings + 340055 gasket' },
      { code: '41000–04', model: 'CQP-0 / 3/4 / 1 / 2 / 3', detail: 'Polymer quick couplings + 410055 C-type gasket' },
    ],
    keywords: ['nozzle holder', 'mhe', 'coupling', 'cqt', 'cqp', 'quick lock', 'gasket'],
  },
  'pirinc-fittings': {
    name: 'Brass Fittings & Rubber Gasket Group',
    code: 'EB-FIT-SERIES',
    specs: [
      'Material: High-pressure brass and wear-resistant rubber',
      'Range: Y-fittings, reducers, nipples, ball valves, couplings',
      'Sizes: 1/4" – 2" for all portable pots and air lines',
    ],
    description:
      'Full stock of brass Y-splitters, hose barbs, safety clamps, pop-up rubber cones, and O-ring seal kits for compressed air and blasting circuits.',
    keywords: ['brass', 'fittings', 'nipple', 'valve', 'gasket', 'o-ring', 'pop-up cone'],
  },
  'led-fener': {
    name: '14-LED Blast Lamp & 6-Output Transformer',
    specs: [
      'Lighting: 14 LED · White and warm amber options',
      'Housing: Impact and abrasion-resistant metal body',
      'Transformer: Safely powers up to 6 blast lamps at once',
    ],
    description:
      'High-visibility 14-LED white/amber nozzle lamps providing clear illumination during blasting, paired with an isolated 6-channel supply transformer.',
    keywords: ['lamp', 'led', '14 led', 'transformer', 'lighting', '6 output'],
  },
  'hava-kollektoru': {
    name: 'Compressed Air Distribution Manifolds',
    specs: [
      'Equipped: Safety relief valve, pressure gauge, ball valves',
      'Build: Custom dimensions and outlet counts on request',
      'Frame: Heavy-duty stand for harsh jobsite environments',
    ],
    description:
      'Distributes balanced, gauge-monitored compressed air from a single main compressor line to multiple blast pots or breathing air helmets.',
    keywords: ['manifold', 'air distribution', 'pressure gauge', 'relief valve', 'ball valve'],
  },

  // 4. NOZZLES & HOSES
  'sic-venturi-nozul': {
    name: 'Venturi Silicon Carbide (SiC) Nozzles',
    specs: [
      'Bore Size: 4.8 / 6.5 / 8.0 / 9.5 / 11.0 / 12.5 mm',
      'Max Service Life: 600 hours · Length: 140–220 mm',
      'Jacket & Thread: Aluminum-PU jacket · Classic 50 mm thread',
    ],
    description:
      'Significantly lighter than tungsten carbide, SiC Venturi nozzles deliver long service life with aggressive abrasives such as aluminum oxide, silicon carbide, and steel grit.',
    variants: [
      { code: 'JBVCP140-4.8', model: 'Venturi 4.8 × 140 mm', detail: 'Orifice: 4.8 mm · Length: 140 mm' },
      { code: 'JBVCP140-6.5', model: 'Venturi 6.5 × 140 mm', detail: 'Orifice: 6.5 mm · Length: 140 mm' },
      { code: 'JBVCP145-8.0', model: 'Venturi 8.0 × 145 mm', detail: 'Orifice: 8.0 mm · Length: 145 mm' },
      { code: 'JBVCP170-9.5', model: 'Venturi 9.5 × 170 mm', detail: 'Orifice: 9.5 mm · Length: 170 mm' },
      { code: 'JBVCP195-11.0', model: 'Venturi 11.0 × 195 mm', detail: 'Orifice: 11.0 mm · Length: 195 mm' },
      { code: 'JBVCP220-12.5', model: 'Venturi 12.5 × 220 mm', detail: 'Orifice: 12.5 mm · Length: 220 mm' },
    ],
    keywords: ['nozzle', 'silicon carbide', 'sic', 'venturi', 'jbvcp', '600 hours', 'jungeblast'],
  },
  'b4c-venturi-nozul': {
    name: 'Venturi Boron Carbide (B₄C) Nozzles',
    specs: [
      'Bore Size: 4.8 – 12.5 mm · Length: 140–220 mm',
      'Max Service Life: 1000 hours · Ultra-lightweight body',
      'Material: High-grade Boron Carbide + Aluminum jacket',
    ],
    description:
      'Delivering maximum wear resistance and minimal weight compared to tungsten and silicon carbide, Boron Carbide (B₄C) Venturi nozzles cut downtime on heavy industrial shifts.',
    variants: [
      { code: 'JBVB140-4.8', model: 'Venturi 4.8 × 140 mm', detail: 'Orifice: 4.8 mm · 1000 hr service life' },
      { code: 'JBVB140-6.5', model: 'Venturi 6.5 × 140 mm', detail: 'Orifice: 6.5 mm · 1000 hr service life' },
      { code: 'JBVB145-8.0', model: 'Venturi 8.0 × 145 mm', detail: 'Orifice: 8.0 mm · 1000 hr service life' },
      { code: 'JBVB170-9.5', model: 'Venturi 9.5 × 170 mm', detail: 'Orifice: 9.5 mm · 1000 hr service life' },
      { code: 'JBVB195-11.0', model: 'Venturi 11.0 × 195 mm', detail: 'Orifice: 11.0 mm · 1000 hr service life' },
      { code: 'JBVB220-12.5', model: 'Venturi 12.5 × 220 mm', detail: 'Orifice: 12.5 mm · 1000 hr service life' },
    ],
    keywords: ['boron carbide', 'b4c', 'venturi', 'jbvb', '1000 hours', 'nozzle', 'jungeblast'],
  },
  'stick-up-nozul': {
    name: 'Boron Carbide Stick-Up (In-Hose) Nozzles',
    specs: [
      'Hose Fit: 25 mm (SG100) and 32 mm (SH100) hose ID',
      'Bore Size: 6.0 / 8.0 / 10.0 mm · Length: 100 mm',
      'Max Life: 1000 hours · Ideal for confined spaces',
    ],
    description:
      'Mounts directly inside 25 mm or 32 mm blast hoses without a bulky nozzle holder, designed specifically for narrow gaps and hard-to-reach surfaces.',
    variants: [
      { code: 'JB-SG100-6/8/10', model: '25 mm Stick-Up (B₄C)', detail: '6.0 / 8.0 / 10.0 mm × 100 mm · Fits 25 mm hose' },
      { code: 'JB-SH100-6/8/10', model: '32 mm Stick-Up (B₄C)', detail: '6.0 / 8.0 / 10.0 mm × 100 mm · Fits 32 mm hose' },
    ],
    keywords: ['stick-up', 'in-hose', 'sg100', 'sh100', 'confined space', 'boron carbide', 'nozzle'],
  },
  'fan-nozul': {
    name: 'JungeBlast SiC Fan Nozzles',
    specs: [
      'Slot Width: 2.0 / 2.5 / 3.0 × 22 mm flat fan outlet',
      'Max Service Life: 1000 hours · Silicon Carbide (SiC)',
      'Benefit: Uniform pattern prevents striping on delicate parts',
    ],
    description:
      'Flat-slotted exit geometry produces a wide fan spray pattern that ensures even, ripple-free blasting on thin sheet metal, wood, and delicate surfaces.',
    variants: [
      { code: '5333', model: '2.0 × 22 mm Fan Nozzle', detail: 'Silicon Carbide · Spray Slot: 2.0 mm' },
      { code: '5334', model: '2.5 × 22 mm Fan Nozzle', detail: 'Silicon Carbide · Spray Slot: 2.5 mm' },
      { code: '5335', model: '3.0 × 22 mm Fan Nozzle', detail: 'Silicon Carbide · Spray Slot: 3.0 mm' },
    ],
    keywords: ['fan nozzle', 'flat spray', '5333', '5334', '5335', 'delicate surface'],
  },
  'acili-nozul': {
    name: '45° Angled Boron Carbide Blast Nozzles',
    specs: [
      'Spray Angle: 45° · Bore Size: 6.5 / 8.0 / 9.5 mm',
      'Length: 120 mm · Max Life: 1000 hours (Boron Carbide)',
      'Use: Tight corners, flange backs & blind spots',
    ],
    description:
      '45° curved boron carbide liner enables direct blasting of corners, channels, and structural profile backs inaccessible to straight nozzles.',
    keywords: ['angled nozzle', '45 degree', 'jbcn', 'corner', 'boron carbide'],
  },
  'ipbn-360-nozul': {
    name: '360° Internal Pipe Blast Nozzle (IPBN / UIPF)',
    specs: [
      'Pipe ID: 3/4"–2" (UIPF-360L) and 2"–5" (IPBN)',
      'Pattern: Conical deflector creates 360° circular blast',
      'Mount: Fits standard classic nozzle holders',
    ],
    description:
      'A conical tungsten deflector spreads the abrasive stream 360° around internal pipe walls for fast, thorough cleaning of small and medium-diameter pipes.',
    variants: [
      { code: 'JBIPBN', model: 'JB-IPBN-360° (2"–5")', detail: 'Orifice: 8.0 mm · Length: 75 mm' },
      { code: 'JB-UIPF-360L-1', model: 'UIPF-360L-1 (3/4"–2")', detail: 'Fits 50 mm classic nozzle holders' },
      { code: 'JB-UIPF-360L-2', model: 'UIPF-360L-2 (3/4"–2")', detail: 'Fits 19 × 33 mm blast hoses' },
    ],
    keywords: ['360', 'internal pipe', 'ipbn', 'uipf', 'circular', 'nozzle'],
  },
  'sulu-kumlama-nozul': {
    name: 'JungeBlast & Contracor Wet Blast Nozzles',
    specs: [
      'Efficiency: Up to 20% faster than dry blasting',
      'Eco-Friendly: Dust-free operation · SA-3.0 finish',
      'Options: SiC (600h), B₄C (1000h) & Tungsten WBA/WBN',
    ],
    description:
      'Injects water into the abrasive stream to suppress dust completely. Ideal for urban sites, shipyards, and food or chemical facilities.',
    variants: [
      { code: 'JB-WINS-8/10', model: 'JungeBlast WINS (SiC)', detail: '8.0 / 10.0 mm Silicon Carbide · 600 hr life' },
      { code: 'JB-WINB-8/10', model: 'JungeBlast WINB (B₄C)', detail: '8.0 / 10.0 mm Boron Carbide · 1000 hr life' },
      { code: '10112000', model: 'Contracor WBA Attachment', detail: 'Tungsten carbide nozzle collar · 50 mm alum. thread' },
      { code: '10112002–07', model: 'Contracor WBN Nozzles', detail: '5.0 / 6.5 / 8.0 / 9.5 mm · 32 mm or 3/4" inlet' },
    ],
    keywords: ['wet blast', 'dust-free', 'wins', 'winb', 'wba', 'wbn', 'water injection', 'nozzle'],
  },
  'contracor-nozullar': {
    name: 'Contracor Performer & Tungsten Carbide Nozzles',
    specs: [
      'Service Life: 400h (Tungsten), 600h (SiC), 1000h (B₄C)',
      'Bores: 5.0–12.5 mm Venturi, Short, Stick-Up, ATC/BTC 45°',
      'Pipe Types: PTC-360°L (19–50 mm) & PTC-360° (60–125 mm)',
    ],
    description:
      'Color-coded protective jackets allow rapid identification across the Contracor Performer family, offering consistent blast patterns and durable wear resistance.',
    keywords: ['contracor', 'performer 400', 'performer 600', 'performer 1000', 'tungsten', 'atc', 'btc'],
  },
  'extra-blast-hortum': {
    name: 'EXTRA BLAST Blast & Breathing Air Hoses',
    specs: [
      'Pressure: Max 12 bar working · 36 bar burst pressure',
      'Abrasion Loss: Max 60 mm³ (DIN ISO 4649) · Antistatic',
      'Air Hoses: DMH 6mm Twinline & BAH Breathing (20 / 40 m)',
    ],
    description:
      'Heavy-duty blast hoses rated -30°C to +80°C with textile reinforcement and <1 MOhm antistatic NR/BR inner tube, plus twin control and breathing air hoses.',
    keywords: ['hose', 'extra blast', '12 bar', '36 bar', 'antistatic', 'dmh', 'bah', 'breathing hose'],
  },

  // 5. PERSONAL PROTECTIVE EQUIPMENT
  'jupiter-maske': {
    name: 'Jupiter Series CE-Certified Blast Helmet',
    code: 'A-100 JUPITER',
    specs: [
      'Certified: PPE [(EU) 2016/425] EN 14052:2012+A1:2012',
      'Türkiye’s first locally manufactured CE blast helmet',
      'Full Spares: Mylar lenses, visors, cape & suspension stocked',
    ],
    description:
      'Protects eyes, face, neck, and shoulders with maximum comfort, wide field of vision, optimized airflow, and full stock support across 20 replaceable spare parts.',
    keywords: ['jupiter', 'helmet', 'mask', 'ce certified', 'en 14052', 'cape', 'jungeblast'],
  },
  'comfort-maske': {
    name: 'Comfort & Aspect PRO Blast Helmets',
    specs: [
      'Suspension: 6-point adjustable comfort harness',
      'Safety: Airflow indicator · Easily replaceable lenses',
      'Aspect PRO: Wide panoramic visor & integrated buckle',
    ],
    description:
      'German Contracor PRO Series helmets featuring a built-in airflow indicator, pressure regulator, cotton neck seal, and durable nylon cape for complete operator safety.',
    keywords: ['comfort', 'aspect', 'contracor', 'blast helmet', 'pro series', 'mask'],
  },
  'guderi-tulum': {
    name: 'Suede Leather Blast Suits, Jackets & Gloves',
    code: 'EB-GUD-SERIES',
    specs: [
      'Front: 2 mm split suede leather in high-wear zones',
      'Back: Breathable 100% cotton gabardine fabric',
      'Lineup: Suede aprons, jacket-pants & lined blast gloves',
    ],
    description:
      'Combines rugged 2 mm suede leather protection against rebounding abrasive particles with a breathable cotton gabardine back for long-shift comfort.',
    keywords: ['suede', 'leather', 'suit', 'gloves', 'apron', 'jacket', '2 mm', 'ppe'],
  },
  'solunum-filtresi': {
    name: 'Breathing Air Filter & CCT Air Conditioner',
    specs: [
      'Filtration: 99.9% efficiency · Etial 171 aluminum body',
      'Cartridge: Contracor AFC Activated Carbon (450 hr life)',
      'CCT Unit: Heats or cools helmet air by ±20 °C',
    ],
    description:
      'Removes 99.9% of oil, moisture, and fumes from compressor air to supply safe breathing air for multiple operators. Optional CCT unit regulates helmet air temperature.',
    variants: [
      { code: 'JB-SHF-2/5', model: 'JungeBlast Air Filter', detail: '2 outlets standard (expandable to 5) · w/ regulator' },
      { code: 'CONTRACOR-BAF', model: 'Contracor BAF Filter Stand', detail: '98% particle & condensate removal down to 0.5 µm' },
      { code: 'CONTRACOR-AFC', model: 'Contracor AFC Cartridge', detail: '6-stage activated carbon & alumina · 450 hr life' },
      { code: 'CONTRACOR-CCT', model: 'CCT Breathing Air Cooler', detail: '±20 °C heating / cooling vs. inlet air temperature' },
    ],
    keywords: ['breathing filter', 'baf', 'afc', 'cct', 'climate', 'air cooler', 'activated carbon'],
  },

  // 6. CABINET EQUIPMENT
  'vakumlu-tabanca-nozul': {
    name: 'Suction Cabinet Gun & Flanged B₄C Nozzle',
    specs: [
      'Nozzle Bores: 6.0 / 8.0 / 10.0 / 12.0 mm × 85 mm',
      'Life & Weight: 50% longer life & 80% lighter than tungsten',
      'Gun: Aluminum-body reverse-venturi injection gun',
    ],
    description:
      'Precision injection blast gun paired with aluminum-jacketed flanged Boron Carbide (B₄C) nozzles tailored for suction blast cabinets.',
    variants: [
      { code: '19770085-6', model: '6.0 mm × 85 mm (B₄C)', detail: 'Flanged boron carbide nozzle for blast cabinets' },
      { code: '19770085-8', model: '8.0 mm × 85 mm (B₄C)', detail: 'Flanged boron carbide nozzle for blast cabinets' },
      { code: '19770085-10', model: '10.0 mm × 85 mm (B₄C)', detail: 'Flanged boron carbide nozzle for blast cabinets' },
      { code: '19770085-12', model: '12.0 mm × 85 mm (B₄C)', detail: 'Flanged boron carbide nozzle for blast cabinets' },
    ],
    keywords: ['cabinet gun', 'flanged nozzle', 'boron carbide', '19770085', 'suction'],
  },
  'gx-tabanca': {
    name: 'GX Manual & GA Automatic Cabinet Guns',
    specs: [
      'Nozzles: GXT Tungsten (400h) · GXB / GAB Boron (1000h)',
      'Sizes: 6 / 8 / 10 mm nozzle · 2.4 / 3.2 / 4.0 / 5.0 mm jet',
      'Service: Tool-free knurled nut for quick nozzle swaps',
    ],
    description:
      'Specially contoured mixing chamber delivers steady abrasive flow in both the ergonomic GX manual gun and the fixed-bracket GA automatic cabinet gun.',
    keywords: ['gx', 'ga', 'gxt', 'gxb', 'gab', 'cabinet gun', 'air jet', 'contracor'],
  },
  'kabin-eldiven': {
    name: 'RGA & RGS Blast Cabinet Gloves',
    specs: [
      'Lengths: 600 mm and 800 mm seamless one-piece design',
      'Build: Natural rubber · Cotton lined · Anti-static shock',
      'Surface: RGA textured non-slip grip · RGS smooth flexible',
    ],
    description:
      'Seamless cotton-lined natural rubber cabinet gloves providing high tactile sensitivity and flexibility; RGA adds a rough grip surface for handling heavy parts safely.',
    keywords: ['cabinet gloves', 'rga', 'rgs', '600 mm', '800 mm', 'cotton lined'],
  },

  // 7. ABRASIVES
  'beyaz-aluminyum-oksit': {
    name: 'White Aluminum Oxide',
    specs: [
      'Hardness: 9 Mohs · Purity: 99.73% Al₂O₃ (Iron-free)',
      'Melting Point: ~2050 °C · Specific Gravity: 3.9–4.1 g/cm³',
      'Grit Range: F008–F220 (53–2800 µm) · 25 kg bag / 1t Big Bag',
    ],
    description:
      'Fused from high-purity calcined alumina in electric arc furnaces. Completely iron-free to eliminate contamination on stainless steel, titanium, glass, and aerospace parts.',
    keywords: ['white aluminum oxide', 'corundum', '9 mohs', 'iron-free', 'pepa', 'f008', 'f220'],
  },
  'kahverengi-aluminyum-oksit': {
    name: 'Brown Aluminum Oxide',
    specs: [
      'Hardness: 9 Mohs · Content: 99.85% Al₂O₃ · Angular grain',
      'Melting Point: ~1950 °C · Bulk Density: 1.5–2.1 g/cm³',
      'Use: Wet/dry blasting, roughening & mold cleaning',
    ],
    description:
      'Second hardest mineral after diamond. Offers high recyclability and toughness across automotive, aerospace, metallizing, and pre-paint surface preparation.',
    keywords: ['brown aluminum oxide', 'bauxite', 'corundum', '9 mohs', 'abrasive'],
  },
  'pembe-aluminyum-oksit': {
    name: 'Pink Aluminum Oxide',
    specs: [
      'Hardness: 9 Mohs · Purity: 99.30% Al₂O₃ (Chrome-fused)',
      'Melting Point: ~2050 °C · Specific Gravity: 3.9–4.1 g/cm³',
      'Use: Precision molds, shafts & metrological components',
    ],
    description:
      'Calcined alumina fused with controlled chrome oxide delivers superior cutting action for precision grinding, delicate mold cleaning, and specialty blasting.',
    keywords: ['pink aluminum oxide', 'ekr', 'chrome', '9 mohs', 'mold cleaning'],
  },
  'cam-kureler': {
    name: 'Glass Beads',
    code: '0–800 µm Metric',
    specs: [
      'Hardness: 6 Mohs · Round bead · Density: 1.5–1.6 g/cm³',
      'Safe & Clean: Free of silica & lead (No silicosis risk)',
      'Sizes: 10 mesh grades from 0–50 µm up to 600–800 µm',
    ],
    description:
      'Produces a clean, bright satin finish with zero dimensional change. Widely preferred for stainless steel, aluminum polishing, and mold maintenance.',
    keywords: ['glass beads', 'satin', '6 mohs', 'silica-free', 'polishing', 'peening'],
  },
  'garnet-kumu': {
    name: 'Garnet Sand (Blasting & Waterjet)',
    specs: [
      'Hardness: 6–7.5 Mohs · Density: 3.5–4.3 g/cm³ (Natural)',
      'Mesh Sizes: 12/20, 20/40, 30/60, 80, 120, 180, 200, 240',
      'Benefits: Non-toxic, low dust, does not absorb moisture',
    ],
    description:
      'Mono-crystalline natural garnet mineral with low consumption rate, providing an economical solution for dry/wet blasting as well as high-pressure waterjet cutting.',
    keywords: ['garnet', 'waterjet', '80 mesh', '30/60', 'natural sand', 'abrasive'],
  },
  'celik-bilya-grit': {
    name: 'Steel Shot & Steel Grit (Martensitic)',
    specs: [
      'Microstructure: Tempered Martensite · Min 7.2 g/cm³',
      'Hardness: Shot 40–52 HRC · Grit G / GL / GP / GH (62+)',
      'Efficiency: Up to 20% higher cleaning rate vs. low-carbon',
    ],
    description:
      'Induction-melted martensitic steel shot and grit (0.80–1.20% C) maximize kinetic energy transfer and cycle life in foundries, shipyards, and steel fabrication.',
    keywords: ['steel shot', 'steel grit', 'martensitic', 's330', 'g40', 'hrc', 'foundry'],
  },

  // 8. INDUSTRIAL SYSTEMS
  'ebv-vakum-makinesi': {
    name: 'EBV Abrasive Recovery (Vacuum) Machines',
    specs: [
      'Airflow: 340 – 5750 m³/hour · Power: 7.5 – 132 kW',
      'Vacuum Pressure: 400–500 mbar · Blower & PLC controlled',
      'Function: Horizontal/vertical grit & shot recovery & sorting',
    ],
    description:
      'Heavy-duty vacuum units designed to recover, clean, and recycle steel grit, shot, and mineral abrasives from blast rooms, ship holds, and storage tanks.',
    variants: [
      { code: 'EBV 101', model: 'GM 7 L · 7.5 kW', detail: '340 m³/h · 400 mbar · 3500 rpm' },
      { code: 'EBV 103', model: 'GM 15 L · 22 kW', detail: '800 m³/h · 500 mbar · 3840 rpm' },
      { code: 'EBV 106', model: 'GM 35 S · 45 kW', detail: '2000 m³/h · 500 mbar · 3260 rpm' },
      { code: 'EBV 109', model: 'GM 80 L · 90 kW', detail: '4000 m³/h · 500 mbar · 2470 rpm' },
      { code: 'EBV 111', model: 'GM 130 L · 132 kW', detail: '5750 m³/h · 500 mbar · 1830 rpm' },
    ],
    keywords: ['ebv', 'vacuum machine', 'recovery', 'blower', 'plc', '132 kw'],
  },
  'contracor-geri-kazanim': {
    name: 'Contracor Abrasive Recovery Machine',
    specs: [
      'Pump: High-performance electric vacuum pump',
      'Filter: Automatic Jet-Pulse self-cleaning cartridge',
      'Fit: Direct mount onto 200 L & 300 L Euroblast blast pots',
    ],
    description:
      'Electric vacuum pump and Jet-Pulse dust filter collect spent abrasive, separate dust, and automatically feed clean media back into 200–300 L blast pots.',
    keywords: ['contracor', 'recovery', 'jet-pulse', '200 liter', '300 liter', 'recycling'],
  },
  'edhf-nem-alici': {
    name: 'Euroblast EDHF / EDHFC Dehumidifiers',
    specs: [
      'Capacity: 250 – 15,000 m³/hour · Regen Temp: 120 °C',
      'Technology: Silica gel rotor, PLC control & process fan',
      'Purpose: Maintains dew-point margin for blast & coat',
    ],
    description:
      'Silica-gel adsorption dehumidifiers prevent flash rusting and coating defects by controlling relative humidity inside enclosed tanks, ship blocks, and paint booths.',
    variants: [
      { code: 'EDHF 1201–1204', model: '250 – 2000 m³/h', detail: 'Total Power: 2.37 – 18.97 kW · 120 °C' },
      { code: 'EDHF 1206–1210', model: '4000 – 8000 m³/h', detail: 'Total Power: 37.93 – 75.87 kW · 120 °C' },
      { code: 'EDHFC 1213–1214', model: '12000 – 15000 m³/h', detail: 'Total Power: 113.8 – 142.3 kW · PLC Panel' },
    ],
    keywords: ['dehumidifier', 'edhf', 'edhfc', 'silica gel', 'humidity', '15000'],
  },
  'edc-toz-toplayici': {
    name: 'Euroblast EDC Dust Collectors',
    specs: [
      'Airflow Range: 1,500 – 40,000 m³/hour capacity',
      'Motor Power: 3 kW – 30 kW high-efficiency fans',
      'Service: Minimal maintenance cost & high filtration',
    ],
    description:
      'Extracts heavy dust loads from blast rooms, cabinets, and production lines to maintain clean, safe, and regulation-compliant workspaces.',
    variants: [
      { code: 'EDC 1301–1303', model: '1500 – 5000 m³/h', detail: 'Motor: 3 – 5.5 kW' },
      { code: 'EDC 1304–1306', model: '8000 – 15000 m³/h', detail: 'Motor: 7.5 – 11 kW' },
      { code: 'EDC 1307–1309', model: '20000 – 40000 m³/h', detail: 'Motor: 15 – 30 kW' },
    ],
    keywords: ['dust collector', 'edc', 'filtration', '40000', 'vacuum'],
  },
  'eht-isitici': {
    name: 'Euroblast EHT Industrial Air Heaters',
    specs: [
      'Capacity: 300 – 4,500 m³/hour · Temp Rise: +80 °C',
      'Heating Power: 7.5 kW – 110 kW staged elements',
      'Use: Surface & ambient conditioning before painting',
    ],
    description:
      'Raises ambient air temperature by approximately +80 °C to establish optimal substrate and curing conditions for coating applications in cold environments.',
    keywords: ['heater', 'eht', '110 kw', 'paint curing', 'industrial'],
  },
  'ef-proses-fan': {
    name: 'Euroblast EF Industrial Process Fans',
    specs: [
      'Airflow: 1,000 – 15,000 m³/hour high-capacity flow',
      'Motor Power: 0.75 kW – 15 kW continuous-duty rated',
      'Housing: Heavy-duty steel centrifugal scroll casing',
    ],
    description:
      'High-efficiency centrifugal fans engineered for dependable air circulation and controlled process air exhaust inside blasting and surface treatment booths.',
    keywords: ['process fan', 'ef 100', 'ef 1500', 'centrifugal', 'ventilation'],
  },
  'kompresor-hava-tanki': {
    name: 'Air Compressors & Receiver Tanks (EVKS 22)',
    code: 'EVKS SERIES',
    specs: [
      'Types: Reciprocating & rotary screw compressors',
      'Tanks: Multiple liter capacities & high-bar ratings',
      'Use: Blasting, painting & continuous factory air lines',
    ],
    description:
      'Rotary screw and piston compressors paired with certified air receiver tanks to deliver reliable high-flow compressed air for blasting and painting plants.',
    keywords: ['compressor', 'air tank', 'evks 22', 'screw compressor', 'piston'],
  },

  // 9. PAINTING EQUIPMENT
  'hasco-boya-pompasi': {
    name: 'HASCO 30.1 & 68.1 Pneumatic Airless Sprayers',
    specs: [
      'Ratio: 28:1 (220 bar) and 68:1 (468 bar) piston pumps',
      'Max Flow: 3.64 L/min (30.1) · 11 L/min (68.1)',
      'Air Inlet: 3–7 bar · Marine, steel & protective coatings',
    ],
    description:
      'High-pressure pneumatic airless paint pumps designed for applying high-viscosity epoxies and protective coatings across shipyards and steel structures.',
    variants: [
      { code: '30.1 HASCO', model: '28:1 Ratio · 220 Bar', detail: '3.64 L/min · Max Tip: 0.021" · 30 kg' },
      { code: '68.1 HASCO', model: '68:1 Ratio · 468 Bar', detail: '11 L/min · Max Tip: 0.055" · 95 kg' },
    ],
    keywords: ['hasco', '30.1', '68.1', 'pneumatic airless', 'paint pump', '468 bar', 'marine'],
  },
  'elektrikli-airless': {
    name: '6900 & 7900 Electric Airless Paint Sprayers',
    specs: [
      'Motor: 3000 W (6900) and 4000 W (7900) Brushless',
      'Pressure & Flow: 230 bar · 3.6 L/min / 5.0 L/min',
      'Smart Control: Constant pressure · Wall, steel & marine',
    ],
    description:
      'Compressor-free electric piston airless sprayers with digital Smart Control pressure regulation for rapid jobsite and factory coating applications.',
    variants: [
      { code: '6900 PLUS', model: '3000 W Brushless', detail: '230 Bar · 3.6 L/min · Max Tip: 0.031" · 33 kg' },
      { code: '7900 PLUS', model: '4000 W Brushless', detail: '230 Bar · 5.0 L/min · Max Tip: 0.035" · 40 kg' },
    ],
    keywords: ['6900', '7900', 'electric airless', 'brushless', 'smart control', '230 bar'],
  },
  'graco-king-merkur': {
    name: 'Graco King & Merkur Airless Paint Sprayers',
    specs: [
      'Graco King (XL3400–XL10000): 88–500 bar · 8.7–25.4 L/min',
      'Graco Merkur (X48 / X72): 330–500 bar · XTR504 / XTR704 gun',
      'Sectors: Refineries, offshore, railcars & storage tanks',
    ],
    description:
      'Industry-benchmark Graco King and Merkur pneumatic airless sprayers deliver anti-icing, pulsation-free spraying for heavy solvent-free coatings.',
    variants: [
      { code: 'KING XL3400', model: '217–262 bar · 11–12.9 L/min', detail: '180–220 cc/cycle · 7 bar air inlet' },
      { code: 'KING XL6500', model: '313–500 bar · 8.7–17 L/min', detail: '145–290 cc/cycle · 5.5–7 bar air inlet' },
      { code: 'MERKUR X48', model: '330 bar (4800 psi)', detail: '4.5 L/min · XTR504 gun (0.019" tip) · 45 kg' },
      { code: 'MERKUR X72', model: '500 bar (7200 psi)', detail: '3.0 L/min · XTR704 gun (0.019" tip) · 45 kg' },
    ],
    keywords: ['graco', 'king', 'merkur', 'xl6500', 'x48', 'x72', 'airless', '500 bar'],
  },
  'xtr-boya-tabanca': {
    name: 'XTR / XHF Spray Guns, Hoses & Repair Kits',
    code: 'XTR / XHF / KITS',
    specs: [
      'Guns: XHF & XTR high-pressure airless spray guns',
      'Spares: Tip guards, spray tips, repair kits & filters',
      'Accessories: Agitators & color-coded high-pressure hoses',
    ],
    description:
      'Complete stock of airless spray guns, butterfly guards/tips, manifold & gun filters, pneumatic paint agitators, and genuine Graco repair kits.',
    keywords: ['xtr', 'xhf', 'spray gun', 'tip', 'repair kit', 'filter', 'agitator'],
  },
  'boya-koruyucu-tulum': {
    name: 'Painting Personal Protective Equipment',
    code: 'EB-PAINT-PPE',
    specs: [
      'Coveralls: Water-repellent non-woven & reusable cloth suits',
      'Masks: Full-face and Dräger half-face gas/vapor respirators',
      'Filters: Organic vapor/particulate cartridges & disposables',
    ],
    description:
      'Lightweight antistatic paint coveralls and Dräger respiratory masks providing reliable protection against solvent vapors and overspray.',
    keywords: ['paint suit', 'coverall', 'non woven', 'drager', 'full face mask', 'half mask', 'filter'],
  },

  // 10. MEASURING INSTRUMENTS
  'olcum-cihazlari': {
    name: 'Coating Thickness, Hardness & Roughness Gauges',
    specs: [
      'Thickness: Elcometer A456, Positector 6000, Werth KG-6000FN',
      'Hardness & Profile: Werth KHL-40B & KRT-5000B Gauges',
      'Comparators: ISO 8503 Shot (25–100 µm) & Grit (25–150 µm)',
    ],
    description:
      'Professional QC instruments for verifying blasted surface profiles (ISO 8503 comparators & digital gauges) and dry film coating thickness to international standards.',
    variants: [
      { code: 'ELCOMETER-A456', model: 'Elcometer A456', detail: 'Digital dry film coating thickness gauge' },
      { code: 'POSITECTOR-6000', model: 'DeFelsko Positector 6000', detail: 'Ferrous / Non-Ferrous coating thickness gauge' },
      { code: 'WERTH-KG6000', model: 'WERTH KG-6000FN', detail: 'Dual-probe coating thickness instrument' },
      { code: 'WERTH-KHL40B', model: 'WERTH KHL-40B', detail: 'Portable Leeb metal hardness tester' },
      { code: 'WERTH-KRT5000B', model: 'WERTH KRT-5000B', detail: 'Digital surface roughness (Ra/Rz) tester' },
      { code: 'ISO-8503', model: 'Contracor / Rubert Comparator', detail: 'Grit (25–150 µm) & Shot (25–100 µm) plates' },
    ],
    keywords: ['elcometer', 'a456', 'positector', '6000', 'werth', 'khl-40b', 'krt-5000b', 'comparator', 'iso 8503'],
  },
};

export const UI_STRINGS = {
  tr: {
    htmlTitle: 'Euroblast Makine | 2026 Dijital E-Katalog',
    brandBadge: '2026 E-Katalog',
    backToStartTitle: 'Kataloğun başına dön',
    searchPlaceholder: 'Ürün, kod veya teknik özellik ara...',
    searchAria: 'Katalog içinde ürün ara',
    clearSearchAria: 'Aramayı temizle',
    contents: 'İçindekiler',
    pdfCatalog: 'PDF Katalog',
    pdfCatalogTitle: 'Orijinal 90 Sayfalık PDF Kataloğu Aç',
    categoriesAria: 'Ürün kategorileri',
    productUnit: 'ürün',
    backToFullCatalog: 'Tüm Kataloğa Dön',
    backToCatalogShort: 'Kataloğa Dön',
    noResultsTitle: 'Eşleşen ürün bulunamadı',
    noResultsBody: (query: string) =>
      `“${query}” araması için ürün veya teknik özellik kaydı bulunamadı. Farklı bir terim deneyebilir veya tüm kataloğa dönebilirsiniz.`,
    showFullCatalog: 'Tüm Kataloğu Göster',
    prevPageAria: 'Önceki sayfa',
    nextPageAria: 'Sonraki sayfa',
    prevLeaf: 'Önceki Yaprak',
    nextLeaf: 'Sonraki Yaprak',
    prevShort: 'Önceki',
    nextShort: 'Sonraki',
    pagePrefix: 'Sayfa',
    pageAbbr: 's.',
    scrubberAria: 'Katalog sayfaları arasında gezin',
    filteredEnd: 'Filtrelenmiş görünüm sonu',
    viewFullCatalog: 'Tüm Kataloğu Görüntüle',
    tocDrawerAria: 'Katalog İçindekiler',
    tocDrawerSub: 'Bölüme atlamak için seçim yapın',
    closeTocAria: 'İçindekiler menüsünü kapat',
    coverAndAbout: 'Kapak & Hakkımızda',
    searchResultsTitle: 'Arama Sonuçları',
    // Cover
    companySub: 'MAKİNE SANAYİ TİCARET A.Ş.',
    coverTag: 'E-KATALOG',
    coverAlt: 'Euroblast 2026 Ürün Kataloğu Kapağı',
    coverHeadline: 'Profesyonel Çözüm Ortağınız',
    coverDesc: 'Kumlama, yüzey hazırlama, boya ve ölçüm sistemleri',
    openCatalog: 'Kataloğu Aç',
    // About
    aboutTitle: 'HAKKIMIZDA',
    aboutP1:
      'Metaller zamanla pas ve korozyona uğrayarak üzerinde yağ, kir ve korozyon katmanları oluşturmaktadır. Bu katmanların temizliği ve imalattan yeni çıkan ürünlerin uzun ömürlü boya tutuşu için kumlama işlemi metal, ahşap ve cam yüzeylerde en etkili yöntemdir.',
    aboutP2Before: '',
    aboutP2Brand: 'Euroblast Makine',
    aboutP2After:
      ' olarak Tuzla’daki fabrikamızda uzman kadromuzla yerli imalat gerçekleştiriyor, Türkiye’nin yanı sıra dünyanın pek çok ülkesine yüksek standartlı kumlama makineleri ihraç ediyoruz.',
    aboutP3Before:
      'İmalatımızın yanında tüm sarf malzeme ve yedek parçaları stoklu olarak sunuyor; kumlama ekipmanları konusunda dünyaca ünlü Alman üretici ',
    aboutP3Brand: 'Contracor',
    aboutP3After: '’un Türkiye distribütörlüğünü yürütüyoruz.',
    pillar1Title: 'Tuzla Üretim Merkezi',
    pillar1Desc: '50 L – 1000 L stoklu kazanlar ve anahtar teslim kumlama holleri',
    pillar2Title: 'CE & ISO Standartları',
    pillar2Desc: 'EN 14052 sertifikalı maskeler, 18 bar testli kazanlar ve tam stok',
    // TOC page
    tocTitle: 'İÇİNDEKİLER',
    tocHint: 'İlgili bölüme doğrudan sayfa çevirmek için kategori satırına tıklayın.',
    tocFooterLeft: '2026 Ürün Kataloğu İndeksi',
    // Back cover
    contactEyebrow: 'İletişim & Teknik Destek',
    hqTitle: 'Merkez & Fabrika (İstanbul)',
    hqAddress: 'Evliya Çelebi Mh. Müştak Sk. No: 12/A 34944 Tuzla / İSTANBUL',
    phoneLine: '+90 216 446 04 62 · Faks: +90 216 446 49 08',
    ankaraTitle: 'Ankara Şube',
    ankaraAddress: 'Melih Gökçek Bulvarı Eminel İş Merkezi No: 18/16 06378 Yenimahalle / ANKARA',
    groupCompanies: 'Grup Şirketlerimiz:',
    backToTop: 'Başa Dön',
    // Product footer
    companyFooterShort: '· Makine Sanayi Ticaret A.Ş.',
    // Modal
    closeModalAria: 'Detay penceresini kapat',
    highlightsHeading: 'Öne Çıkan Teknik Özellikler',
    modelsHeading: 'Model & Sipariş Kodları',
    colCode: 'Kod',
    colModel: 'Model',
    colDetail: 'Teknik Bilgi / Ölçü',
    pdfRefLabel: 'PDF Katalog Referansı: Sayfa',
    pdfPageBtn: 'PDF Sayfa',
    requestQuote: 'Teklif İste',
    quoteSubject: 'Teklif%20Talebi',
    langSwitchAria: 'Dil seçimi',
  },
  en: {
    htmlTitle: 'Euroblast Machinery | 2026 Digital E-Catalog',
    brandBadge: '2026 E-Catalog',
    backToStartTitle: 'Return to cover',
    searchPlaceholder: 'Search products, codes or specs...',
    searchAria: 'Search catalog products',
    clearSearchAria: 'Clear search',
    contents: 'Contents',
    pdfCatalog: 'PDF Catalog',
    pdfCatalogTitle: 'Open Original 90-Page PDF Catalog',
    categoriesAria: 'Product categories',
    productUnit: 'items',
    backToFullCatalog: 'Full Catalog',
    backToCatalogShort: 'All Items',
    noResultsTitle: 'No matching products found',
    noResultsBody: (query: string) =>
      `No products or technical specifications matched “${query}”. Try another term or return to the full catalog.`,
    showFullCatalog: 'Show Full Catalog',
    prevPageAria: 'Previous page',
    nextPageAria: 'Next page',
    prevLeaf: 'Previous Spread',
    nextLeaf: 'Next Spread',
    prevShort: 'Prev',
    nextShort: 'Next',
    pagePrefix: 'Page',
    pageAbbr: 'p.',
    scrubberAria: 'Navigate catalog pages',
    filteredEnd: 'End of filtered view',
    viewFullCatalog: 'View Full Catalog',
    tocDrawerAria: 'Table of Contents',
    tocDrawerSub: 'Select a section to jump directly',
    closeTocAria: 'Close contents menu',
    coverAndAbout: 'Cover & About Us',
    searchResultsTitle: 'Search Results',
    // Cover
    companySub: 'MACHINERY INDUSTRY & TRADE INC.',
    coverTag: 'E-CATALOG',
    coverAlt: 'Euroblast 2026 Product Catalog Cover',
    coverHeadline: 'Your Professional Solution Partner',
    coverDesc: 'Blasting, surface preparation, coating & QC systems',
    openCatalog: 'Open Catalog',
    // About
    aboutTitle: 'ABOUT US',
    aboutP1:
      'Metals develop rust, oil, and corrosion layers over time. Abrasive blasting is the fastest and most effective method for removing these contaminants and achieving long-lasting coating adhesion on metal, wood, and glass surfaces.',
    aboutP2Before: 'At ',
    aboutP2Brand: 'Euroblast Machinery',
    aboutP2After:
      ', we manufacture high-standard blasting machines with our experienced engineering team at our Tuzla, Istanbul facility and export worldwide.',
    aboutP3Before:
      'Alongside manufacturing, we maintain comprehensive stock of consumables and spare parts, and serve as the official Turkish distributor for the world-renowned German brand ',
    aboutP3Brand: 'Contracor',
    aboutP3After: '.',
    pillar1Title: 'Tuzla Manufacturing Hub',
    pillar1Desc: 'Stocked 50 L – 1000 L blast pots & turnkey blast rooms',
    pillar2Title: 'CE & ISO Standards',
    pillar2Desc: 'EN 14052 certified helmets, 18 bar tested pots & full stock',
    // TOC page
    tocTitle: 'CONTENTS',
    tocHint: 'Click any category row to flip directly to that section.',
    tocFooterLeft: '2026 Product Catalog Index',
    // Back cover
    contactEyebrow: 'Contact & Technical Support',
    hqTitle: 'Headquarters & Factory (Istanbul)',
    hqAddress: 'Evliya Çelebi Mh. Müştak Sk. No: 12/A 34944 Tuzla / ISTANBUL',
    phoneLine: '+90 216 446 04 62 · Fax: +90 216 446 49 08',
    ankaraTitle: 'Ankara Branch',
    ankaraAddress: 'Melih Gökçek Blvd. Eminel Business Center No: 18/16 06378 Yenimahalle / ANKARA',
    groupCompanies: 'Group Companies:',
    backToTop: 'Back to Start',
    // Product footer
    companyFooterShort: '· Machinery Industry & Trade Inc.',
    // Modal
    closeModalAria: 'Close details window',
    highlightsHeading: 'Key Technical Specifications',
    modelsHeading: 'Models & Order Codes',
    colCode: 'Code',
    colModel: 'Model',
    colDetail: 'Specifications / Size',
    pdfRefLabel: 'PDF Catalog Reference: Page',
    pdfPageBtn: 'PDF Page',
    requestQuote: 'Request Quote',
    quoteSubject: 'Quote%20Request',
    langSwitchAria: 'Language selection',
  },
} as const;

export function getLocalizedCategories(lang: Language): CatalogCategory[] {
  if (lang === 'tr') return CATALOG_CATEGORIES;
  return CATALOG_CATEGORIES.map((cat) => {
    const t = CATEGORY_TRANSLATIONS_EN[cat.id];
    return t ? { ...cat, ...t } : cat;
  });
}

export function getLocalizedProduct(product: CatalogProduct, lang: Language): CatalogProduct {
  if (lang === 'tr') return product;
  const t = PRODUCT_TRANSLATIONS_EN[product.id];
  if (!t) return product;
  return {
    ...product,
    name: t.name,
    code: t.code ?? product.code,
    specs: t.specs,
    description: t.description,
    variants: t.variants ?? product.variants,
    keywords: [...product.keywords, ...(t.keywords ?? [])],
  };
}

export function getLocalizedProducts(lang: Language): CatalogProduct[] {
  if (lang === 'tr') return CATALOG_PRODUCTS;
  return CATALOG_PRODUCTS.map((p) => getLocalizedProduct(p, lang));
}
