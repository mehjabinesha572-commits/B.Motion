import { useState, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Filter, SlidersHorizontal } from 'lucide-react';
import { cars, formatCurrency } from '../data';

export default function Cars() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialBrand = queryParams.get('brand') || 'All';

  const [priceRange, setPriceRange] = useState<number>(10000000);
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand);
  const [selectedFuel, setSelectedFuel] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'low' | 'high'>('low');

  const brands = ['All', ...Array.from(new Set(cars.map(c => c.brand)))];
  const fuels = ['All', ...Array.from(new Set(cars.map(c => c.fuel)))];

  const filteredCars = useMemo(() => {
    let result = cars.filter(car => car.price <= priceRange);
    
    if (selectedBrand !== 'All') {
      result = result.filter(car => car.brand === selectedBrand);
    }
    
    if (selectedFuel !== 'All') {
      result = result.filter(car => car.fuel === selectedFuel);
    }

    return result.sort((a, b) => 
      sortBy === 'low' ? a.price - b.price : b.price - a.price
    );
  }, [priceRange, selectedBrand, selectedFuel, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Our <span className="text-bmotion-red">Inventory</span></h1>
        <p className="text-gray-400 max-w-2xl">Browse our extensive collection of premium vehicles tailored to your needs.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="w-full lg:w-1/4">
          <div className="bg-bmotion-gray rounded-2xl p-6 border border-white/5 sticky top-24">
            <div className="flex items-center gap-2 mb-6 pb-6 border-b border-white/10">
              <Filter className="w-5 h-5 text-bmotion-red" />
              <h2 className="text-xl font-display font-bold">Filters</h2>
            </div>

            <div className="space-y-6">
              {/* Price Range */}
              <div>
                <label className="block text-sm font-medium mb-3 flex justify-between">
                  <span>Max Price</span>
                  <span className="text-bmotion-red">{formatCurrency(priceRange)}</span>
                </label>
                <input 
                  type="range" 
                  min="1000000" 
                  max="15000000" 
                  step="100000"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-bmotion-red"
                />
              </div>

              {/* Brand */}
              <div>
                <label className="block text-sm font-medium mb-3">Brand</label>
                <div className="space-y-2">
                  {brands.map(brand => (
                    <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="radio" 
                        name="brand" 
                        value={brand}
                        checked={selectedBrand === brand}
                        onChange={(e) => setSelectedBrand(e.target.value)}
                        className="accent-bmotion-red w-4 h-4"
                      />
                      <span className="text-gray-400 group-hover:text-white transition-colors">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Fuel Type */}
              <div>
                <label className="block text-sm font-medium mb-3">Fuel Type</label>
                <div className="space-y-2">
                  {fuels.map(fuel => (
                    <label key={fuel} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="radio" 
                        name="fuel" 
                        value={fuel}
                        checked={selectedFuel === fuel}
                        onChange={(e) => setSelectedFuel(e.target.value)}
                        className="accent-bmotion-red w-4 h-4"
                      />
                      <span className="text-gray-400 group-hover:text-white transition-colors">{fuel}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cars Grid */}
        <div className="w-full lg:w-3/4">
          <div className="flex justify-between items-center mb-6 bg-bmotion-gray p-4 rounded-xl border border-white/5">
            <span className="text-gray-400">Showing <strong className="text-white">{filteredCars.length}</strong> vehicles</span>
            <div className="flex items-center gap-3">
              <SlidersHorizontal className="w-4 h-4 text-gray-400" />
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'low' | 'high')}
                className="bg-transparent border-none text-white focus:outline-none focus:ring-0 cursor-pointer"
              >
                <option value="low" className="bg-bmotion-dark">Price: Low to High</option>
                <option value="high" className="bg-bmotion-dark">Price: High to Low</option>
              </select>
            </div>
          </div>

          {filteredCars.length === 0 ? (
            <div className="bg-bmotion-gray rounded-2xl p-12 text-center border border-white/5">
              <p className="text-xl text-gray-400">No cars found matching your criteria.</p>
              <button 
                onClick={() => {
                  setPriceRange(10000000);
                  setSelectedBrand('All');
                  setSelectedFuel('All');
                }}
                className="mt-4 text-bmotion-red hover:text-white transition-colors underline"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCars.map((car, index) => (
                <motion.div 
                  key={car.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-bmotion-gray rounded-2xl overflow-hidden border border-white/5 hover:border-bmotion-red/50 transition-colors group cursor-pointer flex flex-col"
                  onClick={() => navigate(`/cars/${car.id}`)}
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img 
                      src={car.image} 
                      alt={car.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-white/10">
                      {car.brand}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-display font-bold mb-2 group-hover:text-bmotion-red transition-colors">{car.name}</h3>
                    <div className="grid grid-cols-2 gap-y-2 text-sm text-gray-400 mb-6 flex-1">
                      <div>Year: <span className="text-white">{car.specs.year}</span></div>
                      <div>Fuel: <span className="text-white">{car.fuel}</span></div>
                      <div>Mileage: <span className="text-white">{car.specs.mileage}</span></div>
                      <div>Trans: <span className="text-white">{car.specs.transmission}</span></div>
                    </div>
                    <div className="flex items-center justify-between pt-6 border-t border-white/10 mt-auto">
                      <span className="text-2xl font-bold text-white">{formatCurrency(car.price)}</span>
                      <span className="text-bmotion-red font-semibold text-sm uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                        Details &rarr;
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
