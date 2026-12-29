import { SteelProduct, ProductCategory } from '../types';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'All',
  'Long Products',
  'Structural',
  'Flat Products',
  'Pipes & Tubes',
];

export const STEEL_PRODUCTS: SteelProduct[] = [
  {
    id: 'tmt-reinforcement-bars',
    name: 'TMT Reinforcement Bars',
    category: 'Long Products',
    shortDescription:
      'High-ductility thermo-mechanically treated deformed bars engineered for seismic-resistant concrete reinforcement.',
    fullDescription:
      'IRONPEAK TMT Reinforcement Bars combine a tough martensitic outer rim with a ductile ferrite-pearlite core, delivering superior bendability, weldability, and bond strength for demanding structural concrete frameworks.',
    image: '/images/tmt-bars.jpg',
    grade: 'Fe 500D / Fe 550D / Fe 600',
    standard: 'IS 1786 / ASTM A615',
    sizeRange: '8 mm – 40 mm Dia',
    finish: 'Ribbed Deformed',
    specifications: [
      { label: 'Diameter Range', value: '8 mm, 10 mm, 12 mm, 16 mm, 20 mm, 25 mm, 32 mm, 40 mm' },
      { label: 'Standard Length', value: '12 meters (Cut-to-length available)' },
      { label: 'Grades', value: 'Fe 500, Fe 500D, Fe 550D, Fe 600' },
      { label: 'Elongation', value: 'High ductility for seismic zones' },
      { label: 'Surface Profile', value: 'Precision transverse ribs' },
    ],
    applications: [
      'High-rise commercial & residential towers',
      'Bridges, flyovers & metro rail piers',
      'Industrial foundations & heavy machine bases',
      'Dams, retaining walls & marine structures',
    ],
  },
  {
    id: 'ms-angles',
    name: 'MS Angles',
    category: 'Structural',
    shortDescription:
      'Precision-rolled equal and unequal mild steel L-sections built for high load-bearing framing and bracing.',
    fullDescription:
      'Our Mild Steel (MS) Angles are hot-rolled from quality billets to ensure uniform leg thickness, crisp 90-degree geometry, and excellent machinability for structural trusses, towers, and industrial frames.',
    image: '/images/ms-angles.jpg',
    grade: 'E250 / E350 / ASTM A36',
    standard: 'IS 2062 / EN 10025',
    sizeRange: '25×25×3 mm to 200×200×24 mm',
    finish: 'Hot Rolled / Galvanized Option',
    specifications: [
      { label: 'Section Types', value: 'Equal & Unequal Leg Angles' },
      { label: 'Leg Dimensions', value: '25 mm to 200 mm' },
      { label: 'Thickness', value: '3 mm to 24 mm' },
      { label: 'Standard Length', value: '6 m / 12 m' },
      { label: 'Weldability', value: 'Excellent arc & MIG weldability' },
    ],
    applications: [
      'Transmission & telecom lattice towers',
      'Warehouse roof trusses & purlin bracing',
      'Heavy equipment chassis & conveyor frames',
      'Industrial racking & mezzanine platforms',
    ],
  },
  {
    id: 'ms-channels',
    name: 'MS Channels',
    category: 'Structural',
    shortDescription:
      'Heavy-duty C-section mild steel channels offering exceptional flexural stiffness for beams, purlins, and frames.',
    fullDescription:
      'IRONPEAK MS Channels (ISMC / UPN profiles) provide high bending resistance and clean dimensional tolerances, ideal for primary and secondary structural framing across factories, bridges, and commercial builds.',
    image: '/images/ms-channels.jpg',
    grade: 'E250 / E350 / S275JR',
    standard: 'IS 2062 / IS 808',
    sizeRange: 'ISMC 75 to ISMC 400',
    finish: 'Hot Rolled Mill Finish',
    specifications: [
      { label: 'Profile Series', value: 'ISMC 75, 100, 125, 150, 200, 250, 300, 400' },
      { label: 'Web Height', value: '75 mm – 400 mm' },
      { label: 'Flange Width', value: '40 mm – 100 mm' },
      { label: 'Standard Length', value: '6 m / 12 m' },
      { label: 'Supply Condition', value: 'As-rolled / Shot-blasted & primed' },
    ],
    applications: [
      'Industrial shed columns & crane runway girders',
      'Truck & trailer chassis side rails',
      'Bridge cross-girders & walkway stringers',
      'Process plant pipe racks & equipment skids',
    ],
  },
  {
    id: 'ms-sheets',
    name: 'MS Sheets',
    category: 'Flat Products',
    shortDescription:
      'Flat, uniform mild steel sheets in hot-rolled and cold-rolled finishes for forming, stamping, and fabrication.',
    fullDescription:
      'Available in both Hot Rolled (HR) and Cold Rolled (CR) grades, IRONPEAK MS Sheets offer consistent gauge accuracy, smooth surface flatness, and reliable formability for precision sheet-metal engineering.',
    image: '/images/ms-sheets.jpg',
    grade: 'IS 1079 / IS 513 / SPCC',
    standard: 'IS 1079 / ASTM A1008',
    sizeRange: '0.5 mm – 5.0 mm Thickness',
    finish: 'HRPO / CRCA Matte & Bright',
    specifications: [
      { label: 'Thickness Range', value: '0.5 mm to 5.0 mm' },
      { label: 'Standard Widths', value: '1000 mm, 1250 mm, 1500 mm' },
      { label: 'Standard Lengths', value: '2000 mm, 2500 mm, 3000 mm, Coil form' },
      { label: 'Types', value: 'Hot Rolled (HR), Pickled & Oiled (HRPO), Cold Rolled (CRCA)' },
      { label: 'Flatness', value: 'Tension-leveled precision sheets' },
    ],
    applications: [
      'Electrical control panels & switchgear enclosures',
      'Automotive body panels & stampings',
      'HVAC ducting, industrial lockers & shelving',
      'General sheet metal fabrication & laser cutting',
    ],
  },
  {
    id: 'steel-plates',
    name: 'Steel Plates',
    category: 'Flat Products',
    shortDescription:
      'High-strength structural and boiler-grade heavy steel plates engineered for extreme load and pressure environments.',
    fullDescription:
      'IRONPEAK heavy Steel Plates are ultrasonic-tested and supplied in structural, high-tensile, and pressure-vessel grades with tight thickness tolerances and clean edge profiles.',
    image: '/images/steel-plates.jpg',
    grade: 'E250 / E350 / ASTM A516 Gr.70',
    standard: 'IS 2062 / ASTM A36 / EN 10025',
    sizeRange: '6 mm – 120 mm Thickness',
    finish: 'Hot Rolled / Shot Blasted',
    specifications: [
      { label: 'Thickness Range', value: '6 mm to 120 mm' },
      { label: 'Plate Width', value: '1500 mm to 3000 mm' },
      { label: 'Plate Length', value: '6000 mm to 12000 mm' },
      { label: 'Testing', value: 'Ultrasonic & impact test options available' },
      { label: 'Custom Processing', value: 'CNC plasma/oxy-fuel profile cutting' },
    ],
    applications: [
      'Built-up box girders & plate bridges',
      'Storage tanks, silos & pressure vessels',
      'Shipbuilding hulls & offshore decks',
      'Earthmoving buckets & heavy machinery bases',
    ],
  },
  {
    id: 'gi-pipes',
    name: 'GI Pipes',
    category: 'Pipes & Tubes',
    shortDescription:
      'Hot-dip galvanized iron pipes with uniform zinc coating for long-term corrosion resistance indoors and outdoors.',
    fullDescription:
      'Our Galvanized Iron (GI) Pipes undergo controlled hot-dip zinc galvanizing inside and out, providing robust protection against rust in water distribution, scaffolding, solar mounting, and coastal structures.',
    image: '/images/gi-pipes.jpg',
    grade: 'IS 1239 / IS 3589 / ASTM A53',
    standard: 'IS 1239 (Part 1) / BS 1387',
    sizeRange: '15 mm NB – 300 mm NB',
    finish: 'Hot-Dip Zinc Galvanized',
    specifications: [
      { label: 'Nominal Bore', value: '15 mm (1/2") to 300 mm (12")' },
      { label: 'Classes', value: 'Light (A), Medium (B), Heavy (C)' },
      { label: 'Zinc Coating', value: 'Uniform hot-dip galvanized finish' },
      { label: 'End Finish', value: 'Plain end, beveled, or threaded & socketed' },
      { label: 'Standard Length', value: '6 meters' },
    ],
    applications: [
      'Potable water & firefighting sprinkler lines',
      'Solar module mounting structures',
      'Industrial scaffolding & perimeter fencing',
      'Greenhouse & agricultural irrigation',
    ],
  },
  {
    id: 'ms-pipes',
    name: 'MS Pipes',
    category: 'Pipes & Tubes',
    shortDescription:
      'ERW and seamless mild steel round, square, and rectangular hollow sections for structural and fluid transport.',
    fullDescription:
      'IRONPEAK MS Pipes & Hollow Sections deliver high strength-to-weight efficiency, clean weld seams, and tight dimensional concentricity for structural trusses, industrial piping, and fabrication.',
    image: '/images/ms-pipes.jpg',
    grade: 'YST 210 / YST 240 / YST 310',
    standard: 'IS 1161 / IS 4923 / ASTM A500',
    sizeRange: '20 mm – 500 mm OD',
    finish: 'Black / Varnished / Primed',
    specifications: [
      { label: 'Shapes', value: 'Round (CHS), Square (SHS), Rectangular (RHS)' },
      { label: 'Wall Thickness', value: '1.6 mm to 16 mm' },
      { label: 'Manufacturing', value: 'ERW & Seamless options' },
      { label: 'Standard Length', value: '6 m / 12 m' },
      { label: 'Surface Coating', value: 'Mill black, oiled, or red-oxide primed' },
    ],
    applications: [
      'Airport & stadium long-span tubular trusses',
      'Industrial fluid, air & low-pressure gas lines',
      'Material handling conveyors & rollers',
      'Architectural canopies & facade framing',
    ],
  },
  {
    id: 'steel-beams',
    name: 'Steel Beams',
    category: 'Structural',
    shortDescription:
      'Wide-flange H-beams and I-beams engineered for maximum span capacity and heavy vertical load distribution.',
    fullDescription:
      'IRONPEAK Structural Steel Beams (ISMB, NPB, WPB, HEA/HEB) are rolled for superior moment of inertia and web shear capacity, forming the backbone of multi-story steel buildings and heavy industrial plants.',
    image: '/images/steel-beams.jpg',
    grade: 'E250 / E350 / ASTM A992 / S355',
    standard: 'IS 2062 / EN 10025 / ASTM A6',
    sizeRange: '100 mm – 900 mm Depth',
    finish: 'Hot Rolled Structural',
    specifications: [
      { label: 'Profiles', value: 'I-Beams (ISMB), Wide Flange H-Beams (HEB/UC/W)' },
      { label: 'Section Depth', value: '100 mm to 900 mm' },
      { label: 'Standard Lengths', value: '6 m, 9 m, 12 m' },
      { label: 'Straightness', value: 'Precision mill-straightened' },
      { label: 'Traceability', value: 'Heat-number stamped per batch' },
    ],
    applications: [
      'Pre-engineered buildings (PEB) & steel skyscrapers',
      'Overhead EOT crane girders & industrial bays',
      'Highway bridges & heavy pipe bridges',
      'Power plant boiler & turbine support structures',
    ],
  },
  {
    id: 'steel-rods',
    name: 'Steel Rods',
    category: 'Long Products',
    shortDescription:
      'Solid round, square, and bright-drawn steel bars for precision machining, fasteners, shafts, and forging.',
    fullDescription:
      'Available in hot-rolled black and cold-drawn bright finishes, IRONPEAK Steel Rods offer tight diameter tolerances, clean machinability, and consistent metallurgical properties for engineering components.',
    image: '/images/steel-rods.jpg',
    grade: 'EN8 / EN19 / C45 / Mild Steel',
    standard: 'IS 2062 / BS 970 / ASTM A29',
    sizeRange: '10 mm – 200 mm Dia',
    finish: 'Black Rolled / Bright Drawn',
    specifications: [
      { label: 'Diameter Range', value: '10 mm to 200 mm' },
      { label: 'Profiles', value: 'Round Bar, Square Bar, Hexagonal Bar' },
      { label: 'Finishes', value: 'Hot-Rolled Black, Peeled, Cold-Drawn Bright' },
      { label: 'Standard Length', value: '3 m to 6 m' },
      { label: 'Machinability', value: 'Uniform grain structure for CNC turning' },
    ],
    applications: [
      'CNC turned shafts, pins, axles & spindles',
      'High-tensile anchor bolts & industrial fasteners',
      'Forged gears, flanges & automotive components',
      'Architectural grilles, railings & tie rods',
    ],
  },
  {
    id: 'chequered-plates',
    name: 'Chequered Plates',
    category: 'Flat Products',
    shortDescription:
      'Raised tear-drop and diamond-pattern anti-slip steel plates for industrial walkways, ramps, and platforms.',
    fullDescription:
      'IRONPEAK Chequered Plates feature cleanly embossed raised tread lugs on a flat structural steel base, delivering dependable slip resistance, drainage, and heavy-duty load performance.',
    image: '/images/chequered-plates.svg',
    grade: 'IS 3502 / E250 / ASTM A786',
    standard: 'IS 3502 / EN 10025',
    sizeRange: '3 mm – 12 mm Base Thickness',
    finish: 'Tear-Drop / Diamond Tread',
    specifications: [
      { label: 'Base Thickness', value: '3 mm, 4 mm, 5 mm, 6 mm, 8 mm, 10 mm, 12 mm' },
      { label: 'Pattern', value: 'Tear-Drop / 5-Bar / Diamond Embossed' },
      { label: 'Standard Sheet Size', value: '1250×2500 mm, 1500×3000 mm, 1500×6000 mm' },
      { label: 'Slip Resistance', value: 'High-traction raised tread lugs' },
      { label: 'Fabrication', value: 'Easy bending, shearing & welding' },
    ],
    applications: [
      'Factory catwalks, stair treads & mezzanine decks',
      'Loading dock ramps & truck bed flooring',
      'Trench covers & utility access hatches',
      'Marine deck flooring & offshore platforms',
    ],
  },
];
