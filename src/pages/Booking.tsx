import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle, ArrowLeft, Phone, MessageCircle, ShoppingCart, User, X
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

const MotionLink = motion.create(Link);

export default function Booking() {
  const { cart, cartTotal, vehicle, removeFromCart, clearCart } = useStore();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
  });

  const updateFormData = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const isFormValid = () => {
    return formData.name.trim() !== '' && formData.phone.trim().length >= 10 && cart.length > 0;
  };

  const submitBooking = () => {
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      clearCart();
    }, 500);
  };

  const formatPrice = (price: number) => {
    return price === 0 ? 'Free' : `₹${price.toLocaleString()}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col py-12 pb-32">
      <div className="max-w-xl mx-auto px-4 sm:px-6 w-full mt-10">
        
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div 
                key="booking-form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="p-6 md:p-8"
              >
                <div className="mb-8">
                  <Link to="/services" className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-gray-900 mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Services
                  </Link>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Complete Booking</h2>
                  <p className="text-gray-500">Provide your contact details to submit your service request.</p>
                </div>
                
                {/* Cart Summary */}
                {cart.length > 0 ? (
                  <div className="mb-8 bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                      <ShoppingCart className="w-5 h-5 mr-2 text-yellow-500" /> 
                      Selected Services ({cart.length})
                    </h3>
                    <div className="space-y-3 mb-4 max-h-48 overflow-y-auto no-scrollbar pr-2">
                       {cart.map((item) => (
                         <div key={item.id} className="flex justify-between items-center bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
                           <div>
                             <p className="font-semibold text-gray-900 text-sm">{item.name}</p>
                             <p className="text-xs text-yellow-600 font-bold">{formatPrice(item.price)}</p>
                           </div>
                           <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                             <X className="w-4 h-4" />
                           </button>
                         </div>
                       ))}
                    </div>
                    {vehicle && (
                       <div className="pt-3 border-t border-gray-200 mb-3">
                         <p className="text-xs text-gray-500 font-semibold mb-1">Vehicle Details</p>
                         <p className="text-sm font-bold text-gray-900">{vehicle.brand} {vehicle.model}</p>
                       </div>
                    )}
                    <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                      <span className="font-semibold text-gray-600 text-sm">Estimated Total:</span>
                      <span className="text-xl font-black text-gray-900">₹{cartTotal.toLocaleString()}</span>
                    </div>
                  </div>
                ) : (
                  <div className="mb-8 bg-orange-50 rounded-xl p-6 text-center border border-orange-100">
                    <ShoppingCart className="w-8 h-8 text-orange-400 mx-auto mb-2" />
                    <p className="font-semibold text-orange-800">Your cart is empty</p>
                    <Link to="/services" className="text-sm font-bold text-orange-600 hover:text-orange-700 mt-2 inline-block underline">Select some services first</Link>
                  </div>
                )}

                {/* Contact Form */}
                <div className="space-y-5">
                  <h3 className="font-bold text-gray-900 flex items-center">
                    <User className="w-5 h-5 mr-2 text-yellow-500" /> 
                    Contact Details
                  </h3>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => updateFormData('name', e.target.value)}
                      placeholder="John Doe"
                      className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                    <div className="flex">
                      <div className="bg-gray-100 border border-gray-200 border-r-0 rounded-l-xl px-4 flex items-center text-gray-600 font-semibold">
                        +91
                      </div>
                      <input 
                        type="tel" 
                        value={formData.phone}
                        onChange={(e) => updateFormData('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
                        placeholder="9876543210"
                        className="w-full px-4 py-3.5 rounded-r-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={submitBooking}
                  disabled={!isFormValid()}
                  className="w-full mt-8 py-4 bg-black disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-gray-900 text-white rounded-xl font-bold transition-all shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center justify-center text-lg hidden sm:flex"
                >
                  Submit Booking
                </motion.button>
                <div className="w-full mt-8 sm:hidden fixed bottom-4 left-4 right-4 z-50 w-[calc(100%-32px)]">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={submitBooking}
                    disabled={!isFormValid()}
                    className="w-full py-4 bg-black disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-gray-900 text-white rounded-xl font-bold transition-all shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center justify-center text-lg shadow-2xl"
                  >
                    Submit Booking
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 md:p-12 text-center"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <CheckCircle className="w-10 h-10 text-green-500" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Booking Request Submitted Successfully</h2>
                <p className="text-gray-600 md:text-lg mb-8 leading-relaxed max-w-sm mx-auto">
                  Thank you for choosing Automen India. Our team will contact you shortly to confirm your service and collect any additional vehicle details if required.
                </p>
                
                <div className="flex flex-col space-y-3 max-w-sm mx-auto">
                  <MotionLink 
                    whileTap={{ scale: 0.95 }}
                    to="/" className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors shadow-md block"
                  >
                    Back to Home
                  </MotionLink>
                  <MotionLink 
                    whileTap={{ scale: 0.95 }}
                    to="/services" className="w-full py-4 bg-white border border-gray-200 text-gray-900 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-sm block"
                  >
                    Book Another Service
                  </MotionLink>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
