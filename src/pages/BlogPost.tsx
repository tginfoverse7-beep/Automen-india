import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, User, ChevronLeft } from 'lucide-react';
import { doc, onSnapshot, collection, query, where, limit, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Blog } from './AdminBlogs';

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Blog | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const docRef = doc(db, 'blogs', id);
    const unsubscribe = onSnapshot(docRef, async (docSnap) => {
      if (docSnap.exists()) {
        const blogData = { id: docSnap.id, ...docSnap.data() } as Blog;
        setPost(blogData);
        
        // Fetch related posts
        try {
          const q = query(
            collection(db, 'blogs'),
            limit(20)
          );
          const relatedSnap = await getDocs(q);
          const fetchedRelated: Blog[] = [];
          relatedSnap.forEach((d) => {
            const data = { id: d.id, ...d.data() } as Blog;
            if (d.id !== id && data.status === 'published' && data.category === blogData.category) {
              fetchedRelated.push(data);
            }
          });
          setRelatedPosts(fetchedRelated.slice(0, 3));
        } catch (error) {
          console.error("Error fetching related document:", error);
        }
      } else {
        setPost(null);
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching document:", error);
      setLoading(false);
    });
    
    return () => unsubscribe();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col pt-24 pb-12 items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-yellow-500"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col pt-24 pb-12 items-center justify-center text-center">
        <h2 className="text-2xl font-bold mb-4">Blog Post Not Found</h2>
        <Link to="/blogs" className="text-yellow-600 hover:underline">Return to Blogs</Link>
      </div>
    );
  }

  const formatDate = (ts: number) => {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(new Date(ts));
  };

  return (
    <div className="flex flex-col bg-white">
      {/* Banner */}
      <div className="relative h-[400px] md:h-[500px]">
        <img 
          src={post.imageUrl} 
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
                <span className="flex items-center"><Calendar className="w-5 h-5 mr-2" />{formatDate(post.createdAt)}</span>
                <span className="flex items-center"><Clock className="w-5 h-5 mr-2" />5 min read</span>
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
            {post.description}
          </p>
          
          <div className="markdown-body" dangerouslySetInnerHTML={{ __html: post.content }} />
        </article>
      </section>

      {/* Related Blogs */}
      {relatedPosts.length > 0 && (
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
                  <img src={relatedPost.imageUrl} alt={relatedPost.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 bg-black text-white px-2.5 py-1 text-xs font-bold rounded">
                    {relatedPost.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-bold text-gray-900 text-lg mb-3 group-hover:text-yellow-600 transition-colors line-clamp-2">
                    {relatedPost.title}
                  </h3>
                  <div className="text-gray-500 text-sm mt-auto flex items-center">
                    <Calendar className="w-4 h-4 mr-1.5" />{formatDate(relatedPost.createdAt)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      )}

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
