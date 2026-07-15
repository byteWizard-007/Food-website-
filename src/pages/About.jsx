import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';

const About = () => {
  return (
    <PageTransition>
      <div className="bg-white">
        {/* Hero Banner */}
        <div className="relative py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop"
              alt="Restaurant interior"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-secondary/80 mix-blend-multiply"></div>
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white z-10">
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-5xl md:text-7xl font-display font-bold mb-6"
            >
              About Foodora
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto"
            >
              Redefining the food delivery experience with premium service and curated culinary delights.
            </motion.p>
          </div>
        </div>

        {/* Story Section */}
        <div className="py-20 bg-lightbg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-display font-bold mb-6">Our Story</h2>
                <p className="text-gray-600 mb-4 leading-relaxed font-medium">
                  Founded in 2024, Foodora originated from a simple desire: to bring the authentic,
                  high-quality restaurant experience directly to your home dining table.
                </p>
                <p className="text-gray-500 leading-relaxed mb-6">
                  We felt that existing delivery services often compromised on the presentation and quality
                  of food. By partnering exclusively with top-tier restaurants and employing specialized
                  delivery protocols, we ensure that every meal arrives as the chef intended.
                </p>
                <div className="grid grid-cols-2 gap-6 mt-8 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                  <div>
                    <h4 className="text-4xl font-display font-bold text-primary mb-1">500+</h4>
                    <p className="text-sm font-medium text-gray-500 uppercase">Partner Restaurants</p>
                  </div>
                  <div>
                    <h4 className="text-4xl font-display font-bold text-primary mb-1">2M+</h4>
                    <p className="text-sm font-medium text-gray-500 uppercase">Happy Customers</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1581349485608-9469926a8e5e?q=80&w=1964&auto=format&fit=crop"
                  alt="Chef plating"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>

            {/* Branding */}
            <div className="mt-20 pt-8 border-t border-gray-200 text-center">
              <p className="text-gray-500 font-medium tracking-wider uppercase text-sm">Designed &amp; Developed by</p>
              <h4 className="text-2xl font-display font-bold text-secondary mt-1">Mr Tamilan</h4>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default About;
