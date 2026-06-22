import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, Search } from 'lucide-react';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Blog } from './AdminBlogs';

export default function Blogs() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const q = query(
      collection(db, 'blogs'), 
      orderBy('createdAt', 'desc')
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedBlogs: Blog[] = [];
      snapshot.forEach((doc) => {
        const data = { id: doc.id, ...doc.data() } as Blog;
        if (data.status === 'published') {
          fetchedBlogs.push(data);
        }
      });
      setBlogs(fetchedBlogs);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching blogs:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const formatDate = (ts: number) => {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(new Date(ts));
  };

  const filteredBlogs = blogs.filter(b => b.title.toLowerCase().includes(searchQuery.toLowerCase()) || b.category.toLowerCase().includes(searchQuery.toLowerCase()));
  const categories = Array.from(new Set(blogs.map(b => b.category)));

  const featuredPost = filteredBlogs.length > 0 ? filteredBlogs[0] : null;
  const regularPosts = filteredBlogs.slice(1);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col pt-24 pb-12 items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-yellow-500"></div>
      </div>
    );
  }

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
            Expert Car Care <span className="text-yellow-500">Insights</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 max-w-3xl mx-auto"
          >
            Luxury car maintenance tips, repair guides, detailing advice, and expert insights from Automen India.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full gap-12 grid lg:grid-cols-3">
        
        {/* Left Column: Blogs */}
        <div className="lg:col-span-2 space-y-12">
          
          {blogs.length === 0 ? (
             <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
               <p className="text-gray-500 text-lg">No published blogs found.</p>
             </div>
          ) : filteredBlogs.length === 0 ? (
             <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
               <p className="text-gray-500 text-lg">No blogs found matching your search.</p>
             </div>
          ) : (
            <>
              {/* Featured Post */}
              {featuredPost && (
                <motion.article 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition-shadow"
                >
                  <Link to={`/blogs/${featuredPost.id}`} className="block relative h-[400px] overflow-hidden">
                    <img 
                      src={featuredPost.imageUrl} 
                      alt={featuredPost.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-yellow-500 text-black px-3 py-1 text-sm font-bold rounded shadow-sm">
                      {featuredPost.category}
                    </div>
                  </Link>
                  <div className="p-8">
                    <div className="flex items-center text-gray-500 text-sm mb-4 space-x-4">
                      <span className="flex items-center"><Calendar className="w-4 h-4 mr-1.5" />{formatDate(featuredPost.createdAt)}</span>
                      <span className="flex items-center"><Clock className="w-4 h-4 mr-1.5" />5 min read</span>
                    </div>
                    <Link to={`/blogs/${featuredPost.id}`}>
                      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 group-hover:text-yellow-600 transition-colors">
                        {featuredPost.title}
                      </h2>
                    </Link>
                    <p className="text-gray-600 text-lg mb-6 line-clamp-2">
                      {featuredPost.description}
                    </p>
                    <Link to={`/blogs/${featuredPost.id}`} className="inline-flex items-center font-bold text-gray-900 hover:text-yellow-600 transition-colors">
                      Read Complete Article <ChevronRight className="w-5 h-5 ml-1" />
                    </Link>
                  </div>
                </motion.article>
              )}

              {/* Grid Layout for remaining posts */}
              <div className="grid md:grid-cols-2 gap-8">
                {regularPosts.map((post, i) => (
                  <motion.article 
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * (i + 1) }}
                    className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group flex flex-col hover:shadow-md transition-shadow"
                  >
                    <Link to={`/blogs/${post.id}`} className="block relative h-56 overflow-hidden">
                      <img 
                        src={post.imageUrl} 
                        alt={post.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4 bg-black text-white px-3 py-1 text-xs font-bold rounded shadow-sm">
                        {post.category}
                      </div>
                    </Link>
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center text-gray-500 text-xs mb-3 space-x-4">
                        <span className="flex items-center"><Calendar className="w-3.5 h-3.5 mr-1.5" />{formatDate(post.createdAt)}</span>
                      </div>
                      <Link to={`/blogs/${post.id}`}>
                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-yellow-600 transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                      </Link>
                      <p className="text-gray-600 mb-5 line-clamp-2 text-sm flex-grow">
                        {post.description}
                      </p>
                      <Link to={`/blogs/${post.id}`} className="inline-flex items-center font-bold text-sm text-gray-900 hover:text-yellow-600 transition-colors mt-auto">
                        Read More <ChevronRight className="w-4 h-4 ml-1" />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </div>
            </>
          )}

        </div>

        {/* Right Column: Sidebar */}
        <aside className="lg:col-span-1 space-y-8">
          
          {/* Search */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 tracking-wide text-lg">Search</h3>
            <div className="relative">
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..." 
                className="w-full pl-10 pr-4 py-3 rounded-md bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-colors"
              />
              <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
            </div>
          </div>

          {/* Categories */}
          {categories.length > 0 && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4 tracking-wide text-lg">Categories</h3>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button 
                    key={cat} 
                    onClick={() => setSearchQuery(cat)}
                    className="bg-gray-50 border border-gray-200 text-gray-600 text-sm px-3 py-1.5 rounded-md hover:bg-yellow-50 hover:text-yellow-700 hover:border-yellow-200 transition-colors"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Recent Posts List */}
          {regularPosts.length > 0 && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4 tracking-wide text-lg">Recent Posts</h3>
              <div className="space-y-4">
                {regularPosts.slice(0, 3).map((post) => (
                  <div key={post.id} className="flex gap-4 items-center group">
                    <img src={post.imageUrl} alt="" className="w-16 h-16 rounded object-cover flex-shrink-0" />
                    <div>
                      <Link to={`/blogs/${post.id}`} className="block text-sm font-bold text-gray-900 group-hover:text-yellow-600 transition-colors line-clamp-2 leading-tight mb-1">
                        {post.title}
                      </Link>
                      <span className="text-xs text-gray-500">{formatDate(post.createdAt)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quick CTA */}
          <div className="bg-yellow-400 p-8 rounded-xl shadow-sm text-center">
            <h3 className="font-bold text-black text-2xl mb-3">Car Needs Care?</h3>
            <p className="text-black/80 mb-6 text-sm">Our expert technicians are just a click away.</p>
            <Link 
              to="/book" 
              className="inline-block bg-black text-white px-6 py-3 rounded-md font-bold hover:bg-gray-900 transition-colors w-full"
            >
              Book Service Now
            </Link>
          </div>

        </aside>

      </section>
    </div>
  );
}
