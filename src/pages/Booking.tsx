import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle, ArrowLeft, Phone, MessageCircle, ShoppingCart, User, X, Car, Plus
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import VehicleSelectorModal from '../components/VehicleSelectorModal';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

const MotionLink = motion.create(Link);

export default function Booking() {
  const { cart, cartTotal, vehicle, setVehicle, removeFromCart, clearCart, location } = useStore();
  const { user, signInWithGoogle } = useAuth();
  const [submittedBooking, setSubmittedBooking] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVehicleSelectorOpen, setIsVehicleSelectorOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.displayName || '',
    phone: '',
  });

  // Update form data if user logs in
  useEffect(() => {
    if (user?.displayName && !formData.name) {
      setFormData(prev => ({ ...prev, name: user.displayName as string }));
    }
  }, [user]);

  const updateFormData = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const isFormValid = () => {
    return (
      formData.name.trim() !== '' && 
      formData.phone.trim().length >= 10 && 
      cart.length > 0 &&
      vehicle !== null &&
      vehicle.brand.trim() !== '' &&
      vehicle.model.trim() !== '' &&
      vehicle.year.trim() !== '' &&
      vehicle.fuel.trim() !== '' &&
      vehicle.transmission.trim() !== ''
    );
  };

  const submitBooking = async () => {
    setIsSubmitting(true);
    try {
      const bookingData = {
        location: location,
        customer: {
          name: formData.name,
          phone: formData.phone,
          email: user?.email || '',
        },
        vehicle: {
          brand: vehicle?.brand || '',
          model: vehicle?.model || '',
          year: vehicle?.year || '',
          fuel: vehicle?.fuel || '',
          transmission: vehicle?.transmission || '',
        },
        services: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        totalPrice: cartTotal,
        status: 'New Request',
        userId: user?.uid || null,
        createdAt: serverTimestamp(),
      };
      
      await addDoc(collection(db, 'bookings'), bookingData);
      setSubmittedBooking(bookingData);
      clearCart();
    } catch (error: any) {
      console.error('Error submitting booking:', error);
      alert('Failed to submit booking: ' + (error.message || 'Please try again.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatPrice = (price: number) => {
    return price === 0 ? 'Free' : `₹${price.toLocaleString()}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col py-12 pb-32">
      <div className="max-w-xl mx-auto px-4 sm:px-6 w-full mt-10">
        
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <AnimatePresence mode="wait">
            {!submittedBooking ? (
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
                             <motion.p 
                               key={item.price}
                               initial={{ opacity: 0.5, scale: 0.95 }}
                               animate={{ opacity: 1, scale: 1 }}
                               className="text-xs text-yellow-600 font-bold"
                             >
                               {formatPrice(item.price)}
                             </motion.p>
                           </div>
                           <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                             <X className="w-4 h-4" />
                           </button>
                         </div>
                       ))}
                    </div>
                    {vehicle && vehicle.brand && vehicle.model && vehicle.year && vehicle.fuel && vehicle.transmission ? (
                       <div className="pt-3 border-t border-gray-200 mb-3 flex justify-between items-center">
                         <div>
                           <p className="text-xs text-gray-500 font-semibold mb-1">Vehicle Details</p>
                           <p className="text-sm font-bold text-gray-900">{vehicle.brand} {vehicle.model} ({vehicle.year})</p>
                           <p className="text-xs text-gray-600">{vehicle.fuel} • {vehicle.transmission}</p>
                         </div>
                         <button 
                           onClick={() => setIsVehicleSelectorOpen(true)}
                           className="text-xs font-bold text-yellow-600 hover:text-yellow-700 underline"
                         >
                           Edit
                         </button>
                       </div>
                    ) : (
                      <div className="pt-3 border-t border-gray-200 mb-3">
                        <p className="text-xs text-red-500 font-semibold mb-2">Vehicle Details Required *</p>
                        <button 
                          onClick={() => setIsVehicleSelectorOpen(true)}
                          className="w-full py-2 bg-yellow-50 border border-yellow-200 text-yellow-700 rounded-lg font-bold hover:bg-yellow-100 transition-colors flex items-center justify-center text-sm"
                        >
                          <Car className="w-4 h-4 mr-2" /> Add Vehicle Details
                        </button>
                      </div>
                    )}
                    <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                      <span className="font-semibold text-gray-600 text-sm">Estimated Total:</span>
                      <motion.span 
                        key={cartTotal}
                        initial={{ opacity: 0.5, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xl font-black text-gray-900"
                      >
                        ₹{cartTotal.toLocaleString()}
                      </motion.span>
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

                  {!user && (
                    <div className="pt-2">
                       <button
                         type="button"
                         onClick={signInWithGoogle}
                         className="w-full flex items-center justify-center space-x-2 px-4 py-3.5 rounded-xl font-bold text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 transition-colors shadow-sm"
                       >
                         <svg className="w-5 h-5" viewBox="0 0 24 24">
                           <path
                             fill="currentColor"
                             d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                           />
                           <path
                             fill="currentColor"
                             d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                           />
                           <path
                             fill="currentColor"
                             d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                           />
                           <path
                             fill="currentColor"
                             d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                           />
                         </svg>
                         <span>Continue with Google</span>
                       </button>
                    </div>
                  )}
                </div>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={submitBooking}
                  disabled={!isFormValid() || isSubmitting}
                  className="w-full mt-8 py-4 bg-black disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-gray-900 text-white rounded-xl font-bold transition-all shadow-md flex items-center justify-center text-lg relative"
                >
                  {isSubmitting ? (
                    <div className="flex items-center space-x-2">
                       <span className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
                       <span>Processing...</span>
                    </div>
                  ) : (
                    "Submit Booking"
                  )}
                </motion.button>
              </motion.div>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 md:p-12"
              >
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Booking Request Submitted Successfully</h2>
                  <p className="text-gray-600 md:text-lg mb-8 leading-relaxed max-w-sm mx-auto">
                    Your service request has been received by Automen India. Our team will review your request and contact you shortly.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 mb-8">
                  <h3 className="font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">Booking Summary</h3>
                  
                  <div className="space-y-4 text-sm">
                    <div>
                      <span className="text-gray-500 font-medium block">Customer Details</span>
                      <span className="font-bold text-gray-900">{submittedBooking.customer.name} • +91 {submittedBooking.customer.phone}</span>
                    </div>
                    
                    <div>
                      <span className="text-gray-500 font-medium block">Vehicle Details</span>
                      <span className="font-bold text-gray-900">
                        {submittedBooking.vehicle.brand} {submittedBooking.vehicle.model} ({submittedBooking.vehicle.year})
                      </span>
                    </div>
                    
                    <div>
                      <span className="text-gray-500 font-medium block mb-2">Selected Services</span>
                      <ul className="space-y-1">
                        {submittedBooking.services.map((svc: any) => (
                          <li key={svc.id} className="flex justify-between font-bold text-gray-900">
                            <span>{svc.name} x{svc.quantity}</span>
                            <span>{formatPrice(svc.price)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between items-center bg-yellow-50 p-3 rounded-lg border-yellow-100">
                      <span className="font-semibold text-gray-700">Estimated Total:</span>
                      <span className="text-xl font-black text-gray-900">₹{submittedBooking.totalPrice.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col space-y-3 max-w-sm mx-auto">
                  {user && (
                    <MotionLink 
                      whileTap={{ scale: 0.95 }}
                      to="/my-bookings" className="w-full py-4 bg-yellow-500 text-black text-center rounded-xl font-bold hover:bg-yellow-400 transition-colors shadow-md block"
                    >
                      Track My Booking
                    </MotionLink>
                  )}
                  <MotionLink 
                    whileTap={{ scale: 0.95 }}
                    to="/" className={`w-full py-4 ${user ? 'bg-gray-900 text-white hover:bg-gray-800' : 'bg-yellow-500 text-black hover:bg-yellow-400'} text-center rounded-xl font-bold transition-colors shadow-md block`}
                  >
                    Back to Home
                  </MotionLink>
                  <MotionLink 
                    whileTap={{ scale: 0.95 }}
                    to="/services" className="w-full py-4 bg-white border border-gray-200 text-center text-gray-900 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-sm block"
                  >
                    Book Another Service
                  </MotionLink>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <VehicleSelectorModal 
          isOpen={isVehicleSelectorOpen}
          onClose={() => setIsVehicleSelectorOpen(false)}
          onApply={(v) => {
            setVehicle(v);
            setIsVehicleSelectorOpen(false);
          }}
          initialVehicle={vehicle || undefined}
          requireYear={true}
        />

      </div>
    </div>
  );
}
