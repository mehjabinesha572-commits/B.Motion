import { Link } from 'react-router-dom';
import { CarFront, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6 inline-flex">
              <div className="bg-bmotion-red p-1.5 rounded-md">
                <CarFront className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-display font-bold tracking-tight">
                B.<span className="text-bmotion-red">Motion</span>
              </span>
            </Link>
            <p className="text-gray-400 max-w-sm">
              Premium car dealership specializing in finding the perfect vehicle for your budget and lifestyle.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-bmotion-red transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-bmotion-red transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-bmotion-red transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-display font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/cars" className="text-gray-400 hover:text-white transition-colors">Our Cars</Link></li>
              <li><Link to="/budget" className="text-gray-400 hover:text-white transition-colors">Budget Finder AI</Link></li>
              <li><Link to="/drivers" className="text-gray-400 hover:text-white transition-colors">Hire a Driver</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-3 text-gray-400">
              <li>Dhaka, Bangladesh</li>
              <li>+880 1234 567 890</li>
              <li>info@bmotioncars.com</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} B.Motion Cars. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
