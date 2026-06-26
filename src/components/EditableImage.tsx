import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { doc, onSnapshot, setDoc, deleteField } from 'firebase/firestore';
import { Image as ImageIcon, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

interface EditableImageProps {
  imageId: string;
  defaultImage: string;
  wrapperClassName?: string;
  imageClassName?: string;
  alt?: string;
  collectionName?: string;
  documentName?: string;
  objectKey?: string;
}

export default function EditableImage({ 
  imageId, 
  defaultImage, 
  wrapperClassName, 
  imageClassName, 
  alt = '',
  collectionName = 'settings',
  documentName = 'media',
  objectKey = ''
}: EditableImageProps) {
  const { user } = useAuth();
  const isAdmin = user?.email === 'tg.infoverse7@gmail.com';
  
  const [image, setImage] = useState(defaultImage);
  const [uploading, setUploading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [tempUrl, setTempUrl] = useState('');

  useEffect(() => {
    const unsub = onSnapshot(doc(db, collectionName, documentName), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        let val;
        if (objectKey) {
          val = data[objectKey]?.[imageId];
        } else {
          val = data[imageId];
        }
        
        if (val) {
          setImage(val);
        } else {
          setImage(defaultImage);
        }
      } else {
        setImage(defaultImage);
      }
    });
    return () => unsub();
  }, [imageId, defaultImage, collectionName, documentName, objectKey]);

  const handleUrlSave = async () => {
    const isRemoving = !tempUrl;

    if (!isRemoving && !tempUrl.match(/\.(jpg|jpeg|png|webp|gif)(\?.*)?$/i) && !tempUrl.startsWith('data:')) {
      toast.error('URL must point to a valid image (.jpg, .jpeg, .png, .webp, .gif)');
      return;
    }

    setUploading(true);
    const toastId = toast.loading(isRemoving ? 'Removing image URL...' : 'Validating and saving image...');
    
    try {
      if (!isRemoving) {
        const isValid = await new Promise((resolve) => {
          const img = new Image();
          img.onload = () => resolve(true);
          img.onerror = () => resolve(false);
          img.src = tempUrl;
        });

        if (!isValid) {
          toast.error('Invalid image URL or image could not be loaded', { id: toastId });
          setUploading(false);
          return;
        }
      }

      const docRef = doc(db, collectionName, documentName);
      const val = isRemoving ? deleteField() : tempUrl;

      if (objectKey) {
        await setDoc(docRef, { [objectKey]: { [imageId]: val } }, { merge: true });
      } else {
        await setDoc(docRef, { [imageId]: val }, { merge: true });
      }
      
      toast.success(isRemoving ? 'Image URL removed successfully.' : 'Image updated successfully!', { id: toastId });
      setIsEditing(false);
    } catch (error) {
      console.error(error);
      toast.error('Failed to update image', { id: toastId });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={`relative group ${wrapperClassName || ''}`}>
      <img 
        src={image} 
        alt={alt} 
        className={`w-full h-full object-cover transition-opacity duration-300 ${uploading ? 'opacity-50' : 'opacity-100'} ${imageClassName || ''}`} 
        onError={(e) => {
          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop';
        }}
      />
      
      {isAdmin && !isEditing && (
        <button 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setTempUrl(image || defaultImage);
            setIsEditing(true);
          }}
          className="absolute top-4 right-4 bg-black/70 hover:bg-black text-white p-2 sm:px-4 sm:py-2.5 flex items-center gap-2 rounded-lg cursor-pointer z-40 backdrop-blur-md transition-all duration-300 shadow-xl hover:scale-105 opacity-80 hover:opacity-100 border border-white/20"
        >
          {uploading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <ImageIcon className="w-5 h-5" />
          )}
          <span className="hidden sm:inline text-sm font-bold w-max pointer-events-none">
             {uploading ? 'Saving...' : 'Edit Image'}
          </span>
        </button>
      )}

      {isAdmin && isEditing && (
        <div 
          className="fixed inset-0 bg-black/80 z-[9999] flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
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
                onClick={() => setIsEditing(false)}
                className="text-gray-400 hover:text-gray-900 transition-colors"
              >
                ✕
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
                onClick={() => {
                  setTempUrl('');
                }}
                className="px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                Remove URL
              </button>
              <div className="flex gap-3">
                <button 
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 text-sm font-bold text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleUrlSave}
                  disabled={uploading}
                  className="px-5 py-2 text-sm font-bold bg-yellow-500 hover:bg-yellow-400 text-black rounded-lg transition-colors shadow-sm disabled:opacity-50"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
