import { motion } from 'motion/react';
import { Target, Users, MapPin, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import EditableImage from '../components/EditableImage';

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-white py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 mb-6"
        >
          Driven by <span className="text-yellow-500">Precision.</span> <br />
          Trusted by Luxury Owners.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
        >
          Automen India was founded with a singular vision: to provide uncompromising, transparent, and premium care for European and luxury automobiles in Delhi NCR.
        </motion.p>
      </section>

      {/* Stats/Image Section */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-yellow-500/20 translate-x-4 -translate-y-4 rounded-xl -z-10 blur-xl"></div>
            <EditableImage 
              imageId="about-hero"
              defaultImage="https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=2960&auto=format&fit=crop" 
              alt="Automen Garage Facility" 
              wrapperClassName="h-[500px] w-full"
              imageClassName="rounded-xl shadow-2xl"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              We believe that servicing a luxury vehicle shouldn't be stressful or opaque. We deliver OEM-level expertise without the inflated dealership costs. Bringing transparency, speed, and absolute quality to every repair job.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-lg flex items-center justify-center mb-4">
                  <Award className="w-6 h-6" />
                </div>
                <h4 className="text-2xl font-bold text-gray-900">10+</h4>
                <p className="text-sm text-gray-500 mt-1">Years Experience</p>
              </div>
              <div>
                <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6" />
                </div>
                <h4 className="text-2xl font-bold text-gray-900">50,000+</h4>
                <p className="text-sm text-gray-500 mt-1">Happy Customers</p>
              </div>
              <div>
                <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-lg flex items-center justify-center mb-4">
                  <Target className="w-6 h-6" />
                </div>
                <h4 className="text-2xl font-bold text-gray-900">100%</h4>
                <p className="text-sm text-gray-500 mt-1">Genuine Parts</p>
              </div>
              <div>
                <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-lg flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6" />
                </div>
                <h4 className="text-2xl font-bold text-gray-900">Delhi NCR</h4>
                <p className="text-sm text-gray-500 mt-1">Full Coverage</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Process */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Standard of Excellence</h2>
            <p className="text-gray-600 text-lg">How we maintain the highest quality of service.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="border-t-2 border-yellow-500 pt-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">01. Advanced Diagnostics</h3>
              <p className="text-gray-600">We use the exact proprietary software utilized by authorized dealers to isolate issues precisely, eliminating guesswork.</p>
            </div>
            <div className="border-t-2 border-yellow-500 pt-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">02. Factory-Trained Experts</h3>
              <p className="text-gray-600">Our floor is managed by master technicians who have spent years working exclusively on German and luxury European marques.</p>
            </div>
            <div className="border-t-2 border-yellow-500 pt-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">03. Transparent Auditing</h3>
              <p className="text-gray-600">Every replaced part is shown to the customer, and every repair step is documented. Absolute transparency from start to finish.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 py-24 object-cover relative overflow-hidden">
        <div className="absolute inset-0 bg-yellow-500/10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Experience Premium Car Care</h2>
          <p className="text-xl text-gray-300 mb-10">Your luxury vehicle deserves the best hands. Talk to our experts today.</p>
          <Link 
            to="/contact" 
            className="inline-block bg-yellow-500 text-black px-10 py-4 rounded-md font-bold text-lg hover:bg-yellow-400 transition-colors shadow-lg"
          >
            Reach Out To Us
          </Link>
        </div>
      </section>
    </div>
  );
}
