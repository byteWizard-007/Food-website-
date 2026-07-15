import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Clock, Heart } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import AnimatedSection from '../components/AnimatedSection';
import { restaurants, categories } from '../data/mockData';

const Home = () => {
  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop" 
            alt="Hero Food" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-lightbg/95 to-lightbg/40 backdrop-blur-[2px]"></div>
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 border border-primary/20">
                🚀 #1 Food Delivery App
              </span>
              <h1 className="text-5xl md:text-7xl font-display font-extrabold text-secondary leading-[1.1] mb-6">
                Delicious Food,<br/>
                <span className="text-primary relative">
                  Delivered Fast.
                  <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none"/></svg>
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
                Discover the best food and drinks in your city. From premium restaurants to local favorites, all delivered to your doorstep.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/restaurants" className="px-8 py-4 bg-primary text-white rounded-xl font-semibold text-lg shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all hover:-translate-y-1 flex items-center justify-center gap-2">
                  Order Now <ArrowRight size={20} />
                </Link>
                <div className="relative flex-1 max-w-xs">
                   <input type="text" placeholder="Enter your delivery location..." className="w-full px-6 py-4 rounded-xl border-none shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-white focus:ring-2 focus:ring-primary outline-none" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-display font-bold mb-2">What's on your mind?</h2>
              <p className="text-gray-500">Explore varied cuisines from around the globe</p>
            </div>
          </div>
          
          <div className="flex overflow-x-auto gap-6 pb-8 no-scrollbar scroll-smooth">
            {categories.map((cat, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10, scale: 1.05 }}
                className="flex-shrink-0 flex flex-col items-center gap-4 cursor-pointer group"
              >
                <div className="w-24 h-24 rounded-full bg-lightbg flex items-center justify-center text-4xl shadow-sm group-hover:shadow-md transition-shadow group-hover:bg-white group-hover:border group-hover:border-primary/20">
                  {cat.icon}
                </div>
                <span className="font-medium text-gray-700 group-hover:text-primary transition-colors">{cat.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Popular Restaurants */}
      <AnimatedSection className="py-20 bg-lightbg" delay={0.2}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold mb-2">Popular Restaurants</h2>
              <p className="text-gray-500">Top-rated spots near you</p>
            </div>
            <Link to="/restaurants" className="hidden sm:flex items-center gap-1 text-primary font-semibold hover:gap-2 transition-all">
              See All <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {restaurants.slice(0,3).map((restaurant) => (
              <Link to={`/restaurant/${restaurant.id}`} key={restaurant.id}>
                <motion.div 
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all group"
                >
                  <div className="relative h-60 overflow-hidden">
                    <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    {restaurant.discount && (
                      <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                        {restaurant.discount}
                      </div>
                    )}
                    <button className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-500 hover:text-red-500 transition-colors" onClick={(e) => e.preventDefault()}>
                      <Heart size={20} />
                    </button>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold font-display group-hover:text-primary transition-colors">{restaurant.name}</h3>
                      <div className="flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded-md text-sm font-bold">
                        <Star size={14} className="fill-current" /> {restaurant.rating}
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-gray-500 text-sm">
                      <span className="flex items-center gap-1"><Clock size={16} /> {restaurant.deliveryTime}</span>
                      <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                      <span>{restaurant.cuisine}</span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link to="/restaurants" className="inline-flex items-center gap-1 text-primary font-semibold">
              See All Restaurants <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </AnimatedSection>
      
      {/* Mobile App Banner */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-secondary rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row items-center">
            <div className="p-10 md:p-16 flex-1">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Get the Foodora App</h2>
              <p className="text-gray-400 mb-8 max-w-md line-clamp-3">Experience lightning fast delivery and exclusive app-only offers. Download now for a premium experience.</p>
              <div className="flex gap-4">
                <button className="bg-white text-secondary px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition flex items-center gap-2">
                   App Store
                </button>
                <button className="bg-white text-secondary px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition flex items-center gap-2">
                   Google Play
                </button>
              </div>
            </div>
            <div className="flex-1 w-full h-80 md:h-auto relative">
               <img src="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=2070&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover object-center opacity-50 mix-blend-overlay" alt="Mobile App" />
            </div>
          </div>
        </div>
      </AnimatedSection>
    </PageTransition>
  );
};

export default Home;
