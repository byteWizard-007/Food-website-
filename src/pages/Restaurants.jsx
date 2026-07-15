import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Clock, Filter, Heart, Search } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import AnimatedSection from '../components/AnimatedSection';
import { restaurants, categories } from '../data/mockData';

const Restaurants = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRestaurants = restaurants.filter(r => 
    (activeCategory === "All" || r.category === activeCategory || r.cuisine.includes(activeCategory)) &&
    r.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <PageTransition>
      <div className="pt-8 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
        
        {/* Header & Search */}
        <AnimatedSection className="mb-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <div>
              <h1 className="text-4xl font-display font-bold mb-2">All Restaurants</h1>
              <p className="text-gray-500">Discover top-rated places in your area</p>
            </div>
            <div className="relative w-full md:w-96">
              <input 
                type="text" 
                placeholder="Search food or restaurants..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 bg-white shadow-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-shadow"
              />
              <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
            </div>
          </div>

          {/* Filters */}
          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            <button
              onClick={() => setActiveCategory("All")}
              className={`flex-shrink-0 px-6 py-2.5 rounded-full font-medium transition-all ${activeCategory === "All" ? 'bg-secondary text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:bg-gray-50'}`}
            >
              All
            </button>
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCategory(cat.name)}
                className={`flex-shrink-0 px-6 py-2.5 rounded-full font-medium flex items-center gap-2 transition-all ${activeCategory === cat.name ? 'bg-secondary text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:bg-gray-50'}`}
              >
                <span>{cat.icon}</span> {cat.name}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence>
            {filteredRestaurants.map((restaurant) => (
              <motion.div
                key={restaurant.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Link to={`/restaurant/${restaurant.id}`} className="block h-full block">
                  <div className="bg-white h-full rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col border border-gray-100">
                    <div className="relative h-48 overflow-hidden">
                      <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      {restaurant.discount && (
                        <div className="absolute top-3 left-3 bg-primary text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
                          {restaurant.discount}
                        </div>
                      )}
                    </div>
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="text-lg font-bold font-display group-hover:text-primary transition-colors line-clamp-1">{restaurant.name}</h3>
                          <div className="flex items-center gap-1 bg-green-100 text-green-700 px-1.5 py-0.5 rounded text-xs font-bold">
                            <Star size={12} className="fill-current" /> {restaurant.rating}
                          </div>
                        </div>
                        <p className="text-gray-500 text-sm mb-4 line-clamp-1">{restaurant.cuisine}</p>
                      </div>
                      <div className="flex items-center gap-4 text-gray-500 text-sm mt-auto pt-4 border-t border-gray-50">
                        <span className="flex items-center gap-1"><Clock size={14} /> {restaurant.deliveryTime}</span>
                        <span className="flex items-center gap-1"><span className="text-primary">•</span> Free Delivery</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
          {filteredRestaurants.length === 0 && (
             <div className="col-span-full py-20 text-center">
                 <h3 className="text-2xl font-bold text-gray-400 mb-2">No restaurants found</h3>
                 <p className="text-gray-500">Try adjusting your category or search.</p>
             </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default Restaurants;
