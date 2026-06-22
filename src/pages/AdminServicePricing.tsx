import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { brands, carData } from '../lib/carData';
import { dbServices } from '../lib/services';
import toast from 'react-hot-toast';
import { Save, Search, Car, ChevronDown, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminServicePricing() {
  const [selectedBrand, setSelectedBrand] = useState<string>('');
  const [selectedModel, setSelectedModel] = useState<string>('');
  const [brandSearchQuery, setBrandSearchQuery] = useState('');
  const [modelSearchQuery, setModelSearchQuery] = useState('');
  
  const [prices, setPrices] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (selectedBrand && selectedModel) {
      fetchPricing();
    } else {
      setPrices({});
    }
  }, [selectedBrand, selectedModel]);

  const fetchPricing = async () => {
    setLoading(true);
    try {
      const docId = `${selectedBrand}_${selectedModel}`.replace(/\s+/g, '_');
      const docRef = doc(db, 'servicePrices', docId);
      const docSnap = await getDoc(docRef);

      const initialPrices: Record<string, number> = {};
      dbServices.forEach((svc) => {
        initialPrices[svc.id] = svc.price;
      });

      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.prices) {
          Object.keys(data.prices).forEach(key => {
            initialPrices[key] = data.prices[key];
          });
        }
      }
      setPrices(initialPrices);
    } catch (error) {
      console.error('Error fetching prices:', error);
      toast.error('Failed to load prices');
    } finally {
      setLoading(false);
    }
  };

  const handlePriceChange = (serviceId: string, newPrice: string) => {
    const parsed = parseInt(newPrice);
    setPrices(prev => ({
      ...prev,
      [serviceId]: isNaN(parsed) ? 0 : parsed
    }));
  };

  const handleSave = async () => {
    if (!selectedBrand || !selectedModel) {
      toast.error('Please select brand and model');
      return;
    }

    setSaving(true);
    try {
      const docId = `${selectedBrand}_${selectedModel}`.replace(/\s+/g, '_');
      const docRef = doc(db, 'servicePrices', docId);
      
      await setDoc(docRef, {
        brand: selectedBrand,
        model: selectedModel,
        prices,
        updatedAt: serverTimestamp()
      });
      
      toast.success(`Prices saved for ${selectedBrand} ${selectedModel}`);
    } catch (error) {
      console.error('Error saving prices:', error);
      toast.error('Failed to save prices');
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
                <Car className="w-6 h-6 mr-3 text-yellow-500" />
                Dynamic Service Pricing
              </h1>
              <p className="text-sm text-gray-500 font-medium mt-1">Manage service prices per vehicle brand and model</p>
            </div>
            
            <button
              onClick={handleSave}
              disabled={!selectedBrand || !selectedModel || saving}
              className="w-full md:w-auto flex items-center justify-center px-6 py-3 bg-yellow-500 text-black hover:bg-yellow-400 disabled:bg-gray-200 disabled:text-gray-400 rounded-lg font-bold transition-all shadow-sm"
            >
              <Save className="w-5 h-5 mr-2" />
              {saving ? 'Saving...' : 'Save Prices'}
            </button>
          </div>

          <div className="p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 bg-gray-50 p-6 rounded-xl border border-gray-100">
              
              <div className="flex flex-col h-[350px]">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-bold text-gray-700">Select Brand</label>
                  <div className="relative w-40">
                    <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="Search..." 
                      className="w-full pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-yellow-500 font-medium"
                      value={brandSearchQuery}
                      onChange={(e) => setBrandSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
                <div className="bg-white border text-gray-900 border-gray-200 rounded-lg overflow-y-auto flex-1 shadow-inner relative custom-scrollbar">
                  <div className="p-2 space-y-1 absolute inset-0 h-max">
                    {brands.filter(b => b.toLowerCase().includes(brandSearchQuery.toLowerCase())).map(b => (
                      <button
                        key={b}
                        onClick={() => {
                          setSelectedBrand(b);
                          setSelectedModel('');
                        }}
                        className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${selectedBrand === b ? 'bg-yellow-100 text-yellow-800' : 'hover:bg-gray-50 text-gray-700'}`}
                      >
                        {b}
                      </button>
                    ))}
                    {brands.filter(b => b.toLowerCase().includes(brandSearchQuery.toLowerCase())).length === 0 && (
                      <div className="text-center py-4 text-sm text-gray-500">No brands found</div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-col h-[350px]">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-bold text-gray-700">Select Model</label>
                  <div className="relative w-40">
                    <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="Search..." 
                      disabled={!selectedBrand}
                      className="w-full pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-yellow-500 font-medium disabled:opacity-50"
                      value={modelSearchQuery}
                      onChange={(e) => setModelSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
                <div className="bg-white border text-gray-900 border-gray-200 rounded-lg overflow-y-auto flex-1 shadow-inner relative custom-scrollbar">
                  {!selectedBrand ? (
                    <div className="absolute inset-0 flex items-center justify-center text-sm text-gray-400 font-medium p-6 text-center">
                      Select a brand first to view models
                    </div>
                  ) : (
                    <div className="p-2 space-y-1 absolute inset-0 h-max">
                      {(carData[selectedBrand] || ['Other']).filter(m => m.toLowerCase().includes(modelSearchQuery.toLowerCase())).map(m => (
                        <button
                          key={m}
                          onClick={() => setSelectedModel(m)}
                          className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${selectedModel === m ? 'bg-yellow-100 text-yellow-800' : 'hover:bg-gray-50 text-gray-700'}`}
                        >
                          {m}
                        </button>
                      ))}
                      {(carData[selectedBrand] || ['Other']).filter(m => m.toLowerCase().includes(modelSearchQuery.toLowerCase())).length === 0 && (
                        <div className="text-center py-4 text-sm text-gray-500">No models found</div>
                      )}
                    </div>
                  )}
                </div>
              </div>

            </div>

            {!selectedBrand || !selectedModel ? (
              <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-200">
                <Car className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-gray-900">Select a Vehicle</h3>
                <p className="text-gray-500 text-sm max-w-sm mx-auto mt-2">Choose a brand and model above to view and manage its specific pricing.</p>
              </div>
            ) : loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-yellow-500 mx-auto"></div>
                <p className="mt-4 text-gray-500 font-medium tracking-wide">Loading Prices...</p>
              </div>
            ) : (
              <div className="space-y-6">
                {Array.from(new Set(dbServices.map(s => s.category))).map(category => (
                  <div key={category} className="bg-white border text-gray-900 border-gray-200 rounded-xl overflow-hidden">
                    <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                      <h3 className="font-bold text-lg">{category}</h3>
                    </div>
                    <div className="divide-y divide-gray-100">
                      {dbServices.filter(s => s.category === category).map(service => (
                        <div key={service.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 gap-4 hover:bg-gray-50/50 transition-colors">
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-900 mb-1">{service.name}</h4>
                            <p className="text-sm text-gray-500">{service.desc}</p>
                          </div>
                          <div className="w-full sm:w-48 relative">
                            <div className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-gray-500">₹</div>
                            <input
                              type="number"
                              min="0"
                              value={prices[service.id] || ''}
                              onChange={(e) => handlePriceChange(service.id, e.target.value)}
                              className="w-full pl-8 pr-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 font-black focus:outline-none focus:ring-2 focus:ring-yellow-500 text-right transition-shadow"
                            />
                          </div>
                        </div>
                      ))}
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
