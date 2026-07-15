import { motion } from 'framer-motion';
import { User as UserIcon, Mail, Phone, MapPin, Edit3, Camera } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const Profile = () => {
  const user = {
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    phone: "+1 (555) 987-6543",
    address: "123 Food Street, Culinary District, FL 33132",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=2000&auto=format&fit=crop"
  };

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
        <h1 className="text-4xl font-display font-bold mb-8">My Profile</h1>
        
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

          <div className="flex flex-col md:flex-row gap-10 items-start relative z-10">
            {/* Avatar */}
            <div className="flex flex-col items-center">
              <div className="relative group">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg bg-gray-100">
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                </div>
                <button className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full shadow-md hover:bg-primary/90 transition-colors">
                  <Camera size={16} />
                </button>
              </div>
            </div>

             {/* Form Info */}
            <div className="flex-1 w-full space-y-6">
               <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                  <h3 className="text-xl font-bold font-display">Personal Information</h3>
                  <button className="text-primary flex items-center gap-2 text-sm font-medium hover:text-primary/80 transition-colors">
                    <Edit3 size={16}/> Edit
                  </button>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label className="text-sm text-gray-500 mb-1 block">Full Name</label>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                       <UserIcon size={18} className="text-gray-400" />
                       <span className="font-medium">{user.name}</span>
                    </div>
                 </div>
                 <div>
                    <label className="text-sm text-gray-500 mb-1 block">Email Address</label>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                       <Mail size={18} className="text-gray-400" />
                       <span className="font-medium">{user.email}</span>
                    </div>
                 </div>
                 <div>
                    <label className="text-sm text-gray-500 mb-1 block">Phone Number</label>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                       <Phone size={18} className="text-gray-400" />
                       <span className="font-medium">{user.phone}</span>
                    </div>
                 </div>
                 <div className="md:col-span-2">
                    <label className="text-sm text-gray-500 mb-1 block">Delivery Address</label>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                       <MapPin size={18} className="text-gray-400" />
                       <span className="font-medium">{user.address}</span>
                    </div>
                 </div>
               </div>

            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Profile;
