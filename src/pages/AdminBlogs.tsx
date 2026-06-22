import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { collection, query, orderBy, onSnapshot, doc, setDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { ShieldCheck, Plus, Image as ImageIcon, Trash2, Edit, X, Upload } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export interface Blog {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string;
  imageUrl: string;
  status: 'published' | 'draft';
  author: string;
  createdAt: number;
  updatedAt: number;
  seoTitle?: string;
  seoDescription?: string;
}

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  
  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState<'published' | 'draft'>('published');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [isSaving, setIsSaving] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const q = query(collection(db, 'blogs'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedBlogs: Blog[] = [];
      snapshot.forEach((doc) => {
        fetchedBlogs.push({ id: doc.id, ...doc.data() } as Blog);
      });
      setBlogs(fetchedBlogs);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching blogs:', error);
      setLoading(false);
      toast.error('Failed to load blogs');
    });

    return () => unsubscribe();
  }, []);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setContent('');
    setCategory('');
    setStatus('published');
    setSeoTitle('');
    setSeoDescription('');
    setImageFile(null);
    setImagePreview('');
    setEditingBlog(null);
  };

  const openCreateModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const openEditModal = (blog: Blog) => {
    setEditingBlog(blog);
    setTitle(blog.title);
    setDescription(blog.description);
    setContent(blog.content);
    setCategory(blog.category);
    setStatus(blog.status);
    setSeoTitle(blog.seoTitle || '');
    setSeoDescription(blog.seoDescription || '');
    setImagePreview(blog.imageUrl);
    setImageFile(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    resetForm();
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        toast.error('Invalid file type. Please use JPG, PNG, or WEBP.');
        return;
      }
      
      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }
      
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

// We use Base64 compression since the default AI Studio environment doesn't always have valid Firebase Storage configured.
  const compressImage = (file: File, dataUrlFallback?: string): Promise<string> => {
    return new Promise((resolve, reject) => {
      const processDataUrl = (dataUrl: string) => {
        const img = new Image();
        img.src = dataUrl;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_SIZE = 800;
          let width = img.width;
          let height = img.height;
          
          if (width > height) {
            if (width > MAX_SIZE) {
              height *= MAX_SIZE / width;
              width = MAX_SIZE;
            }
          } else {
            if (height > MAX_SIZE) {
              width *= MAX_SIZE / height;
              height = MAX_SIZE;
            }
          }
          
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.6);
          resolve(compressedDataUrl);
        };
        img.onerror = () => {
          console.warn("Could not compress blog image, using original dataUrl");
          resolve(dataUrl);
        };
      };

      if (dataUrlFallback && dataUrlFallback.startsWith('data:')) {
        processDataUrl(dataUrlFallback);
      } else {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            processDataUrl(event.target.result as string);
          } else {
            reject(new Error('FileReader resulted in empty output'));
          }
        };
        reader.onerror = () => {
          reject(new Error('Failed to read image file'));
        };
        try {
          reader.readAsDataURL(file);
        } catch (e: any) {
          reject(new Error('Exception calling readAsDataURL: ' + e.message));
        }
      }
    });
  };

  const deleteOldImage = async (url: string) => {
    // Left empty for compatibility.
  };

  const saveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !description || !content || !category) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!editingBlog && !imageFile) {
      toast.error('Please select a featured image');
      return;
    }

    setIsSaving(true);
    let imageUrl = editingBlog?.imageUrl || '';

    try {
      if (imageFile) {
        imageUrl = await compressImage(imageFile, imagePreview);
      }

      const blogId = editingBlog ? editingBlog.id : doc(collection(db, 'blogs')).id;
      const now = Date.now();
      
      const blogData: Blog = {
        id: blogId,
        title,
        description,
        content,
        category,
        imageUrl,
        status,
        author: editingBlog?.author || 'Admin',
        createdAt: (editingBlog && editingBlog.createdAt) ? editingBlog.createdAt : now,
        updatedAt: now,
        seoTitle: seoTitle || '',
        seoDescription: seoDescription || ''
      };

      await setDoc(doc(db, 'blogs', blogId), blogData);
      
      toast.success(editingBlog ? 'Blog updated successfully' : 'Blog published successfully');
      closeModal();
    } catch (error: any) {
      console.error('Error saving blog: ', error);
      toast.error('Failed to save blog: ' + (error.message || 'Unknown error'));
    } finally {
      setIsSaving(false);
    }
  };

  const confirmDelete = (id: string) => {
    setIsDeleting(id);
  };

  const handleDelete = async () => {
    if (!isDeleting) return;
    
    try {
      const blogToDelete = blogs.find(b => b.id === isDeleting);
      
      // Delete doc
      await deleteDoc(doc(db, 'blogs', isDeleting));
      
      // Try to delete image
      if (blogToDelete?.imageUrl) {
        await deleteOldImage(blogToDelete.imageUrl);
      }
      
      toast.success('Blog deleted successfully');
    } catch (error) {
      console.error("Error deleting blog:", error);
      toast.error('Failed to delete blog');
    } finally {
      setIsDeleting(null);
    }
  };

  const formatDate = (ts: number) => {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(new Date(ts));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center">
              Blog Management
              <ShieldCheck className="w-6 h-6 ml-3 text-yellow-500" />
            </h1>
            <p className="text-gray-500 font-medium tracking-wide">Create and manage your blog posts</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link to="/admin" className="px-5 py-2.5 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl shadow-sm hover:bg-gray-50 transition-colors">
              Back to Admin
            </Link>
            <button
               onClick={openCreateModal}
               className="px-5 py-2.5 bg-yellow-500 text-black font-bold rounded-xl shadow-sm hover:bg-yellow-400 transition-colors flex items-center"
            >
              <Plus className="w-5 h-5 mr-2" /> 
              Create Blog
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-yellow-500"></div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="p-4 font-semibold text-gray-600 text-xs uppercase tracking-wider w-24">Image</th>
                    <th className="p-4 font-semibold text-gray-600 text-xs uppercase tracking-wider">Title</th>
                    <th className="p-4 font-semibold text-gray-600 text-xs uppercase tracking-wider">Date</th>
                    <th className="p-4 font-semibold text-gray-600 text-xs uppercase tracking-wider">Status</th>
                    <th className="p-4 font-semibold text-gray-600 text-xs uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {blogs.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-12 text-center">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <ImageIcon className="w-8 h-8 text-gray-400" />
                        </div>
                        <p className="text-gray-500 font-medium mb-1">No blogs found</p>
                        <p className="text-sm text-gray-400">Click "Create Blog" to publish your first post.</p>
                      </td>
                    </tr>
                  ) : (
                    blogs.map(blog => (
                      <tr key={blog.id} className="hover:bg-gray-50/50 transition-colors group">
                        <td className="p-4">
                          <div className="w-16 h-12 bg-gray-100 rounded overflow-hidden">
                            <img src={blog.imageUrl} alt={blog.title} className="w-full h-full object-cover" />
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="font-bold text-gray-900 block line-clamp-1">{blog.title}</span>
                          <span className="text-xs text-gray-500 block">{blog.category}</span>
                        </td>
                        <td className="p-4 font-medium text-gray-600 text-sm">
                          {formatDate(blog.createdAt)}
                        </td>
                        <td className="p-4">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                            blog.status === 'published' ? 'bg-green-100 text-green-800 border-green-200' : 'bg-gray-100 text-gray-800 border-gray-200'
                          }`}>
                            {blog.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                             <button
                               onClick={() => openEditModal(blog)}
                               className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                               title="Edit"
                             >
                               <Edit className="w-4 h-4" />
                             </button>
                             <button
                               onClick={() => confirmDelete(blog.id)}
                               className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                               title="Delete"
                             >
                               <Trash2 className="w-4 h-4" />
                             </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {isDeleting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center px-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl p-6 sm:p-8 max-w-sm w-full shadow-2xl relative"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-2">Delete Blog?</h2>
              <p className="text-gray-600 mb-6">Are you sure you want to delete this blog? This action cannot be undone and will permanently remove the content.</p>
              
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsDeleting(null)}
                  className="flex-1 py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-xl font-bold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  className="flex-1 py-3 px-4 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold transition-colors shadow-sm"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Editor Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-2xl w-full max-w-4xl shadow-2xl flex flex-col max-h-full overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <h2 className="text-2xl font-black text-gray-900">
                  {editingBlog ? 'Edit Blog' : 'Create New Blog'}
                </h2>
                <button 
                  onClick={closeModal}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto no-scrollbar flex-1 bg-gray-50/50">
                <form id="blog-form" onSubmit={saveBlog} className="space-y-6">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-4">
                        {/* Title */}
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-1">Blog Title *</label>
                          <input
                            type="text"
                            required
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter blog title"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                          />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                           {/* Category */}
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Category *</label>
                            <input
                              type="text"
                              required
                              value={category}
                              onChange={(e) => setCategory(e.target.value)}
                              placeholder="e.g. Tips, Maintenance"
                              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                            />
                          </div>

                          {/* Status */}
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Status</label>
                            <select
                              value={status}
                              onChange={(e) => setStatus(e.target.value as 'published' | 'draft')}
                              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all bg-white"
                            >
                              <option value="published">Published</option>
                              <option value="draft">Draft</option>
                            </select>
                          </div>
                        </div>

                        {/* Short Description */}
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-1">Short Description *</label>
                          <textarea
                            required
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Brief summary of the blog"
                            rows={3}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all resize-none"
                          />
                        </div>
                     </div>

                     <div className="space-y-4">
                        {/* Image Upload */}
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-1">Featured Image {editingBlog ? '' : '*'}</label>
                          <div 
                             onClick={() => fileInputRef.current?.click()}
                             className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center cursor-pointer hover:bg-gray-50 hover:border-yellow-500 transition-colors group relative overflow-hidden h-[180px] flex items-center justify-center flex-col"
                          >
                             {imagePreview ? (
                               <img src={imagePreview} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                             ) : (
                               <>
                                 <Upload className="w-8 h-8 text-gray-400 group-hover:text-yellow-500 mb-2 transition-colors" />
                                 <span className="text-sm font-medium text-gray-600 mb-1">Click to upload image</span>
                                 <span className="text-xs text-gray-400">JPG, PNG, WEBP (Max 5MB)</span>
                               </>
                             )}
                          </div>
                          <input 
                             type="file" 
                             ref={fileInputRef} 
                             onChange={handleImageChange} 
                             accept="image/jpeg,image/png,image/webp" 
                             className="hidden" 
                          />
                        </div>
                        
                        {/* SEO Overrides */}
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-1">SEO Title (Optional)</label>
                          <input
                            type="text"
                            value={seoTitle}
                            onChange={(e) => setSeoTitle(e.target.value)}
                            placeholder="Custom SEO title overrides blog title"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-1">SEO Description (Optional)</label>
                          <input
                            type="text"
                            value={seoDescription}
                            onChange={(e) => setSeoDescription(e.target.value)}
                            placeholder="Custom meta description"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                          />
                        </div>
                     </div>
                  </div>

                  {/* Content Editor */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Full Blog Content * (Supports HTML)</label>
                    <textarea
                      required
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="<p>Write your blog content here...</p>"
                      rows={12}
                      className="w-full font-mono text-sm px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all resize-y"
                    />
                  </div>

                </form>
              </div>

              <div className="p-6 border-t border-gray-100 flex items-center justify-end gap-3 bg-white">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={isSaving}
                  className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-xl font-bold transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="blog-form"
                  disabled={isSaving}
                  className="px-8 py-3 bg-yellow-500 hover:bg-yellow-400 text-black rounded-xl font-black transition-colors shadow-sm disabled:opacity-50 flex items-center"
                >
                  {isSaving ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-2"></div>
                      Saving...
                    </>
                  ) : (
                    editingBlog ? 'Save Updates' : 'Publish Blog'
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
