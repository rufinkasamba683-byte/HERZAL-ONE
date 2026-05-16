import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, Link } from 'react-router-dom';
import { ShieldAlert, AppWindow, User, Store, Car, Settings, ChevronRight, Sparkles, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';

// Placeholder components
import CustomerApp from './pages/CustomerApp';
import BusinessDashboard from './pages/BusinessDashboard';
import DriverApp from './pages/DriverApp';
import AdminDashboard from './pages/AdminDashboard';

function RoleSelector() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans text-black">
      <div className="z-10 w-full max-w-5xl mt-12 lg:mt-0">
        <div className="mb-16 text-center flex flex-col items-center relative">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="bg-[#22C55E] text-white p-2 rounded-lg font-bold text-3xl leading-none">H</div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight" style={{ color: "#2563EB" }}>HERZAL ONE</h1>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-3 text-gray-900"
          >
            Tout livrer. Tout connecter.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto font-medium"
          >
            La super app multi-services pour l'Afrique
          </motion.p>
        </div>

        <motion.h3 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-bold text-center mb-8"
        >
          Choisissez votre profil
        </motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto relative z-20">
          <RoleCard 
            title="ENTREPRISE" 
            features={["Gérer produits et commandes", "Ajouter produits (prix en USD et Franc Congolais)", "Contrôler les livreurs"]}
            icon={<Store size={40} strokeWidth={1.5} className="text-[#22C55E]" />} 
            to="/business"
            delay={0.4}
            accentColor="#22C55E"
          />
          <RoleCard 
            title="CLIENT" 
            features={["Rechercher produits", "Commander facilement", "Suivi GPS en temps réel"]}
            icon={<User size={40} strokeWidth={1.5} className="text-[#2563EB]" />} 
            to="/customer"
            delay={0.5}
            accentColor="#2563EB"
          />
          <RoleCard 
            title="LIVREUR" 
            features={["Recevoir commandes", "Navigation GPS", "Gagner de l'argent"]}
            icon={<Car size={40} strokeWidth={1.5} className="text-orange-500" />} 
            to="/driver"
            delay={0.6}
            accentColor="#f97316"
          />
        </div>
        
        <div className="mt-12 text-center">
           <Link to="/admin" className="text-gray-400 text-sm hover:text-gray-600 underline">Accès Administrateur / Super Admin</Link>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 text-center"
        >
           <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold">© 2026 Herza Technologies</p>
        </motion.div>
      </div>
    </div>
  );
}

function RoleCard({ title, features, icon, to, delay, accentColor }: any) {
  return (
    <Link to={to} className="block group h-full">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay, ease: "easeOut" }}
        className="relative h-full bg-white hover:shadow-xl hover:-translate-y-1 p-8 rounded-[24px] border border-gray-200 flex flex-col items-center transition-all duration-300 overflow-hidden text-center shadow-sm"
      >
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-[0.05] transition-opacity duration-500 pointer-events-none" 
          style={{ backgroundColor: accentColor }}
        />
        
        <div className="mb-4">
          {icon}
        </div>
        
        <h2 className="text-xl font-bold mb-4 w-full pb-4 border-b border-gray-100" style={{ color: accentColor }}>{title}</h2>
        <ul className="text-sm text-gray-600 mb-8 space-y-3 text-left w-full">
          {features.map((feature: string, idx: number) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="mt-1 text-[8px] shrink-0" style={{ color: accentColor }}>•</span> <span className="leading-tight">{feature}</span>
            </li>
          ))}
        </ul>
        
        <div className="mt-auto w-full">
          <div 
             className="w-full py-3 rounded-xl text-white font-bold text-sm text-center transition-transform group-hover:scale-[1.02]"
             style={{ backgroundColor: accentColor }}
          >
            Accéder
          </div>
        </div>
      </motion.div>
    </Link>
  );
}


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RoleSelector />} />
        <Route path="/customer/*" element={<CustomerApp />} />
        <Route path="/business/*" element={<BusinessDashboard />} />
        <Route path="/driver/*" element={<DriverApp />} />
        <Route path="/admin/*" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
