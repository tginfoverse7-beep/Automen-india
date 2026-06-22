import { ServiceItem } from '../context/StoreContext';

export const dbServices: ServiceItem[] = [
  // Annual Services
  { id: 'annual-service-pkg', name: 'Annual Service Package', price: 9999, category: 'Annual Services', desc: 'Complete yearly maintenance package for optimal vehicle performance, reliability, and long-term protection.', image: 'https://images.unsplash.com/photo-1632733711679-524c890713d8?q=80&w=800&auto=format&fit=crop' },
  // Doorstep Services
  { id: 'm1', name: 'Engine Oil & Filter Replacement', price: 2499, category: 'Doorstep Services', desc: 'Premium synthetic oil and filter replacement.', image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=600&auto=format&fit=crop' },
  { id: 'm2', name: 'Air Filter & AC Filter Servicing', price: 1299, category: 'Doorstep Services', desc: 'Clean air intake and cabin air filters.', image: 'https://images.unsplash.com/photo-1625807188730-81f7ba8a1ae8?q=80&w=600&auto=format&fit=crop' },
  { id: 'm3', name: 'Fluid Level Checks & Top-Ups', price: 799, category: 'Doorstep Services', desc: 'Coolant, brake fluid, steering fluid and wiper wash.', image: 'https://images.unsplash.com/photo-1632823466669-70231920ee4b?q=80&w=600&auto=format&fit=crop' },
  { id: 'm4', name: 'Brake System Inspection', price: 999, category: 'Doorstep Services', desc: 'Detailed inspection of brake pads and discs.', image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=600&auto=format&fit=crop' },
  { id: 'm5', name: 'Tire Health Check', price: 699, category: 'Doorstep Services', desc: 'Tread depth, pressure, and alignment inspection.', image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=600&auto=format&fit=crop' },
  { id: 'm6', name: 'Battery & Electrical Check', price: 899, category: 'Doorstep Services', desc: 'Battery health, alternator charging performance.', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop' },
  { id: 'm7', name: 'Multi-Point Inspection', price: 1499, category: 'Doorstep Services', desc: 'Comprehensive 50-point vehicle health check.', image: 'https://images.unsplash.com/photo-1625807188730-81f7ba8a1ae8?q=80&w=600&auto=format&fit=crop' },
  
  // Major Repairs
  { id: 'mr1', name: 'Full Engine Overhaul & Rebuilds', price: 45000, category: 'Major Repairs', desc: 'Complete engine restoration.', image: 'https://images.unsplash.com/photo-1625807188730-81f7ba8a1ae8?q=80&w=600&auto=format&fit=crop' },
  { id: 'mr2', name: 'Transmission Repair & Replacement', price: 35000, category: 'Major Repairs', desc: 'Automatic & manual gearbox fixes.', image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=600&auto=format&fit=crop' },
  { id: 'mr3', name: 'Clutch Overhaul & Replacement', price: 18000, category: 'Major Repairs', desc: 'Restore power delivery and smooth shifting.', image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=600&auto=format&fit=crop' },
  { id: 'mr4', name: 'Suspension & Steering Repairs', price: 12000, category: 'Major Repairs', desc: 'Shocks, struts, tie rods and bushes.', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop' },
  { id: 'mr5', name: 'Brake System Overhauls', price: 8500, category: 'Major Repairs', desc: 'Discs skimming and performance pads.', image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=600&auto=format&fit=crop' },
  { id: 'mr6', name: 'ECU Diagnostics & Electrical Repairs', price: 6500, category: 'Major Repairs', desc: 'Resolve complex dashboard error lights.', image: 'https://images.unsplash.com/photo-1632823466669-70231920ee4b?q=80&w=600&auto=format&fit=crop' },
  { id: 'mr7', name: 'Drivetrain Repairs', price: 20000, category: 'Major Repairs', desc: 'Axle, driveshaft and differential service.', image: 'https://images.unsplash.com/photo-1625807188730-81f7ba8a1ae8?q=80&w=600&auto=format&fit=crop' },
  { id: 'mr8', name: 'Cooling System Overhauls', price: 9000, category: 'Major Repairs', desc: 'Radiator cleaning and water pump replacement.', image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=600&auto=format&fit=crop' },

  // AC Repair
  { id: 'a1', name: 'AC Service', price: 1999, category: 'AC Repair', desc: 'AC vent cleaning and filter replacement.', image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=600&auto=format&fit=crop' },
  { id: 'a2', name: 'AC Gas Refill', price: 2499, category: 'AC Repair', desc: 'Leakage test and premium coolant refill.', image: 'https://images.unsplash.com/photo-1625807188730-81f7ba8a1ae8?q=80&w=600&auto=format&fit=crop' },
  { id: 'a3', name: 'AC Repair', price: 4999, category: 'AC Repair', desc: 'Compressor, condenser and evaporator fixes.', image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=600&auto=format&fit=crop' },

  // Detailing
  { id: 'd1', name: 'Basic Detailing', price: 2999, category: 'Detailing', desc: 'Wash, wax, and interior vacuuming.', image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=600&auto=format&fit=crop' },
  { id: 'd2', name: 'Premium Detailing', price: 6999, category: 'Detailing', desc: 'Showroom shine with premium compounds.', image: 'https://images.unsplash.com/photo-1632823466669-70231920ee4b?q=80&w=600&auto=format&fit=crop' },
  { id: 'd3', name: 'Interior Detailing', price: 3999, category: 'Detailing', desc: 'Deep leather cleaning, odor removal.', image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=600&auto=format&fit=crop' },
  { id: 'd4', name: 'Exterior Detailing', price: 3499, category: 'Detailing', desc: 'Paint correction and protective coating.', image: 'https://images.unsplash.com/photo-1625807188730-81f7ba8a1ae8?q=80&w=600&auto=format&fit=crop' },

  // Body Shop
  { id: 'b1', name: 'Dent & Scratch Removal', price: 2500, category: 'Body Shop', desc: 'Dry denting and touch-ups.', image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=600&auto=format&fit=crop' },
  { id: 'b2', name: 'Accidental Damage Repair', price: 15000, category: 'Body Shop', desc: 'Extensive bodywork alignment and repair.', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop' },
  { id: 'b3', name: 'Bumper Repair/Replacement', price: 5000, category: 'Body Shop', desc: 'Bumper plastic welding and repainting.', image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=600&auto=format&fit=crop' },
  { id: 'b4', name: 'Panel Replacement', price: 7500, category: 'Body Shop', desc: 'Door and fender replacement and repainting.', image: 'https://images.unsplash.com/photo-1625807188730-81f7ba8a1ae8?q=80&w=600&auto=format&fit=crop' },
  { id: 'b5', name: 'Rust Removal', price: 2999, category: 'Body Shop', desc: 'Underbody anti-rust treatments.', image: 'https://images.unsplash.com/photo-1632823466669-70231920ee4b?q=80&w=600&auto=format&fit=crop' },
  { id: 'b6', name: 'Headlight Restoration', price: 1499, category: 'Body Shop', desc: 'Remove haze and improve night visibility.', image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=600&auto=format&fit=crop' },
  { id: 'b7', name: 'Alloy Wheel Repair', price: 2999, category: 'Body Shop', desc: 'Fix curb rash and re-polishing alloys.', image: 'https://images.unsplash.com/photo-1625807188730-81f7ba8a1ae8?q=80&w=600&auto=format&fit=crop' },
  { id: 'b8', name: 'Full Body Paint/Repaint', price: 55000, category: 'Body Shop', desc: 'Showroom finish premium paint booths.', image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=600&auto=format&fit=crop' },

  // Insurance
  { id: 'i1', name: 'Insurance Claim Support', price: 0, category: 'Insurance', desc: 'Hassle-free paperwork and surveyor negotiation.', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop' },
];
