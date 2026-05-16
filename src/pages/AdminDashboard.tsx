import React, { useState } from 'react';
import { Shield, Users, Building2, Store, CreditCard, AlertTriangle, Fingerprint, Activity, ChevronDown, Check } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans flex flex-col">
      {/* Top Navbar */}
      <header className="h-16 bg-[#0B0F19] border-b border-indigo-500/20 px-6 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold tracking-tight text-white leading-none">HERZAL ADMIN</h1>
            <p className="text-[10px] text-indigo-400 uppercase tracking-widest font-semibold mt-0.5">Mode Divin</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full flex items-center gap-2 text-xs font-medium">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            Système Opérationnel
          </div>
          <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold border border-white/20">
            SA
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Nav */}
        <aside className="w-64 bg-[#0B0F19] border-r border-white/5 overflow-y-auto">
          <div className="p-4 space-y-1">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-4 px-3">Écosystème</div>
            <NavMenu icon={<Activity size={18} />} label="Aperçu en Direct" active />
            <NavMenu icon={<Building2 size={18} />} label="Villes & Zones" />
            
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-6 px-3">Utilisateurs & Entités</div>
            <NavMenu icon={<Users size={18} />} label="Clients" />
            <NavMenu icon={<Store size={18} />} label="Entreprises" badge="3 en attente" />
            <NavMenu icon={<Shield size={18} />} label="Livreurs" />
            
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-6 px-3">Finances</div>
            <NavMenu icon={<CreditCard size={18} />} label="Transactions" />
            <NavMenu icon={<Fingerprint size={18} />} label="Abonnements" />
            
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-6 px-3">Sécurité</div>
            <NavMenu icon={<AlertTriangle size={18} className="text-yellow-500" />} label="Alertes Fraude" badge="12" />
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-[#050505] p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            
            {/* Header */}
            <div>
              <h2 className="text-3xl font-light tracking-tight">Aperçu Global</h2>
              <p className="text-gray-400 mt-1">Métriques de la plateforme sur l'ensemble des 5 villes opérationnelles.</p>
            </div>

            {/* Core Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <MetricCard title="Total Utilisateurs" value="1.2M" trend="+4.2%" sparkline />
              <MetricCard title="Entreprises Actives" value="4 850" trend="+12" />
              <MetricCard title="Livreurs Actifs" value="12 400" trend="-42" warning />
              <MetricCard title="Volume Quotidien" value="425k €" trend="+18.5%" />
            </div>

            {/* Business Approvals & Fraud */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              <div className="bg-[#111622] rounded-xl border border-white/5 overflow-hidden">
                <div className="p-5 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                  <h3 className="font-semibold">Approbations d'Entreprises en Attente</h3>
                  <button className="text-xs font-medium text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded">Voir Tout</button>
                </div>
                <div className="divide-y divide-white/5">
                  <ApprovalRow name="Mega Supermarket" type="Supermarché" location="Lagos, NG" />
                  <ApprovalRow name="Express Pharmacy" type="Santé" location="Nairobi, KE" />
                  <ApprovalRow name="Kigali Eats" type="Restaurant" location="Kigali, RW" />
                </div>
              </div>

              <div className="bg-[#111622] rounded-xl border border-red-500/20 overflow-hidden relative">
                <div className="p-5 border-b border-white/5 flex justify-between items-center bg-red-500/5">
                  <h3 className="font-semibold text-red-500 flex items-center gap-2"><AlertTriangle size={16} /> Alertes Fraude & Sécurité</h3>
                  <span className="text-xs font-bold bg-red-500 text-white px-2 py-0.5 rounded">HAUTE PRIORITÉ</span>
                </div>
                <div className="divide-y divide-white/5">
                  <AlertRow 
                    user="Livreur: David K." 
                    issue="Multiples tentatives d'usurpation de GPS détectées." 
                    time="il y a 10 min" 
                    severity="high" 
                  />
                  <AlertRow 
                    user="Client: US-4928" 
                    issue="Vélocité inhabituelle de paniers de grande valeur." 
                    time="il y a 42 min" 
                    severity="medium" 
                  />
                   <AlertRow 
                    user="Entreprise: Pizza Point" 
                    issue="L'image de preuve de livraison a échoué 5 fois." 
                    time="il y a 2 heures" 
                    severity="high" 
                  />
                </div>
              </div>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function NavMenu({ icon, label, active, badge }: any) {
  return (
    <a href="#" className={`flex items-center justify-between px-3 py-2.5 rounded-lg mb-1 transition-colors ${active ? 'bg-indigo-500/10 text-indigo-400' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
      <div className="flex items-center gap-3">
        <span className={active ? 'text-indigo-400' : 'text-gray-500'}>{icon}</span>
        <span className="text-sm font-medium">{label}</span>
      </div>
      {badge && (
        <span className="bg-white/10 text-white text-[10px] font-bold px-2 py-0.5 rounded">
          {badge}
        </span>
      )}
    </a>
  );
}

function MetricCard({ title, value, trend, warning, sparkline }: any) {
  return (
    <div className="bg-[#111622] p-5 rounded-xl border border-white/5 border-t-2 border-t-indigo-500/50">
      <h4 className="text-sm text-gray-400 font-medium tracking-wide mb-3">{title}</h4>
      <div className="flex items-end justify-between">
        <span className="text-3xl font-light tracking-tight">{value}</span>
        <span className={`text-xs font-bold px-2 py-1 rounded bg-white/5 ${warning ? 'text-red-400' : 'text-green-400'}`}>
          {trend}
        </span>
      </div>
    </div>
  );
}

function ApprovalRow({ name, type, location }: any) {
  return (
    <div className="p-4 flex items-center justify-between hover:bg-white/[0.02]">
      <div>
        <h4 className="font-semibold text-sm mb-0.5">{name}</h4>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="bg-white/10 px-1.5 py-0.5 rounded text-gray-300">{type}</span>
          <span>•</span>
          <span>{location}</span>
        </div>
      </div>
      <div className="flex gap-2">
        <button className="w-8 h-8 rounded bg-white/5 hover:bg-white/10 text-red-400 flex items-center justify-center transition">✕</button>
        <button className="w-8 h-8 rounded bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center transition"><Check size={16} /></button>
      </div>
    </div>
  );
}

function AlertRow({ user, issue, time, severity }: any) {
  return (
    <div className="p-4 flex gap-4 hover:bg-white/[0.02]">
      <div className="mt-0.5">
        <div className={`w-2 h-2 rounded-full ${severity === 'high' ? 'bg-red-500' : 'bg-yellow-500'}`}></div>
      </div>
      <div>
        <p className="text-sm font-semibold mb-0.5">{user}</p>
        <p className="text-sm text-gray-400 mb-1">{issue}</p>
        <p className="text-[10px] text-gray-500 uppercase font-medium">{time}</p>
      </div>
    </div>
  );
}
