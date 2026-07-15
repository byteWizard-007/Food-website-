import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-2xl font-display font-bold text-primary tracking-tighter">FOODORA</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              Premium food delivery experience offering the best cuisines from top restaurants right at your doorstep.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-lightbg flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-lightbg flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-lightbg flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-500 hover:text-primary transition-colors text-sm flex items-center gap-2">Home</Link></li>
              <li><Link to="/restaurants" className="text-gray-500 hover:text-primary transition-colors text-sm flex items-center gap-2">Restaurants</Link></li>
              <li><Link to="/offers" className="text-gray-500 hover:text-primary transition-colors text-sm flex items-center gap-2">Offers & Deals</Link></li>
              <li><Link to="/favorites" className="text-gray-500 hover:text-primary transition-colors text-sm flex items-center gap-2">Saved Favorites</Link></li>
              <li><Link to="/track-order" className="text-gray-500 hover:text-primary transition-colors text-sm flex items-center gap-2">Track Order</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Legal</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-500 hover:text-primary transition-colors text-sm flex items-center gap-2">About Us</Link></li>
              <li><Link to="/terms" className="text-gray-500 hover:text-primary transition-colors text-sm flex items-center gap-2">Terms of Service</Link></li>
              <li><Link to="/privacy" className="text-gray-500 hover:text-primary transition-colors text-sm flex items-center gap-2">Privacy Policy</Link></li>
              <li><Link to="/help" className="text-gray-500 hover:text-primary transition-colors text-sm flex items-center gap-2">Help & Support</Link></li>
              <li><Link to="/contact" className="text-gray-500 hover:text-primary transition-colors text-sm flex items-center gap-2">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary mt-0.5" />
                <span className="text-gray-500 text-sm">123 Food Street, Culinary District, FL 33132</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary" />
                <span className="text-gray-500 text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary" />
                <span className="text-gray-500 text-sm">hello@foodora.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 mt-8 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">© {new Date().getFullYear()} Foodora. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="text-gray-400 text-sm">Crafted with ♥️ for Foodies</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
