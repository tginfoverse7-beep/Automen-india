import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  MapPin, Settings, Zap, Sparkles, Wrench, ShieldAlert, 
  Search, Droplets, BadgeCheck, CheckCircle, ArrowLeft, ArrowRight,
  Phone, MessageCircle, FileText, Calendar, Clock, Car, User
} from 'lucide-react';

const services = [
  { id: 'doorstep', title: 'Door Step Maintenance', duration: '60–90 mins', icon: <MapPin /> },
  { id: 'engine', title: 'Major Repair & Engine Rebuilds', duration: '2–10 days', icon: <Settings /> },
  { id: 'ac', title: 'AC Repair', duration: '2–6 hours', icon: <Zap /> },
  { id: 'detailing', title: 'Premium Detailing', duration: '1–3 days', icon: <Sparkles /> },
  { id: 'bodyshop', title: 'Body Shop', duration: '3–14 days', icon: <Wrench /> },
  { id: 'insurance', title: 'Insurance Claim', duration: 'Varies', icon: <ShieldAlert /> },
  { id: 'checkup', title: 'General Check-up', duration: '1-2 hours', icon: <Search /> },
  { id: 'ceramic', title: 'Ceramic Coating', duration: '2 days', icon: <Droplets /> },
  { id: 'ppf', title: 'Paint Protection Film (PPF)', duration: '3 days', icon: <BadgeCheck /> },
];

const brands = ['BMW', 'Audi', 'Mercedes', 'Jaguar', 'Volvo', 'Porsche', 'Bentley', 'Other'];

const timeSlots = [
  '09:00 AM - 11:00 AM',
  '11:00 AM - 01:00 PM',
  '02:00 PM - 04:00 PM',
  '04:00 PM - 06:00 PM'
];

export default function Booking() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: '',
    brand: '',
    model: '',
    name: '',
    phone: '',
    location: '',
    date: '',
    timeSlot: '',
  });

  const updateFormData = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 6));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const isStepValid = () => {
    switch (step) {
      case 1: return formData.service !== '';
      case 2: return formData.brand !== '' && formData.model !== '';
      case 3: return formData.name !== '' && formData.phone !== '' && formData.location !== '';
      case 4: return formData.date !== '' && formData.timeSlot !== '';
      default: return true;
    }
  };

  const handleServiceSelect = (title: string) => {
    updateFormData('service', title);
  };

  const submitBooking = () => {
    // Simulate API call
    setTimeout(() => {
      setStep(6); // Success step
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 w-full flex-grow flex flex-col">
        
        {/* Progress Tracker based on current step */}
        {step < 6 && (
          <div className="mb-8">
            <div className="flex justify-between items-center relative">
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-gray-200 rounded-full"></div>
              <div 
                className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-yellow-500 rounded-full transition-all duration-500"
                style={{ width: `${(step - 1) * 25}%` }}
              ></div>
              
              {[1, 2, 3, 4, 5].map((s) => (
                <div 
                  key={s} 
                  className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-colors duration-300 ${
                    s < step ? 'bg-yellow-500 border-yellow-500 text-black' : 
                    s === step ? 'bg-white border-yellow-500 text-yellow-600 shadow-md' : 
                    'bg-white border-gray-200 text-gray-400'
                  }`}
                >
                  {s < step ? <CheckCircle className="w-5 h-5" /> : s}
                </div>
              ))}
            </div>
            
            <div className="flex justify-between items-center mt-3">
              <span className="text-xs font-semibold text-gray-900 w-16 text-center">Service</span>
              <span className="text-xs font-semibold text-gray-500 w-16 text-center mr-1">Car Details</span>
              <span className="text-xs font-semibold text-gray-500 w-16 text-center">Contact</span>
              <span className="text-xs font-semibold text-gray-500 w-16 text-center mr-1">Schedule</span>
              <span className="text-xs font-semibold text-gray-500 w-16 text-center">Confirm</span>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10 mb-8">
          <AnimatePresence mode="wait">
            
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full"
              >
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Select a Service</h2>
                  <p className="text-gray-500">Choose the premium care your car needs.</p>
                </div>
                
                <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-2">
                  {services.map((svc) => (
                    <button
                      key={svc.id}
                      onClick={() => handleServiceSelect(svc.title)}
                      className={`flex flex-col text-center items-center p-3 rounded-xl border transition-all duration-200 group ${
                        formData.service === svc.title 
                          ? 'border-yellow-500 ring-1 ring-yellow-500 bg-yellow-50' 
                          : 'border-gray-200 hover:border-yellow-300 hover:shadow-md bg-white'
                      }`}
                    >
                      <div className={`w-10 h-10 lg:w-10 lg:h-10 rounded-full flex items-center justify-center mb-2 transition-colors [&>svg]:w-5 [&>svg]:h-5 ${
                        formData.service === svc.title ? 'bg-yellow-500 text-black' : 'bg-gray-100 text-gray-600 group-hover:bg-yellow-100 group-hover:text-yellow-600'
                      }`}>
                        {svc.icon}
                      </div>
                      <h3 className="font-bold text-gray-900 text-sm mb-1 leading-tight">{svc.title}</h3>
                      <p className="text-xs font-medium text-gray-500 flex items-center justify-center mt-auto">
                        <Clock className="w-3 h-3 mr-1" /> {svc.duration}
                      </p>
                    </button>
                  ))}
                </div>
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
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Tell us about your car</h2>
                  <p className="text-gray-500">Share your car details for accurate service matching.</p>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2 mt-4">Car Brand</label>
                    <select 
                      value={formData.brand}
                      onChange={(e) => updateFormData('brand', e.target.value)}
                      className="w-full px-4 py-3.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors"
                    >
                      <option value="" disabled>Select brand</option>
                      {brands.map(brand => (
                        <option key={brand} value={brand}>{brand}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Car Model</label>
                    <input 
                      type="text" 
                      value={formData.model}
                      onChange={(e) => updateFormData('model', e.target.value)}
                      placeholder="e.g. 520d Luxury Line"
                      className="w-full px-4 py-3.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors"
                    />
                  </div>
                </div>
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
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Your contact details</h2>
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
                      className="w-full px-4 py-3.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={(e) => updateFormData('phone', e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Pickup / Service Location (Delhi NCR)</label>
                    <input 
                      type="text" 
                      value={formData.location}
                      onChange={(e) => updateFormData('location', e.target.value)}
                      placeholder="e.g. Vasant Vihar, New Delhi"
                      className="w-full px-4 py-3.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors"
                    />
                  </div>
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
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Choose a slot</h2>
                  <p className="text-gray-500">When would you like us to service your car?</p>
                </div>
                
                <div className="space-y-8">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Preferred Date</label>
                    <input 
                      type="date" 
                      value={formData.date}
                      onChange={(e) => updateFormData('date', e.target.value)}
                      className="w-full px-4 py-3.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Preferred Time Slot</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {timeSlots.map(slot => (
                        <button
                          key={slot}
                          onClick={() => updateFormData('timeSlot', slot)}
                          className={`p-4 rounded-lg border text-sm font-medium transition-all ${
                            formData.timeSlot === slot 
                              ? 'border-yellow-500 bg-yellow-50 text-yellow-800 ring-1 ring-yellow-500' 
                              : 'border-gray-200 hover:border-yellow-300 bg-white text-gray-600 text-left'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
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
                className="w-full max-w-2xl mx-auto"
              >
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Review & Confirm</h2>
                  <p className="text-gray-500">Please check your details before submitting.</p>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6 md:p-8 space-y-6">
                  
                  <div className="flex items-start">
                    <FileText className="w-6 h-6 text-yellow-500 hidden sm:block mt-0.5" />
                    <div className="sm:ml-4 flex-grow border-b border-gray-200 pb-6">
                      <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Selected Service</p>
                      <p className="text-xl font-bold text-gray-900">{formData.service}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Car className="w-6 h-6 text-yellow-500 hidden sm:block mt-0.5" />
                    <div className="sm:ml-4 flex-grow border-b border-gray-200 pb-6">
                      <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Car Details</p>
                      <p className="font-bold text-gray-900">{formData.brand} {formData.model}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <User className="w-6 h-6 text-yellow-500 hidden sm:block mt-0.5" />
                    <div className="sm:ml-4 flex-grow border-b border-gray-200 pb-6">
                      <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Contact Info</p>
                      <p className="font-bold text-gray-900">{formData.name}</p>
                      <p className="text-gray-700">{formData.phone}</p>
                      <p className="text-gray-700 mt-1 flex items-center">
                        <MapPin className="w-4 h-4 mr-1 text-gray-400" /> {formData.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Calendar className="w-6 h-6 text-yellow-500 hidden sm:block mt-0.5" />
                    <div className="sm:ml-4 flex-grow">
                      <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Schedule</p>
                      <p className="font-bold text-gray-900">{formData.date}</p>
                      <p className="text-gray-700 flex items-center mt-1">
                        <Clock className="w-4 h-4 mr-1 text-gray-400" /> {formData.timeSlot}
                      </p>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

            {step === 6 && (
              <motion.div 
                key="step6"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md mx-auto text-center py-8"
              >
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle className="w-12 h-12 text-green-500" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Booking Request Submitted Successfully</h2>
                <p className="text-gray-600 text-lg mb-8">Our team will contact you shortly to confirm your service.</p>
                
                <div className="bg-gray-50 rounded-lg p-4 mb-8 border border-gray-200">
                  <p className="text-sm text-gray-500 uppercase font-semibold">Booking Reference</p>
                  <p className="text-2xl font-mono font-bold tracking-wider text-gray-900 mt-1">
                    AM-{Math.floor(100000 + Math.random() * 900000)}
                  </p>
                </div>

                <div className="flex flex-col space-y-4">
                  <Link to="/" className="w-full bg-gray-900 text-white font-bold py-4 rounded-lg hover:bg-gray-800 transition-colors">
                    Return to Home
                  </Link>
                  <div className="grid grid-cols-2 gap-4">
                    <a href="tel:+919876543210" className="flex items-center justify-center bg-gray-100 text-gray-900 font-bold py-3 rounded-lg hover:bg-gray-200 transition-colors">
                      <Phone className="w-5 h-5 mr-2" /> Call
                    </a>
                    <a href="https://wa.me/919876543210" className="flex items-center justify-center bg-[#25D366] text-white font-bold py-3 rounded-lg hover:bg-[#1ebd5a] transition-colors">
                      <MessageCircle className="w-5 h-5 mr-2" /> WhatsApp
                    </a>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Footer Navigation */}
        {step < 6 && (
          <div className="flex items-center justify-between">
            <button
              onClick={prevStep}
              className={`px-6 py-3 rounded-md font-semibold text-gray-600 hover:bg-gray-200 transition-colors flex items-center ${
                step === 1 ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              <ArrowLeft className="w-5 h-5 mr-2" /> Back
            </button>
            <button
              onClick={step === 5 ? submitBooking : nextStep}
              disabled={!isStepValid()}
              className={`px-8 py-3 rounded-md font-bold text-black transition-all flex items-center ${
                isStepValid() 
                  ? 'bg-yellow-500 hover:bg-yellow-400 cursor-pointer shadow-md' 
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              {step === 5 ? 'Submit Request' : 'Continue'} 
              {step < 5 && <ArrowRight className="w-5 h-5 ml-2" />}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
