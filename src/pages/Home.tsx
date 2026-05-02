import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, ChevronRight } from 'lucide-react';
import { cars, formatCurrency } from '../data';

export default function Home() {
  const navigate = useNavigate();
  const [budget, setBudget] = useState('');
  const [brand, setBrand] = useState('All');

  const featuredCars = cars.slice(0, 3);
  const brands = ['All', ...Array.from(new Set(cars.map(c => c.brand)))];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (budget) {
      navigate(`/budget?amount=${budget}`);
    } else if (brand !== 'All') {
      navigate(`/cars?brand=${brand}`);
    } else {
      navigate('/cars');
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=2000&q=80" 
            alt="Hero Car" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
              Find Your Dream <br/>
              <span className="text-bmotion-red">Drive Today.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl">
              Experience the perfect blend of luxury, performance, and budget with B.Motion Cars. Your next adventure starts here.
            </p>

            {/* Quick Search */}
            <form onSubmit={handleSearch} className="bg-bmotion-gray/90 backdrop-blur-md p-4 rounded-2xl flex flex-col md:flex-row gap-4 border border-white/10 max-w-4xl">
              <div className="flex-1">
                <label className="block text-xs text-gray-400 uppercase tracking-wider mb-1 ml-2">Budget (BDT)</label>
                <input 
                  type="number" 
                  placeholder="e.g. 5000000" 
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-bmotion-red"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                />
              </div>
              <div className="flex-1">
                <label className="block text-xs text-gray-400 uppercase tracking-wider mb-1 ml-2">Brand</label>
                <select 
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-bmotion-red appearance-none"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                >
                  {brands.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div className="flex items-end">
                <button 
                  type="submit"
                  className="w-full md:w-auto bg-bmotion-red hover:bg-red-700 text-white font-medium px-8 py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <Search className="w-5 h-5" />
                  Search
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="py-24 bg-bmotion-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Featured <span className="text-bmotion-red">Vehicles</span></h2>
              <p className="text-gray-400 max-w-2xl">Handpicked premium cars that combine excellent performance with incredible value.</p>
            </div>
            <button 
              onClick={() => navigate('/cars')}
              className="mt-6 md:mt-0 flex items-center gap-2 text-white hover:text-bmotion-red transition-colors font-medium group"
            >
              View All Inventory 
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map((car, index) => (
              <motion.div 
                key={car.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-bmotion-gray rounded-2xl overflow-hidden border border-white/5 hover:border-bmotion-red/50 transition-colors group cursor-pointer"
                onClick={() => navigate(`/cars/${car.id}`)}
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img 
                    src={car.image} 
                    alt={car.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-bmotion-red text-white text-xs font-bold px-3 py-1 rounded-full">
                    {car.brand}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-bold mb-2 group-hover:text-bmotion-red transition-colors">{car.name}</h3>
                  <p className="text-gray-400 mb-4 flex items-center gap-2">
                    <span>{car.specs.year}</span> • <span>{car.fuel}</span> • <span>{car.specs.transmission}</span>
                  </p>
                  <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/10">
                    <span className="text-2xl font-bold">{formatCurrency(car.price)}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
