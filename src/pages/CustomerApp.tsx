import React, { useState, useEffect, createContext, useContext } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Search, MapPin, Mic, ShoppingBag, Home, Compass, Clock, User, Mic as MicIcon, Bell, ChevronRight, Star, Clock3, Bike, LocateFixed, ArrowLeft, CheckCircle2, Minus, Plus, Trash2, Utensils, ShoppingCart, Pill, Package, Car, Scissors, Wallet, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CartContext = createContext<any>(null);

export default function CustomerApp() {
  const location = useLocation();
  const isBusinessView = location.pathname.includes('/business/');
  const isCartView = location.pathname.includes('/cart');
  const [cart, setCart] = useState<any[]>([]);

  const addToCart = (product: any) => {
    setCart(prev => {
      const existing = prev.find(p => p.name === product.name);
      if (existing) {
        return prev.map(p => p.name === product.name ? { ...p, qty: p.qty + 1 } : p);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (name: string) => {
    setCart(prev => prev.filter(p => p.name !== name));
  };

  const updateQty = (name: string, delta: number) => {
    setCart(prev => prev.map(p => {
      if (p.name === name) {
        const newQty = Math.max(1, p.qty + delta);
        return { ...p, qty: newQty };
      }
      return p;
    }));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, setCart }}>
      <div className="bg-[#0B0F19] min-h-screen text-white max-w-md mx-auto relative overflow-hidden flex flex-col font-sans">
        <Routes>
          <Route index element={<HomeFeed />} />
          <Route path="explore" element={<ExploreView />} />
          <Route path="orders" element={<OrdersView />} />
          <Route path="profile" element={<ProfileView />} />
          <Route path="profile/history" element={<HistoryView />} />
          <Route path="profile/addresses" element={<AddressesView />} />
          <Route path="profile/favorites" element={<FavoritesView />} />
          <Route path="profile/notifications" element={<NotificationsView />} />
          <Route path="business/:id" element={<BusinessView />} />
          <Route path="cart" element={<CartView />} />
        </Routes>
        {!isBusinessView && !isCartView && <BottomNav />}
      </div>
    </CartContext.Provider>
  );
}

function HomeFeed() {
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [showPremiumToast, setShowPremiumToast] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="flex-1 overflow-y-auto pb-24 hide-scrollbar">
      {/* Header */}
      <div className="px-5 pt-8 pb-4 sticky top-0 bg-[#0B0F19]/90 backdrop-blur-xl z-20">
        <div className="flex justify-between items-center mb-6">
          <div onClick={() => navigate('/customer/profile/addresses')} className="cursor-pointer group">
            <p className="text-gray-400 text-sm font-medium group-hover:text-gray-300 transition-colors">Livraison à</p>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-[#2563EB]" />
              <h1 className="text-white font-bold text-lg group-hover:text-[#2563EB] transition-colors">Kigali, Rwanda</h1>
              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
            </div>
          </div>
          <motion.div onClick={() => navigate('/customer/profile/notifications')} whileTap={{ scale: 0.9 }} className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center relative cursor-pointer">
            <Bell className="w-5 h-5 text-white" />
            <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-[#0B0F19]"></div>
          </motion.div>
        </div>

        {/* Good Morning / Premium Banner */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-1">Bonjour, Rufin 👋</h2>
          <p className="text-sm text-gray-400">Que cherchez-vous aujourd'hui ?</p>
        </div>

        {/* Improved Universal Search Bar */}
        <div className="bg-[#111622]/80 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative mb-2">
          {/* Main Search */}
          <div className="flex items-center px-5 h-16 border-b border-white/5 relative bg-white/[0.02]">
            <Search className="w-5 h-5 text-gray-400 mr-4 shrink-0" />
            <input 
              type="text" 
              placeholder="Restaurants, supermarchés, pharmacie..." 
              className="bg-transparent border-none outline-none text-white w-full placeholder:text-gray-500 font-medium text-base h-full"
              onKeyDown={(e) => {
                if (e.key === 'Enter') navigate('/customer/explore');
              }}
            />
            <motion.button 
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsVoiceActive(true)}
              className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563EB] to-purple-600 flex items-center justify-center text-white ml-2 shrink-0 shadow-[0_0_15px_rgba(37,99,235,0.4)] relative"
            >
              <Mic className="w-4 h-4" />
              <div className="absolute inset-0 rounded-full border border-white/30 animate-pulse"></div>
            </motion.button>
          </div>
          
          {/* Address Search */}
          <div className="flex items-center px-5 h-14 bg-black/20">
            <MapPin className="w-4 h-4 text-[#2563EB] mr-4 shrink-0" />
            <input 
              type="text" 
              id="address-search-input"
              placeholder="Adresse de livraison ou destination..." 
              className="bg-transparent border-none outline-none text-gray-200 text-sm w-full placeholder:text-gray-500 h-full"
              onKeyDown={(e) => {
                if (e.key === 'Enter') navigate('/customer/explore');
              }}
            />
            <button 
              onClick={() => {
                const input = document.getElementById('address-search-input') as HTMLInputElement;
                if (input) {
                  input.value = "Localisation en cours...";
                  setTimeout(() => {
                    input.value = "Kigali, Rwanda (Position actuelle)";
                  }, 1000);
                }
              }}
              className="px-3 py-1.5 flex items-center gap-2 bg-[#2563EB]/10 hover:bg-[#2563EB]/20 transition-colors rounded-xl text-[#2563EB] shrink-0 active:scale-95 text-xs font-semibold"
            >
              <LocateFixed className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Localiser</span>
            </button>
          </div>
        </div>
      </div>

      {/* Premium Toast Content */}
      <AnimatePresence>
        {showPremiumToast && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 left-5 right-5 bg-gradient-to-r from-[#2563EB] to-purple-600 p-4 rounded-2xl z-50 shadow-2xl flex items-center gap-3"
          >
            <Star className="w-6 h-6 text-yellow-400 fill-yellow-400 shrink-0" />
            <div>
              <p className="font-bold text-white text-sm">Abonnement Premium</p>
              <p className="text-white/80 text-xs text-balance">Fonctionnalité d'abonnement en cours de développement. Vous serez notifié lors du lancement !</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Voice Assistant Modal Overlay */}
      <AnimatePresence>
        {isVoiceActive && (
          <VoiceAssistantModal onClose={() => setIsVoiceActive(false)} />
        )}
      </AnimatePresence>

      <div className="px-5">
        {/* Categories Grid */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <CategoryItem icon={<Utensils className="w-7 h-7 text-orange-400" strokeWidth={1.5} />} label="Repas" color="bg-orange-500/10 hover:bg-orange-500/20" ringColor="hover:ring-orange-500/50" shadowColor="hover:shadow-[0_0_15px_rgba(249,115,22,0.3)]" onClick={() => navigate('/customer/explore')} />
          <CategoryItem icon={<ShoppingCart className="w-7 h-7 text-green-400" strokeWidth={1.5} />} label="Épicerie" color="bg-green-500/10 hover:bg-green-500/20" ringColor="hover:ring-green-500/50" shadowColor="hover:shadow-[0_0_15px_rgba(34,197,94,0.3)]" onClick={() => navigate('/customer/explore')} />
          <CategoryItem icon={<Pill className="w-7 h-7 text-blue-400" strokeWidth={1.5} />} label="Pharmacie" color="bg-blue-500/10 hover:bg-blue-500/20" ringColor="hover:ring-blue-500/50" shadowColor="hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]" onClick={() => navigate('/customer/explore')} />
          <CategoryItem icon={<Package className="w-7 h-7 text-purple-400" strokeWidth={1.5} />} label="Colis" color="bg-purple-500/10 hover:bg-purple-500/20" ringColor="hover:ring-purple-500/50" shadowColor="hover:shadow-[0_0_15px_rgba(168,85,247,0.3)]" onClick={() => navigate('/customer/explore')} />
          <CategoryItem icon={<Car className="w-7 h-7 text-yellow-400" strokeWidth={1.5} />} label="Transport" color="bg-yellow-500/10 hover:bg-yellow-500/20" ringColor="hover:ring-yellow-500/50" shadowColor="hover:shadow-[0_0_15px_rgba(234,179,8,0.3)]" onClick={() => navigate('/customer/explore')} />
          <CategoryItem icon={<Scissors className="w-7 h-7 text-pink-400" strokeWidth={1.5} />} label="Beauté" color="bg-pink-500/10 hover:bg-pink-500/20" ringColor="hover:ring-pink-500/50" shadowColor="hover:shadow-[0_0_15px_rgba(236,72,153,0.3)]" onClick={() => navigate('/customer/explore')} />
          <CategoryItem icon={<Wallet className="w-7 h-7 text-[#2563EB]" strokeWidth={1.5} />} label="Payer" color="bg-[#2563EB]/10 hover:bg-[#2563EB]/20" ringColor="hover:ring-[#2563EB]/50" shadowColor="hover:shadow-[0_0_15px_rgba(37,99,235,0.3)]" onClick={() => navigate('/customer/explore')} />
          <CategoryItem icon={<Sparkles className="w-7 h-7 text-gray-300" strokeWidth={1.5} />} label="Plus" color="bg-white/5 hover:bg-white/10" ringColor="hover:ring-white/30" shadowColor="hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]" onClick={() => navigate('/customer/explore')} />
        </div>

        {/* Premium Membership Card */}
        <div className="bg-gradient-to-r from-[#1E293B] to-[#0F172A] border border-white/10 rounded-3xl p-5 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Star className="w-24 h-24" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-[#2563EB] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded text-white inline-block">HERZAL PREMIUM</span>
            </div>
            <h3 className="text-xl font-bold mb-1">Livraison gratuite sur tout</h3>
            <p className="text-sm text-gray-400 mb-4">Plus 5% de cashback sur toutes vos courses et commandes.</p>
            <motion.button 
              whileTap={{ scale: 0.95 }} 
              onClick={() => {
                setShowPremiumToast(true);
                setTimeout(() => setShowPremiumToast(false), 4000);
              }}
              className="bg-white text-black text-sm font-semibold py-2 px-5 rounded-full hover:bg-gray-200 transition"
            >
              Devenir Premium
            </motion.button>
          </div>
        </div>

        {/* Featured Restaurants / Businesses Carousel */}
        <div className="mb-8">
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-xl font-bold">À la une près de chez vous</h3>
            <button onClick={() => navigate('/customer/explore')} className="text-[#2563EB] hover:text-blue-400 transition-colors text-sm font-medium">Voir tout</button>
          </div>

          <div className="flex overflow-x-auto gap-4 pb-4 hide-scrollbar -mx-5 px-5">
            <BusinessCard 
              name="Chicken Republic" 
              category="Restauration Rapide" 
              rating={4.8} 
              time="15-25 min" 
              deliveryFee="Gratuit" 
              image="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2070&auto=format&fit=crop"
              isPremium={true}
              onClick={() => navigate('/customer/business/chicken')}
            />
            <BusinessCard 
              name="Green Supermarket" 
              category="Supermarché" 
              rating={4.5} 
              time="30-45 min" 
              deliveryFee="1.50€" 
              image="https://images.unsplash.com/photo-1578916171728-46686eac8d58?q=80&w=1974&auto=format&fit=crop"
              onClick={() => navigate('/customer/business/green')}
            />
             <BusinessCard 
              name="Kigali Pharmacy" 
              category="Santé" 
              rating={4.9} 
              time="10-15 min" 
              deliveryFee="Gratuit" 
              image="https://images.unsplash.com/photo-1585435557343-3b092031a831?q=80&w=2070&auto=format&fit=crop"
              isPremium={true}
              onClick={() => navigate('/customer/business/pharma')}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function CategoryItem({ icon, label, color, ringColor, shadowColor, onClick }: { icon: React.ReactNode, label: string, color: string, ringColor?: string, shadowColor?: string, onClick?: () => void }) {
  return (
    <div onClick={onClick} className="flex flex-col items-center gap-2 cursor-pointer group">
      <div className={`w-16 h-16 rounded-[22px] ${color} ${ringColor ? `ring-1 ${ringColor}` : 'border border-white/5'} ${shadowColor || ''} flex items-center justify-center group-hover:scale-110 group-hover:shadow-lg transition-all duration-300 relative overflow-hidden`}>
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        {icon}
      </div>
      <span className="text-xs font-semibold text-gray-300 group-hover:text-white transition-colors">{label}</span>
    </div>
  );
}

function BusinessCard({ name, category, rating, time, deliveryFee, image, isPremium = false, onClick }: any) {
  return (
    <div onClick={onClick} className="bg-[#151B2B] rounded-2xl overflow-hidden min-w-[260px] border border-white/5 cursor-pointer hover:border-white/20 transition-colors">
      <div className="h-36 relative">
        <img src={image} className="w-full h-full object-cover" alt={name} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#151B2B] to-transparent"></div>
        {isPremium && (
          <div className="absolute top-3 left-3 bg-[#2563EB] text-white text-[10px] font-bold px-2 py-1 rounded-md">
            PARTENAIRE PREMIUM
          </div>
        )}
        <div className="absolute top-3 right-3 bg-white/10 backdrop-blur-md rounded-full px-2 py-1 flex items-center gap-1">
          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
          <span className="text-xs font-bold text-white">{rating}</span>
        </div>
      </div>
      <div className="p-4 pt-2">
        <h4 className="font-bold text-lg mb-1">{name}</h4>
        <p className="text-xs text-gray-400 mb-3">{category}</p>
        <div className="flex items-center gap-4 text-xs text-gray-300">
          <div className="flex items-center gap-1">
            <Clock3 className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>{time}</span>
          </div>
          <div className="flex items-center gap-1">
            <Bike className="w-3.5 h-3.5 text-[#22C55E]" />
            <span>{deliveryFee}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function VoiceAssistantModal({ onClose }: { onClose: () => void }) {
  const [status, setStatus] = useState("Je t'écoute...");
  const [transcribed, setTranscribed] = useState("Herzal, aide-moi à commander...");
  
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setTranscribed("Je cherche les meilleurs repas près de vous...");
      setStatus("Recherche en cours...");
    }, 2500);
    const timer2 = setTimeout(() => {
      onClose(); // Auto close
    }, 5000);
    return () => { clearTimeout(timer); clearTimeout(timer2); };
  }, [onClose]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col bg-[#0B0F19]"
    >
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
      
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 translate-y-1/2 w-[300px] h-[300px] bg-[#22C55E]/20 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/4 w-[300px] h-[300px] bg-[#2563EB]/20 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="flex-1 flex flex-col pt-16 px-6 relative z-10">
        <button onClick={onClose} className="absolute top-8 left-5 text-gray-400 hover:text-white transition-colors w-10 h-10 flex items-center justify-center bg-white/5 rounded-full backdrop-blur-md border border-white/10">
          <ArrowLeft className="w-5 h-5" />
        </button>
        
        {/* Glowing Indicator */}
        <div className="flex-1 flex flex-col items-center justify-center relative min-h-[400px]">
          <div className="relative flex items-center justify-center mb-10 w-40 h-40">
            {/* Ripples */}
            <motion.div 
              animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
              className="absolute w-40 h-40 rounded-full border border-[#22C55E]/50"
            ></motion.div>
            <motion.div 
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
              className="absolute w-40 h-40 rounded-full border border-[#2563EB]/50"
            ></motion.div>
            
            {/* Mic Button */}
            <div className="relative z-10 w-32 h-32 rounded-full bg-gradient-to-tr from-[#050505] to-[#111622] flex items-center justify-center shadow-[0_0_80px_rgba(34,197,94,0.3)] border border-white/5 backdrop-blur-xl">
               <MicIcon className="w-16 h-16 text-transparent bg-clip-text bg-gradient-to-b from-[#22C55E] to-[#2563EB] stroke-[#22C55E]" strokeWidth={1} style={{ filter: "drop-shadow(0 0 10px rgba(34,197,94,0.6))" }} />
            </div>
          </div>
          
          <p className="text-[#2563EB] font-bold text-lg mb-8 uppercase tracking-widest">{status}</p>

          {/* AI Conversation Preview */}
          <div className="w-full max-w-sm space-y-4">
             {transcribed && (
               <motion.div 
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="bg-white/10 backdrop-blur-md border border-white/10 text-white px-5 py-4 rounded-2xl rounded-tr-sm text-sm"
               >
                 {transcribed}
               </motion.div>
             )}
          </div>
        </div>

        <div className="flex justify-center pb-12">
          <div className="w-16 h-16 bg-[#2563EB] hover:bg-blue-600 rounded-full flex items-center justify-center cursor-pointer shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all active:scale-95">
            <MicIcon className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function CartView() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQty, setCart } = useContext(CartContext);
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderStep, setOrderStep] = useState(0);

  useEffect(() => {
    if (isOrdering) {
      const stepsCount = 5;
      
      const stepTimeout = setInterval(() => {
        setOrderStep(prev => {
          if (prev < stepsCount - 1) return prev + 1;
          clearInterval(stepTimeout);
          return prev;
        });
      }, 1000);

      const navTimeout = setTimeout(() => {
        setCart([]);
        navigate('/customer/orders');
      }, stepsCount * 1000 + 500);

      return () => {
        clearInterval(stepTimeout);
        clearTimeout(navTimeout);
      };
    }
  }, [isOrdering, navigate, setCart]);

  const subtotal = cart.reduce((sum: number, item: any) => sum + (parseFloat(item.price.replace('€', '')) * item.qty), 0);
  const fee = subtotal > 0 ? 1.50 : 0;
  const total = subtotal + fee;

  const handleOrder = () => {
    setIsOrdering(true);
  };

  if (cart.length === 0 && !isOrdering) {
    return (
      <div className="flex-1 bg-[#0B0F19] flex flex-col items-center justify-center px-5">
        <button onClick={() => navigate(-1)} className="absolute top-6 left-5 w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors z-10">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <ShoppingBag className="w-20 h-20 text-white/10 mb-6" />
        <h2 className="text-2xl font-bold mb-2">Panier Vide</h2>
        <p className="text-gray-400 text-center mb-8">Vous n'avez pas encore ajouté d'articles.</p>
        <button onClick={() => navigate('/customer')} className="bg-[#2563EB] py-3 px-8 rounded-full font-bold">Parcourir les boutiques</button>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-[#0B0F19] overflow-y-auto pb-32 relative">
      <AnimatePresence>
        {isOrdering && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#0B0F19] flex flex-col items-center justify-center p-6 text-center"
          >
              <motion.div
                 initial={{ scale: 0.8, opacity: 0 }}
                 animate={{ scale: 1, opacity: 1 }}
                 className="w-32 h-32 rounded-full bg-gradient-to-br from-[#2563EB]/20 to-purple-600/20 flex items-center justify-center mb-8 relative"
              >
                  <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-[#2563EB] animate-spin"></div>
                  {orderStep >= 1 ? <CheckCircle2 className="w-12 h-12 text-[#22C55E]" /> : <Wallet className="w-12 h-12 text-[#2563EB]" />}
              </motion.div>
              
              <h3 className="text-2xl font-bold text-white mb-2">
                 {orderStep === 0 && "Sécurisation..."}
                 {orderStep === 1 && "Paiement confirmé !"}
                 {orderStep === 2 && "Transmission..."}
                 {orderStep === 3 && "Préparation..."}
                 {orderStep === 4 && "Recherche de livreur"}
              </h3>
              <p className="text-gray-400 text-sm mb-12 h-10 w-full max-w-xs">
                 {orderStep === 0 && "Veuillez patienter pendant que nous traitons votre paiement."}
                 {orderStep === 1 && "Votre transaction a été validée avec succès."}
                 {orderStep === 2 && "Le commerçant reçoit votre commande."}
                 {orderStep === 3 && "Le commerçant prépare vos articles."}
                 {orderStep === 4 && "Nous cherchons le meilleur livreur pour vous."}
              </p>
              
              <div className="w-full max-w-xs bg-white/10 h-2 rounded-full overflow-hidden">
                 <motion.div 
                    className="h-full bg-gradient-to-r from-[#2563EB] to-purple-600"
                    initial={{ width: "0%" }}
                    animate={{ width: `${(orderStep / 4) * 100}%` }}
                    transition={{ ease: "easeInOut", duration: 0.8 }}
                 />
              </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="sticky top-0 bg-[#0B0F19]/90 backdrop-blur-md z-10 px-5 pt-8 pb-4 border-b border-white/5 flex items-center justify-center">
         <button onClick={() => navigate(-1)} className="absolute top-8 left-5 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-lg font-bold">Votre Panier</h2>
      </div>

      <div className="px-5 pt-6 divide-y divide-white/5">
        {cart.map((item: any, i: number) => (
          <div key={i} className="py-4 flex gap-4">
            <div className="flex flex-col items-center bg-white/5 rounded-lg p-1 shrink-0 h-24">
              <button onClick={() => updateQty(item.name, 1)} className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-md transition"><Plus className="w-4 h-4" /></button>
              <span className="font-bold flex-1 flex items-center justify-center text-sm">{item.qty}</span>
              <button 
                onClick={() => item.qty > 1 ? updateQty(item.name, -1) : removeFromCart(item.name)} 
                className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-md text-gray-400 hover:text-red-400 transition"
              >
                {item.qty === 1 ? <Trash2 className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
              </button>
            </div>
            <div>
              <h4 className="font-bold mb-1">{item.name}</h4>
              <p className="text-sm font-bold text-[#22C55E] mb-2">{item.price}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="px-5 mt-6 mb-8">
        <div className="bg-[#151B2B] rounded-2xl p-5 border border-white/5 space-y-3">
           <div className="flex justify-between text-sm text-gray-400">
             <span>Sous-total</span>
             <span>{subtotal.toFixed(2)}€</span>
           </div>
           <div className="flex justify-between text-sm text-gray-400 border-b border-white/5 pb-3">
             <span>Frais de livraison</span>
             <span>{fee.toFixed(2)}€</span>
           </div>
           <div className="flex justify-between font-bold text-lg pt-1">
             <span>Total</span>
             <span>{total.toFixed(2)}€</span>
           </div>
        </div>
      </div>

      {/* Payment Methods Section */}
      <div className="px-5 mb-32">
        <h3 className="font-bold mb-4 text-gray-200">Méthodes de paiement</h3>
        <div className="space-y-3">
          <label className="flex items-center justify-between bg-[#151B2B] p-4 rounded-xl border border-white/5 cursor-pointer hover:border-white/10 transition">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-500">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
              </div>
              <span className="font-semibold text-sm">Mobile Money</span>
            </div>
            <input type="radio" name="payment" className="w-4 h-4 text-[#22C55E] bg-gray-900 border-gray-600 focus:ring-[#22C55E]" defaultChecked />
          </label>
          <label className="flex items-center justify-between bg-[#151B2B] p-4 rounded-xl border border-white/5 cursor-pointer hover:border-white/10 transition">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center text-purple-500">
                 <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
              </div>
              <span className="font-semibold text-sm">Carte bancaire</span>
            </div>
            <input type="radio" name="payment" className="w-4 h-4 text-[#22C55E] bg-gray-900 border-gray-600 focus:ring-[#22C55E]" />
          </label>
          <label className="flex items-center justify-between bg-[#151B2B] p-4 rounded-xl border border-white/5 cursor-pointer hover:border-white/10 transition">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center text-green-500">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              </div>
              <span className="font-semibold text-sm">Paiement à la livraison</span>
            </div>
            <input type="radio" name="payment" className="w-4 h-4 text-[#22C55E] bg-gray-900 border-gray-600 focus:ring-[#22C55E]" />
          </label>
        </div>
      </div>

       <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-5 z-50 bg-gradient-to-t from-[#0B0F19] pointer-events-none">
          <button 
            disabled={isOrdering}
            onClick={handleOrder}
            className="pointer-events-auto w-full bg-[#22C55E] hover:bg-green-600 disabled:bg-[#22C55E]/50 transition-colors text-black rounded-2xl py-4 px-6 font-bold shadow-2xl flex items-center justify-center"
          >
            Checkout
          </button>
        </div>
    </div>
  );
}

function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-[#0B0F19]/90 backdrop-blur-xl border-t border-white/5 pb-8 pt-4 px-6 flex justify-between items-center z-40">
      <NavItem icon={<Home className="w-6 h-6" />} label="Accueil" active={path === '/customer'} onClick={() => navigate('/customer')} />
      <NavItem icon={<Compass className="w-6 h-6" />} label="Explorer" active={path === '/customer/explore'} onClick={() => navigate('/customer/explore')} />
      <NavItem icon={<ShoppingBag className="w-6 h-6" />} label="Commandes" active={path === '/customer/orders'} onClick={() => navigate('/customer/orders')} />
      <NavItem icon={<User className="w-6 h-6" />} label="Profil" active={path === '/customer/profile'} onClick={() => navigate('/customer/profile')} />
    </div>
  );
}

function NavItem({ icon, label, active = false, onClick }: any) {
  return (
    <div onClick={onClick} className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${active ? 'text-[#2563EB]' : 'text-gray-500 hover:text-gray-300'}`}>
      <motion.div whileTap={{ scale: 0.8 }}>
        {icon}
      </motion.div>
      <span className="text-[10px] font-bold">{label}</span>
      {active && <motion.div layoutId="nav-dot" className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-0.5"></motion.div>}
    </div>
  );
}

function ExploreView() {
  const [search, setSearch] = useState('');

  return (
    <div className="flex-1 flex flex-col relative">
      {/* Fake GPS Map Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" className="w-full h-full object-cover opacity-60" alt="Map" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19] via-transparent to-[#0B0F19]"></div>
      </div>

      <div className="relative z-10 flex-1 flex flex-col pt-8 px-5 pb-24">
        {/* Top Search Bar */}
        <div className="bg-[#111622]/90 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center px-4 h-14 shadow-2xl mb-6">
          <Search className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
          <input 
            type="text" 
            placeholder="Rechercher sur la carte..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent border-none outline-none text-white w-full placeholder:text-gray-500 font-medium"
          />
          <button className="p-2 bg-[#2563EB]/20 text-[#2563EB] hover:bg-[#2563EB]/30 transition-colors rounded-lg shrink-0 ml-2">
            <LocateFixed className="w-4 h-4" />
          </button>
        </div>

        {/* Interactive GPS Pins */}
        <div className="relative flex-1">
          {/* Driver Pin */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute top-[20%] left-[30%] flex flex-col items-center"
          >
            <div className="bg-[#2563EB] p-2.5 rounded-full shadow-[0_0_20px_rgba(37,99,235,0.8)] border-2 border-white relative">
              <Bike className="w-5 h-5 text-white" />
              <div className="absolute -inset-2 border-2 border-[#2563EB] rounded-full animate-ping opacity-30"></div>
            </div>
          </motion.div>

          {/* Restaurant Pin */}
          <div className="absolute top-[45%] left-[65%] flex flex-col items-center">
            <div className="bg-[#22C55E] p-2 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.6)] border-2 border-white cursor-pointer hover:scale-110 transition-transform">
              <Utensils className="w-4 h-4 text-white" />
            </div>
            <div className="mt-1 bg-[#111622]/90 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-bold border border-white/10 whitespace-nowrap shadow-xl">
              Chicken Republic
            </div>
          </div>
          
          {/* Pharmacy Pin */}
          <div className="absolute top-[65%] left-[25%] flex flex-col items-center">
            <div className="bg-blue-500 p-2 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.6)] border-2 border-white cursor-pointer hover:scale-110 transition-transform">
              <Pill className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>

        {/* Bottom Sheet Info */}
        <div className="bg-[#111622]/95 backdrop-blur-xl border border-white/10 p-5 rounded-3xl mt-auto shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-[#2563EB] rounded-full blur-[60px] opacity-10"></div>
           <h3 className="font-bold text-lg flex items-center gap-2 mb-2"><Compass className="w-5 h-5 text-[#2563EB]" /> Autour de vous</h3>
           <p className="text-sm text-gray-400 mb-5">Découvrez les lieux à proximité.</p>
           <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
             {['Restaurants', 'Pharmacies', 'Supermarchés', 'Livraison Colis'].map(cat => (
               <button key={cat} className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors">
                 {cat}
               </button>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}

function OrdersView() {
  const [ratingModalOpen, setRatingModalOpen] = useState(false);
  const [trackingModalOpen, setTrackingModalOpen] = useState(false);
  const [rated, setRated] = useState(false);
  const [driverRating, setDriverRating] = useState(0);
  const [deliveryRating, setDeliveryRating] = useState(0);
  const [comment, setComment] = useState('');
  const [hoverDriver, setHoverDriver] = useState(0);
  const [hoverDelivery, setHoverDelivery] = useState(0);

  const handleSubmitRating = () => {
    setRated(true);
    setRatingModalOpen(false);
  };

  return (
    <div className="flex-1 overflow-y-auto pb-24 px-5 pt-8 hide-scrollbar relative">
      <h2 className="text-2xl font-bold mb-6">Vos Commandes</h2>
      
      <div className="space-y-4">
        <div className="bg-[#151B2B] rounded-2xl p-4 border border-white/5">
          <div className="flex justify-between items-start mb-3">
            <div>
              <span className="text-xs font-bold text-[#22C55E] mb-1 block">EN COURS DE LIVRAISON</span>
              <h3 className="font-bold text-lg">Chicken Republic</h3>
              <p className="text-xs text-gray-400">Arrivée estimée : 12:45</p>
            </div>
            <span className="font-bold">24,50€</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-3">
            <motion.div initial={{ width: 0 }} animate={{ width: '75%' }} className="h-full bg-[#22C55E]"></motion.div>
          </div>
          <button 
            onClick={() => setTrackingModalOpen(true)}
            className="w-full py-2 bg-white/5 hover:bg-white/10 transition-colors rounded-xl text-sm font-medium"
          >
            Suivre le livreur (GPS)
          </button>
        </div>

        <div className="bg-[#151B2B] rounded-2xl p-4 border border-white/5 opacity-80">
          <div className="flex justify-between items-start mb-3">
            <div>
              <span className="text-xs font-bold text-gray-500 mb-1 block">LIVRÉ • 12 MAI</span>
              <h3 className="font-bold text-lg">Green Supermarket</h3>
              <p className="text-xs text-gray-400">8 articles</p>
            </div>
            <span className="font-bold">45,00€</span>
          </div>
          <div className="flex gap-2">
            <button className="flex-1 py-2 bg-[#2563EB]/20 text-[#2563EB] hover:bg-[#2563EB]/30 transition-colors rounded-xl text-sm font-medium">
              Commander à nouveau
            </button>
            {!rated ? (
              <button 
                onClick={() => setRatingModalOpen(true)}
                className="flex-1 py-2 bg-yellow-500/20 text-yellow-500 hover:bg-yellow-500/30 transition-colors rounded-xl text-sm font-medium flex items-center justify-center gap-2"
              >
                <Star className="w-4 h-4" /> Noter
              </button>
            ) : (
              <div className="flex-1 py-2 bg-green-500/10 text-green-500 rounded-xl text-sm font-medium flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Évalué
              </div>
            )}
          </div>
        </div>
      </div>

      {/* GPS Tracking Modal */}
      <AnimatePresence>
        {trackingModalOpen && (
          <motion.div 
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            className="fixed inset-0 z-50 bg-[#0B0F19] flex flex-col"
          >
            <div className="relative flex-1">
              {/* Fake GPS Map Background */}
              <div className="absolute inset-0 z-0">
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" className="w-full h-full object-cover opacity-80" alt="Map Route" />
                <div className="absolute inset-0 bg-black/20"></div>
                
                {/* SVG Route Line */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M 20 80 Q 50 70 40 40 T 70 20" fill="none" stroke="#2563EB" strokeWidth="2" strokeDasharray="4 2" className="animate-pulse" />
                </svg>
              </div>

              {/* Header inside Map */}
              <div className="absolute top-0 left-0 right-0 p-5 px-5 pt-8 bg-gradient-to-b from-[#0B0F19] to-transparent z-10 flex justify-between items-center">
                <button onClick={() => setTrackingModalOpen(false)} className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                  <ArrowLeft className="w-5 h-5 text-white" />
                </button>
                <div className="bg-[#22C55E]/20 text-[#22C55E] px-4 py-1.5 rounded-full text-sm font-bold backdrop-blur-md border border-[#22C55E]/30 shadow-[0_0_15px_rgba(34,197,94,0.2)]">
                  Arrive dans 5 min
                </div>
              </div>

              {/* Pins */}
              <div className="absolute top-[20%] left-[70%] z-10">
                <div className="bg-white p-2 rounded-full shadow-xl relative">
                  <Home className="w-5 h-5 text-black" />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#22C55E] rounded-full border-2 border-white"></div>
                </div>
              </div>

              <motion.div 
                animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                className="absolute top-[40%] left-[40%] z-20"
              >
                <div className="bg-[#2563EB] p-2.5 rounded-full shadow-[0_0_20px_rgba(37,99,235,0.8)] border-2 border-white relative">
                  <Car className="w-5 h-5 text-white" />
                  <div className="absolute -inset-2 border-2 border-[#2563EB] rounded-full animate-ping opacity-30"></div>
                </div>
              </motion.div>
            </div>

            {/* Bottom Info Sheet */}
            <div className="bg-[#111622] rounded-t-3xl border-t border-white/10 p-6 z-30 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
               <div className="w-12 h-1 bg-white/10 rounded-full mx-auto mb-6"></div>
               
               <div className="flex items-center gap-4 mb-6">
                 <div className="w-14 h-14 bg-gray-800 rounded-full overflow-hidden border-2 border-[#2563EB]">
                   <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover" alt="Driver" />
                 </div>
                 <div className="flex-1">
                   <h4 className="font-bold text-lg">Alexandre</h4>
                   <div className="flex items-center gap-1 text-sm text-gray-400">
                     <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                     <span>4.9</span>
                     <span className="mx-1">•</span>
                     <span>Toyota Prius (AB-123-CD)</span>
                   </div>
                 </div>
                 <button className="w-12 h-12 bg-green-500/10 hover:bg-green-500/20 text-green-500 rounded-full flex items-center justify-center transition-colors">
                   <MicIcon className="w-5 h-5" />
                 </button>
               </div>

               <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                 <div className="flex justify-between items-center">
                   <div>
                     <p className="text-gray-400 text-sm mb-1">Commande : #ORD-8924</p>
                     <p className="font-bold">Chicken Republic</p>
                   </div>
                   <div className="text-right">
                     <p className="text-gray-400 text-sm mb-1">Total</p>
                     <p className="font-bold text-[#22C55E]">24,50€</p>
                   </div>
                 </div>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rating Modal */}
      <AnimatePresence>
        {ratingModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-5"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#111622] rounded-3xl w-full max-w-sm p-6 border border-white/10 shadow-2xl"
            >
              <h3 className="text-xl font-bold mb-4 text-center">Évaluer la commande</h3>
              <p className="text-sm text-gray-400 text-center mb-6">Votre avis nous aide à nous améliorer.</p>
              
              <div className="space-y-5">
                {/* Driver Rating */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Livreur</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button 
                        key={`driver-${star}`}
                        onClick={() => setDriverRating(star)}
                        onMouseEnter={() => setHoverDriver(star)}
                        onMouseLeave={() => setHoverDriver(0)}
                        className="transition-transform hover:scale-110 focus:outline-none"
                      >
                        <Star 
                          className={`w-8 h-8 ${(hoverDriver || driverRating) >= star ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} 
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Delivery Rating */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Qualité de la livraison / Produits</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button 
                        key={`delivery-${star}`}
                        onClick={() => setDeliveryRating(star)}
                        onMouseEnter={() => setHoverDelivery(star)}
                        onMouseLeave={() => setHoverDelivery(0)}
                        className="transition-transform hover:scale-110 focus:outline-none"
                      >
                        <Star 
                          className={`w-8 h-8 ${(hoverDelivery || deliveryRating) >= star ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} 
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Comment */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Commentaire (optionnel)</label>
                  <textarea 
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Qu'avez-vous pensé de l'expérience ?"
                    className="w-full bg-[#0B0F19] border border-white/10 rounded-xl p-3 text-sm text-white placeholder:text-gray-500 focus:border-[#2563EB]/50 focus:outline-none resize-none h-24"
                  ></textarea>
                </div>
              </div>

              <div className="mt-8 flex gap-3">
                <button 
                  onClick={() => setRatingModalOpen(false)}
                  className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-bold transition-colors"
                >
                  Annuler
                </button>
                <button 
                  onClick={handleSubmitRating}
                  disabled={driverRating === 0 || deliveryRating === 0}
                  className="flex-1 py-3 bg-[#2563EB] hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl text-sm font-bold transition-colors"
                >
                  Envoyer
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProfileView() {
  const [walletBalance] = useState(124.50);
  const navigate = useNavigate();
  return (
    <div className="flex-1 overflow-y-auto pb-24 hide-scrollbar">
      <div className="bg-gradient-to-b from-[#1E293B] to-[#0B0F19] pt-12 pb-6 px-5 border-b border-white/5">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-full bg-[#0B0F19] border-2 border-white/20 flex items-center justify-center text-3xl overflow-hidden shrink-0">
            <User className="w-10 h-10 text-gray-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Rufin K.</h2>
            <p className="text-gray-400 text-sm">Membre depuis 2026</p>
            <div className="mt-1 inline-flex items-center gap-1 bg-[#2563EB]/20 text-[#2563EB] px-2 py-0.5 rounded text-xs font-bold">
              <Star className="w-3 h-3 fill-[#2563EB]" /> PREMIUM
            </div>
          </div>
        </div>

        <div className="bg-[#151B2B] border border-white/5 rounded-2xl p-4 flex justify-between items-center shadow-lg">
          <div>
            <p className="text-xs text-gray-400 font-medium mb-1">Solde HerzaPay</p>
            <h3 className="text-2xl font-bold">{walletBalance.toFixed(2)}€</h3>
          </div>
          <motion.button whileTap={{ scale: 0.95 }} className="bg-[#2563EB] hover:bg-blue-600 transition-colors px-4 py-2 rounded-xl text-sm font-semibold">
            Recharger
          </motion.button>
        </div>
      </div>

      <div className="px-5 pt-6 space-y-2">
        <ProfileOption icon={<MapPin className="w-5 h-5" />} label="Adresses de livraison" onClick={() => navigate('/customer/profile/addresses')} />
        <ProfileOption icon={<Clock className="w-5 h-5" />} label="Historique des commandes" onClick={() => navigate('/customer/profile/history')} />
        <ProfileOption icon={<Bell className="w-5 h-5" />} label="Notifications" onClick={() => navigate('/customer/profile/notifications')} />
        <ProfileOption icon={<Star className="w-5 h-5" />} label="Mes favoris" onClick={() => navigate('/customer/profile/favorites')} />
      </div>
    </div>
  );
}

function ProfileOption({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick?: () => void }) {
  return (
    <div onClick={onClick} className="flex items-center justify-between p-4 bg-[#151B2B] rounded-xl border border-white/5 hover:border-[#2563EB]/30 cursor-pointer transition-colors group">
      <div className="flex items-center gap-3">
        <div className="text-gray-400 group-hover:text-[#2563EB] transition-colors">{icon}</div>
        <span className="font-medium text-sm">{label}</span>
      </div>
      <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
    </div>
  );
}

function BusinessView() {
  const navigate = useNavigate();
  const { cart } = useContext(CartContext);
  const cartTotal = cart.reduce((sum: number, item: any) => sum + (parseFloat(item.price.replace('€', '')) * item.qty), 0);
  const cartItemsCount = cart.reduce((sum: number, item: any) => sum + item.qty, 0);

  return (
    <div className="flex-1 bg-[#0B0F19] overflow-y-auto pb-24 hide-scrollbar relative">
      <div className="relative h-64">
        <img src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" alt="Business" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/40 to-black/60"></div>
        
        <button onClick={() => navigate(-1)} className="absolute top-6 left-5 w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-black/60 border border-white/10 transition-colors z-10">
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="absolute bottom-0 left-0 right-0 p-5">
           <div className="flex items-center gap-2 mb-2">
            <span className="bg-[#2563EB] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded text-white inline-block">PARTENAIRE PREMIUM</span>
          </div>
          <h1 className="text-3xl font-bold mb-1">Chicken Republic</h1>
          <div className="flex items-center gap-4 text-sm text-gray-300">
            <div className="flex items-center gap-1 font-bold text-white">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" /> 4.8 (120+ avis)
            </div>
            <div className="flex items-center gap-1">
              <Clock3 className="w-4 h-4 text-[#2563EB]" /> 15-25 min
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 pt-6 pb-20">
        <h3 className="text-xl font-bold mb-4">Populaire</h3>
        <div className="space-y-4">
          <ProductCard name="Menu Spicy Wrap" desc="Wrap poulet épicé, frites, boisson" price="12.50€" />
          <ProductCard name="Bucket 10 Wings" desc="10 ailes de poulet marinées, 2 sauces" price="15.00€" />
          <ProductCard name="Burger Classique" desc="Bœuf, salade, tomate, sauce secrète" price="8.50€" />
        </div>
      </div>

      <AnimatePresence>
        {cartItemsCount > 0 && (
          <motion.div 
            initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-5 z-50 pointer-events-none"
          >
            <button 
              onClick={() => navigate('/customer/cart')}
              className="pointer-events-auto w-full bg-[#22C55E] hover:bg-green-600 transition-colors text-black rounded-2xl py-4 px-6 flex items-center justify-between shadow-2xl shadow-[#22C55E]/20"
            >
              <div className="w-8 h-8 bg-black/20 rounded-full flex items-center justify-center font-bold text-sm">
                {cartItemsCount}
              </div>
              <span className="font-bold">Voir le Panier</span>
              <span className="font-bold">{cartTotal.toFixed(2)}€</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProductCard({ name, desc, price }: { name: string, desc: string, price: string }) {
  const { cart, addToCart } = useContext(CartContext);
  const inCartTemp = cart.find((item: any) => item.name === name);
  const added = !!inCartTemp;
  const qty = inCartTemp ? inCartTemp.qty : 0;
  
  return (
    <div className="p-4 bg-[#151B2B] rounded-2xl border border-white/5 flex justify-between items-center group">
      <div className="flex-1 pr-4">
        <h4 className="font-bold mb-1">{name}</h4>
        <p className="text-xs text-gray-400 mb-2 leading-relaxed">{desc}</p>
        <span className="font-bold text-[#22C55E]">{price}</span>
      </div>
      <motion.button 
        whileTap={{ scale: 0.9 }}
        onClick={() => addToCart({ name, desc, price })}
        className={`shrink-0 min-w-[80px] h-10 px-4 rounded-xl text-sm font-bold transition-all flex items-center justify-center ${added ? 'bg-[#2563EB] text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`}
      >
        {added ? <div className="flex items-center gap-1"><span className="text-xs bg-white/20 px-1.5 py-0.5 rounded">{qty}x</span> <Plus className="w-4 h-4 ml-1" /></div> : 'Ajouter'}
      </motion.button>
    </div>
  );
}

function AddressesView() {
  const navigate = useNavigate();
  const [addresses, setAddresses] = useState([
    { id: 1, label: 'Maison', address: '12 Rue de la Paix, Kigali' }
  ]);
  const [isAdding, setIsAdding] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newAddress, setNewAddress] = useState('');

  const handleAdd = () => {
    if (newLabel && newAddress) {
      setAddresses([...addresses, { id: Date.now(), label: newLabel, address: newAddress }]);
      setIsAdding(false);
      setNewLabel('');
      setNewAddress('');
    }
  };

  const handleDelete = (id: number) => {
    setAddresses(addresses.filter(a => a.id !== id));
  };

  return (
    <div className="flex-1 bg-[#0B0F19] overflow-y-auto pb-24 hide-scrollbar">
      <div className="sticky top-0 bg-[#0B0F19]/90 backdrop-blur-md z-10 px-5 pt-8 pb-4 border-b border-white/5 flex items-center justify-center">
        <button onClick={() => navigate(-1)} className="absolute top-8 left-5 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-lg font-bold">Adresses de livraison</h2>
      </div>
      <div className="px-5 pt-6 space-y-4">
        {addresses.map((addr) => (
          <div key={addr.id} className="bg-[#151B2B] p-4 rounded-xl border border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MapPin className="w-6 h-6 text-[#2563EB]" />
              <div>
                <p className="font-bold">{addr.label}</p>
                <p className="text-sm text-gray-400">{addr.address}</p>
              </div>
            </div>
            <button onClick={() => handleDelete(addr.id)} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}

        {isAdding ? (
          <div className="bg-[#151B2B] p-4 rounded-xl border border-[#2563EB]/30 space-y-3">
            <input 
              type="text" 
              placeholder="Nom (ex: Bureau, Maison)" 
              value={newLabel}
              onChange={e => setNewLabel(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#2563EB] text-white"
            />
            <input 
              type="text" 
              placeholder="Adresse complète" 
              value={newAddress}
              onChange={e => setNewAddress(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#2563EB] text-white"
            />
            <div className="flex gap-2 pt-2">
              <button onClick={() => setIsAdding(false)} className="flex-1 py-2 bg-white/5 hover:bg-white/10 transition-colors rounded-lg text-sm font-semibold text-white">Annuler</button>
              <button 
                onClick={handleAdd} 
                disabled={!newLabel || !newAddress} 
                className="flex-1 py-2 bg-[#2563EB] hover:bg-blue-600 disabled:bg-[#2563EB]/50 disabled:text-white/50 transition-colors rounded-lg text-sm font-semibold text-white"
              >
                Sauvegarder
              </button>
            </div>
          </div>
        ) : (
          <button onClick={() => setIsAdding(true)} className="w-full py-3 bg-white/5 hover:bg-white/10 transition-colors rounded-xl font-bold flex items-center justify-center gap-2">
            <Plus className="w-5 h-5" /> Ajouter une adresse
          </button>
        )}
      </div>
    </div>
  );
}

function HistoryView() {
  const navigate = useNavigate();
  return (
    <div className="flex-1 bg-[#0B0F19] overflow-y-auto pb-24 hide-scrollbar">
      <div className="sticky top-0 bg-[#0B0F19]/90 backdrop-blur-md z-10 px-5 pt-8 pb-4 border-b border-white/5 flex items-center justify-center">
        <button onClick={() => navigate(-1)} className="absolute top-8 left-5 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-lg font-bold">Historique des commandes</h2>
      </div>
      <div className="px-5 pt-6 space-y-4">
         <div className="bg-[#151B2B] rounded-2xl p-4 border border-white/5 opacity-70 flex justify-between items-center">
           <div>
             <span className="text-xs font-bold text-gray-500 mb-1 block">LIVRÉ • 12 MAI</span>
             <h3 className="font-bold text-lg">Green Supermarket</h3>
             <p className="text-xs text-gray-400">8 articles</p>
           </div>
           <span className="font-bold">45,00€</span>
         </div>
      </div>
    </div>
  );
}

function NotificationsView() {
  const navigate = useNavigate();
  return (
    <div className="flex-1 bg-[#0B0F19] overflow-y-auto pb-24 hide-scrollbar">
      <div className="sticky top-0 bg-[#0B0F19]/90 backdrop-blur-md z-10 px-5 pt-8 pb-4 border-b border-white/5 flex items-center justify-center">
        <button onClick={() => navigate(-1)} className="absolute top-8 left-5 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-lg font-bold">Notifications</h2>
      </div>
      <div className="px-5 pt-6 space-y-4">
        <div className="bg-[#151B2B] p-4 rounded-xl border border-white/5 relative">
          <div className="w-2 h-2 bg-[#2563EB] rounded-full absolute top-5 left-3"></div>
          <p className="font-bold pl-3">Commande Livrée !</p>
          <p className="text-sm text-gray-400 mt-1 pl-3">Votre commande Chicken Republic est arrivée.</p>
        </div>
      </div>
    </div>
  );
}

function FavoritesView() {
  const navigate = useNavigate();
  return (
    <div className="flex-1 bg-[#0B0F19] overflow-y-auto pb-24 hide-scrollbar">
      <div className="sticky top-0 bg-[#0B0F19]/90 backdrop-blur-md z-10 px-5 pt-8 pb-4 border-b border-white/5 flex items-center justify-center">
        <button onClick={() => navigate(-1)} className="absolute top-8 left-5 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-lg font-bold">Mes favoris</h2>
      </div>
      <div className="px-5 pt-6 space-y-4">
        <div className="bg-[#151B2B] p-4 rounded-xl border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 bg-white/5 rounded-lg overflow-hidden shrink-0">
             <img src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" alt="KFC" />
          </div>
          <div>
            <h4 className="font-bold">Chicken Republic</h4>
            <p className="text-xs text-gray-400">Fast Food • 15-25 min</p>
          </div>
        </div>
      </div>
    </div>
  );
}
