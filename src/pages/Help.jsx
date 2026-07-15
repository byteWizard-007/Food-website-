import { motion } from 'framer-motion';
import { HelpCircle, MessageCircle, FileText, Phone } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const Help = () => {
  const faqs = [
    { q: "How do I track my order?", a: "You can track your order in real-time by going to the Orders page or by using the Track Order link in the footer." },
    { q: "What are your delivery hours?", a: "We deliver 24/7 in select areas. Normal delivery hours are from 8 AM to 1 AM." },
    { q: "Can I cancel my order?", a: "Orders can only be cancelled within 2 minutes of placing them to ensure restaurant efficiency." },
    { q: "Do you offer vegan options?", a: "Yes! Many of our partner restaurants offer dedicated vegan and vegetarian menus." }
  ];

  return (
    <PageTransition>
      <div className="bg-lightbg min-h-screen pb-20">
         <div className="bg-primary text-white py-20 px-4 text-center">
             <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">How can we help you?</h1>
             <div className="max-w-2xl mx-auto relative">
                 <input type="text" placeholder="Search for answers..." className="w-full px-6 py-4 rounded-xl text-gray-900 border-none shadow-lg outline-none focus:ring-4 focus:ring-white/30" />
             </div>
         </div>

         <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-10 relative z-10">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                 <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col items-center text-center gap-3">
                     <div className="bg-blue-100 p-4 rounded-full text-blue-600"><MessageCircle size={28}/></div>
                     <h3 className="font-bold font-display text-lg">Live Chat</h3>
                     <p className="text-gray-500 text-sm">Chat with our support team instantly.</p>
                 </div>
                 <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col items-center text-center gap-3">
                     <div className="bg-green-100 p-4 rounded-full text-green-600"><Phone size={28}/></div>
                     <h3 className="font-bold font-display text-lg">Call Us</h3>
                     <p className="text-gray-500 text-sm">24/7 Phone support for urgent queries.</p>
                 </div>
                 <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col items-center text-center gap-3">
                     <div className="bg-purple-100 p-4 rounded-full text-purple-600"><FileText size={28}/></div>
                     <h3 className="font-bold font-display text-lg">Guides</h3>
                     <p className="text-gray-500 text-sm">Step-by-step guides for using Foodora.</p>
                 </div>
             </div>

             <div>
                 <h2 className="text-2xl font-bold font-display mb-6 flex items-center gap-2"><HelpCircle size={24} className="text-primary"/> Frequently Asked Questions</h2>
                 <div className="space-y-4">
                     {faqs.map((faq, idx) => (
                         <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                             <h4 className="font-bold text-lg mb-2 text-secondary">{faq.q}</h4>
                             <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                         </div>
                     ))}
                 </div>
             </div>
         </div>
      </div>
    </PageTransition>
  );
};

export default Help;
