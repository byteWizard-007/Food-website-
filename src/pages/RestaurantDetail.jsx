import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock, MapPin, Info, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import AnimatedSection from '../components/AnimatedSection';
import { restaurants, menuItems } from '../data/mockData';

const RestaurantDetail = () => {
  const { id } = useParams();
  const restaurant = restaurants.find(r => r.id === id) || restaurants[0];
  const restaurantMenu = menuItems.filter(m => m.restaurantId === restaurant.id);

  return (
    <PageTransition>
      {/* Banner */}
      <div className="relative h-64 md:h-96 w-full">
        <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <div className="flex items-center gap-3 mb-3 text-white/90 text-sm font-medium tracking-wide">
                <span>{restaurant.category}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-white/50"></span>
                <span>{restaurant.cuisine}</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">{restaurant.name}</h1>
              <div className="flex flex-wrap items-center gap-4 text-white/90 text-sm md:text-base">
                <div className="flex items-center gap-1.5 bg-green-500/20 backdrop-blur-md px-3 py-1 rounded-full text-green-400 font-bold border border-green-500/20">
                  <Star size={16} className="fill-current" /> {restaurant.rating}
                </div>
                <span className="flex items-center gap-1.5 backdrop-blur-md px-3 py-1 rounded-full bg-white/10 border border-white/10"><Clock size={16} /> {restaurant.deliveryTime}</span>
                <span className="flex items-center gap-1.5 backdrop-blur-md px-3 py-1 rounded-full bg-white/10 border border-white/10"><MapPin size={16} /> Downtown Arena</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2 space-y-12">
            {/* Info Cards */}
            <AnimatedSection className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {['Delivery in 30 mins', 'Live Tracking', 'Hygiene Assured', '150+ Reviews'].map((item, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-xl border border-gray-100 flex flex-col items-center justify-center text-center gap-2 shadow-sm">
                      <div className="w-10 h-10 rounded-full bg-lightbg flex items-center justify-center text-primary"><Info size={18} /></div>
                      <span className="text-sm font-medium text-gray-600">{item}</span>
                  </div>
               ))}
            </AnimatedSection>
            
            {/* Menu Preview */}
            <AnimatedSection>
              <div className="flex justify-between items-end mb-6">
                <h2 className="text-2xl font-display font-bold">Recommended</h2>
                <Link to={`/menu/${restaurant.id}`} className="text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                  Full Menu <ArrowRight size={18} />
                </Link>
              </div>
              <div className="space-y-6">
                {restaurantMenu.slice(0, 3).map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-32 h-32 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow py-1 flex flex-col">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-lg">{item.name}</h3>
                        <span className="font-bold text-primary">${item.price.toFixed(2)}</span>
                      </div>
                      <p className="text-gray-500 text-sm line-clamp-2 mb-3">{item.description}</p>
                      <div className="mt-auto">
                        <Link to={`/menu/${restaurant.id}`} className="inline-block px-4 py-1.5 bg-lightbg hover:bg-primary hover:text-white text-secondary text-sm font-semibold rounded-lg transition-colors border border-gray-200">
                          View details
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Sidebar Offers */}
          <AnimatedSection className="lg:col-span-1" direction="left">
            <div className="sticky top-28 bg-white p-6 rounded-2xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
               <h3 className="text-lg font-bold font-display mb-4">Available Offers</h3>
               <div className="space-y-4">
                  <div className="p-4 border border-dashed border-primary/50 bg-primary/5 rounded-xl">
                      <div className="font-bold text-primary flex items-center gap-2 mb-1">
                          <span className="bg-primary text-white p-1 rounded"><Star size={12}/></span>
                          20% OFF
                      </div>
                      <p className="text-sm text-gray-500">Up to $5 | Use code WELCOME20</p>
                  </div>
                  <div className="p-4 border border-dashed border-blue-500/50 bg-blue-500/5 rounded-xl">
                      <div className="font-bold text-blue-600 flex items-center gap-2 mb-1">
                          <span className="bg-blue-600 text-white p-1 rounded"><Star size={12}/></span>
                          FREE DELIVERY
                      </div>
                      <p className="text-sm text-gray-500">On orders above $30</p>
                  </div>
               </div>
               <Link to={`/menu/${restaurant.id}`} className="block w-full text-center mt-6 py-4 bg-secondary text-white rounded-xl font-bold hover:bg-gray-800 transition-colors">
                 Order Food Online
               </Link>
            </div>
          </AnimatedSection>

        </div>
      </div>
    </PageTransition>
  );
};

export default RestaurantDetail;
