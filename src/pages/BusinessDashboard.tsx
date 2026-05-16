import React, { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, List, Users, Bike, TrendingUp, Settings, Bell, Search, Menu, Package, ArrowUpRight, CheckCircle2, MoreVertical, Plus, Calendar, Palette } from 'lucide-react';

export default function BusinessDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  return (
    <div className="flex h-screen bg-[#050505] text-white font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className={`bg-[#0B0F19] border-r border-white/5 w-64 flex-shrink-0 transition-all duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full absolute'} relative z-20 flex flex-col`}>
        <div className="h-16 flex items-center px-6 border-b border-white/5 shrink-0">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-[#2563EB] to-[#22C55E] flex items-center justify-center font-bold mr-3">H</div>
          <span className="font-bold tracking-tight text-lg">HERZAL ONE</span>
        </div>
        
        <div className="p-4 flex-1 overflow-y-auto">
          <div className="mb-6">
            <div className="flex items-center gap-3 px-3 py-2 bg-white/5 rounded-lg border border-white/10">
              <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974&auto=format&fit=crop" className="w-8 h-8 rounded-full object-cover" />
              <div>
                <p className="text-sm font-semibold">Le Point Burger</p>
                <p className="text-[10px] text-gray-400">Partenaire Premium</p>
              </div>
            </div>
          </div>

          <nav className="space-y-1">
            <NavItem icon={<LayoutDashboard size={18} />} label="Tableau de Bord" path="/business" active={location.pathname === '/business'} />
            <NavItem icon={<ShoppingCart size={18} />} label="Commandes" path="/business/orders" badge="12" active={location.pathname === '/business/orders'} />
            <NavItem icon={<Package size={18} />} label="Produits" path="/business/products" active={location.pathname === '/business/products'} />
            <NavItem icon={<List size={18} />} label="Catégories" path="/business/categories" active={location.pathname.includes('/categories')} />
            <NavItem icon={<Users size={18} />} label="Clients" path="/business/customers" active={location.pathname.includes('/customers')} />
            <NavItem icon={<Palette size={18} />} label="Apparence" path="/business/appearance" active={location.pathname.includes('/appearance')} />
            <NavItem icon={<Bike size={18} />} label="Radar de Livraison" path="/business/radar" active={location.pathname.includes('/radar')} />
            <NavItem icon={<TrendingUp size={18} />} label="Finances" path="/business/finances" active={location.pathname.includes('/finances')} />
          </nav>
        </div>

        <div className="p-4 border-t border-white/5 shrink-0">
          <NavItem icon={<Settings size={18} />} label="Paramètres" path="/business/settings" active={location.pathname.includes('/settings')} />
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 border-b border-white/5 bg-[#0B0F19]/50 backdrop-blur-md flex items-center justify-between px-6 shrink-0 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-400 hover:text-white">
              <Menu size={20} />
            </button>
            <h2 className="font-semibold text-lg">
              {location.pathname === '/business' ? 'Aperçu du Tableau de Bord' : 
               location.pathname.includes('orders') ? 'Commandes' : 
               location.pathname.includes('appearance') ? 'Personnalisation Entreprise' : 'Produits'}
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input 
                type="text" 
                placeholder="Rechercher commandes, produits..." 
                className="bg-white/5 border border-white/10 rounded-md pl-9 pr-4 py-1.5 text-sm focus:outline-none focus:border-[#2563EB] text-white w-64"
              />
            </div>
            <button className="relative w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10">
              <Bell size={16} />
              <span className="absolute top-1.5 right-2 w-1.5 h-1.5 bg-[#2563EB] rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Scrollable Area */}
        <main className="flex-1 overflow-y-auto p-8 hide-scrollbar">
          <Routes>
            <Route index element={<Overview />} />
            <Route path="orders" element={<OrdersView />} />
            <Route path="products" element={<ProductsView />} />
            <Route path="appearance" element={<AppearanceView />} />
            <Route path="*" element={<div className="text-gray-400 flex items-center justify-center h-full">Vue en cours de développement...</div>} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function Overview() {
  const [showPromoModal, setShowPromoModal] = useState(false);
  
  return (
    <div className="max-w-6xl mx-auto">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard title="Revenus du Jour" value="1 245,00€" trend="+14.5%" trendUp />
        <StatCard title="Commandes Actives" value="12" subtitle="4 en cours de livraison" />
        <StatCard title="Commandes Terminées" value="148" trend="+5.2%" trendUp />
        <StatCard title="Note de la Boutique" value="4.8" subtitle="Basé sur 420 avis" />
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Recent Orders */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#111622] border border-white/5 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-white/5">
              <h3 className="font-semibold text-lg">Commandes en Direct</h3>
              <button className="text-sm text-[#2563EB] hover:text-blue-400">Voir Tout</button>
            </div>
            
            <div className="divide-y divide-white/5">
              <OrderItem 
                id="#ORD-8924" 
                customer="Sarah Jenkins" 
                items={3} 
                total="45,50€" 
                status="En préparation" 
                time="Il y a 5m" 
              />
              <OrderItem 
                id="#ORD-8923" 
                customer="Michael Chen" 
                items={1} 
                total="12,00€" 
                status="Prêt" 
                time="Il y a 12m" 
              />
              <OrderItem 
                id="#ORD-8922" 
                customer="Amina Diallo" 
                items={5} 
                total="89,20€" 
                status="En livraison" 
                time="Il y a 24m" 
              />
               <OrderItem 
                id="#ORD-8921" 
                customer="David O." 
                items={2} 
                total="24,50€" 
                status="Livré" 
                time="Il y a 1h" 
              />
            </div>
          </div>
        </div>

        {/* Right Column: AI Insights & Quick Actions */}
        <div className="space-y-6">
           <div className="bg-gradient-to-br from-[#1E293B] to-[#0F172A] border border-[#2563EB]/20 rounded-xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <TrendingUp className="w-32 h-32" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[#2563EB]">✨</span>
                <h3 className="font-semibold text-[#2563EB]">Rapports IA</h3>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed mb-4">
                La demande pour les <span className="text-white font-medium">Wraps Poulet Épicé</span> a augmenté de <span className="text-green-400">24%</span> aujourd'hui dans votre zone suite à des événements locaux. Envisagez de proposer un menu combo.
              </p>
              <button onClick={() => setShowPromoModal(true)} className="w-full bg-[#2563EB] hover:bg-blue-600 text-white rounded-lg py-2 text-sm font-medium transition-colors">
                {showPromoModal ? 'Promotion Créée !' : 'Créer une Promotion Combo'}
              </button>
            </div>
          </div>

          <div className="bg-[#111622] border border-white/5 rounded-xl p-5">
            <h3 className="font-semibold mb-4">Paramètres Rapides</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">Accepte les Commandes</span>
                <Toggle active={true} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">Acceptation Auto IA</span>
                <Toggle active={false} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">Livraison Activée</span>
                <Toggle active={true} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrdersView() {
  const [dateFilter, setDateFilter] = useState('Aujourd\'hui');

  return (
    <div className="max-w-6xl mx-auto">
       <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          <button className="bg-[#2563EB] px-4 py-2 rounded-lg text-sm font-medium">Tout (24)</button>
          <button className="bg-white/5 px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10">En préparation (4)</button>
          <button className="bg-white/5 px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10">Prêt (2)</button>
        </div>
        
        <div className="flex flex-wrap gap-1 bg-[#111622] rounded-lg p-1 border border-white/5 shadow-sm">
           {['Aujourd\'hui', 'Cette semaine', 'Ce mois'].map((filter) => (
             <button 
               key={filter}
               onClick={() => setDateFilter(filter)}
               className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${dateFilter === filter ? 'bg-[#2563EB]/20 text-[#2563EB]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
             >
               {filter}
             </button>
           ))}
           <button 
             onClick={() => setDateFilter('Personnalisé')}
             className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5 ${dateFilter === 'Personnalisé' ? 'bg-[#2563EB]/20 text-[#2563EB]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
           >
             <Calendar size={14} /> 
             <span className="hidden sm:inline">Personnalisé</span>
           </button>
        </div>
      </div>
      <div className="bg-[#111622] border border-white/5 rounded-xl overflow-hidden divide-y divide-white/5">
        <OrderItem id="#ORD-8924" customer="Sarah Jenkins" items={3} total="45,50€" status="En préparation" time="Il y a 5m" />
        <OrderItem id="#ORD-8925" customer="Ali C." items={2} total="18,00€" status="Nouvelle" time="Il y a 1m" action="Accepter" />
        <OrderItem id="#ORD-8923" customer="Michael Chen" items={1} total="12,00€" status="Prêt" time="Il y a 12m" />
        <OrderItem id="#ORD-8922" customer="Amina Diallo" items={5} total="89,20€" status="En livraison" time="Il y a 24m" />
      </div>
    </div>
  );
}

function ProductsView() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold">Catalogue</h3>
        <button onClick={() => alert('Fonctionnalité d\'ajout de produit à venir')} className="bg-[#22C55E] hover:bg-green-600 transition text-black font-semibold px-4 py-2 rounded-lg flex items-center gap-2 text-sm">
          <Plus size={16} /> Ajouter Produit
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { id: 1, name: "Double Cheese Burger", price: "12,50€", cat: "Fast Food", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1999&auto=format&fit=crop" },
          { id: 2, name: "Pizza Margherita", price: "14,00€", cat: "Italien", img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=2069&auto=format&fit=crop" },
          { id: 3, name: "Salade César", price: "9,50€", cat: "Healthy", img: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=2070&auto=format&fit=crop" },
          { id: 4, name: "Sushi Mix (12 pièces)", price: "18,90€", cat: "Japonais", img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=2070&auto=format&fit=crop" },
          { id: 5, name: "Tacos Poulet", price: "8,50€", cat: "Fast Food", img: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?q=80&w=2070&auto=format&fit=crop" }
        ].map((product) => (
          <div key={product.id} className="bg-[#111622] border border-white/5 rounded-xl p-4 flex gap-4">
            <div className="w-20 h-20 bg-white/5 rounded-lg overflow-hidden shrink-0">
               <img src={product.img} className="w-full h-full object-cover opacity-80" alt={product.name} />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h4 className="font-bold mb-1">{product.name}</h4>
                <button className="text-gray-500 hover:text-white"><MoreVertical size={16} /></button>
              </div>
              <p className="text-[#22C55E] font-bold mb-2">{product.price}</p>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-white/5 px-2 py-1 rounded">{product.cat}</span>
                 <Toggle active={true} /> 
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NavItem({ icon, label, path, active = false, badge }: any) {
  const navigate = useNavigate();
  return (
    <div onClick={() => navigate(path)} className={`flex items-center justify-between px-3 py-2.5 rounded-lg mb-1 cursor-pointer transition-colors ${active ? 'bg-[#2563EB]/10 text-[#2563EB]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
      <div className="flex items-center gap-3">
        <span className={active ? 'text-[#2563EB]' : 'text-gray-400'}>{icon}</span>
        <span className="text-sm font-medium">{label}</span>
      </div>
      {badge && (
        <span className="bg-[#2563EB] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
    </div>
  );
}

function StatCard({ title, value, trend, trendUp, subtitle }: any) {
  return (
    <div className="bg-[#111622] border border-white/5 rounded-xl p-5 hover:border-white/10 transition-colors">
      <h4 className="text-gray-400 text-sm font-medium mb-2">{title}</h4>
      <div className="flex items-end justify-between">
        <span className="text-3xl font-light tracking-tight">{value}</span>
        {trend && (
          <span className={`flex items-center text-sm font-medium ${trendUp ? 'text-green-500' : 'text-red-500'}`}>
            {trendUp ? <ArrowUpRight className="w-4 h-4 mr-1" /> : null}
            {trend}
          </span>
        )}
      </div>
      {subtitle && <p className="text-xs text-gray-500 mt-2">{subtitle}</p>}
    </div>
  );
}

function OrderItem({ id, customer, items, total, status, time, action }: any) {
  const [currentStatus, setCurrentStatus] = useState(status);
  
  const getStatusColor = () => {
    switch(currentStatus) {
      case 'Nouvelle': return 'bg-[#2563EB]/10 text-[#2563EB] border-[#2563EB]/20';
      case 'En préparation': return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'Prêt': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'En livraison': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'Livré': return 'bg-green-500/10 text-green-500 border-green-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  return (
    <div className="flex items-center justify-between p-4 hover:bg-white/[0.02] transition-colors">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center font-mono text-xs font-bold text-gray-300">
          {id.replace('#ORD-', '')}
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-sm">{customer}</span>
            <span className="text-xs text-gray-500 flex items-center"><CheckCircle2 className="w-3 h-3 mr-1 text-green-500" />Utilisateur Vérifié</span>
          </div>
          <p className="text-xs text-gray-400">{items} articles • {time}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="text-right">
          <p className="font-semibold text-sm">{total}</p>
          <p className="text-[10px] text-gray-500 font-medium">Payé via Portefeuille</p>
        </div>
        {action && currentStatus === 'Nouvelle' ? (
          <button 
            onClick={() => setCurrentStatus('En préparation')}
            className="px-4 py-1.5 rounded text-xs font-bold bg-[#2563EB] text-white hover:bg-blue-600 transition"
          >
            {action}
          </button>
        ) : (
          <div className={`px-2.5 py-1 rounded text-xs font-medium border uppercase tracking-wider ${getStatusColor()}`}>
            {currentStatus}
          </div>
        )}
      </div>
    </div>
  );
}

function Toggle({ active: initialActive }: { active: boolean }) {
  const [active, setActive] = useState(initialActive);
  return (
    <div onClick={() => setActive(!active)} className={`w-10 h-6 rounded-full p-1 cursor-pointer transition-colors ${active ? 'bg-[#22C55E]' : 'bg-gray-700'}`}>
      <div className={`w-4 h-4 bg-white rounded-full transition-transform ${active ? 'translate-x-4' : 'translate-x-0'}`}></div>
    </div>
  );
}

function AppearanceView() {
  return (
    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
      <div className="flex-1 space-y-6">
        <h3 className="text-xl font-bold mb-4">Personnalisation de votre entreprise</h3>
        
        <div className="bg-[#111622] rounded-xl p-6 border border-white/5 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Logo de l'entreprise</label>
              <div className="flex items-center gap-4">
                 <div className="w-16 h-16 bg-[#050505] border border-white/10 rounded-xl overflow-hidden flex items-center justify-center">
                   <span className="text-gray-500 text-xs">Upload</span>
                 </div>
                 <button className="bg-[#2563EB]/20 text-[#2563EB] hover:bg-[#2563EB]/30 px-4 py-2 rounded-lg text-sm font-semibold transition-colors">Parcourir</button>
              </div>
            </div>
            
            <div className="space-y-4 border-l border-white/5 pl-6">
              <label className="block text-sm font-semibold">Couleurs de la boutique</label>
              <div className="flex justify-between items-center bg-[#050505] p-2 rounded-lg border border-white/5">
                <span className="text-sm">Couleur principale</span>
                <div className="w-6 h-6 rounded bg-[#F97316] ring-1 ring-white/20"></div>
              </div>
              <div className="flex justify-between items-center bg-[#050505] p-2 rounded-lg border border-white/5">
                <span className="text-sm">Bouton de paiement</span>
                <div className="w-6 h-6 rounded bg-[#22C55E] ring-1 ring-white/20"></div>
              </div>
            </div>
          </div>
          
          <div className="pt-6 border-t border-white/5">
             <div className="flex justify-between items-center mb-2">
                 <label className="block text-sm font-semibold">Image de couverture</label>
             </div>
             <div className="h-32 bg-[#050505] border border-white/10 border-dashed rounded-xl flex items-center justify-center cursor-pointer hover:bg-white/5 transition-colors">
              <div className="text-center">
                 <p className="text-sm text-[#2563EB] font-semibold">Cliquez pour uploader</p>
                 <p className="text-xs text-gray-400 mt-1">PNG, JPG jusqu'à 5MB</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex justify-end">
           <button className="bg-[#22C55E] hover:bg-green-600 px-6 py-2.5 rounded-lg text-black font-semibold shadow-lg shadow-green-500/20">
             Enregistrer les modifications
           </button>
        </div>
      </div>
      
      <div className="w-full lg:w-80 shrink-0">
        <label className="block text-sm font-semibold mb-4 text-center">Aperçu de votre boutique</label>
        <div className="bg-[#111622] rounded-[30px] border-4 border-gray-800 overflow-hidden shadow-2xl pb-16 mx-auto max-w-[320px]">
          <div className="h-32 bg-gradient-to-tr from-[#F97316] to-[#7C2D12] relative">
            <div className="absolute -bottom-8 left-4 w-16 h-16 bg-black rounded-xl border-2 border-[#111622] flex items-center justify-center">
              <span className="text-xs font-bold text-white/50">LOGO</span>
            </div>
          </div>
          <div className="pt-10 px-5">
            <h4 className="font-bold text-xl">Le Point Burger</h4>
            <div className="flex gap-2 text-xs text-gray-400 mt-1 mb-4">
               <span>4.8 (120 avis)</span> • <span>Fast Food</span>
            </div>
            
            <div className="flex gap-2 mb-6">
              <div className="px-3 py-1 bg-white/5 rounded-full text-xs font-semibold">Burgers</div>
              <div className="px-3 py-1 bg-white/5 rounded-full text-xs font-semibold">Boissons</div>
            </div>
            
            <div className="space-y-3">
               <div className="flex bg-[#050505]/50 rounded-xl p-2 gap-3 h-20">
                 <div className="w-16 h-16 bg-gray-800 rounded-lg shrink-0"></div>
                 <div className="flex-1 py-1">
                   <div className="h-3 w-3/4 bg-white/20 rounded mb-2"></div>
                   <div className="h-2 w-1/2 bg-white/10 rounded"></div>
                   <div className="mt-3 flex justify-between">
                     <span className="text-[#22C55E] font-bold text-sm">6,50€</span>
                     <div className="bg-[#F97316] w-5 h-5 rounded flex items-center justify-center"><Plus className="w-3 h-3 text-white" /></div>
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
