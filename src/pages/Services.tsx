import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, ShoppingCart, Plus, Minus, X, ArrowRight, ChevronRight, Check } from 'lucide-react';
import { useStore, ServiceItem } from '../context/StoreContext';
import { Link, useNavigate } from 'react-router-dom';

const categories = ['Maintenance', 'Major Repairs', 'AC Repair', 'Detailing', 'Body Shop', 'Insurance'];

const locations = ['Delhi NCR', 'Noida', 'Gurugram', 'Faridabad', 'Ghaziabad'];

const dbServices: ServiceItem[] = [
  // Maintenance
  { id: 'm1', name: 'Engine Oil & Filter Replacement', price: 2499, category: 'Maintenance', desc: 'Premium synthetic oil and filter replacement.', image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=600&auto=format&fit=crop' },
  { id: 'm2', name: 'Air Filter & AC Filter Servicing', price: 1299, category: 'Maintenance', desc: 'Clean air intake and cabin air filters.', image: 'https://images.unsplash.com/photo-1625807188730-81f7ba8a1ae8?q=80&w=600&auto=format&fit=crop' },
  { id: 'm3', name: 'Fluid Level Checks & Top-Ups', price: 799, category: 'Maintenance', desc: 'Coolant, brake fluid, steering fluid and wiper wash.', image: 'https://images.unsplash.com/photo-1632823466669-70231920ee4b?q=80&w=600&auto=format&fit=crop' },
  { id: 'm4', name: 'Brake System Inspection', price: 999, category: 'Maintenance', desc: 'Detailed inspection of brake pads and discs.', image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=600&auto=format&fit=crop' },
  { id: 'm5', name: 'Tire Health Check', price: 699, category: 'Maintenance', desc: 'Tread depth, pressure, and alignment inspection.', image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=600&auto=format&fit=crop' },
  { id: 'm6', name: 'Battery & Electrical Check', price: 899, category: 'Maintenance', desc: 'Battery health, alternator charging performance.', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop' },
  { id: 'm7', name: 'Multi-Point Inspection', price: 1499, category: 'Maintenance', desc: 'Comprehensive 50-point vehicle health check.', image: 'https://images.unsplash.com/photo-1625807188730-81f7ba8a1ae8?q=80&w=600&auto=format&fit=crop' },
  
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
  const { location, setLocation, cart, addToCart, removeFromCart, updateQuantity, cartTotal, cartCount } = useStore();
  const navigate = useNavigate();

  const filteredServices = dbServices.filter(service => service.category === activeCategory);

  const formatPrice = (price: number) => {
    return price === 0 ? 'Free' : `₹${price.toLocaleString()}`;
  };

  const handleProceedToBooking = () => {
    if (cartCount === 0) return;
    setIsCartOpen(false);
    navigate('/book');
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

      {/* Service Category Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 w-full">
        <div className="flex overflow-x-auto pb-4 gap-3 hide-scrollbar scroll-smooth snap-x">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`snap-start whitespace-nowrap px-6 py-3 rounded-full font-bold text-sm transition-all shadow-sm ${
                activeCategory === cat 
                  ? 'bg-gray-900 text-yellow-400 border border-gray-900' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid Service Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 w-full overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 pb-8 pt-2">
          {filteredServices.map((service) => {
            const inCart = cart.find(c => c.id === service.id);
            return (
              <div 
                key={service.id} 
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex"
              >
                <div className="p-4 sm:p-5 flex flex-col flex-grow w-[60%] sm:w-2/3">
                  <div className="mb-1">
                    <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-0.5 rounded uppercase tracking-wider">{service.category}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1 leading-tight">{service.name}</h3>
                  <p className="text-sm font-semibold text-yellow-600 mb-2">Starting at {formatPrice(service.price)}</p>
                  <p className="text-xs sm:text-sm text-gray-500 mb-4 line-clamp-2 md:line-clamp-none flex-grow">{service.desc}</p>
                  
                  <div className="mt-auto hidden sm:block w-32">
                    {inCart ? (
                      <div className="flex items-center justify-between bg-yellow-50 rounded-lg p-1 border border-yellow-200">
                        <button 
                          onClick={() => updateQuantity(service.id, -1)}
                          className="w-10 h-10 flex items-center justify-center text-yellow-700 bg-white rounded-md shadow-sm border border-yellow-100 hover:bg-yellow-100"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-bold text-gray-900 text-base">{inCart.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(service.id, 1)}
                          className="w-10 h-10 flex items-center justify-center text-yellow-700 bg-white rounded-md shadow-sm border border-yellow-100 hover:bg-yellow-100"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => addToCart(service)}
                        className="w-full py-2.5 bg-yellow-500 hover:bg-yellow-400 text-black rounded-lg font-bold transition-colors shadow-sm flex items-center justify-center text-sm"
                      >
                        <Plus className="w-4 h-4 mr-1" /> Add
                      </button>
                    )}
                  </div>
                </div>
                
                <div className="w-[40%] sm:w-1/3 relative shrink-0 p-3 sm:p-0 flex flex-col items-center justify-center sm:block">
                  <div className="relative w-full aspect-square sm:aspect-auto sm:absolute sm:inset-0 bg-gray-100 rounded-xl sm:rounded-none overflow-hidden">
                    <img src={service.image} alt={service.name} className="absolute inset-0 w-full h-full object-cover" />
                  </div>
                  
                  <div className="w-full sm:hidden relative z-10 -mt-3.5 px-1">
                    {inCart ? (
                      <div className="flex items-center justify-between bg-white rounded-lg p-1 border border-yellow-400 shadow-md">
                        <button 
                          onClick={() => updateQuantity(service.id, -1)}
                          className="w-7 h-7 flex items-center justify-center text-yellow-700 bg-yellow-50 rounded shadow-sm hover:bg-yellow-100"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-bold text-gray-900 text-sm">{inCart.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(service.id, 1)}
                          className="w-7 h-7 flex items-center justify-center text-yellow-700 bg-yellow-50 rounded shadow-sm hover:bg-yellow-100"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => addToCart(service)}
                        className="w-full py-1.5 bg-white border border-gray-200 text-yellow-700 rounded-lg font-black uppercase text-xs tracking-wider transition-colors shadow-md hover:bg-gray-50 flex items-center justify-center"
                      >
                        Add
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Floating Sticky Cart */}
      <AnimatePresence>
        {cartCount > 0 && !isCartOpen && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-lg bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 z-40 flex items-center justify-between"
          >
            <div className="flex items-center pl-2">
              <div className="relative cursor-pointer" onClick={() => setIsCartOpen(true)}>
                <ShoppingCart className="w-8 h-8 text-gray-700" />
                <span className="absolute -top-2 -right-2 bg-yellow-500 text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              </div>
              <div className="ml-4 cursor-pointer" onClick={() => setIsCartOpen(true)}>
                <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Estimated Total</p>
                <p className="text-lg font-bold text-gray-900">₹{cartTotal.toLocaleString()}</p>
              </div>
            </div>
            <button 
              onClick={handleProceedToBooking}
              className="bg-gray-900 hover:bg-gray-800 text-yellow-400 px-6 py-3 rounded-xl font-bold flex items-center transition-colors shadow-md"
            >
               Book Now <ChevronRight className="w-5 h-5 ml-1" />
            </button>
          </motion.div>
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
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 max-h-[85vh] bg-white rounded-t-3xl z-50 flex flex-col md:max-w-2xl md:mx-auto md:top-20 md:bottom-auto md:max-h-[80vh] md:rounded-2xl shadow-2xl"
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
                          <div className="flex items-center bg-gray-50 rounded-lg p-1 border border-gray-200">
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-white hover:text-gray-900 hover:shadow-sm rounded transition-all"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center font-bold text-gray-900 text-sm">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-white hover:text-gray-900 hover:shadow-sm rounded transition-all"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors p-1"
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
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="flex-1 py-3.5 bg-white border border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-colors"
                  >
                    Continue Browsing
                  </button>
                  <button 
                    onClick={handleProceedToBooking}
                    disabled={cartCount === 0}
                    className="flex-1 py-3.5 bg-yellow-500 text-black hover:bg-yellow-400 disabled:bg-gray-200 disabled:text-gray-400 rounded-xl font-bold transition-colors shadow-sm"
                  >
                    Proceed to Booking
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
