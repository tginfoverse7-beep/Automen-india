import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="flex flex-col bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="bg-white py-20 px-4 border-b border-gray-100">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4"
          >
            Get In <span className="text-yellow-500">Touch</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Book a service, ask for a quote, or simply ask us a question. We are here to help.
          </motion.p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Contact Details */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex">
                  <Phone className="w-6 h-6 text-yellow-500 mt-1" />
                  <div className="ml-4">
                    <p className="font-bold text-gray-900">Call Us</p>
                    <p className="text-gray-600 mt-1">+91 98765 43210</p>
                  </div>
                </div>
                
                <div className="flex">
                  <Mail className="w-6 h-6 text-yellow-500 mt-1" />
                  <div className="ml-4">
                    <p className="font-bold text-gray-900">Email Us</p>
                    <p className="text-gray-600 mt-1">service@automenindia.com</p>
                  </div>
                </div>
                
                <div className="flex">
                  <MapPin className="w-6 h-6 text-yellow-500 mt-1" />
                  <div className="ml-4">
                    <p className="font-bold text-gray-900">Headquarters</p>
                    <p className="text-gray-600 mt-1">123 Luxury Avenue, Sector 50, Gurugram, Delhi NCR 122018</p>
                  </div>
                </div>

                <div className="flex">
                  <Clock className="w-6 h-6 text-yellow-500 mt-1" />
                  <div className="ml-4">
                    <p className="font-bold text-gray-900">Working Hours</p>
                    <p className="text-gray-600 mt-1">Mon - Sat: 9:00 AM - 7:00 PM</p>
                    <p className="text-gray-600">Sun: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Cards */}
            <a href="https://wa.me/919876543210" className="block bg-[#25D366] p-6 rounded-xl shadow-sm text-white hover:bg-[#1ebd5a] transition-colors">
              <h4 className="font-bold text-lg mb-1">Chat on WhatsApp</h4>
              <p className="text-white/80 text-sm">Get instant replies</p>
            </a>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-10 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Schedule a Booking / Inquiry</h3>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors" placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Car Brand & Model</label>
                    <input type="text" className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors" placeholder="e.g. BMW 5 Series" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Location (Delhi NCR)</label>
                    <input type="text" className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors" placeholder="e.g. Vasant Vihar" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Service Required</label>
                    <select className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors">
                      <option>Door Step Maintenance</option>
                      <option>Major Repair & Engine</option>
                      <option>AC Repair</option>
                      <option>Premium Detailing</option>
                      <option>Body Shop</option>
                      <option>Insurance Claim</option>
                      <option>Other Enquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
                    <input type="date" className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Additional Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-colors" placeholder="Tell us more about the issue or requirement..."></textarea>
                </div>

                <button type="submit" className="w-full bg-gray-900 text-white font-bold py-4 rounded-md hover:bg-yellow-500 hover:text-black transition-colors text-lg">
                  Submit Request
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* Map Section */}
      <section className="w-full h-[400px] mt-8 bg-gray-200 relative">
        <iframe 
          title="Automen Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112173.83965584501!2d76.95317924726416!3d28.4229574880026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19d582e38859%3A0x2cf5fe8e5c64b1e!2sGurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1703482312643!5m2!1sen!2sin" 
          className="w-full h-full border-0" 
          allowFullScreen={false} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  );
}
