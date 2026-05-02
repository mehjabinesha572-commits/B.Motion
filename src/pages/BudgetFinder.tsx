import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import { cars, formatCurrency, Car } from '../data';

export default function BudgetFinder() {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const initialAmount = queryParams.get('amount') || '';

  const [budget, setBudget] = useState(initialAmount);
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<{ exact: Car[], near: Car[] } | null>(null);

  useEffect(() => {
    if (initialAmount) {
      handleSearch(new Event('submit') as any);
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!budget) return;

    setIsSearching(true);
    setResults(null);

    // Simulate AI processing time
    setTimeout(() => {
      const budgetNum = Number(budget);
      
      // Exact matches (<= budget)
      const exactMatches = cars
        .filter(c => c.price <= budgetNum)
        .sort((a, b) => b.price - a.price)
        .slice(0, 3); // Get top 3 closest to budget but below it

      // Near matches (slightly above budget up to +20%)
      const nearMatches = cars
        .filter(c => c.price > budgetNum && c.price <= budgetNum * 1.2)
        .sort((a, b) => a.price - b.price)
        .slice(0, 2);

      setResults({ exact: exactMatches, near: nearMatches });
      setIsSearching(false);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 bg-bmotion-red/10 text-bmotion-red px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-bmotion-red/20">
          <Sparkles className="w-4 h-4" />
          AI-Powered Insights
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Smart Budget <span className="text-bmotion-red">Match</span></h1>
        <p className="text-xl text-gray-400">
          Tell us your budget, and our intelligent system will find the perfect vehicles that maximize your value.
        </p>
      </div>

      <div className="max-w-2xl mx-auto mb-16">
        <form onSubmit={handleSearch} className="relative">
          <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-gray-400 font-bold">
            BDT
          </div>
          <input
            type="number"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="Enter your budget (e.g., 5000000)"
            className="w-full bg-bmotion-gray border-2 border-white/10 rounded-2xl py-6 pl-20 pr-40 text-2xl font-bold focus:outline-none focus:border-bmotion-red transition-colors placeholder:text-gray-600 placeholder:font-normal"
            required
            min="100000"
          />
          <button
            type="submit"
            disabled={isSearching || !budget}
            className="absolute inset-y-2 right-2 bg-bmotion-red hover:bg-red-700 disabled:bg-red-900 text-white font-bold px-8 rounded-xl transition-colors flex items-center gap-2 disabled:cursor-not-allowed"
          >
            {isSearching ? <Loader2 className="w-5 h-5 animate-spin" /> : "Find My Car"}
          </button>
        </form>
      </div>

      <AnimatePresence mode="wait">
        {results && !isSearching && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-12"
          >
            {results.exact.length > 0 ? (
              <div>
                <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-green-500"></span>
                  Best Matches Within Budget
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.exact.map((car, i) => (
                    <CarCard key={car.id} car={car} delay={i * 0.1} navigate={navigate} />
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-bmotion-gray border border-white/5 p-8 rounded-2xl text-center">
                <p className="text-xl text-gray-400">No cars found strictly within this budget.</p>
              </div>
            )}

            {results.near.length > 0 && (
              <div>
                <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-3 mt-12">
                  <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                  Slightly Above Budget (Great Value)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-80 hover:opacity-100 transition-opacity">
                  {results.near.map((car, i) => (
                    <CarCard key={car.id} car={car} delay={i * 0.1} navigate={navigate} />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CarCard({ car, delay, navigate }: { car: Car, delay: number, navigate: any, key?: React.Key }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      onClick={() => navigate(`/cars/${car.id}`)}
      className="bg-bmotion-gray rounded-2xl overflow-hidden border border-white/5 hover:border-bmotion-red/50 transition-colors group cursor-pointer flex flex-col"
    >
      <div className="aspect-[16/9] overflow-hidden relative">
        <img 
          src={car.image} 
          alt={car.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h4 className="font-display font-bold text-lg mb-2 group-hover:text-bmotion-red transition-colors">{car.name}</h4>
        <div className="text-gray-400 text-sm mb-4">{car.brand} • {car.fuel}</div>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-bold">{formatCurrency(car.price)}</span>
          <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-bmotion-red group-hover:translate-x-1 transition-all" />
        </div>
      </div>
    </motion.div>
  );
}
