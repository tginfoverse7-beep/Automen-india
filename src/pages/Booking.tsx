import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle, ArrowLeft, ArrowRight,
  Phone, MessageCircle, FileText, Calendar, Clock, Car, User, MapPin, ShoppingCart, Info, X
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

const brands = ['BMW', 'Audi', 'Mercedes', 'Jaguar', 'Volvo', 'Porsche', 'Bentley', 'Other'];

const timeSlots = [
  '09:00 AM - 11:00 AM',
  '11:00 AM - 01:00 PM',
  '02:00 PM - 04:00 PM',
  '04:00 PM - 06:00 PM'
];

export default function Booking() {
  const { cart, cartTotal, location: storeLocation, removeFromCart, clearCart } = useStore();
  const [step, setStep] = useState(1);
  const [isOtherBrandSelected, setIsOtherBrandSelected] = useState(false);
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    name: '',
    phone: '',
    city: '',
    address: '',
    landmark: '',
    pincode: '',
    date: '',
    timeSlot: '',
  });

  useEffect(() => {
    if (storeLocation && !formData.city) {
      setFormData(prev => ({ ...prev, city: storeLocation }));
    }
  }, [storeLocation, formData.city]);

  const updateFormData = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 7));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const isStepValid = () => {
    switch (step) {
      case 1: return cart.length > 0;
      case 2: return formData.brand !== '';
      case 3: return formData.model !== '';
      case 4: return formData.name !== '' && formData.phone !== '';
      case 5: return formData.city !== '' && formData.address.trim() !== '' && /^\d{6}$/.test(formData.pincode);
      case 6: return formData.date !== '' && formData.timeSlot !== '';
      default: return true;
    }
  };

  const submitBooking = () => {
    // Simulate API call
    setTimeout(() => {
      setStep(7); // Success step
      clearCart();
    }, 500);
  };

  const formatPrice = (price: number) => {
    return price === 0 ? 'Free' : `₹${price.toLocaleString()}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col py-12 pb-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 w-full flex-grow flex flex-col">
        
        {/* Progress Tracker */}
        {step < 7 && (
          <div className="mb-10 mt-6 hidden sm:block">
            <div className="flex justify-between items-center relative px-2">
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-gray-200 rounded-full"></div>
              <div 
                className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-yellow-500 rounded-full transition-all duration-500"
                style={{ width: `${(step - 1) * (100 / 5)}%` }}
              ></div>
              
              {[1, 2, 3, 4, 5, 6].map((s) => (
                <div 
                  key={s} 
                  className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border-2 transition-colors duration-300 ${
                    s < step ? 'bg-yellow-500 border-yellow-500 text-black' : 
                    s === step ? 'bg-white border-yellow-500 text-yellow-600 shadow-md ring-4 ring-yellow-50' : 
                    'bg-white border-gray-200 text-gray-400'
                  }`}
                >
                  {s < step ? <CheckCircle className="w-4 h-4" /> : s}
                </div>
              ))}
            </div>
            
            <div className="flex justify-between items-center mt-3 text-[10px] md:text-xs font-semibold text-gray-500">
              <span className={`w-12 text-center ml-1 ${step >= 1 ? 'text-gray-900' : ''}`}>Cart</span>
              <span className={`w-12 text-center ml-2 ${step >= 2 ? 'text-gray-900' : ''}`}>Brand</span>
              <span className={`w-12 text-center ml-1 ${step >= 3 ? 'text-gray-900' : ''}`}>Model</span>
              <span className={`w-12 text-center mr-1 ${step >= 4 ? 'text-gray-900' : ''}`}>Contact</span>
              <span className={`w-12 text-center mr-3 ${step >= 5 ? 'text-gray-900' : ''}`}>Location</span>
              <span className={`w-12 text-center mr-1 ${step >= 6 ? 'text-gray-900' : ''}`}>Time</span>
            </div>
          </div>
        )}

        {/* Mobile Step Indicator */}
        {step < 7 && (
          <div className="sm:hidden mb-6 flex items-center justify-center space-x-2 mt-4 text-sm font-semibold">
             Step {step} of 6
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10 mb-8 min-h-[400px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full"
              >
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Selected Services</h2>
                  <p className="text-gray-500">Review your cart before selecting car details.</p>
                </div>
                
                {cart.length === 0 ? (
                   <div className="text-center py-10">
                     <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                       <ShoppingCart className="w-10 h-10 text-gray-400" />
                     </div>
                     <p className="text-gray-500 font-medium mb-6">Your cart is empty.</p>
                     <Link to="/services" className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-bold">Browse Services</Link>
                   </div>
                ) : (
                  <div className="space-y-4 max-w-xl mx-auto">
                    {cart.map((item) => (
                      <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 gap-4">
                        <div className="flex-grow">
                          <h4 className="font-bold text-gray-900">{item.name}</h4>
                          <p className="text-sm text-yellow-600 font-semibold">{formatPrice(item.price)}</p>
                        </div>
                        <div className="flex items-center space-x-4 ml-auto">
                          <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:bg-red-50 hover:text-red-600 rounded-full transition-all border border-red-100 h-10 w-10 flex items-center justify-center">
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    ))}
                    <div className="mt-6 pt-6 border-t border-gray-100 flex justify-between items-center px-2">
                       <span className="font-semibold text-gray-600">Estimated Total:</span>
                       <span className="text-2xl font-black text-gray-900">₹{cartTotal.toLocaleString()}</span>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full max-w-xl mx-auto"
              >
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Select Car Brand</h2>
                  <p className="text-gray-500">What brand is your vehicle?</p>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {brands.map(brand => (
                    <button
                      key={brand}
                      onClick={() => {
                        if (brand === 'Other') {
                          setIsOtherBrandSelected(true);
                          updateFormData('brand', '');
                        } else {
                          setIsOtherBrandSelected(false);
                          updateFormData('brand', brand);
                          nextStep();
                        }
                      }}
                      className={`p-4 rounded-xl border font-bold text-center transition-all ${
                        (!isOtherBrandSelected && formData.brand === brand) || (isOtherBrandSelected && brand === 'Other')
                          ? 'border-yellow-500 bg-yellow-50 text-yellow-800 ring-1 ring-yellow-500'
                          : 'border-gray-200 hover:border-yellow-300 text-gray-700 hover:shadow-sm'
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>

                <AnimatePresence>
                  {isOtherBrandSelected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                      animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                      className="overflow-hidden"
                    >
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Custom Car Brand *</label>
                      <input
                        type="text"
                        value={formData.brand}
                        onChange={(e) => updateFormData('brand', e.target.value)}
                        placeholder="Enter your car brand"
                        className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors text-lg mb-4"
                        autoFocus
                      />
                      <button
                        onClick={nextStep}
                        disabled={!formData.brand.trim()}
                        className="w-full bg-yellow-500 disabled:opacity-50 hover:bg-yellow-400 text-black rounded-xl font-bold py-4 transition-colors text-lg"
                      >
                        Continue
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full max-w-xl mx-auto"
              >
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Car Model</h2>
                  <p className="text-gray-500">Please provide the exact model of your {formData.brand}.</p>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Model Name / Number</label>
                  <input 
                    type="text" 
                    value={formData.model}
                    onChange={(e) => updateFormData('model', e.target.value)}
                    placeholder="e.g. 520d M Sport"
                    className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors text-lg"
                    autoFocus
                  />
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div 
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full max-w-xl mx-auto"
              >
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Contact Details</h2>
                  <p className="text-gray-500">How can we reach you regarding your booking?</p>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => updateFormData('name', e.target.value)}
                      placeholder="John Doe"
                      className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={(e) => updateFormData('phone', e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div 
                key="step5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full max-w-xl mx-auto"
              >
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Service Location</h2>
                  <p className="text-gray-500">Where should we perform the service or pickup?</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Selected City</label>
                    <input 
                      type="text" 
                      value={formData.city}
                      onChange={(e) => updateFormData('city', e.target.value)}
                      placeholder="e.g. New Delhi"
                      className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Detailed Address</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-4 text-gray-400 w-5 h-5 flex-shrink-0" />
                      <textarea 
                        value={formData.address}
                        onChange={(e) => updateFormData('address', e.target.value)}
                        placeholder="Enter your complete pickup/service address including house number, street, landmark, area, and PIN code."
                        rows={3}
                        className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors resize-none"
                      />
                    </div>
                    {formData.address.trim() === '' && (
                      <p className="text-xs text-red-500 mt-1 pl-1">Detailed address is required</p>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Landmark (Optional)</label>
                      <input 
                        type="text" 
                        value={formData.landmark}
                        onChange={(e) => updateFormData('landmark', e.target.value)}
                        placeholder="e.g. Near Apollo Hospital"
                        className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">PIN Code</label>
                      <input 
                        type="text" 
                        value={formData.pincode}
                        onChange={(e) => updateFormData('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                        placeholder="e.g. 110001"
                        className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors"
                      />
                      {formData.pincode.length > 0 && formData.pincode.length < 6 && (
                        <p className="text-xs text-red-500 mt-1 pl-1">PIN code must be 6 digits</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 bg-yellow-50 rounded-xl p-4 flex items-start border border-yellow-100">
                    <Info className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-yellow-800">Our technician will visit this address for service or vehicle pickup.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 6 && (
              <motion.div 
                key="step6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full max-w-xl mx-auto"
              >
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Choose a slot</h2>
                  <p className="text-gray-500">When would you like us to service your car?</p>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Preferred Date</label>
                    <input 
                      type="date" 
                      value={formData.date}
                      onChange={(e) => updateFormData('date', e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Preferred Time Slot</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {timeSlots.map(slot => (
                        <button
                          key={slot}
                          onClick={() => updateFormData('timeSlot', slot)}
                          className={`p-4 rounded-xl border text-sm font-bold transition-all ${
                            formData.timeSlot === slot 
                              ? 'border-yellow-500 bg-yellow-50 text-yellow-800 ring-1 ring-yellow-500' 
                              : 'border-gray-200 hover:border-yellow-300 bg-white text-gray-600 text-left hover:shadow-sm'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Review Mini View before submit */}
                {isStepValid() && (
                  <div className="mt-8 bg-gray-50 rounded-xl p-4 border border-gray-200 text-sm">
                    <p className="font-bold text-gray-900 mb-2 border-b border-gray-200 pb-2">Booking Summary Preview</p>
                    <div className="flex justify-between mt-2"><span className="text-gray-500 text-xs">Total Services:</span><span className="font-semibold text-gray-900">{cart.length} items</span></div>
                    <div className="flex justify-between mt-1"><span className="text-gray-500 text-xs">Vehicle:</span><span className="font-semibold text-gray-900">{formData.brand} {formData.model}</span></div>
                    <div className="flex justify-between mt-1"><span className="text-gray-500 text-xs">Total Amount:</span><span className="font-bold text-green-700 border-t border-green-200 w-24 text-right pt-1 mt-1">₹{cartTotal.toLocaleString()}</span></div>
                  </div>
                )}
              </motion.div>
            )}

            {step === 7 && (
              <motion.div 
                key="step7"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md mx-auto text-center py-4"
              >
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
                  <CheckCircle className="w-12 h-12 text-green-500" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
                <p className="text-gray-600 text-lg mb-8">Your premium service is scheduled. Our concierge will contact you shortly.</p>
                
                <div className="bg-white rounded-xl p-6 mb-8 border border-gray-100 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-2 h-full bg-yellow-500"></div>
                  <p className="text-sm text-gray-500 uppercase font-semibold">Booking Reference</p>
                  <p className="text-3xl font-mono font-black tracking-wider text-gray-900 mt-2 mb-1">
                    AM-{Math.floor(1000 + Math.random() * 9000)}-{new Date().getFullYear().toString().slice(-2)}
                  </p>
                </div>

                <div className="flex flex-col space-y-4">
                  <Link to="/" className="w-full bg-gray-900 text-white font-bold py-4 rounded-xl hover:bg-gray-800 transition-colors shadow-md">
                    Return to Home
                  </Link>
                  <div className="grid grid-cols-2 gap-4">
                    <a href="tel:+919876543210" className="flex items-center justify-center bg-white border border-gray-200 text-gray-900 font-bold py-3.5 rounded-xl hover:bg-gray-50 transition-colors shadow-sm">
                      <Phone className="w-5 h-5 mr-2 text-gray-500" /> Call Support
                    </a>
                    <a href="https://wa.me/919876543210" className="flex items-center justify-center bg-[#25D366] text-white font-bold py-3.5 rounded-xl hover:bg-[#1ebd5a] transition-colors shadow-sm">
                      <MessageCircle className="w-5 h-5 mr-2" /> WhatsApp
                    </a>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Footer Navigation */}
        {step < 7 && (
          <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4 mt-auto">
            <button
              onClick={prevStep}
              className={`px-6 py-4 rounded-xl font-bold text-gray-600 hover:bg-gray-200 transition-colors flex items-center justify-center bg-gray-100 ${
                step === 1 ? 'opacity-0 pointer-events-none hidden sm:flex' : 'opacity-100'
              }`}
            >
              <ArrowLeft className="w-5 h-5 mr-2" /> Back
            </button>
            
            {step === 2 && formData.brand === '' ? null : ( // Auto-advance feature on brand selection handles Next button
            <button
              onClick={step === 6 ? submitBooking : nextStep}
              disabled={!isStepValid()}
              className={`px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center w-full sm:w-auto ${
                isStepValid() 
                  ? 'bg-yellow-500 hover:bg-yellow-400 text-black shadow-md' 
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              {step === 6 ? 'Confirm Booking' : 'Continue'} 
              {step < 6 && <ArrowRight className="w-5 h-5 ml-2" />}
            </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
