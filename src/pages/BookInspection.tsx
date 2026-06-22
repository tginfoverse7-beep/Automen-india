import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  CheckCircle, ArrowLeft, Check, Car, ChevronRight
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import VehicleSelectorModal from '../components/VehicleSelectorModal';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

const MotionLink = motion.create(Link);

const inspectionTypes = [
  { id: 'doorstep', title: 'Doorstep Inspection', desc: 'Our certified technician visits your location.', price: 499 },
  { id: 'workshop', title: 'Workshop Inspection', desc: 'Drop your vehicle at our premium workshop.', price: 499 }
];

export default function BookInspection() {
  const { vehicle, setVehicle } = useStore();
  const { user, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  
  const [step, setStep] = useState<'vehicle' | 'contact' | 'success'>('vehicle');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittedBooking, setSubmittedBooking] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    inspectionType: 'doorstep',
    name: user?.displayName || '',
    phone: '',
  });

  useEffect(() => {
    if (user?.displayName && !formData.name) {
      setFormData(prev => ({ ...prev, name: user.displayName as string }));
    }
  }, [user]);

  const updateFormData = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const isContactStepValid = () => {
    return (
      formData.name.trim() !== '' && 
      formData.phone.trim().length >= 10 &&
      vehicle !== null &&
      vehicle.brand.trim() !== '' &&
      vehicle.model.trim() !== '' &&
      vehicle.year.trim() !== '' &&
      vehicle.fuel.trim() !== '' &&
      vehicle.transmission.trim() !== ''
    );
  };

  const submitBooking = async () => {
    const selectedType = inspectionTypes.find(t => t.id === formData.inspectionType);
    if (!selectedType || !vehicle) return;

    setIsSubmitting(true);
    try {
      const bookingData = {
        customer: {
          name: formData.name,
          phone: formData.phone,
          email: user?.email || '',
        },
        vehicle: {
          brand: vehicle.brand,
          model: vehicle.model,
          year: vehicle.year,
          fuel: vehicle.fuel,
          transmission: vehicle.transmission,
        },
        services: [{
          id: selectedType.id,
          name: selectedType.title,
          price: selectedType.price,
          quantity: 1
        }],
        totalPrice: selectedType.price,
        status: 'New Request',
        userId: user?.uid || null,
        createdAt: serverTimestamp(),
      };
      
      await addDoc(collection(db, 'bookings'), bookingData);
      setSubmittedBooking(bookingData);
      setStep('success');
    } catch (error: any) {
      console.error('Error submitting inspection booking:', error);
      alert('Failed to submit booking: ' + (error.message || 'Please try again.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  // Auto-skip to contact if vehicle is already set
  useEffect(() => {
    if (vehicle && vehicle.brand && vehicle.model && vehicle.year && vehicle.fuel && vehicle.transmission) {
      if (step === 'vehicle') {
        setStep('contact');
      }
    }
  }, [vehicle, step]);

  const handleApplyVehicle = (selectedVehicle: any) => {
    setVehicle(selectedVehicle);
    setIsModalOpen(false);
    setStep('contact');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col py-12 pb-32">
      <div className="max-w-xl mx-auto px-4 sm:px-6 w-full mt-10">
        
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <AnimatePresence mode="wait">
            
            {step === 'vehicle' && (
              <motion.div 
                key="vehicle-details"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="p-6 md:p-8"
              >
                <div className="mb-8">
                  <Link to="/" className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-gray-900 mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back
                  </Link>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Book Inspection</h2>
                  <p className="text-gray-500">First, select your vehicle to see available inspection packages.</p>
                </div>
                
                <div className="space-y-6">
                  <motion.button 
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsModalOpen(true)}
                    className="w-full flex items-center justify-between p-5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl transition-colors group"
                  >
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm border border-gray-100 mr-4">
                        <Car className="w-6 h-6 text-gray-900 group-hover:scale-110 transition-transform" />
                      </div>
                      <div className="text-left">
                        <h3 className="font-bold text-gray-900">Select Vehicle</h3>
                        <p className="text-xs text-gray-500 mt-1">Tap to select brand and model</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-900 transition-colors" />
                  </motion.button>
                </div>
              </motion.div>
            )}

            {step === 'contact' && (
              <motion.div 
                key="contact-details"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="p-6 md:p-8"
              >
                <div className="mb-8">
                  <button onClick={() => setStep('vehicle')} className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-gray-900 mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back
                  </button>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Contact Details</h2>
                  <p className="text-gray-500">How can we reach you regarding your inspection?</p>
                </div>
                
                {/* Summary Card */}
                <div className="mb-8 bg-gray-50 rounded-xl p-5 border border-gray-100 shadow-sm relative group overflow-hidden">
                  <div className="flex justify-between items-start mb-3 relative z-10">
                    <div className="flex items-center">
                      <Car className="w-5 h-5 text-yellow-500 mr-2 shrink-0" />
                      <span className="font-bold text-gray-900 text-sm">Selected Vehicle Details</span>
                    </div>
                    <button onClick={() => { setIsModalOpen(true); }} className="text-xs font-bold text-yellow-600 hover:text-yellow-700 bg-yellow-50 px-2 py-1 rounded">Edit</button>
                  </div>
                  <p className="text-gray-900 font-semibold mb-3 ml-7 relative z-10">
                    {vehicle?.brand} {vehicle?.model} {vehicle?.year && <><span className="text-gray-300 mx-1">|</span> {vehicle?.year}</>} <span className="text-gray-300 mx-1">|</span> {vehicle?.fuel} <span className="text-gray-300 mx-1">|</span> {vehicle?.transmission}
                  </p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Inspection Type *</label>
                     <div className="space-y-3">
                        {inspectionTypes.map(type => (
                          <button
                            key={type.id}
                            onClick={() => updateFormData('inspectionType', type.id)}
                            className={`w-full p-4 text-left rounded-xl border transition-all ${
                              formData.inspectionType === type.id 
                                ? 'border-yellow-500 bg-yellow-50 ring-1 ring-yellow-500 shadow-sm' 
                                : 'border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50'
                            }`}
                          >
                             <div className="flex justify-between items-center">
                               <span className={`text-base font-bold ${formData.inspectionType === type.id ? 'text-yellow-900' : 'text-gray-900'}`}>{type.title}</span>
                               <span className="font-bold text-yellow-600">₹{type.price}</span>
                             </div>
                             <span className="text-gray-500 text-xs mt-1 block">{type.desc}</span>
                          </button>
                        ))}
                      </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100">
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
                  disabled={!isContactStepValid() || isSubmitting}
                  className="w-full mt-10 py-4 bg-black disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed hover:bg-gray-900 text-white rounded-xl font-bold transition-all shadow-md flex items-center justify-center text-lg relative"
                >
                  {isSubmitting ? (
                    <div className="flex items-center space-x-2">
                       <span className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
                       <span>Processing...</span>
                    </div>
                  ) : (
                    "Confirm Booking"
                  )}
                </motion.button>
              </motion.div>
            )}

            {step === 'success' && submittedBooking && (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 md:p-12"
              >
                <div className="text-center mb-8">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm"
                  >
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </motion.div>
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
                            <span>₹{svc.price}</span>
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
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
      
      <VehicleSelectorModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onApply={handleApplyVehicle}
        initialVehicle={vehicle || undefined}
        requireYear={true}
      />
    </div>
  );
}
