import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Star, Clock } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { restaurants } from '../data/mockData';

const Favorites = () => {
  // Using a couple of featured restaurants as mock favorites
  const favRestaurants = restaurants.filter(r => r.featured);

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[80vh]">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-4xl font-display font-bold mb-2">Saved Favorites</h1>
            <p className="text-gray-500">Your most loved restaurants and dishes</p>
          </div>
          <div className="hidden sm:block">
            <span className="bg-lightbg px-4 py-2 rounded-lg text-sm font-semibold text-gray-600">{favRestaurants.length} Places</span>
          </div>
        </div>

        {favRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {favRestaurants.map((restaurant) => (
              <motion.div key={restaurant.id} whileHover={{ y: -8 }} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col border border-gray-100">
                <Link to={`/restaurant/${restaurant.id}`} className="block h-full">
                    <div className="relative h-48 overflow-hidden">
                        <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <button className="absolute top-3 right-3 p-2 bg-white rounded-full text-red-500 shadow-sm" onClick={(e) => e.preventDefault()}>
                            <Heart size={20} className="fill-current" />
                        </button>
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
                        </div>
                    </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
             <Heart size={48} className="mx-auto text-gray-300 mb-4" />
             <h3 className="text-2xl font-bold font-display text-gray-400 mb-2">No favorites yet</h3>
             <p className="text-gray-500 mb-6">Hit the heart icon on restaurants you love to save them here.</p>
             <Link to="/restaurants" className="px-6 py-3 bg-primary text-white rounded-xl font-bold">Discover Restaurants</Link>
          </div>
        )}
      </div>
    </PageTransition>
  );
};

export default Favorites;
