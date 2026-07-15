import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const Contact = () => {
  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 min-h-screen">
          <div className="text-center max-w-2xl mx-auto mb-16">
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Get in Touch</h1>
              <p className="text-gray-500 text-lg">Have a question or feedback? We'd love to hear from you. Fill out the form below or use our contact details.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
             <div className="lg:col-span-1 space-y-6">
                 <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4">
                     <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center flex-shrink-0">
                         <MapPin size={24} />
                     </div>
                     <div>
                         <h3 className="font-bold text-lg mb-1">Our Location</h3>
                         <p className="text-gray-500 text-sm line-relaxed">123 Food Street, Culinary District<br/>Miami, FL 33132</p>
                     </div>
                 </div>
                 <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4">
                     <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                         <Phone size={24} />
                     </div>
                     <div>
                         <h3 className="font-bold text-lg mb-1">Phone Number</h3>
                         <p className="text-gray-500 text-sm ">+1 (555) 123-4567<br/>+1 (555) 987-6543</p>
                     </div>
                 </div>
                 <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4">
                     <div className="w-12 h-12 bg-green-500/10 text-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                         <Mail size={24} />
                     </div>
                     <div>
                         <h3 className="font-bold text-lg mb-1">Email Address</h3>
                         <p className="text-gray-500 text-sm">support@foodora.com<br/>partners@foodora.com</p>
                     </div>
                 </div>
             </div>

             <div className="lg:col-span-2">
                 <div className="bg-white p-8 md:p-10 rounded-3xl border border-gray-100 shadow-sm">
                    <h2 className="text-2xl font-display font-bold mb-6">Send us a Message</h2>
                    <form className="space-y-6" onSubmit={e=>e.preventDefault()}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                               <label className="text-sm font-medium text-gray-700">First Name</label>
                               <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="John" />
                            </div>
                            <div className="space-y-2">
                               <label className="text-sm font-medium text-gray-700">Last Name</label>
                               <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="Doe" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Email Address</label>
                            <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Message</label>
                            <textarea rows="4" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none" placeholder="How can we help you?"></textarea>
                        </div>
                        <button className="w-full bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30">
                            Send Message <Send size={18} />
                        </button>
                    </form>
                 </div>
             </div>
          </div>
      </div>
    </PageTransition>
  );
};

export default Contact;
