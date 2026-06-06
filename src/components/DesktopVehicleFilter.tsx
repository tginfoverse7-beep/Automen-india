import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronRight, Search, Car } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const brands = ['Maruti Suzuki', 'Hyundai', 'Tata', 'Honda', 'Kia', 'Mahindra', 'Renault', 'Ford', 'Toyota', 'Nissan', 'Volkswagen', 'Skoda', 'MG Motors', 'Mercedes-Benz', 'Datsun', 'BMW', 'Audi', 'Jeep', 'Lexus', 'BYD', 'Chevrolet', 'Citroen', 'Fiat', 'Force Motors', 'Isuzu', 'Jaguar', 'Land Rover', 'Mini', 'Mitsubishi', 'Porsche', 'Volvo', 'Other'];
const years = Array.from({ length: 17 }, (_, i) => (2026 - i).toString());

const carData: Record<string, string[]> = {
  'Maruti Suzuki': ['Swift', 'Baleno', 'Brezza', 'Dzire', 'Ertiga', 'Wagon R', 'Alto K10', 'Fronx', 'Grand Vitara', 'Jimny'],
  'Hyundai': ['Creta', 'Venue', 'i20', 'Grand i10 Nios', 'Verna', 'Tucson', 'Alcazar', 'Exter'],
  'Tata': ['Nexon', 'Punch', 'Harrier', 'Safari', 'Tiago', 'Altroz', 'Tigor'],
  'Mahindra': ['Scorpio-N', 'XUV700', 'Thar', 'Bolero', 'XUV300', 'Scorpio Classic'],
  'Honda': ['City', 'Amaze', 'Elevate'],
  'Toyota': ['Fortuner', 'Innova Crysta', 'Innova Hycross', 'Glanza', 'Urban Cruiser Hyryder'],
  'Kia': ['Seltos', 'Sonet', 'Carens'],
  'Mercedes-Benz': ['C-Class', 'E-Class', 'GLC', 'GLE', 'S-Class', 'GLA', 'A-Class'],
  'BMW': ['3 Series', '5 Series', 'X1', 'X3', 'X5', '7 Series', 'X7'],
  'Audi': ['A4', 'A6', 'Q3', 'Q5', 'Q7', 'Q8', 'A8 L'],
  'Volvo': ['XC40', 'XC60', 'XC90', 'S60', 'S90'],
  'Porsche': ['Macan', 'Cayenne', 'Panamera', '911', 'Taycan']
};

const fuelTypes = ['Petrol', 'Diesel', 'CNG', 'Electric', 'Hybrid'];
const transmissions = ['Manual', 'Automatic'];

export default function DesktopVehicleFilter() {
  const { vehicle, setVehicle } = useStore();
  const [openSection, setOpenSection] = useState<string | null>(vehicle ? null : 'brand');
  const [expandedBrand, setExpandedBrand] = useState<string | null>(null);
  const [brandSearchQuery, setBrandSearchQuery] = useState('');

  const handleSelect = (key: string, value: string) => {
    const newVehicle = {
      brand: vehicle?.brand || '',
      model: vehicle?.model || '',
      year: vehicle?.year || '',
      fuel: vehicle?.fuel || '',
      transmission: vehicle?.transmission || '',
      [key]: value
    };
    
    if (key === 'model') {
      newVehicle.brand = expandedBrand || newVehicle.brand;
      setOpenSection('year');
    } else if (key === 'year') {
      setOpenSection('fuel');
    } else if (key === 'fuel') {
      setOpenSection('transmission');
    } else if (key === 'transmission') {
      setOpenSection(null);
    }

    setVehicle(newVehicle);
  };

  const clearSelection = () => {
    setVehicle(null);
    setOpenSection('brand');
    setExpandedBrand(null);
  };

  return (
    <div className="hidden md:block bg-white rounded-2xl shadow-md shadow-gray-200/50 border border-gray-200 overflow-hidden mb-6">
      <div className="p-5 border-b border-gray-100 bg-gray-50 flex justify-between items-start">
        <div>
          <h3 className="font-bold text-gray-900 flex items-center mb-1">
            <Car className="w-5 h-5 mr-2 text-yellow-500" /> Your Vehicle
          </h3>
          {vehicle && vehicle.brand ? (
            <p className="text-sm text-gray-900 font-bold overflow-hidden text-ellipsis line-clamp-1">
              {vehicle.brand} {vehicle.model} {vehicle.year && `| ${vehicle.year}`}
            </p>
          ) : (
            <p className="text-sm text-gray-500 font-medium">Select your car details</p>
          )}
        </div>
        {vehicle && (
          <button onClick={clearSelection} className="text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors uppercase tracking-wider bg-white border border-gray-200 px-2 py-1 rounded">
            Edit
          </button>
        )}
      </div>

      <div className="divide-y divide-gray-100 max-h-[calc(100vh-250px)] overflow-y-auto no-scrollbar">
        {/* Brand + Model */}
        <div>
          <button 
            onClick={() => setOpenSection(openSection === 'brand' ? null : 'brand')}
            className={`w-full p-4 flex items-center justify-between font-bold text-sm transition-colors ${openSection === 'brand' ? 'bg-white text-gray-900' : 'bg-gray-50/50 text-gray-600 hover:bg-gray-100'}`}
          >
            <span>Brand + Model</span>
            <div className="flex items-center">
              {vehicle?.brand && vehicle?.model && openSection !== 'brand' && (
                <span className="text-xs font-semibold text-gray-400 mr-3 truncate max-w-[120px]">{vehicle.brand} {vehicle.model}</span>
              )}
              <ChevronDown className={`w-4 h-4 transition-transform ${openSection === 'brand' ? 'rotate-180 text-yellow-500' : ''}`} />
            </div>
          </button>
          
          <AnimatePresence>
            {openSection === 'brand' && (
              <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                <div className="p-4 bg-white">
                  <div className="relative mb-3">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input 
                      type="text" placeholder="Search brand..." value={brandSearchQuery} onChange={e => setBrandSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-yellow-500 outline-none transition-shadow"
                    />
                  </div>
                  <div className="space-y-1 max-h-72 overflow-y-auto pr-1 no-scrollbar">
                    {brands.filter(b => b.toLowerCase().includes(brandSearchQuery.toLowerCase())).map(brand => (
                      <div key={brand} className="border border-gray-100 rounded-lg overflow-hidden shrink-0">
                        <button 
                          onClick={() => setExpandedBrand(expandedBrand === brand ? null : brand)}
                          className={`w-full p-3.5 flex justify-between items-center text-sm font-semibold transition-colors ${expandedBrand === brand || vehicle?.brand === brand ? 'bg-yellow-50 text-gray-900 border-l-4 border-yellow-500' : 'hover:bg-gray-50 border-l-4 border-transparent'}`}
                        >
                          {brand}
                          <ChevronRight className={`w-4 h-4 transition-transform ${(expandedBrand === brand) ? 'rotate-90 text-gray-900' : 'text-gray-400'}`} />
                        </button>
                        {expandedBrand === brand && (
                          <div className="bg-gray-50 p-2 grid grid-cols-2 gap-2 border-t border-gray-100">
                            {(carData[brand] || ['Other']).map(model => (
                              <button 
                                key={model} onClick={() => handleSelect('model', model)}
                                className={`p-2.5 text-xs text-left rounded-md border font-medium transition-colors ${vehicle?.brand === brand && vehicle?.model === model ? 'bg-gray-900 text-yellow-500 border-gray-900 shadow-sm' : 'bg-white border-gray-200 text-gray-700 hover:border-gray-400'}`}
                              >
                                {model}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Year */}
        <div>
          <button 
            onClick={() => setOpenSection(openSection === 'year' ? null : 'year')}
            className={`w-full p-4 flex items-center justify-between font-bold text-sm transition-colors ${openSection === 'year' ? 'bg-white text-gray-900' : 'bg-gray-50/50 text-gray-600 hover:bg-gray-100'}`}
          >
            <span>Mfg. Year</span>
            <div className="flex items-center">
              {vehicle?.year && openSection !== 'year' && (
                 <span className="text-xs font-semibold text-gray-400 mr-3">{vehicle.year}</span>
              )}
              <ChevronDown className={`w-4 h-4 transition-transform ${openSection === 'year' ? 'rotate-180 text-yellow-500' : ''}`} />
            </div>
          </button>
          <AnimatePresence>
            {openSection === 'year' && (
              <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                <div className="p-4 grid grid-cols-3 gap-2 bg-white">
                  {years.map(y => (
                    <button 
                      key={y} onClick={() => handleSelect('year', y)}
                      className={`py-2.5 px-1 text-xs rounded-md border font-bold transition-colors ${vehicle?.year === y ? 'bg-gray-900 text-yellow-500 border-gray-900 shadow-sm' : 'bg-white border-gray-200 text-gray-600 hover:border-gray-400 hover:bg-gray-50'}`}
                    >
                      {y}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Fuel */}
        <div>
          <button 
            onClick={() => setOpenSection(openSection === 'fuel' ? null : 'fuel')}
            className={`w-full p-4 flex items-center justify-between font-bold text-sm transition-colors ${openSection === 'fuel' ? 'bg-white text-gray-900' : 'bg-gray-50/50 text-gray-600 hover:bg-gray-100'}`}
          >
            <span>Fuel Type</span>
            <div className="flex items-center">
              {vehicle?.fuel && openSection !== 'fuel' && (
                 <span className="text-xs font-semibold text-gray-400 mr-3">{vehicle.fuel}</span>
              )}
              <ChevronDown className={`w-4 h-4 transition-transform ${openSection === 'fuel' ? 'rotate-180 text-yellow-500' : ''}`} />
            </div>
          </button>
          <AnimatePresence>
            {openSection === 'fuel' && (
              <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                <div className="p-4 space-y-2 bg-white">
                  {fuelTypes.map(f => (
                    <button 
                      key={f} onClick={() => handleSelect('fuel', f)}
                      className={`w-full p-3 text-sm text-left rounded-lg border font-bold transition-colors ${vehicle?.fuel === f ? 'bg-gray-900 text-yellow-500 border-gray-900 shadow-sm' : 'bg-white border-gray-200 text-gray-700 hover:border-gray-400 hover:bg-gray-50'}`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Transmission */}
        <div>
          <button 
            onClick={() => setOpenSection(openSection === 'transmission' ? null : 'transmission')}
            className={`w-full p-4 flex items-center justify-between font-bold text-sm transition-colors ${openSection === 'transmission' ? 'bg-white text-gray-900' : 'bg-gray-50/50 text-gray-600 hover:bg-gray-100'}`}
          >
            <span>Transmission</span>
            <div className="flex items-center">
              {vehicle?.transmission && openSection !== 'transmission' && (
                 <span className="text-xs font-semibold text-gray-400 mr-3">{vehicle.transmission}</span>
              )}
              <ChevronDown className={`w-4 h-4 transition-transform ${openSection === 'transmission' ? 'rotate-180 text-yellow-500' : ''}`} />
            </div>
          </button>
          <AnimatePresence>
            {openSection === 'transmission' && (
              <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                <div className="p-4 gap-2 flex bg-white">
                  {transmissions.map(t => (
                    <button 
                      key={t} onClick={() => handleSelect('transmission', t)}
                      className={`flex-1 p-3 text-sm rounded-lg border font-bold transition-colors ${vehicle?.transmission === t ? 'bg-gray-900 text-yellow-500 border-gray-900 shadow-sm' : 'bg-white border-gray-200 text-gray-700 hover:border-gray-400 hover:bg-gray-50'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
