import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowLeft, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import AnimatedSection from '../components/AnimatedSection';
import { restaurants, menuItems } from '../data/mockData';
import { useCart } from '../context/CartContext';

const Menu = () => {
  const { id } = useParams();
  const restaurant = restaurants.find(r => r.id === id) || restaurants[0];
  const restaurantMenu = menuItems.filter(m => m.restaurantId === restaurant.id);
  const { addToCart, updateQuantity, cartItems } = useCart();
  const [filter, setFilter] = useState("All");

  const filters = ["All", "Veg", "Non-veg", "Drinks"];
  const filteredMenu = restaurantMenu.filter(m => filter === "All" || m.category === filter);

  return (
    <PageTransition>
      <div className="bg-lightbg min-h-screen pb-24">
        
        {/* Menu Header */}
        <div className="bg-white border-b border-gray-100 sticky top-20 z-40">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <Link to={`/restaurant/${restaurant.id}`} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary mb-2 transition-colors">
              <ArrowLeft size={16} /> Back to {restaurant.name}
            </Link>
            <h1 className="text-3xl font-display font-bold">Order Menu</h1>
            
            <div className="flex gap-4 mt-6 overflow-x-auto no-scrollbar pb-2">
              {filters.map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors duration-200 ${filter === f ? 'bg-primary text-white shadow-md shadow-primary/20' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <AnimatedSection className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredMenu.map(item => {
                const cartItem = cartItems.find(i => i.id === item.id);
                
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col group overflow-hidden hover:shadow-lg transition-all"
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`w-3 h-3 rounded-sm flex items-center justify-center border ${item.category === 'Veg' ? 'border-green-500' : 'border-red-500'}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${item.category === 'Veg' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                        </span>
                        <h3 className="font-bold text-lg leading-tight line-clamp-1">{item.name}</h3>
                      </div>
                      <p className="text-gray-500 text-sm line-clamp-2 mb-4">{item.description}</p>
                      
                      <div className="mt-auto flex items-center justify-between border-t border-gray-50 pt-4">
                        <p className="font-bold text-gray-900 text-lg">${item.price.toFixed(2)}</p>
                        
                        <div className="w-24">
                          {cartItem ? (
                            <div className="flex items-center justify-between bg-primary text-white px-2 py-1.5 rounded-lg font-bold shadow-md">
                              <button onClick={() => updateQuantity(item.id, -1)} className="hover:bg-white/20 p-1 rounded"><Minus size={14}/></button>
                              <span className="text-sm">{cartItem.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, 1)} className="hover:bg-white/20 p-1 rounded"><Plus size={14}/></button>
                            </div>
                          ) : (
                            <button 
                              onClick={() => addToCart(item)}
                              className="w-full bg-white text-primary border border-primary/20 font-bold px-3 py-1.5 rounded-lg shadow-sm hover:shadow-md hover:bg-primary hover:text-white transition-all uppercase text-xs"
                            >
                              Add
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
            {filteredMenu.length === 0 && (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-500 text-lg">No items found in this category.</p>
              </div>
            )}
          </AnimatedSection>
        </div>
        
        {/* Floating Cart Button (Mobile mainly) */}
        {cartItems.length > 0 && (
          <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 p-4 md:hidden z-50 shadow-[0_-10px_30px_rgb(0,0,0,0.1)]">
            <Link to="/cart" className="w-full bg-primary text-white py-3 px-6 rounded-xl font-bold flex justify-between items-center shadow-lg shadow-primary/30">
              <span>{cartItems.reduce((acc, i)=>acc+i.quantity,0)} Items</span>
              <span className="flex items-center gap-2">View Cart <ArrowRight size={18}/></span>
            </Link>
          </div>
        )}
      </div>
    </PageTransition>
  );
};

export default Menu;
