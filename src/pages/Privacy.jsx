import PageTransition from '../components/PageTransition';

const Privacy = () => {
  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 min-h-screen">
          <h1 className="text-4xl font-display font-bold mb-4">Privacy Policy</h1>
          <p className="text-gray-500 mb-10">Last updated: April 2026</p>
          
          <div className="bg-white p-8 md:p-12 rounded-3xl border border-gray-100 shadow-sm prose prose-gray max-w-none prose-h2:font-display prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-8 prose-h2:mb-4 prose-p:text-gray-600 prose-p:leading-relaxed">
             <p>Your privacy is important to us. It is Foodora's policy to respect your privacy regarding any information we may collect from you across our website, Foodora, and other sites we own and operate.</p>
             
             <h2>1. Information we collect</h2>
             <p>We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent. We primarily collect Name, Delivery Address, Email, and Phone number.</p>

             <h2>2. How we use your data</h2>
             <p>We use your information exclusively to process your orders, communicate with you regarding your deliveries, and securely process payments. We never sell your personal information to third parties.</p>

             <h2>3. Data storage and security</h2>
             <p>We only retain collected information for as long as necessary to provide you with your requested service. What data we store, we'll protect within commercially acceptable means to prevent loss and theft.</p>
          </div>
      </div>
    </PageTransition>
  );
};

export default Privacy;
