import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Tag, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const Offers = () => {
  const offers = [
    { id: 1, title: "50% OFF up to $10", code: "WELCOME50", desc: "Valid on your first order. Excludes delivery fee.", type: "New User", bg: "from-blue-500 to-indigo-600" },
    { id: 2, title: "Free Delivery", code: "FREEDEL", desc: "Valid on all orders above $30.", type: "Delivery", bg: "from-green-500 to-emerald-600" },
    { id: 3, title: "Flat 20% OFF", code: "FOODORA20", desc: "Valid on select partner restaurants.", type: "Partner", bg: "from-orange-500 to-red-500" },
    { id: 4, title: "Buy 1 Get 1 Free", code: "BOGO", desc: "On select desserts and beverages.", type: "Dessert", bg: "from-purple-500 to-pink-600" }
  ];

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[80vh]">
        <div className="flex items-center gap-3 mb-10">
           <div className="p-3 bg-red-100 text-red-500 rounded-full"><Tag size={24} /></div>
           <h1 className="text-4xl font-display font-bold">Exclusive Offers</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {offers.map(offer => (
             <motion.div key={offer.id} whileHover={{ y: -5 }} className={`relative overflow-hidden rounded-3xl p-8 text-white bg-gradient-to-r ${offer.bg} shadow-lg shadow-gray-200`}>
                 <div className="absolute top-0 right-0 -m-8 w-32 h-32 rounded-full bg-white/20 blur-2xl"></div>
                 <div className="relative z-10 flex flex-col h-full justify-between gap-6">
                     <div>
                         <span className="inline-block px-3 py-1 bg-white/20 rounded-lg text-sm font-bold backdrop-blur-sm mb-4 uppercase tracking-wider">{offer.type}</span>
                         <h3 className="text-3xl font-display font-bold mb-2">{offer.title}</h3>
                         <p className="text-white/80">{offer.desc}</p>
                     </div>
                     <div className="flex items-center justify-between border-t border-white/20 pt-4">
                         <div>
                            <p className="text-xs text-white/70 uppercase tracking-widest mb-1">Use Code</p>
                            <span className="font-mono text-xl font-bold bg-white/20 px-3 py-1 rounded border border-white/30 border-dashed">{offer.code}</span>
                         </div>
                         <button className="flex items-center gap-2 bg-white text-gray-900 px-5 py-2.5 rounded-xl font-bold hover:shadow-lg transition-transform hover:scale-105">
                             Copy <ArrowRight size={16} />
                         </button>
                     </div>
                 </div>
             </motion.div>
           ))}
        </div>
      </div>
    </PageTransition>
  );
};

export default Offers;
