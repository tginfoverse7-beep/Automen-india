import { useState, useEffect, useRef } from 'react';
import { db } from '../lib/firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { dbServices } from '../lib/services';
import toast from 'react-hot-toast';
import { Save, Image as ImageIcon, Check, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminServices() {
  const [images, setImages] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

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

  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        if (!dataUrl) {
          reject(new Error('Failed to read file data'));
          return;
        }

        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_SIZE = 800; // Services are usually small cards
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
          
          resolve(canvas.toDataURL('image/jpeg', 0.6));
        };
        
        img.onerror = () => {
          // If canvas compression fails (e.g. CSP issues or unsupported format), fallback to raw data URL
          console.warn("Could not compress image, using original file instead.");
          resolve(dataUrl);
        };
        
        img.src = dataUrl;
      };
      
      reader.onerror = () => {
        reject(new Error('Failed to read image file'));
      };
      
      try {
        reader.readAsDataURL(file);
      } catch (e) {
        reject(e);
      }
    });
  };

  const handleImageUpload = async (serviceId: string, file: File) => {
    if (!file.type.match(/^image\/(jpeg|png|webp|jpg)$/)) {
      toast.error('Invalid file type');
      return;
    }
    
    // Size check > 5MB
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image is too large. Max 5MB.');
      return;
    }
    
    const toastId = toast.loading('Processing image...');
    
    try {
      const compressedDataUrl = await compressImage(file);
      setImages(prev => ({
        ...prev,
        [serviceId]: compressedDataUrl
      }));
      toast.success('Image ready to save', { id: toastId });
    } catch (err: any) {
      toast.error('Failed to process image', { id: toastId });
      console.error(err);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const docRef = doc(db, 'settings', 'services');
      await setDoc(docRef, {
        images,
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
            
            <button
              onClick={handleSave}
              disabled={saving}
              className="w-full md:w-auto flex items-center justify-center px-6 py-3 bg-yellow-500 text-black hover:bg-yellow-400 disabled:bg-gray-200 disabled:text-gray-400 rounded-lg font-bold transition-all shadow-sm"
            >
              <Save className="w-5 h-5 mr-2" />
              {saving ? 'Saving...' : 'Save Settings'}
            </button>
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
                      />
                      
                      <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 group">
                         <label className="cursor-pointer bg-white text-gray-900 font-bold px-4 py-2 rounded-lg flex items-center shadow-lg hover:scale-105 transition-transform">
                            <ImageIcon className="w-4 h-4 mr-2" /> Change Image
                            <input 
                              type="file" 
                              className="hidden" 
                              accept="image/jpeg, image/png, image/webp"
                              onChange={(e) => {
                                if (e.target.files?.[0]) {
                                  handleImageUpload(service.id, e.target.files[0]);
                                }
                              }}
                            />
                         </label>
                         {images[service.id] && (
                           <button
                             onClick={() => {
                               setImages(prev => {
                                 const next = { ...prev };
                                 delete next[service.id];
                                 return next;
                               });
                             }}
                             className="bg-red-500 text-white font-bold px-4 py-2 rounded-lg flex items-center shadow-lg hover:scale-105 transition-transform"
                           >
                             Remove Override
                           </button>
                         )}
                      </div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <div className="text-[10px] font-bold text-gray-400 uppercase mb-1">{service.category}</div>
                      <h3 className="font-bold text-gray-900 text-sm leading-snug mb-1">{service.name}</h3>
                      {images[service.id] && (
                        <div className="mt-auto pt-3 text-xs font-bold text-green-600 flex items-center">
                           <Check className="w-3.5 h-3.5 mr-1 stroke-[3]" /> Override Ready
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
