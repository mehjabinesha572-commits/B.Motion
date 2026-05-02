import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, ArrowLeft, Fuel, Settings, Calendar, Gauge } from 'lucide-react';
import { cars, formatCurrency } from '../data';
import { useToast } from '../components/ui/Toast';

export default function CarDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  
  const car = cars.find(c => c.id === id);

  if (!car) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-3xl font-display font-bold mb-4">Car not found</h2>
        <button onClick={() => navigate('/cars')} className="text-bmotion-red hover:underline">
          Return to inventory
        </button>
      </div>
    );
  }

  const handleBuy = () => {
    showToast(`Successfully initiated purchase for ${car.name}!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 relative">
            <img 
              src={car.image} 
              alt={car.name} 
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-bmotion-red text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
              {car.brand}
            </div>
          </div>
        </motion.div>

        {/* Details */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">{car.name}</h1>
          <div className="text-4xl font-bold text-bmotion-red mb-8">
            {formatCurrency(car.price)}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            <div className="bg-bmotion-gray p-4 rounded-xl border border-white/5 flex flex-col items-center text-center gap-2">
              <Calendar className="w-6 h-6 text-gray-400" />
              <span className="text-sm text-gray-400">Year</span>
              <span className="font-semibold">{car.specs.year}</span>
            </div>
            <div className="bg-bmotion-gray p-4 rounded-xl border border-white/5 flex flex-col items-center text-center gap-2">
              <Fuel className="w-6 h-6 text-gray-400" />
              <span className="text-sm text-gray-400">Fuel</span>
              <span className="font-semibold">{car.fuel}</span>
            </div>
            <div className="bg-bmotion-gray p-4 rounded-xl border border-white/5 flex flex-col items-center text-center gap-2">
              <Settings className="w-6 h-6 text-gray-400" />
              <span className="text-sm text-gray-400">Trans</span>
              <span className="font-semibold">{car.specs.transmission}</span>
            </div>
            <div className="bg-bmotion-gray p-4 rounded-xl border border-white/5 flex flex-col items-center text-center gap-2">
              <Gauge className="w-6 h-6 text-gray-400" />
              <span className="text-sm text-gray-400">Mileage</span>
              <span className="font-semibold">{car.specs.mileage}</span>
            </div>
          </div>

          <div className="space-y-6 mb-10 flex-1">
            <h3 className="text-xl font-display font-bold border-b border-white/10 pb-4">Key Features</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['Premium Audio System', 'Leather Seats', 'Navigation System', 'Backup Camera', 'Bluetooth', 'Heated Seats'].map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-gray-300">
                  <div className="bg-bmotion-red/20 rounded-full p-1">
                    <Check className="w-4 h-4 text-bmotion-red" />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-8 border-t border-white/10 mt-auto">
            <button 
              onClick={handleBuy}
              className="w-full bg-bmotion-red hover:bg-red-700 text-white font-bold text-lg py-4 rounded-xl transition-colors shadow-[0_0_20px_rgba(230,0,0,0.3)] hover:shadow-[0_0_30px_rgba(230,0,0,0.5)]"
            >
              Buy Now
            </button>
            <p className="text-center text-gray-500 text-sm mt-4">
              Secure transaction powered by B.Motion Cars
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
