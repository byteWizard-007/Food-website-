import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, ChevronRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const Orders = () => {
  const activeOrders = [
    {
      id: "ORD-9824",
      restaurant: "Burger Haven",
      date: "Today, 14:30",
      items: "2x Classic Cheeseburger, 1x Truffle Fries",
      total: 32.97,
      status: "On the way",
      eta: "15 mins"
    }
  ];

  const pastOrders = [
    {
      id: "ORD-8712",
      restaurant: "🍕 Pizza Paradise",
      date: "10 April, 19:45",
      items: "1x Margherita Pizza, 1x Pepperoni Feast",
      total: 38.49,
      status: "Delivered",
    },
    {
      id: "ORD-8650",
      restaurant: "Sushi Master",
      date: "08 April, 20:15",
      items: "2x Salmon Sashimi, 1x Miso Soup",
      total: 45.90,
      status: "Delivered",
    }
  ];

  return (
    <PageTransition>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
            <h1 className="text-4xl font-display font-bold mb-8">My Orders</h1>

            {/* Active Orders */}
            <div className="mb-12">
                <h2 className="text-2xl font-display font-bold mb-4 flex items-center gap-2">
                   <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></span> Active Orders
                </h2>
                <div className="space-y-4">
                   {activeOrders.map(order => (
                      <motion.div key={order.id} whileHover={{ scale: 1.01 }} className="bg-white p-6 rounded-2xl border border-primary/20 shadow-sm relative overflow-hidden group cursor-pointer block">
                         <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
                         <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                            <div>
                               <div className="flex items-center gap-3 mb-2">
                                  <h3 className="text-xl font-bold font-display">{order.restaurant}</h3>
                                  <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-md">Order #{order.id}</span>
                               </div>
                               <p className="text-gray-500 text-sm mb-1">{order.items}</p>
                               <p className="text-gray-400 text-xs">{order.date}</p>
                            </div>
                            <div className="flex md:flex-col justify-between items-end gap-2 text-right">
                               <p className="font-bold text-xl">${order.total.toFixed(2)}</p>
                               <div className="flex items-center gap-1.5 text-primary font-bold text-sm bg-primary/5 px-3 py-1.5 rounded-lg border border-primary/10">
                                   <Clock size={16} /> ETA: {order.eta}
                               </div>
                            </div>
                         </div>
                      </motion.div>
                   ))}
                </div>
            </div>

            {/* Past Orders */}
            <div>
               <h2 className="text-2xl font-display font-bold mb-4">Past Orders</h2>
               <div className="space-y-4">
                   {pastOrders.map(order => (
                      <Link to="#" key={order.id} className="block group">
                         <motion.div whileHover={{ y: -2 }} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
                            <div className="flex justify-between items-start gap-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center flex-shrink-0 text-gray-400">
                                        <CheckCircle2 size={24} className="text-green-500" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold font-display group-hover:text-primary transition-colors">{order.restaurant}</h3>
                                        <p className="text-gray-500 text-sm mb-1 line-clamp-1">{order.items}</p>
                                        <p className="text-gray-400 text-xs">{order.date}</p>
                                    </div>
                                </div>
                                <div className="text-right flex-shrink-0 flex flex-col items-end">
                                    <p className="font-bold mb-2">${order.total.toFixed(2)}</p>
                                    <span className="text-gray-400 group-hover:text-primary transition-colors"><ChevronRight size={20} /></span>
                                </div>
                            </div>
                         </motion.div>
                      </Link>
                   ))}
               </div>
            </div>
        </div>
    </PageTransition>
  );
};

export default Orders;
