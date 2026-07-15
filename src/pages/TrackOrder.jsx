import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Search, CheckCircle2, Clock, ChefHat, Bike } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const TrackOrder = () => {
  const [orderId, setOrderId] = useState("");
  const [isTracking, setIsTracking] = useState(false);

  // Mock status steps
  const steps = [
    { title: "Order Confirmed", icon: <CheckCircle2 size={24} />, completed: true, time: "18:30" },
    { title: "Preparing Food", icon: <ChefHat size={24} />, completed: true, time: "18:35" },
    { title: "On the Way", icon: <Bike size={24} />, completed: true, time: "18:50", active: true },
    { title: "Delivered", icon: <MapPin size={24} />, completed: false, time: "ETA 19:10" }
  ];

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
         <h1 className="text-4xl font-display font-bold mb-8 text-center">Track Your Order</h1>

         <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm max-w-2xl mx-auto mb-10">
            <p className="text-gray-500 mb-4 text-center">Enter your Order ID to track the real-time status of your food delivery.</p>
            <div className="flex gap-2">
                <div className="relative flex-1">
                   <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                     <Search size={20} />
                   </div>
                   <input type="text" placeholder="e.g. ORD-9824" value={orderId} onChange={(e) => setOrderId(e.target.value)} className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-colors uppercase font-mono" />
                </div>
                <button onClick={() => setIsTracking(true)} className="px-8 bg-secondary text-white rounded-xl font-bold hover:bg-gray-800 transition-colors">
                   Track
                </button>
            </div>
         </div>

         {isTracking && (
             <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-[0_20px_40px_rgb(0,0,0,0.04)]">
                 <div className="h-48 md:h-64 bg-gray-200 relative">
                     <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover" alt="Map background" style={{filter: 'grayscale(50%)'}} />
                     <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent"></div>
                 </div>
                 
                 <div className="p-8 md:p-12 relative -mt-16 bg-white rounded-t-3xl border-t border-gray-100">
                     <div className="flex justify-between items-end mb-8 border-b border-gray-100 pb-6">
                         <div>
                             <h2 className="text-2xl font-bold font-display">Burger Haven</h2>
                             <p className="text-gray-500">Order ID: {orderId || "ORD-9824"}</p>
                         </div>
                         <div className="text-right">
                             <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">ETA</p>
                             <p className="text-3xl font-display font-bold text-primary">15 MIN</p>
                         </div>
                     </div>

                     {/* Vertical Timeline Tracker */}
                     <div className="relative pl-8 space-y-10">
                        <div className="absolute left-[39px] top-4 bottom-4 w-0.5 bg-gray-100"></div>
                        <motion.div initial={{height:0}} animate={{height: '60%'}} transition={{duration:1, ease:"easeInOut"}} className="absolute left-[39px] top-4 w-0.5 bg-primary"></motion.div>
                        
                        {steps.map((step, idx) => (
                           <div key={idx} className={`relative flex items-center gap-6 ${step.completed ? 'opacity-100' : 'opacity-40'} transition-opacity`}>
                               <div className={`w-12 h-12 rounded-full flex items-center justify-center relative z-10 border-4 border-white shadow-sm ${step.completed ? 'bg-primary text-white' : 'bg-gray-200 text-gray-400'} ${step.active && 'animate-pulse ring-4 ring-primary/20'}`}>
                                   {step.icon}
                               </div>
                               <div>
                                   <h4 className="font-bold text-lg">{step.title}</h4>
                                   <p className={`text-sm ${step.active ? 'text-primary font-semibold' : 'text-gray-500'}`}>{step.time}</p>
                               </div>
                           </div>
                        ))}
                     </div>
                 </div>
             </motion.div>
         )}
      </div>
    </PageTransition>
  );
};

export default TrackOrder;
