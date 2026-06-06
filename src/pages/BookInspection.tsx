import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  CheckCircle, ArrowLeft, Check, Car, ChevronRight
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import VehicleSelectorModal from '../components/VehicleSelectorModal';

const MotionLink = motion.create(Link);

const inspectionTypes = [
  { id: 'doorstep', title: 'Doorstep Inspection', desc: 'Our certified technician visits your location.', price: 499 },
  { id: 'workshop', title: 'Workshop Inspection', desc: 'Drop your vehicle at our premium workshop.', price: 499 }
];

export default function BookInspection() {
  const { vehicle, setVehicle } = useStore();
  const navigate = useNavigate();
  
  const [step, setStep] = useState<'vehicle' | 'contact' | 'success'>('vehicle');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    inspectionType: 'doorstep',
    name: '',
    phone: '',
  });

  const updateFormData = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const isContactStepValid = () => {
    return formData.name.trim() !== '' && formData.phone.trim().length >= 10;
  };

  const submitBooking = () => {
    setStep('success');
  };

  // Auto-skip to contact if vehicle is already set
  useEffect(() => {
    if (vehicle && vehicle.brand && vehicle.model && vehicle.fuel && vehicle.transmission) {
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
                </div>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={submitBooking}
                  disabled={!isContactStepValid()}
                  className="w-full mt-10 py-4 bg-black disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed hover:bg-gray-900 text-white rounded-xl font-bold transition-all shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center justify-center text-lg"
                >
                  Confirm Booking
                </motion.button>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 md:p-12 text-center"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm"
                >
                  <CheckCircle className="w-10 h-10 text-green-500" />
                </motion.div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Booking Submitted Successfully!</h2>
                <p className="text-gray-600 md:text-lg mb-8 leading-relaxed max-w-sm mx-auto">
                  Our team will contact you shortly.
                </p>
                
                <div className="flex flex-col space-y-3 max-w-sm mx-auto">
                  <MotionLink 
                    whileTap={{ scale: 0.95 }}
                    to="/" className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors shadow-md block"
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
