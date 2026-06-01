import { motion } from 'motion/react';
import { ShieldCheck, Clock, Wrench, MapPin, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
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
              <Link 
                to="/book" 
                className="bg-yellow-500 text-black px-8 py-4 rounded-md font-bold text-lg hover:bg-yellow-400 transition-colors flex items-center shadow-lg"
              >
                Book Service <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <a 
                href="tel:+919876543210" 
                className="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-md font-bold text-lg hover:bg-white/20 transition-colors"
              >
                Call Now
              </a>
            </div>

            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/10 pt-8">
              <div>
                <p className="text-3xl font-bold text-yellow-500">50K+</p>
                <p className="text-sm text-gray-400 mt-1">Cars Serviced</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-yellow-500">90</p>
                <p className="text-sm text-gray-400 mt-1">Min Promise</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-yellow-500">OEM</p>
                <p className="text-sm text-gray-400 mt-1">Grade Tools</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-yellow-500">Live</p>
                <p className="text-sm text-gray-400 mt-1">Tracking</p>
              </div>
            </div>
          </motion.div>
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

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Why Automen India?</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                We bridge the gap between expensive authorized service centers and unreliable local workshops. You get premium quality, transparency, and expert care.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: 'Luxury Car Specialists', desc: 'Our technicians are factory-trained for European and premium brands.' },
                  { title: 'Genuine OEM Parts', desc: 'We only use 100% genuine parts with a standard warranty.' },
                  { title: 'Transparent Pricing', desc: 'Upfront estimates. No hidden charges. Ever.' },
                ].map((item, i) => (
                  <div key={i} className="flex">
                    <div className="flex-shrink-0 mt-1">
                      <ShieldCheck className="w-6 h-6 text-yellow-500" />
                    </div>
                    <div className="ml-4">
                      <h4 className="text-lg font-bold text-gray-900">{item.title}</h4>
                      <p className="mt-1 text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-yellow-500 translate-x-4 translate-y-4 rounded-xl -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=2874&auto=format&fit=crop" 
                alt="Expert mechanics working on a luxury car" 
                className="rounded-xl w-full object-cover shadow-lg h-[500px]"
              />
            </div>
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
          <Link 
            to="/book" 
            className="inline-block bg-black text-white px-10 py-5 rounded-md font-bold text-lg hover:bg-gray-900 transition-colors shadow-xl"
          >
            Schedule Appointment
          </Link>
        </div>
      </section>
    </div>
  );
}
