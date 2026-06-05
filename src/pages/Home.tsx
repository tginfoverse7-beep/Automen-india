import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Clock, Wrench, MapPin, Star, ArrowRight, ChevronLeft, ChevronRight, ClipboardCheck, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import regeneratedImg1780383842783 from '../assets/images/regenerated_image_1780383842783.png';
import regeneratedImg1780388768452 from '../assets/images/regenerated_image_1780388768452.png';
import acRepairImg1780389310610 from '../assets/images/ac_repair_mechanic_1780389310610.png';

const MotionLink = motion.create(Link);

const carouselSlides = [
  {
    title: 'Door Step Maintenance',
    desc: 'Professional servicing at your home or office. We bring the expertise, genuine parts, and premium care directly to you, saving your valuable time.',
    image: regeneratedImg1780383842783,
  },
  {
    title: 'Major Repair & Engine Rebuilds',
    desc: 'Expert diagnostics and complete engine restoration. Our certified mechanics handle complex overhauls to bring your luxury vehicle back to peak performance.',
    image: regeneratedImg1780388768452,
  },
  {
    title: 'AC Repair',
    desc: 'Fast cooling system inspection and repair. Keep your cabin comfortable with our comprehensive luxury car AC diagnostics and gas top-up services.',
    image: acRepairImg1780389310610,
  },
  {
    title: 'Premium Detailing',
    desc: 'Interior and exterior detailing for showroom-like shine. Deep cleaning, leather care, and polishing to restore your car\'s pristine beauty.',
    image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2940&auto=format&fit=crop',
  },
  {
    title: 'Body Shop',
    desc: 'Dent, paint and accident repair services. Precision dent removal with exact color-matching paint using OEM-grade technology.',
    image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=2825&auto=format&fit=crop',
  },
  {
    title: 'Insurance Claim',
    desc: 'Hassle-free insurance assistance and claim processing. We handle the paperwork and coordinate with major providers for cashless repairs.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2940&auto=format&fit=crop',
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => setTouchEnd(e.targetTouches[0].clientX);

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe || isRightSwipe) {
      if (isLeftSwipe) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === carouselSlides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? carouselSlides.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(timer);
  }, [isHovered, currentSlide]);
  const steps = [
    { num: '01', title: 'Select Service', desc: 'Choose from our premium repair or detailing options.' },
    { num: '02', title: 'Share Details', desc: 'Provide your car brand, model, and location.' },
    { num: '03', title: 'Schedule Visit', desc: 'Pick a preferred date for doorstep or workshop service.' },
    { num: '04', title: 'Car Complete', desc: 'Experience luxury car care with real-time updates.' },
  ];

  const brands = ['BMW', 'Audi', 'Mercedes', 'Jaguar', 'Volvo', 'Porsche', 'Bentley'];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=2938&auto=format&fit=crop" 
            alt="Luxury Car Garage" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-40">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
              Luxury Car Care, <br />
              <span className="text-yellow-500">At Your Doorstep</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed">
              Expert repair, maintenance & premium detailing for luxury cars across Delhi NCR. 
              Reliable, transparent, and fast.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <MotionLink 
                to="/book" 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-yellow-500 text-black px-8 py-4 rounded-md font-bold text-lg hover:bg-yellow-400 transition-colors flex items-center shadow-lg"
              >
                Book Service <ArrowRight className="ml-2 w-5 h-5" />
              </MotionLink>
              <motion.a 
                href="tel:+919876543210" 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-md font-bold text-lg hover:bg-white/20 transition-colors"
              >
                Call Now
              </motion.a>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-8">
              <div>
                <p className="text-3xl font-bold text-yellow-500">50K+</p>
                <p className="text-sm text-gray-400 mt-1">Cars Serviced</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-yellow-500">OEM</p>
                <p className="text-sm text-gray-400 mt-1">Grade Tools</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Action CTAs & Trust Strip */}
      <section className="relative z-10 mx-4 sm:mx-6 lg:mx-auto max-w-6xl -mt-20 sm:-mt-24 mb-16">
        <div className="bg-white rounded-[24px] shadow-xl p-5 md:p-8 lg:p-10 border border-gray-100">
          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 md:gap-8 max-w-4xl mx-auto mb-8">
            <MotionLink 
              to="/book" 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex flex-col sm:flex-row items-center justify-center bg-yellow-500 hover:bg-yellow-400 text-black p-4 md:py-6 rounded-[16px] md:rounded-[20px] font-bold text-sm sm:text-lg md:text-xl transition-all duration-300 shadow-sm hover:shadow-md text-center"
            >
              <Wrench className="w-6 h-6 md:w-7 md:h-7 mb-2 sm:mb-0 sm:mr-3 text-black group-hover:scale-110 transition-transform" />
              <span>Book Service</span>
            </MotionLink>
            
            <MotionLink 
              to="/book-inspection" 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex flex-col sm:flex-row items-center justify-center bg-white hover:bg-gray-50 border-2 border-black text-black p-4 md:py-6 rounded-[16px] md:rounded-[20px] font-bold text-sm sm:text-lg md:text-xl transition-all duration-300 shadow-sm hover:shadow-md text-center"
            >
              <ClipboardCheck className="w-6 h-6 md:w-7 md:h-7 mb-2 sm:mb-0 sm:mr-3 text-black group-hover:scale-110 transition-transform" />
              <span>Book Inspection</span>
            </MotionLink>
          </div>

          {/* Trust Strip */}
          <div className="flex flex-wrap justify-center items-center gap-x-5 gap-y-3 text-xs md:text-sm lg:text-base font-semibold text-gray-700 max-w-5xl mx-auto border-t border-gray-100 pt-6">
            <div className="flex items-center">
              <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-yellow-500 mr-2" />
              50,000+ Cars Serviced
            </div>
            <div className="flex items-center">
              <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-yellow-500 mr-2" />
              OEM Grade Tools
            </div>
            <div className="flex items-center">
              <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-yellow-500 mr-2" />
              Expert Technicians
            </div>
            <div className="flex items-center">
              <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-yellow-500 mr-2" />
              Delhi NCR Coverage
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Premium <span className="text-yellow-500">Services</span></h2>
            <p className="text-gray-600 text-lg">We offer comprehensive care for your luxury vehicle using cutting-edge technology and genuine parts.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Door Step Maintenance', icon: <MapPin />, desc: 'Routine check-ups and standard services provided right at your doorstep.' },
              { title: 'Major Repairs & Rebuilds', icon: <Wrench />, desc: 'Engine rebuilds, transmission fixes, and complex mechanical repairs.' },
              { title: 'Premium Detailing', icon: <Star />, desc: 'Interior & exterior detailing to restore your car to showroom condition.' },
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
              >
                <div className="w-14 h-14 bg-yellow-50 rounded-lg flex items-center justify-center text-yellow-500 mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{service.desc}</p>
                <Link to="/services" className="text-yellow-600 font-semibold hover:text-yellow-700 flex items-center">
                  Explore <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/services" className="inline-flex items-center text-gray-900 font-bold border-b-2 border-yellow-500 pb-1 hover:text-yellow-600 transition-colors">
              View All Services <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Carousel */}
      <section 
        className="py-24 bg-white overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Premium <span className="text-yellow-500">Expertise</span></h2>
              <p className="text-gray-600 text-lg">Comprehensive care for your luxury vehicle.</p>
            </div>
            
            {/* Arrows */}
            <div className="hidden md:flex space-x-3 mt-6 md:mt-0">
              <button onClick={prevSlide} className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-yellow-500 hover:text-black hover:border-yellow-500 transition-colors">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button onClick={nextSlide} className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-yellow-500 hover:text-black hover:border-yellow-500 transition-colors">
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div 
            className="relative overflow-hidden rounded-2xl bg-gray-50 border border-gray-100"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="grid lg:grid-cols-2 lg:gap-0"
              >
                <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                  <span className="text-yellow-500 font-bold tracking-widest text-sm uppercase mb-4 block">Service {String(currentSlide + 1).padStart(2, '0')}</span>
                  <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">{carouselSlides[currentSlide].title}</h3>
                  <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                    {carouselSlides[currentSlide].desc}
                  </p>
                  
                  <div className="flex flex-wrap gap-4">
                    <MotionLink 
                      to="/book" 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-yellow-500 text-black px-8 py-3.5 rounded-md font-bold hover:bg-yellow-400 transition-colors shadow-sm text-center"
                    >
                      Book Service
                    </MotionLink>
                    <MotionLink 
                      to="/services" 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-white text-gray-900 border border-gray-200 px-8 py-3.5 rounded-md font-bold hover:bg-gray-50 transition-colors text-center"
                    >
                      Explore Service
                    </MotionLink>
                  </div>
                </div>
                
                <div className="relative h-64 md:h-96 lg:h-[500px] overflow-hidden">
                  <div className="absolute inset-0 bg-yellow-500/10 z-10 transition-colors duration-300"></div>
                  <img 
                    src={carouselSlides[currentSlide].image} 
                    alt={carouselSlides[currentSlide].title} 
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </AnimatePresence>
            
            {/* Mobile Arrows inside image/container */}
            <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between md:hidden z-20 pointer-events-none">
              <button onClick={prevSlide} className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm pointer-events-auto flex items-center justify-center text-gray-900 shadow-lg">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button onClick={nextSlide} className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm pointer-events-auto flex items-center justify-center text-gray-900 shadow-lg">
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
            
          </div>
          
          {/* Pagination Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {carouselSlides.map((_, i) => (
              <button 
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`transition-all duration-300 rounded-full h-2.5 ${
                  currentSlide === i ? 'w-10 bg-yellow-500' : 'w-2.5 bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

        </div>
      </section>

      {/* Brands We Service */}
      <section className="py-16 bg-gray-900 text-white border-y border-gray-800 border-b-yellow-500/30 border-b-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-bold tracking-widest text-yellow-500 uppercase mb-8">Brands We Service</p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 opacity-70">
            {brands.map(brand => (
              <span key={brand} className="text-xl md:text-2xl font-bold tracking-wider">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-600 text-lg">Four simple steps to premium car care.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gray-100 -z-10"></div>
            {steps.map((step, i) => (
              <div key={i} className="text-center relative">
                <div className="w-24 h-24 mx-auto bg-white border-2 border-gray-100 rounded-full flex items-center justify-center text-2xl font-bold text-yellow-500 mb-6 shadow-sm">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Trusted by Luxury Car Owners</h2>
            <div className="flex items-center justify-center text-yellow-500 mb-4">
              <Star className="w-6 h-6 fill-current" />
              <Star className="w-6 h-6 fill-current" />
              <Star className="w-6 h-6 fill-current" />
              <Star className="w-6 h-6 fill-current" />
              <Star className="w-6 h-6 fill-current" />
            </div>
            <p className="text-gray-600 text-lg">Rated 4.9/5 by over 1,000+ customers in Delhi NCR.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Rajeev Sharma",
                car: "BMW 5 Series",
                review: "Exceptional service! They picked up my car from Gurgaon and returned it the same day after a major service. The transparency over WhatsApp pictures was brilliant. Highly recommended."
              },
              {
                name: "Ananya Singh",
                car: "Mercedes-Benz GLE",
                review: "The detailing team did an outstanding job. My GLE looks brand new again. Very professional staff and they use genuine products. Way more affordable than the authorized service center."
              },
              {
                name: "Vikram Malhotra",
                car: "Audi Q7",
                review: "Had an AC issue that the dealership quoted a bomb for. Automen India diagnosed it correctly and fixed it at a fraction of the cost. The mechanics really know their European cars."
              }
            ].map((review, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-lg font-bold text-gray-600">
                    {review.name.charAt(0)}
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-gray-900">{review.name}</h4>
                    <span className="text-sm text-gray-500">{review.car}</span>
                  </div>
                </div>
                <div className="flex items-center text-yellow-500 mb-4">
                   <Star className="w-4 h-4 fill-current" />
                   <Star className="w-4 h-4 fill-current" />
                   <Star className="w-4 h-4 fill-current" />
                   <Star className="w-4 h-4 fill-current" />
                   <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-gray-600 italic">"{review.review}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Booking CTA */}
      <section className="py-20 bg-yellow-400">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">Ready to Experience Premium Care?</h2>
          <p className="text-xl text-black/80 mb-10">Book your service today and give your luxury car the treatment it deserves.</p>
          <MotionLink 
            to="/contact" 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-black text-white px-10 py-5 rounded-md font-bold text-lg hover:bg-gray-900 transition-colors shadow-xl"
          >
            Contact Us
          </MotionLink>
        </div>
      </section>
    </div>
  );
}
