import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, ShoppingCart, Plus, Minus, X, ArrowRight, ChevronRight, Check, Search, Filter } from 'lucide-react';
import { useStore, ServiceItem } from '../context/StoreContext';
import { Link, useNavigate } from 'react-router-dom';
import DesktopVehicleFilter from '../components/DesktopVehicleFilter';

const categories = ['Doorstep Services', 'Major Repairs', 'AC Repair', 'Body Shop', 'Annual Services'];

const locations = ['Delhi NCR', 'Noida', 'Gurugram', 'Faridabad', 'Ghaziabad'];
const carData: Record<string, string[]> = {
  'Maruti Suzuki': ['Swift', 'Baleno', 'Dzire', 'Wagon R', 'Brezza', 'Ertiga', 'Fronx', 'Grand Vitara'],
  'Hyundai': ['i10', 'i20', 'Aura', 'Verna', 'Venue', 'Creta', 'Alcazar', 'Tucson'],
  'Tata': ['Tiago', 'Tigor', 'Nexon', 'Punch', 'Altroz', 'Harrier', 'Safari', 'Curvv'],
  'Honda': ['Amaze', 'City', 'Elevate', 'Jazz', 'WR-V', 'Civic', 'Accord'],
  'Kia': ['Sonet', 'Seltos', 'Carens', 'Syros', 'Carnival', 'EV6'],
  'Mahindra': ['XUV 3XO', 'Bolero', 'Scorpio-N', 'XUV700', 'Thar', 'XUV400', 'Marazzo'],
  'Renault': ['Kwid', 'Triber', 'Kiger', 'Duster', 'Captur'],
  'Ford': ['Figo', 'Aspire', 'Ecosport', 'Endeavour', 'Freestyle'],
  'Toyota': ['Glanza', 'Taisor', 'Urban Cruiser Hyryder', 'Innova Crysta', 'Innova Hycross', 'Fortuner', 'Camry', 'Vellfire'],
  'Nissan': ['Magnite', 'Kicks', 'Sunny', 'Terrano', 'X-Trail'],
  'Volkswagen': ['Polo', 'Virtus', 'Taigun', 'Vento', 'Tiguan'],
  'Skoda': ['Slavia', 'Kushaq', 'Octavia', 'Superb', 'Kylaq', 'Kodiaq'],
  'MG Motors': ['Comet EV', 'Windsor EV', 'Astor', 'Hector', 'Hector Plus', 'Gloster'],
  'Mercedes-Benz': ['A-Class', 'C-Class', 'E-Class', 'S-Class', 'GLA', 'GLB', 'GLC', 'GLS'],
  'Datsun': ['redi-GO', 'GO', 'GO+'],
  'BMW': ['2 Series', '3 Series', '5 Series', '7 Series', 'X1', 'X3', 'X5', 'X7'],
  'Audi': ['A4', 'A6', 'A8', 'Q3', 'Q5', 'Q7', 'Q8'],
  'Jeep': ['Compass', 'Meridian', 'Wrangler', 'Grand Cherokee'],
  'Lexus': ['ES', 'NX', 'RX', 'LX', 'LS'],
  'BYD': ['Atto 3', 'Seal', 'e6', 'Sealion 7'],
  'Chevrolet': ['Spark', 'Beat', 'Sail', 'Cruze', 'Tavera', 'Captiva'],
  'Citroen': ['C3', 'C3 Aircross', 'Basalt', 'C5 Aircross'],
  'Fiat': ['Punto', 'Linea', 'Avventura', 'Abarth Punto'],
  'Force Motors': ['Gurkha', 'Trax', 'Urbania', 'Traveller'],
  'Isuzu': ['D-Max', 'MU-X', 'Hi-Lander'],
  'Jaguar': ['XE', 'XF', 'XJ', 'F-Pace', 'E-Pace', 'I-Pace'],
  'Land Rover': ['Defender', 'Discovery', 'Discovery Sport', 'Range Rover Evoque', 'Range Rover Velar', 'Range Rover Sport', 'Range Rover'],
  'Mini': ['Cooper', 'Cooper S', 'Countryman', 'Clubman', 'Convertible'],
  'Mitsubishi': ['Pajero', 'Outlander', 'Cedia', 'Lancer', 'Montero'],
  'Porsche': ['718 Cayman', '718 Boxster', 'Cayenne', 'Macan', 'Panamera', 'Taycan', '911'],
  'Volvo': ['XC40', 'XC60', 'XC90', 'S90', 'S60', 'EX30', 'EX40'],
  'Other': []
};

const brands = Object.keys(carData);
const fuelTypes = ['Petrol', 'Diesel', 'CNG', 'Hybrid', 'Electric'];
const transmissions = ['Automatic', 'Manual'];
const years = Array.from({ length: 17 }, (_, i) => (2026 - i).toString());

const dbServices: ServiceItem[] = [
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

export default function Services() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isAnnualPackageModalOpen, setIsAnnualPackageModalOpen] = useState(false);
  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false);
  const [activeVehicleTab, setActiveVehicleTab] = useState<'Brand + Model' | 'Year' | 'Fuel Type' | 'Transmission'>('Brand + Model');
  const [expandedBrand, setExpandedBrand] = useState<string | null>(null);
  const [brandSearchQuery, setBrandSearchQuery] = useState('');

  const [tempBrand, setTempBrand] = useState('');
  const [tempModel, setTempModel] = useState('');
  const [tempYear, setTempYear] = useState('');
  const [tempFuel, setTempFuel] = useState('');
  const [tempTransmission, setTempTransmission] = useState('');

  const { location, setLocation, vehicle, setVehicle, cart, addToCart, removeFromCart, cartTotal, cartCount } = useStore();
  const navigate = useNavigate();

  const filteredServices = dbServices
    .filter(service => service.category === activeCategory);

  const saveVehicle = () => {
    setVehicle({
      brand: tempBrand,
      model: tempModel,
      year: tempYear,
      fuel: tempFuel,
      transmission: tempTransmission
    });
    setIsVehicleModalOpen(false);
  };

  const openVehicleModal = () => {
    setTempBrand(vehicle?.brand || '');
    setTempModel(vehicle?.model || '');
    setTempYear(vehicle?.year || '');
    setTempFuel(vehicle?.fuel || '');
    setTempTransmission(vehicle?.transmission || '');
    setActiveVehicleTab('Brand + Model');
    setExpandedBrand(vehicle?.brand || null);
    setIsVehicleModalOpen(true);
  };

  const clearVehicleSelection = () => {
    setTempBrand('');
    setTempModel('');
    setTempYear('');
    setTempFuel('');
    setTempTransmission('');
    setExpandedBrand(null);
  };

  const formatPrice = (price: number) => {
    return price === 0 ? 'Free' : `₹${price.toLocaleString()}`;
  };

  const handleProceedToBooking = () => {
    if (cartCount === 0) return;
    setIsCartOpen(false);
    navigate('/book');
  };

  const handleAddItem = (service: ServiceItem) => {
    const inCart = cart.find(c => c.id === service.id);
    if (!inCart) {
      addToCart(service);
      setToastMessage('Service Added Successfully');
      setTimeout(() => setToastMessage(null), 3000);
    }
  };

  return (
    <div className="flex flex-col bg-gray-50 min-h-screen pb-32">
      {/* Hero Header */}
      <section className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center md:text-left pt-32 md:pt-28">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
             Premium <span className="text-yellow-500">Service Marketplace</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl">
            Choose your location, browse our expertly crafted services, and easily book your luxury car care.
          </p>
        </div>
      </section>

      {/* Vehicle Selection Section (Mobile & Tablet) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 w-full block md:hidden">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col items-center justify-between gap-6">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center justify-center mb-2">
              <span className="text-2xl mr-2">🚗</span> Select Your Vehicle
            </h2>
            <p className="text-gray-500 text-center">Choose your vehicle details to view services and pricing tailored to your car.</p>
          </div>
          
          <div className="w-full">
            {vehicle ? (
              <div className="bg-gray-50 border border-gray-200 p-5 rounded-xl transition-all relative">
                <div className="flex flex-col mb-4">
                  <span className="font-black text-xl text-gray-900 mb-1">{vehicle.brand} {vehicle.model}</span>
                  <div className="flex items-center text-sm font-semibold text-gray-600 gap-3">
                    <span className="bg-white px-2.5 py-1 rounded-md border border-gray-200 shadow-sm">{vehicle.fuel}</span>
                    <span className="bg-white px-2.5 py-1 rounded-md border border-gray-200 shadow-sm">{vehicle.transmission}</span>
                  </div>
                </div>
                <motion.button 
                  whileTap={{ scale: 0.95 }}
                  onClick={openVehicleModal}
                  className="w-full sm:w-auto px-5 py-2.5 text-sm font-bold text-gray-900 bg-white border border-gray-300 rounded-lg shadow-[0_2px_10px_rgb(0,0,0,0.06)] hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 flex items-center justify-center"
                >
                  Edit Vehicle
                </motion.button>
              </div>
            ) : (
              <motion.button 
                whileTap={{ scale: 0.95 }}
                onClick={openVehicleModal}
                className="w-full py-4 px-8 bg-black text-white hover:bg-gray-900 rounded-xl font-bold shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-transform text-center flex items-center justify-center"
              >
                Select Vehicle Details
              </motion.button>
            )}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 w-full">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Your Services</h2>
          <p className="text-gray-500">Choose the services you would like to book for your vehicle.</p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 md:gap-8 relative items-start">
          {/* Left Sidebar (Vehicle Filter & Categories) */}
          <div className="w-full md:w-64 lg:w-80 md:shrink-0 md:sticky md:top-24 z-10 flex flex-col gap-6">
            
            <DesktopVehicleFilter />

            {/* Service Category Tabs */}
            <div className="flex md:flex-col overflow-x-auto md:overflow-visible pb-4 md:pb-0 gap-3 hide-scrollbar scroll-smooth snap-x p-1 -mx-1 md:mx-0">
              {categories.map((cat) => (
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.02 }}
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`snap-start whitespace-nowrap md:whitespace-normal text-left px-6 py-3 rounded-full md:rounded-xl font-bold text-sm transition-all duration-300 shadow-sm ${
                    activeCategory === cat 
                      ? 'bg-gray-900 text-yellow-500 border border-gray-900 shadow-md ring-2 ring-gray-900/20' 
                      : 'bg-white text-gray-500 hover:text-gray-900 hover:bg-gray-50 border border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {cat}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Grid Service Cards */}
          <div className="flex-1 w-full min-w-0">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-8 p-1 -mx-1 md:mx-0">
              <AnimatePresence mode="popLayout">
                {filteredServices.map((service, idx) => {
              const inCart = cart.find(c => c.id === service.id);
              return (
                <motion.div 
                  key={service.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className={`bg-white rounded-2xl shadow-sm border overflow-hidden hover:shadow-lg transition-all duration-300 flex ${
                    inCart 
                      ? 'border-yellow-400 ring-4 ring-yellow-500/10' 
                      : 'border-gray-100 hover:-translate-y-1 hover:border-gray-200'
                  }`}
                >
                  <div className="p-4 sm:p-5 flex flex-col flex-grow w-[60%] sm:w-2/3">
                  <div className="mb-1">
                    <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-0.5 rounded uppercase tracking-wider">{service.category}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1 leading-tight">{service.name}</h3>
                  <p className="text-sm font-semibold text-yellow-600 mb-2">Starting at {formatPrice(service.price)}</p>
                  <p className="text-xs sm:text-sm text-gray-500 mb-4 line-clamp-2 md:line-clamp-none flex-grow">{service.desc}</p>
                  
                  <div className="mt-auto hidden sm:block w-32 space-y-2">
                    <AnimatePresence mode="popLayout" initial={false}>
                      {inCart ? (
                        <motion.button 
                          key="added-desktop"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                          disabled
                          className="w-full py-2.5 bg-gray-900 border border-gray-900 text-yellow-500 rounded-lg font-bold shadow-inner flex items-center justify-center text-sm cursor-not-allowed opacity-100 transition-all"
                        >
                          <Check className="w-4 h-4 mr-1 stroke-[3]" /> ADDED
                        </motion.button>
                      ) : (
                        <motion.button 
                          key="add-desktop"
                          whileTap={{ scale: 0.95 }}
                          whileHover={{ scale: 1.03 }}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                          onClick={() => handleAddItem(service)}
                          className="w-full py-2.5 bg-yellow-500 hover:bg-yellow-400 text-black rounded-lg font-bold transition-all shadow-sm flex items-center justify-center text-sm border border-yellow-500"
                        >
                          ADD
                        </motion.button>
                      )}
                    </AnimatePresence>
                    {service.id === 'annual-service-pkg' && (
                      <motion.button 
                        whileTap={{ scale: 0.95 }}
                        whileHover={{ scale: 1.03 }}
                        onClick={() => setIsAnnualPackageModalOpen(true)}
                        className="w-full py-2 bg-white border border-gray-200 hover:border-gray-300 text-gray-800 rounded-lg font-bold transition-colors shadow-sm flex items-center justify-center text-xs"
                      >
                        What's Included
                      </motion.button>
                    )}
                  </div>
                </div>
                
                <div className="w-[40%] sm:w-1/3 relative shrink-0 p-3 sm:p-0 flex flex-col items-center justify-center sm:block">
                  <div className="relative w-full aspect-square sm:aspect-auto sm:absolute sm:inset-0 bg-gray-100 rounded-xl sm:rounded-none overflow-hidden">
                    <img src={service.image} alt={service.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                  </div>
                  
                  <div className="w-full sm:hidden relative z-10 -mt-3.5 px-1 flex flex-col gap-2 mb-2">
                    <AnimatePresence mode="popLayout" initial={false}>
                      {inCart ? (
                        <motion.button 
                          key="added-mobile"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          disabled
                          className="w-full py-1.5 bg-gray-900 border border-gray-900 text-yellow-500 rounded-lg font-black uppercase text-xs tracking-wider shadow-md flex items-center justify-center cursor-not-allowed"
                        >
                          ADDED ✓
                        </motion.button>
                      ) : (
                        <motion.button 
                          key="add-mobile"
                          whileTap={{ scale: 0.95 }}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          onClick={() => handleAddItem(service)}
                          className="w-full py-1.5 bg-white border border-gray-200 text-yellow-600 rounded-lg font-black uppercase text-xs tracking-wider transition-all shadow-md hover:bg-gray-50 flex items-center justify-center"
                        >
                          ADD
                        </motion.button>
                      )}
                    </AnimatePresence>
                    {service.id === 'annual-service-pkg' && (
                      <motion.button 
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsAnnualPackageModalOpen(true)}
                        className="w-full py-1.5 bg-white border border-gray-200 text-gray-800 rounded-lg font-bold text-[10px] tracking-wider transition-colors shadow-md hover:bg-gray-50 flex items-center justify-center"
                      >
                        What's Included
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
          </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Sticky Cart Button */}
      <AnimatePresence>
        {!isCartOpen && (
          <motion.button 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsCartOpen(true)}
            className="fixed bottom-6 left-6 w-16 h-16 bg-black rounded-2xl shadow-2xl z-40 flex items-center justify-center border-2 border-yellow-500 shadow-yellow-500/20"
          >
            <ShoppingCart className="w-7 h-7 text-white" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-500 text-black text-xs font-black w-7 h-7 rounded-full flex items-center justify-center border-[3px] border-black">
                {cartCount}
              </span>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Cart Drawer Overlay */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%', scale: 0.95, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: '100%', scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200, mass: 0.8 }}
              className="fixed bottom-0 left-0 right-0 max-h-[85vh] bg-white rounded-t-3xl z-50 flex flex-col md:max-w-2xl md:mx-auto md:top-20 md:bottom-auto md:max-h-[80vh] md:rounded-2xl shadow-[0_-10px_40px_rgb(0,0,0,0.2)]"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-3xl md:rounded-t-2xl">
                <div className="flex items-center">
                  <ShoppingCart className="w-6 h-6 mr-3 text-gray-900" />
                  <h2 className="text-xl font-bold text-gray-900">Your Services ({cartCount})</h2>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="w-10 h-10 flex items-center justify-center bg-white rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors shadow-sm"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="overflow-y-auto p-6 flex-grow bg-white">
                {cart.length === 0 ? (
                  <div className="text-center py-10">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ShoppingCart className="w-10 h-10 text-gray-400" />
                    </div>
                    <p className="text-gray-500 font-medium">Your cart is empty.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between pb-6 border-b border-gray-100 last:border-0 last:pb-0">
                        <div className="flex-grow pr-4">
                          <h4 className="font-bold text-gray-900 mb-1">{item.name}</h4>
                          <p className="text-sm text-yellow-600 font-semibold">{formatPrice(item.price)}</p>
                        </div>
                        <div className="flex items-center space-x-4">
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="w-10 h-10 flex items-center justify-center text-red-500 hover:bg-red-50 hover:text-red-600 rounded-full transition-all border border-red-100"
                            title="Remove item"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="p-6 border-t border-gray-100 bg-gray-50 rounded-b-none md:rounded-b-2xl">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-gray-600 font-medium">Estimated Total</span>
                  <span className="text-2xl font-black text-gray-900">₹{cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsCartOpen(false)}
                    className="flex-1 py-3.5 bg-white border border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-sm"
                  >
                    Continue Browsing
                  </motion.button>
                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    onClick={handleProceedToBooking}
                    disabled={cartCount === 0}
                    className="flex-1 py-3.5 bg-yellow-500 text-black hover:bg-yellow-400 disabled:bg-gray-200 disabled:text-gray-400 rounded-xl font-bold transition-colors shadow-md"
                  >
                    Proceed to Booking
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Annual Service Package Modal */}
      <AnimatePresence>
        {isAnnualPackageModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
              onClick={() => setIsAnnualPackageModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] w-[95%] max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50">
                <h3 className="text-xl font-bold text-gray-900">Annual Service Package Includes</h3>
                <button
                  onClick={() => setIsAnnualPackageModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors bg-white rounded-lg p-2 border border-gray-200 shadow-sm"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto no-scrollbar" style={{ maxHeight: '60vh' }}>
                <ul className="space-y-4">
                  {[
                    "Engine Oil Replacement",
                    "Oil Filter Replacement",
                    "Air Filter Cleaning/Replacement",
                    "AC Filter Cleaning/Replacement",
                    "Fluid Level Checks & Top-Ups",
                    "Brake Inspection",
                    "Battery Health Check",
                    "Tire Health Check",
                    "Multi-Point Vehicle Inspection",
                    "Electrical System Check",
                    "Cooling System Inspection",
                    "Road Test & Performance Check"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <div className="flex-shrink-0 mt-0.5">
                        <Check className="w-5 h-5 text-yellow-500 stroke-[3]" />
                      </div>
                      <span className="ml-3 text-gray-700 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="p-6 border-t border-gray-100 bg-gray-50 grid grid-cols-2 gap-4">
                <button
                  onClick={() => setIsAnnualPackageModalOpen(false)}
                  className="py-3.5 px-4 bg-white border border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-sm text-center"
                >
                  Close
                </button>
                {cart.find(c => c.id === 'annual-service-pkg') ? (
                   <button 
                     disabled
                     className="py-3.5 px-4 bg-gray-900 border border-gray-900 text-yellow-500 rounded-xl font-bold shadow-sm flex items-center justify-center cursor-not-allowed opacity-90 transition-all text-sm"
                   >
                     <Check className="w-4 h-4 mr-1 stroke-[3]" /> ADDED
                   </button>
                ) : (
                  <button
                    onClick={() => {
                      handleAddItem({
                        id: 'annual-service-pkg',
                        name: 'Annual Service Package',
                        price: 9999,
                        category: 'Featured',
                        desc: 'Complete yearly maintenance package for optimal vehicle performance, reliability, and long-term protection.',
                        image: 'https://images.unsplash.com/photo-1632733711679-524c890713d8?q=80&w=800&auto=format&fit=crop'
                      });
                      setIsAnnualPackageModalOpen(false);
                    }}
                    className="py-3.5 px-4 bg-yellow-500 hover:bg-yellow-400 text-black rounded-xl font-bold transition-colors shadow-sm text-sm"
                  >
                    Book Annual Service
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Full-Screen Vehicle Selection Panel */}
      <AnimatePresence>
        {isVehicleModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
              onClick={() => setIsVehicleModalOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 z-[70] w-full md:w-[600px] bg-white shadow-2xl flex flex-col"
            >
              {/* Top Header */}
              <div className="flex justify-between items-center p-4 border-b border-gray-100 bg-white">
                <button
                  onClick={() => setIsVehicleModalOpen(false)}
                  className="flex items-center text-gray-900 font-bold"
                >
                  <ArrowRight className="w-5 h-5 mr-3 rotate-180" /> Back
                </button>
                <h3 className="text-lg font-bold text-gray-900">
                  Select Your Vehicle
                </h3>
                <button
                  onClick={clearVehicleSelection}
                  className="text-xs font-bold text-gray-500 hover:text-gray-900"
                >
                  CLEAR ALL
                </button>
              </div>

              {/* Main Split Content */}
              <div className="flex flex-1 overflow-hidden">
                {/* Left Navigation Panel */}
                <div className="w-[120px] sm:w-[140px] bg-gray-50 border-r border-gray-100 flex flex-col h-full shrink-0">
                  <button 
                    onClick={() => setActiveVehicleTab('Brand + Model')}
                    className={`p-4 text-left text-xs sm:text-sm font-bold transition-colors ${activeVehicleTab === 'Brand + Model' ? 'bg-white border-l-4 border-yellow-500 text-gray-900' : 'text-gray-500 hover:bg-gray-100'}`}
                  >
                    Brand + Model
                  </button>
                  <button 
                    onClick={() => setActiveVehicleTab('Year')}
                    className={`p-4 text-left text-xs sm:text-sm font-bold transition-colors ${activeVehicleTab === 'Year' ? 'bg-white border-l-4 border-yellow-500 text-gray-900' : 'text-gray-500 hover:bg-gray-100'}`}
                  >
                    Year
                  </button>
                  <button 
                    onClick={() => setActiveVehicleTab('Fuel Type')}
                    className={`p-4 text-left text-xs sm:text-sm font-bold transition-colors ${activeVehicleTab === 'Fuel Type' ? 'bg-white border-l-4 border-yellow-500 text-gray-900' : 'text-gray-500 hover:bg-gray-100'}`}
                  >
                    Fuel Type
                  </button>
                  <button 
                    onClick={() => setActiveVehicleTab('Transmission')}
                    className={`p-4 text-left text-xs sm:text-sm font-bold transition-colors ${activeVehicleTab === 'Transmission' ? 'bg-white border-l-4 border-yellow-500 text-gray-900' : 'text-gray-500 hover:bg-gray-100'}`}
                  >
                    Transmission
                  </button>
                </div>

                {/* Right Content Area */}
                <div className="flex-1 bg-white overflow-y-auto no-scrollbar">
                  {activeVehicleTab === 'Brand + Model' && (
                    <div>
                      {/* Search Bar */}
                      <div className="sticky top-0 bg-white p-4 z-10 border-b border-gray-50">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                          <input 
                            type="text"
                            placeholder="Find a brand..."
                            value={brandSearchQuery}
                            onChange={(e) => setBrandSearchQuery(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
                          />
                        </div>
                      </div>

                      {/* Brand List */}
                      <div className="p-4">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Popular Brands</p>
                        <div className="space-y-2">
                          {brands.filter(b => b.toLowerCase().includes(brandSearchQuery.toLowerCase())).map(brand => (
                            <div key={brand} className="border border-gray-100 rounded-lg overflow-hidden">
                              <motion.button 
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setExpandedBrand(expandedBrand === brand ? null : brand)}
                                className={`w-full p-4 flex items-center justify-between text-left font-semibold transition-colors duration-200 ${tempBrand === brand ? 'bg-yellow-50 text-gray-900 border-l-4 border-yellow-500' : 'hover:bg-gray-50 text-gray-700 border-l-4 border-transparent'}`}
                              >
                                {brand}
                                <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${expandedBrand === brand ? 'rotate-90' : ''}`} />
                              </motion.button>
                              
                              <AnimatePresence>
                                {expandedBrand === brand && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="border-t border-gray-100 bg-gray-50 overflow-hidden"
                                  >
                                    <div className="p-3 grid grid-cols-2 gap-2">
                                      {carData[brand]?.map(model => (
                                        <motion.button
                                          whileTap={{ scale: 0.95 }}
                                          key={model}
                                          onClick={() => {
                                            setTempBrand(brand);
                                            setTempModel(model);
                                            setActiveVehicleTab('Year');
                                          }}
                                          className={`py-2.5 px-3 text-sm text-left rounded-lg transition-all duration-200 ${tempBrand === brand && tempModel === model ? 'bg-black text-yellow-400 font-bold shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-400 hover:bg-gray-50'}`}
                                        >
                                          {model}
                                        </motion.button>
                                      ))}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeVehicleTab === 'Year' && (
                    <div className="p-4">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Select Year</p>
                      <div className="grid grid-cols-3 gap-3">
                        {years.map(y => (
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            key={y}
                            onClick={() => {
                              setTempYear(y);
                              setActiveVehicleTab('Fuel Type');
                            }}
                            className={`py-3 px-3 text-center text-sm rounded-lg transition-all duration-200 ${tempYear === y ? 'bg-yellow-500 text-black font-bold shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-400 hover:bg-gray-50'}`}
                          >
                            {y}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeVehicleTab === 'Fuel Type' && (
                    <div className="p-4">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Select Fuel Type</p>
                      <div className="space-y-3">
                        {fuelTypes.map(f => (
                          <motion.label whileTap={{ scale: 0.98 }} key={f} className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all duration-200 ${tempFuel === f ? 'border-yellow-500 bg-yellow-50 shadow-sm ring-1 ring-yellow-500' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'}`}>
                            <input 
                              type="radio" 
                              name="fuelType" 
                              value={f} 
                              checked={tempFuel === f} 
                              onChange={(e) => {
                                setTempFuel(e.target.value);
                                setActiveVehicleTab('Transmission');
                              }}
                              className="mr-4 w-4 h-4 text-yellow-500 focus:ring-yellow-500 border-gray-300"
                            />
                            <span className="font-semibold text-gray-900">{f}</span>
                          </motion.label>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeVehicleTab === 'Transmission' && (
                    <div className="p-4">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Select Transmission</p>
                      <div className="space-y-3">
                        {transmissions.map(t => (
                          <motion.label whileTap={{ scale: 0.98 }} key={t} className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all duration-200 ${tempTransmission === t ? 'border-yellow-500 bg-yellow-50 shadow-sm ring-1 ring-yellow-500' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'}`}>
                            <input 
                              type="radio" 
                              name="transmission" 
                              value={t} 
                              checked={tempTransmission === t} 
                              onChange={(e) => setTempTransmission(e.target.value)}
                              className="mr-4 w-4 h-4 text-yellow-500 focus:ring-yellow-500 border-gray-300"
                            />
                            <span className="font-semibold text-gray-900">{t}</span>
                          </motion.label>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Bottom Sticky Button */}
              <div className="p-4 border-t border-gray-100 bg-white">
                <motion.button
                  whileTap={tempBrand && tempModel && tempYear && tempFuel && tempTransmission ? { scale: 0.95 } : {}}
                  onClick={saveVehicle}
                  disabled={!tempBrand || !tempModel || !tempYear || !tempFuel || !tempTransmission}
                  className="w-full py-4 px-6 bg-black disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white hover:bg-gray-900 rounded-xl font-bold transition-all shadow-lg flex flex-col items-center justify-center relative overflow-hidden group"
                >
                  <span className="text-base mb-0.5">Apply Vehicle</span>
                  {tempBrand && tempModel && (
                    <span className="text-xs text-gray-300 font-normal">
                      {tempBrand} {tempModel} {tempYear ? `| ${tempYear}` : ''} {tempFuel ? `| ${tempFuel}` : ''} {tempTransmission ? `| ${tempTransmission}` : ''}
                    </span>
                  )}
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Toast message */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-gray-900 border border-gray-800 text-white px-6 py-3 rounded-full shadow-2xl flex items-center font-semibold"
          >
            <Check className="w-5 h-5 text-yellow-400 mr-2" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
