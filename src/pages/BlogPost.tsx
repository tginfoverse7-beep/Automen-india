import { motion } from 'motion/react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, User, ChevronLeft } from 'lucide-react';
import { blogPosts } from '../data/blogs';

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find(p => p.id === id) || blogPosts[0]; // fallback to first post if not found

  const relatedPosts = blogPosts.filter(p => p.id !== post.id).slice(0, 3);

  return (
    <div className="flex flex-col bg-white">
      {/* Banner */}
      <div className="relative h-[400px] md:h-[500px]">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gray-900/60"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="max-w-4xl mx-auto px-4 text-center mt-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="inline-block bg-yellow-500 text-black px-4 py-1.5 rounded-md font-bold text-sm mb-6">
                {post.category}
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-8">
                {post.title}
              </h1>
              
              <div className="flex flex-wrap items-center justify-center text-gray-200 text-sm md:text-base space-x-6">
                <span className="flex items-center"><User className="w-5 h-5 mr-2" />{post.author}</span>
                <span className="flex items-center"><Calendar className="w-5 h-5 mr-2" />{post.date}</span>
                <span className="flex items-center"><Clock className="w-5 h-5 mr-2" />{post.readTime}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16 w-full">
        <Link to="/blogs" className="inline-flex items-center text-gray-500 hover:text-yellow-600 transition-colors mb-10 font-medium">
          <ChevronLeft className="w-5 h-5 mr-1" /> Back to Blogs
        </Link>
        
        <article className="max-w-none text-gray-700 leading-relaxed text-lg space-y-6">
          <p className="text-xl font-medium text-gray-900 leading-normal mb-8">
            {post.excerpt}
          </p>
          
          <p>
            {post.content}
          </p>
          <p>
            Luxury car care goes beyond just washing and wiping; it extends to understanding the intricate engineering beneath the hood and the delicate premium materials used in the interior. In Delhi NCR, where the weather can be harsh on vehicles, regular maintenance becomes even more critical. From searing heat that damages paint and interior trim to dusty roads that clog filters, your luxury vehicle needs specialized attention.
          </p>
          <p>
            Doorstep maintenance provides unparalleled convenience. Imagine continuing your workday or relaxing at home while factory-trained expert technicians work on your car right in your driveway, utilizing OEM-grade tools and parts. This method ensures transparency — you can oversee every step of the process. Whether it is an oil service, brake pad replacement, or a comprehensive diagnostic scan, professionals handle it with utmost care.
          </p>
          <h3 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Why Trust Specialists?</h3>
          <p>
            European and luxury vehicles have sophisticated onboard computers and complex sensor networks. A generic mechanic might miss critical software updates or utilize subpar replacement parts, leading to more extensive damage over time. By trusting dedicated luxury car specialists, you guarantee that your car's warranty remains intact and it runs exactly as the engineers intended.
          </p>
        </article>
      </section>

      {/* Related Blogs */}
      <section className="bg-gray-50 py-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Related Articles</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {relatedPosts.map((relatedPost) => (
              <Link 
                key={relatedPost.id} 
                to={`/blogs/${relatedPost.id}`}
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition-all h-full flex flex-col"
              >
                <div className="h-48 overflow-hidden relative">
                  <img src={relatedPost.image} alt={relatedPost.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 bg-black text-white px-2.5 py-1 text-xs font-bold rounded">
                    {relatedPost.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-bold text-gray-900 text-lg mb-3 group-hover:text-yellow-600 transition-colors line-clamp-2">
                    {relatedPost.title}
                  </h3>
                  <div className="text-gray-500 text-sm mt-auto flex items-center">
                    <Calendar className="w-4 h-4 mr-1.5" />{relatedPost.date}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Hero CTA */}
      <section className="bg-yellow-400 py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-black mb-6">Book Your Service Today</h2>
          <p className="text-xl text-black/80 mb-10">Give your car the expert care it needs to stay at peak performance.</p>
          <Link 
            to="/book" 
            className="inline-block bg-black text-white px-10 py-4 rounded-md font-bold text-lg hover:bg-gray-900 transition-colors shadow-xl"
          >
            Schedule Appointment
          </Link>
        </div>
      </section>

    </div>
  );
}
