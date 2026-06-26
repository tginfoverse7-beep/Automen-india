import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { dbServices } from '../lib/services';
import toast from 'react-hot-toast';
import { Save, Image as ImageIcon, Check, ArrowLeft, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminServices() {
  const [images, setImages] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingService, setEditingService] = useState<string | null>(null);
  const [tempUrl, setTempUrl] = useState('');

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const docRef = doc(db, 'settings', 'services');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists() && docSnap.data().images) {
        setImages(docSnap.data().images);
      }
    } catch (error) {
      console.error('Error fetching service settings:', error);
      toast.error('Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (updatedImages: Record<string, string> = images) => {
    setSaving(true);
    try {
      const docRef = doc(db, 'settings', 'services');
      await setDoc(docRef, {
        images: updatedImages,
        updatedAt: serverTimestamp()
      }, { merge: true });
      
      toast.success(`Service settings saved successfully`);
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const openEditModal = (serviceId: string) => {
    setEditingService(serviceId);
    setTempUrl(images[serviceId] || dbServices.find(s => s.id === serviceId)?.image || '');
  };

  const closeEditModal = () => {
    setEditingService(null);
    setTempUrl('');
  };

  const confirmImageChange = async () => {
    if (tempUrl) {
      if (!tempUrl.match(/\.(jpg|jpeg|png|webp|gif)(\?.*)?$/i) && !tempUrl.startsWith('data:')) {
        toast.error('URL must point to a valid image (.jpg, .jpeg, .png, .webp, .gif)');
        return;
      }

      const toastId = toast.loading('Validating image...');
      try {
        const isValid = await new Promise((resolve) => {
          const img = new Image();
          img.onload = () => resolve(true);
          img.onerror = () => resolve(false);
          img.src = tempUrl;
        });

        if (!isValid) {
          toast.error('Invalid image URL or image could not be loaded', { id: toastId });
          return;
        }
        toast.dismiss(toastId);
      } catch (err) {
        toast.error('Error validating image', { id: toastId });
        return;
      }
    }

    if (editingService) {
      const isRemoving = !tempUrl;
      const newImages = { ...images };
      
      if (isRemoving) {
        delete newImages[editingService];
      } else {
        newImages[editingService] = tempUrl;
      }

      const previousImages = { ...images };
      setImages(newImages);
      setSaving(true);

      try {
        const docRef = doc(db, 'settings', 'services');
        await setDoc(docRef, {
          images: newImages,
          updatedAt: serverTimestamp()
        }, { merge: true });
        
        toast.success(isRemoving ? 'Image URL removed successfully.' : 'Service settings saved successfully');
        closeEditModal();
      } catch (error) {
        console.error('Error saving settings:', error);
        setImages(previousImages);
        toast.error('Failed to save settings');
      } finally {
        setSaving(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 w-full">
        
        <div className="mb-6 flex items-center">
          <Link to="/admin" className="flex items-center text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            Back to Dashboard
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          
          <div className="p-6 md:p-8 border-b border-gray-100 bg-gray-50 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black text-gray-900 flex items-center">
                <ImageIcon className="w-6 h-6 mr-3 text-yellow-500" />
                Global Service Media
              </h1>
              <p className="text-sm text-gray-500 font-medium mt-1">Manage global service images shown to customers</p>
            </div>
          </div>

          <div className="p-6 md:p-8">
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-yellow-500 mx-auto"></div>
                <p className="mt-4 text-gray-500 font-medium tracking-wide">Loading Settings...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {dbServices.map(service => (
                  <div key={service.id} className="bg-white border text-gray-900 border-gray-200 rounded-xl overflow-hidden flex flex-col">
                    <div className="h-48 relative overflow-hidden bg-gray-100 shrink-0">
                      <img 
                        src={images[service.id] || service.image} 
                        alt={service.name} 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop';
                        }}
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col border-t border-gray-100">
                      <div className="text-[10px] font-bold text-gray-400 uppercase mb-1">{service.category}</div>
                      <h3 className="font-bold text-gray-900 text-sm leading-snug mb-3">{service.name}</h3>
                      
                      <div className="mt-auto flex flex-col gap-2">
                        <button
                          onClick={() => openEditModal(service.id)}
                          className="w-full flex items-center justify-center px-4 py-2 bg-yellow-50 text-yellow-700 hover:bg-yellow-100 rounded-lg text-sm font-bold transition-colors"
                        >
                          <ImageIcon className="w-4 h-4 mr-2" />
                          Change Image URL
                        </button>

                        {images[service.id] && (
                          <div className="text-xs font-bold text-green-600 flex items-center justify-center mt-1">
                             <Check className="w-3.5 h-3.5 mr-1 stroke-[3]" /> Override Active
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {editingService && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={closeEditModal}
        >
          <div 
            className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl flex flex-col gap-4 animate-in fade-in zoom-in duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-gray-900 flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-yellow-500" />
                Update Image URL
              </h3>
              <button 
                onClick={closeEditModal}
                className="text-gray-400 hover:text-gray-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="w-full h-40 bg-gray-100 rounded-lg overflow-hidden relative">
              {tempUrl ? (
                <img 
                  src={tempUrl} 
                  alt="Preview" 
                  className="absolute inset-0 w-full h-full object-cover z-10"
                  onError={(e) => {
                    (e.target as HTMLImageElement).classList.add('hidden');
                  }}
                  onLoad={(e) => {
                    (e.target as HTMLImageElement).classList.remove('hidden');
                  }}
                />
              ) : null}
              <div className="flex flex-col items-center justify-center w-full h-full bg-gray-50 z-0 relative">
                <ImageIcon className="w-8 h-8 text-gray-400 mb-2" />
                <span className="text-xs text-gray-500 font-medium">Invalid or missing image URL</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Image URL</label>
              <input 
                type="url" 
                value={tempUrl}
                onChange={(e) => {
                  setTempUrl(e.target.value);
                  (e.target.parentElement?.parentElement?.querySelector('img') as HTMLImageElement)?.classList.remove('hidden');
                }}
                placeholder="https://..."
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 font-mono text-sm"
              />
            </div>
            
            <div className="flex items-center justify-between mt-2">
              <button
                onClick={() => setTempUrl('')}
                className="px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                Remove URL
              </button>
              <div className="flex gap-3">
                <button 
                  onClick={closeEditModal}
                  className="px-4 py-2 text-sm font-bold text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmImageChange}
                  disabled={saving}
                  className="px-5 py-2 text-sm font-bold bg-yellow-500 hover:bg-yellow-400 text-black rounded-lg transition-colors shadow-sm disabled:opacity-50 flex items-center"
                >
                  {saving ? 'Saving...' : 'Save'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
