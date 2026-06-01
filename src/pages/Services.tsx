import { useState } from 'react';
import { motion } from 'motion/react';
import { Settings, Droplets, Wrench, ShieldAlert, BadgeCheck, Zap, Sparkles, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = ['All Services', 'Maintenance', 'Repairs', 'Detailing', 'Body Shop'];

const servicesList = [
  {
    id: 'doorstep',
    title: 'Door Step Maintenance',
    category: 'Maintenance',
    desc: 'Expert periodic maintenance and minor repairs done right at your home or office location.',
    icon: <MapPin className="w-8 h-8" />,
    benefits: ['Convenient', 'Transparent Process', 'Saves Time'],
    time: '2-3 Hours'
  },
  {
    id: 'engine',
    title: 'Major Repair & Engine Rebuilds',
    category: 'Repairs',
    desc: 'Comprehensive diagnostics, engine overhauls, and transmission repairs by specialists.',
    icon: <Settings className="w-8 h-8" />,
    benefits: ['OEM Parts', 'Expert Mechanics', '6-Month Warranty'],
    time: '3-5 Days'
  },
  {
    id: 'ac',
    title: 'AC Repair & Service',
    category: 'Repairs',
    desc: 'Complete AC checkup, gas top-up, compressor repair, and deep cleaning.',
    icon: <Zap className="w-8 h-8" />,
    benefits: ['Cooling Check', 'Leak Test', 'Odor Removal'],
    time: '1 Day'
  },
  {
    id: 'detailing',
    title: 'Premium Detailing',
    category: 'Detailing',
    desc: 'Deep interior & exterior cleaning, polishing, and restoration to showroom shine.',
    icon: <Sparkles className="w-8 h-8" />,
    benefits: ['Deep Clean', 'Leather Care', 'Shine Restore'],
    time: '1-2 Days'
  },
  {
    id: 'bodyshop',
    title: 'Body Shop & Denting',
    category: 'Body Shop',
    desc: 'Precision dent removal, scratch repair, and exact color-match painting.',
    icon: <Wrench className="w-8 h-8" />,
    benefits: ['Color Match Guarantee', 'Dry Denting', 'Premium Paint'],
    time: '2-4 Days'
  },
  {
    id: 'insurance',
    title: 'Insurance Claims',
    category: 'Body Shop',
    desc: 'Hassle-free cashless repairs with all major insurance providers.',
    icon: <ShieldAlert className="w-8 h-8" />,
    benefits: ['Cashless Facility', 'Paperwork Handled', 'Swift Approval'],
    time: 'Varies'
  },
  {
    id: 'ceramic',
    title: 'Ceramic Coating',
    category: 'Detailing',
    desc: '9H nano-ceramic coating for long-lasting gloss, hydrophobicity, and protection.',
    icon: <Droplets className="w-8 h-8" />,
    benefits: ['9H Hardness', 'High Gloss', 'Water Repellent'],
    time: '2 Days'
  },
  {
    id: 'ppf',
    title: 'Paint Protection Film (PPF)',
    category: 'Detailing',
    desc: 'Self-healing invisible shield to protect against stone chips and scratches.',
    icon: <BadgeCheck className="w-8 h-8" />,
    benefits: ['Self-Healing', 'Scratch Proof', 'UV Protection'],
    time: '3 Days'
  }
];

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('All Services');

  const filteredServices = servicesList.filter(service => 
    activeCategory === 'All Services' ? true : service.category === activeCategory
  );

  return (
    <div className="flex flex-col bg-gray-50 min-h-screen pb-24">
      {/* Header */}
      <section className="bg-gray-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
          >
            Our Premium <span className="text-yellow-500">Car Services</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto"
          >
            Comprehensive maintenance, repair, and detailing specifically tailored for luxury brands.
          </motion.p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-colors ${
                activeCategory === cat 
                  ? 'bg-yellow-500 text-black shadow-md' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service, i) => (
            <motion.div
              layout
              key={service.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col hover:shadow-xl hover:border-yellow-200 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-gray-50 text-gray-900 rounded-lg flex items-center justify-center mb-6 group-hover:bg-yellow-50 group-hover:text-yellow-600 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">{service.desc}</p>
              
              <div className="space-y-2 mb-6">
                {service.benefits.map((benefit, j) => (
                  <div key={j} className="flex items-center text-sm text-gray-700">
                    <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2"></div>
                    {benefit}
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-4 flex items-center justify-between mt-auto">
                <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-md">
                  ⏱ {service.time}
                </span>
              </div>
              
              <Link 
                to="/book" 
                className="mt-6 w-full text-center bg-gray-900 text-white py-2.5 rounded hover:bg-yellow-500 hover:text-black font-semibold transition-colors"
              >
                Book Now
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
