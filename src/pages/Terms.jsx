import PageTransition from '../components/PageTransition';

const Terms = () => {
  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 min-h-screen">
          <h1 className="text-4xl font-display font-bold mb-4">Terms and Conditions</h1>
          <p className="text-gray-500 mb-10">Last updated: April 2026</p>
          
          <div className="bg-white p-8 md:p-12 rounded-3xl border border-gray-100 shadow-sm prose prose-gray max-w-none prose-h2:font-display prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-8 prose-h2:mb-4 prose-p:text-gray-600 prose-p:leading-relaxed">
             <p>Welcome to Foodora. By using our website and services, you agree to comply with and be bound by the following terms and conditions of use. Please review these carefully.</p>
             
             <h2>1. Acceptance of Terms</h2>
             <p>The services that Foodora provides to you are subject to the following Terms of Use. Foodora reserves the right to update the Terms of Use at any time without notice to you.</p>

             <h2>2. User Accounts</h2>
             <p>To use certain features of the platform, you must register for an account. You are responsible for maintaining the confidentiality of your account information and for all activities that occur under your account.</p>

             <h2>3. Food Orders & Deliveries</h2>
             <p>All orders placed through the platform are subject to availability and acceptance by the partner restaurants. Delivery times provided are estimates and may vary due to unforeseen circumstances.</p>

             <h2>4. Payments and Refunds</h2>
             <p>Payments are processed securely. Refunds are granted only in instances of missing items, completely incorrect orders, or severe delays, subject to review by our support team.</p>

             <h2>5. Limitation of Liability</h2>
             <p>Foodora is simply a platform connecting users to partner restaurants. We do not prepare the food and are not responsible for the quality or safety of the food items provided by our partners.</p>
          </div>
      </div>
    </PageTransition>
  );
};

export default Terms;
