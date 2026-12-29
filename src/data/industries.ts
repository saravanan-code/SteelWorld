import { IndustryItem } from '../types';

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'construction',
    name: 'Construction',
    subtitle: 'Commercial & Residential Structures',
    description:
      'High-ductility TMT reinforcement bars, structural beams, and framing sections engineered for multi-story buildings and seismic resilience.',
    keyProducts: ['TMT Reinforcement Bars', 'Steel Beams', 'MS Angles'],
    image: '/images/tmt-bars.jpg',
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure',
    subtitle: 'Bridges, Rail, Energy & Utilities',
    description:
      'Heavy steel plates, wide-flange girders, and galvanized tubular sections built to endure high-load civil and public-works environments.',
    keyProducts: ['Steel Plates', 'Steel Beams', 'GI Pipes'],
    image: '/images/steel-beams.jpg',
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    subtitle: 'OEMs, Machinery & Equipment',
    description:
      'Precision-rolled MS sheets, bright steel rods, and hollow sections supporting high-volume production lines and heavy equipment assembly.',
    keyProducts: ['MS Sheets', 'Steel Rods', 'MS Pipes'],
    image: '/images/ms-sheets.jpg',
  },
  {
    id: 'engineering',
    name: 'Engineering',
    subtitle: 'Precision Components & Plant Design',
    description:
      'Grade-certified bars, plates, and structural profiles tailored for CNC machining, pressure vessels, and turnkey mechanical systems.',
    keyProducts: ['Steel Rods', 'Steel Plates', 'MS Channels'],
    image: '/images/steel-rods.jpg',
  },
  {
    id: 'fabrication',
    name: 'Fabrication',
    subtitle: 'Custom Trusses, Skids & Enclosures',
    description:
      'Cleanly rolled angles, channels, chequered plates, and sheets with reliable weldability and dimensional consistency for fabricators.',
    keyProducts: ['MS Angles', 'Chequered Plates', 'MS Channels'],
    image: '/images/ms-angles.jpg',
  },
  {
    id: 'industrial-projects',
    name: 'Industrial Projects',
    subtitle: 'Warehouses, Refineries & Logistics Hubs',
    description:
      'End-to-end structural and piping packages for pre-engineered industrial sheds, process plants, and heavy logistics facilities.',
    keyProducts: ['Steel Beams', 'MS Pipes', 'Chequered Plates'],
    image: '/images/steel-warehouse.svg',
  },
];
