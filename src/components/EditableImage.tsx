import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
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
          let width = img.width;
          let height = img.height;
          
          // Allow larger heights for Hero images, max size 1600
          const MAX_SIZE = 1600;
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
          
          resolve(canvas.toDataURL('image/jpeg', 0.6)); // Balance quality and size
        };
        
        img.onerror = () => {
          console.warn("Could not compress image, using original file instead");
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

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    
    const file = e.target.files[0];
    if (!file.type.match(/^image\/(jpeg|png|webp|jpg)$/)) {
      toast.error('Invalid file type');
      return;
    }
    
    if (file.size > 10 * 1024 * 1024) {
      toast.error('Image is too large. Max 10MB.');
      return;
    }

    setUploading(true);
    const toastId = toast.loading('Uploading image...');
    
    try {
      const base64Image = await compressImage(file);
      
      const docRef = doc(db, collectionName, documentName);
      if (objectKey) {
        await setDoc(docRef, { [objectKey]: { [imageId]: base64Image } }, { merge: true });
      } else {
        await setDoc(docRef, { [imageId]: base64Image }, { merge: true });
      }
      
      toast.success('Image updated successfully!', { id: toastId });
    } catch (error) {
      console.error(error);
      toast.error('Failed to update image', { id: toastId });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={`relative group ${wrapperClassName || ''}`}>
      <img src={image} alt={alt} className={`w-full h-full object-cover transition-opacity duration-300 ${uploading ? 'opacity-50' : 'opacity-100'} ${imageClassName || ''}`} />
      
      {isAdmin && (
        <label className="absolute top-4 right-4 bg-black/70 hover:bg-black text-white p-2 sm:px-4 sm:py-2.5 flex items-center gap-2 rounded-lg cursor-pointer z-50 backdrop-blur-md transition-all duration-300 shadow-xl hover:scale-105 opacity-80 hover:opacity-100 border border-white/20">
          {uploading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <ImageIcon className="w-5 h-5" />
          )}
          <span className="hidden sm:inline text-sm font-bold w-max pointer-events-none">
             {uploading ? 'Uploading...' : 'Edit Image'}
          </span>
          <input 
            type="file" 
            className="hidden" 
            accept="image/jpeg, image/png, image/webp" 
            onChange={handleUpload}
            disabled={uploading}
          />
        </label>
      )}
    </div>
  );
}
