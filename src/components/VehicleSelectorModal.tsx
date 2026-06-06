import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronRight, ArrowRight } from 'lucide-react';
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

interface VehicleSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (vehicle: { brand: string; model: string; year: string; fuel: string; transmission: string }) => void;
  initialVehicle?: { brand: string; model: string; year: string; fuel: string; transmission: string };
  requireYear?: boolean;
}

export default function VehicleSelectorModal({ 
  isOpen, 
  onClose, 
  onApply,
  initialVehicle,
  requireYear = false
}: VehicleSelectorModalProps) {
  const [activeTab, setActiveTab] = useState<'Brand + Model' | 'Year' | 'Fuel Type' | 'Transmission'>('Brand + Model');
  
  const [tempBrand, setTempBrand] = useState(initialVehicle?.brand || '');
  const [tempModel, setTempModel] = useState(initialVehicle?.model || '');
  const [tempYear, setTempYear] = useState(initialVehicle?.year || '');
  const [tempFuel, setTempFuel] = useState(initialVehicle?.fuel || '');
  const [tempTransmission, setTempTransmission] = useState(initialVehicle?.transmission || '');

  const [expandedBrand, setExpandedBrand] = useState<string | null>(initialVehicle?.brand || null);
  const [brandSearchQuery, setBrandSearchQuery] = useState('');

  const clearSelection = () => {
    setTempBrand('');
    setTempModel('');
    setTempYear('');
    setTempFuel('');
    setTempTransmission('');
    setExpandedBrand(null);
    setActiveTab('Brand + Model');
  };

  const handleApply = () => {
    onApply({
      brand: tempBrand,
      model: tempModel,
      year: tempYear,
      fuel: tempFuel,
      transmission: tempTransmission
    });
  };

  const isFormValid = tempBrand && tempModel && (requireYear ? tempYear : true) && tempFuel && tempTransmission;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-[70] w-full md:w-[600px] bg-white shadow-2xl flex flex-col"
          >
            {/* Top Header */}
            <div className="flex justify-between items-center p-4 border-b border-gray-100 bg-white">
              <button
                onClick={onClose}
                className="flex items-center text-gray-900 font-bold"
              >
                <ArrowRight className="w-5 h-5 mr-3 rotate-180" /> Back
              </button>
              <h3 className="text-lg font-bold text-gray-900">
                Select Your Vehicle
              </h3>
              <button
                onClick={clearSelection}
                className="text-xs font-bold text-gray-500 hover:text-gray-900"
              >
                CLEAR ALL
              </button>
            </div>

            {/* Main Split Content */}
            <div className="flex flex-1 overflow-hidden">
              {/* Left Navigation Panel */}
              <div className="w-[120px] sm:w-[140px] bg-gray-50 border-r border-gray-100 flex flex-col h-full shrink-0">
                <button 
                  onClick={() => setActiveTab('Brand + Model')}
                  className={`p-4 text-left text-xs sm:text-sm font-bold transition-colors ${activeTab === 'Brand + Model' ? 'bg-white border-l-4 border-yellow-500 text-gray-900' : 'text-gray-500 hover:bg-gray-100'}`}
                >
                  Brand + Model
                </button>
                {requireYear && (
                  <button 
                    onClick={() => setActiveTab('Year')}
                    className={`p-4 text-left text-xs sm:text-sm font-bold transition-colors ${activeTab === 'Year' ? 'bg-white border-l-4 border-yellow-500 text-gray-900' : 'text-gray-500 hover:bg-gray-100'}`}
                  >
                    Year
                  </button>
                )}
                <button 
                  onClick={() => setActiveTab('Fuel Type')}
                  className={`p-4 text-left text-xs sm:text-sm font-bold transition-colors ${activeTab === 'Fuel Type' ? 'bg-white border-l-4 border-yellow-500 text-gray-900' : 'text-gray-500 hover:bg-gray-100'}`}
                >
                  Fuel Type
                </button>
                <button 
                  onClick={() => setActiveTab('Transmission')}
                  className={`p-4 text-left text-xs sm:text-sm font-bold transition-colors ${activeTab === 'Transmission' ? 'bg-white border-l-4 border-yellow-500 text-gray-900' : 'text-gray-500 hover:bg-gray-100'}`}
                >
                  Transmission
                </button>
              </div>

              {/* Right Content Area */}
              <div className="flex-1 bg-white overflow-y-auto no-scrollbar pb-24">
                {activeTab === 'Brand + Model' && (
                  <div>
                    {/* Search Bar */}
                    <div className="sticky top-0 bg-white p-4 z-10 border-b border-gray-50">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input 
                          type="text"
                          placeholder="Find a brand..."
                          value={brandSearchQuery}
                          onChange={(e) => setBrandSearchQuery(e.target.value)}
                          className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
                        />
                      </div>
                    </div>

                    {/* Brand List */}
                    <div className="p-4">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Popular Brands</p>
                      <div className="space-y-2">
                        {brands.filter(b => b.toLowerCase().includes(brandSearchQuery.toLowerCase())).map(brand => (
                          <div key={brand} className="border border-gray-100 rounded-lg overflow-hidden">
                            <motion.button 
                              whileTap={{ scale: 0.98 }}
                              onClick={() => setExpandedBrand(expandedBrand === brand ? null : brand)}
                              className={`w-full p-4 flex items-center justify-between text-left font-semibold transition-colors duration-200 ${tempBrand === brand ? 'bg-yellow-50 text-gray-900 border-l-4 border-yellow-500' : 'hover:bg-gray-50 text-gray-700 border-l-4 border-transparent'}`}
                            >
                              {brand}
                              <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${expandedBrand === brand ? 'rotate-90' : ''}`} />
                            </motion.button>
                            
                            <AnimatePresence>
                              {expandedBrand === brand && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="border-t border-gray-100 bg-gray-50 overflow-hidden"
                                >
                                  <div className="p-3 grid grid-cols-2 gap-2">
                                    {(carData[brand] || ['Other']).map(model => (
                                      <motion.button
                                        whileTap={{ scale: 0.95 }}
                                        key={model}
                                        onClick={() => {
                                          setTempBrand(brand);
                                          setTempModel(model);
                                          setActiveTab(requireYear ? 'Year' : 'Fuel Type');
                                        }}
                                        className={`py-2.5 px-3 text-sm text-left rounded-lg transition-all duration-200 ${tempBrand === brand && tempModel === model ? 'bg-black text-yellow-400 font-bold shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-400 hover:bg-gray-50'}`}
                                      >
                                        {model}
                                      </motion.button>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'Year' && requireYear && (
                  <div className="p-4">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Select Year</p>
                    <div className="grid grid-cols-3 gap-3">
                      {years.map(y => (
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          key={y}
                          onClick={() => {
                            setTempYear(y);
                            setActiveTab('Fuel Type');
                          }}
                          className={`py-3 px-3 text-center text-sm rounded-lg transition-all duration-200 ${tempYear === y ? 'bg-yellow-500 text-black font-bold shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-400 hover:bg-gray-50'}`}
                        >
                          {y}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'Fuel Type' && (
                  <div className="p-4">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Select Fuel Type</p>
                    <div className="space-y-3">
                      {fuelTypes.map(f => (
                        <motion.label whileTap={{ scale: 0.98 }} key={f} className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all duration-200 ${tempFuel === f ? 'border-yellow-500 bg-yellow-50 shadow-sm ring-1 ring-yellow-500' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'}`}>
                          <input 
                            type="radio" 
                            name="fuelType" 
                            value={f} 
                            checked={tempFuel === f} 
                            onChange={(e) => {
                              setTempFuel(e.target.value);
                              setActiveTab('Transmission');
                            }}
                            className="mr-4 w-4 h-4 text-yellow-500 focus:ring-yellow-500 border-gray-300"
                          />
                          <span className="font-semibold text-gray-900">{f}</span>
                        </motion.label>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'Transmission' && (
                  <div className="p-4">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Select Transmission</p>
                    <div className="space-y-3">
                      {transmissions.map(t => (
                        <motion.label whileTap={{ scale: 0.98 }} key={t} className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all duration-200 ${tempTransmission === t ? 'border-yellow-500 bg-yellow-50 shadow-sm ring-1 ring-yellow-500' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'}`}>
                          <input 
                            type="radio" 
                            name="transmission" 
                            value={t} 
                            checked={tempTransmission === t} 
                            onChange={(e) => setTempTransmission(e.target.value)}
                            className="mr-4 w-4 h-4 text-yellow-500 focus:ring-yellow-500 border-gray-300"
                          />
                          <span className="font-semibold text-gray-900">{t}</span>
                        </motion.label>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Bottom Sticky Button */}
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100 bg-white">
              <motion.button
                whileTap={isFormValid ? { scale: 0.95 } : {}}
                onClick={handleApply}
                disabled={!isFormValid}
                className="w-full py-4 px-6 bg-black disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white hover:bg-gray-900 rounded-xl font-bold transition-all shadow-lg flex flex-col items-center justify-center relative overflow-hidden group"
              >
                <span className="text-base mb-0.5">Apply Vehicle</span>
                {tempBrand && tempModel && (
                  <span className="text-xs text-gray-300 font-normal">
                    {tempBrand} {tempModel} {requireYear && tempYear ? `| ${tempYear}` : ''} {tempFuel ? `| ${tempFuel}` : ''} {tempTransmission ? `| ${tempTransmission}` : ''}
                  </span>
                )}
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
