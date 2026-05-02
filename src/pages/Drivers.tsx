import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { MapPin, Star, Clock, ShieldCheck, Search } from 'lucide-react';
import { drivers, formatCurrency } from '../data';
import { useToast } from '../components/ui/Toast';

export default function Drivers() {
  const [locationStr, setLocationStr] = useState('');
  const { showToast } = useToast();

  const filteredDrivers = useMemo(() => {
    if (!locationStr.trim()) return drivers;
    return drivers.filter(d => 
      d.location.toLowerCase().includes(locationStr.toLowerCase())
    );
  }, [locationStr]);

  const handleHire = (name: string) => {
    showToast(`Successfully requested to hire ${name}! They will contact you shortly.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Professional <span className="text-bmotion-red">Drivers</span></h1>
        <p className="text-xl text-gray-400">
          Need a reliable driver? Browse our vetted professionals available in your area.
        </p>
      </div>

      <div className="max-w-xl mx-auto mb-16 relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <MapPin className="text-gray-400 w-5 h-5" />
        </div>
        <input
          type="text"
          placeholder="Enter your city or area..."
          value={locationStr}
          onChange={(e) => setLocationStr(e.target.value)}
          className="w-full bg-bmotion-gray border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-bmotion-red transition-colors"
        />
        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
          <Search className="text-gray-500 w-5 h-5" />
        </div>
      </div>

      {filteredDrivers.length === 0 ? (
        <div className="text-center text-gray-400 py-12">
          No drivers available in this location right now.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredDrivers.map((driver, idx) => (
            <motion.div
              key={driver.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-bmotion-gray rounded-2xl p-6 border border-white/5 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-bmotion-red/5 rounded-bl-full -mr-4 -mt-4"></div>
              
              <div className="flex gap-4 items-start mb-6 relative z-10">
                <img 
                  src={driver.image} 
                  alt={driver.name} 
                  className="w-20 h-20 rounded-xl object-cover border border-white/10"
                />
                <div>
                  <h3 className="font-display font-bold text-xl flex items-center gap-2">
                    {driver.name} <ShieldCheck className="w-4 h-4 text-blue-400" />
                  </h3>
                  <div className="flex items-center gap-1 text-sm text-yellow-400 mt-1">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-medium text-white">{driver.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-400 mt-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {driver.location}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 text-sm relative z-10">
                <div className="bg-black/30 rounded-lg p-3 border border-white/5">
                  <div className="flex items-center gap-2 text-gray-400 mb-1">
                    <Clock className="w-4 h-4" /> Experience
                  </div>
                  <div className="font-semibold">{driver.experience}</div>
                </div>
                <div className="bg-black/30 rounded-lg p-3 border border-white/5">
                  <div className="text-gray-400 mb-1 leading-4">Hourly Rate</div>
                  <div className="font-semibold text-bmotion-red">{formatCurrency(driver.price)}/hr</div>
                </div>
              </div>

              <button 
                onClick={() => handleHire(driver.name)}
                className="w-full bg-white text-black hover:bg-gray-200 font-bold py-3 rounded-xl transition-colors relative z-10"
              >
                Hire {driver.name.split(' ')[0]}
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
