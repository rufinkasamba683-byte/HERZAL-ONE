import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Power, Map, Wallet, Clock, Navigation, CheckCircle2, QrCode, Camera, ShieldAlert, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function DriverApp() {
  const [isOnline, setIsOnline] = useState(false);
  const [activeTab, setActiveTab] = useState('orders');
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [isClientPhotoModalOpen, setIsClientPhotoModalOpen] = useState(false);
  const [orderStatus, setOrderStatus] = useState('Récupération');

  return (
    <div className="bg-[#050505] min-h-screen text-white max-w-md mx-auto relative overflow-hidden flex flex-col font-sans">
      
      {/* Settings / Top Bar */}
      <div className="px-5 pt-8 pb-4 flex justify-between items-center z-10 sticky top-0 bg-[#050505]/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <img src="https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?q=80&w=1935&auto=format&fit=crop" className="w-10 h-10 rounded-full border-2 border-white/10" alt="Driver" />
          <div>
            <h2 className="font-bold text-sm">Daniel K.</h2>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
              <p className="text-xs text-gray-400 font-medium tracking-wide">4.9 ★ PRO</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white/5 border border-white/10 rounded-full px-3 py-1 flex items-center gap-2">
          <span className="text-sm font-bold text-[#22C55E]">124,50€</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative">
        {/* Offline Overlay */}
        <AnimatePresence>
          {!isOnline && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center bg-[#0B0F19]/90 backdrop-blur-sm"
            >
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                <Power className="w-10 h-10 text-gray-500" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Vous êtes Hors Ligne</h2>
              <p className="text-gray-400 mb-8 max-w-xs">Passez en ligne pour commencer à recevoir des demandes de livraison dans votre zone.</p>
              
              <button 
                onClick={() => setIsOnline(true)}
                className="w-full max-w-[240px] bg-[#2563EB] text-white rounded-full py-4 font-bold tracking-wide text-lg shadow-[0_0_20px_rgba(37,99,235,0.4)]"
              >
                PASSER EN LIGNE
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Map / Radar Area (Simulated) */}
        <div className="h-[40vh] relative bg-[#111622] overflow-hidden">
          {/* Simulated Map Background */}
          <motion.div 
            animate={{ 
              backgroundPosition: orderStatus === 'En route vers le client' ? ['0px 0px', '40px 40px'] : '0px 0px' 
            }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="absolute inset-0 opacity-20" 
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          ></motion.div>
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-[#2563EB]/20 rounded-full flex items-center justify-center animate-ping"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-[#2563EB]/40 rounded-full flex items-center justify-center"></div>
          
          <motion.div 
            animate={{ rotate: orderStatus === 'En route vers le client' ? 45 : 0 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center"
          >
            <div className="w-4 h-4 bg-[#2563EB] rounded-full shadow-[0_0_10px_rgba(37,99,235,0.8)] border-2 border-white relative">
              {orderStatus === 'En route vers le client' && (
                 <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold px-2 py-0.5 rounded shadow">5 min</div>
              )}
            </div>
          </motion.div>
          
          <div className="absolute bottom-4 right-4 flex flex-col gap-2 relative z-10">
             <button className="bg-[#0B0F19] p-3 rounded-full border border-white/10 shadow-lg text-white hover:bg-white/10 transition">
               <Map className="w-5 h-5 text-gray-300" />
             </button>
             <button className="bg-[#2563EB] p-3 rounded-full border border-[#2563EB]/50 shadow-[0_0_15px_rgba(37,99,235,0.4)] text-white hover:bg-blue-600 transition">
               <Navigation className="w-5 h-5 text-white" />
             </button>
          </div>
        </div>

        {/* Orders Panel */}
        <div className="flex-1 bg-[#0B0F19] rounded-t-3xl border-t border-white/10 -mt-6 z-10 flex flex-col pb-24">
          <div className="w-12 h-1.5 bg-white/20 rounded-full mx-auto mt-3 mb-5"></div>
          
          <div className="px-5 mb-4">
            <div className="flex bg-white/5 p-1 rounded-xl">
              <button 
                onClick={() => setActiveTab('orders')}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${activeTab === 'orders' ? 'bg-[#2563EB] text-white' : 'text-gray-400'}`}
              >
                Actives (1)
              </button>
              <button 
                onClick={() => setActiveTab('earnings')}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${activeTab === 'earnings' ? 'bg-[#2563EB] text-white' : 'text-gray-400'}`}
              >
                Revenus
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-5 hide-scrollbar">
            {activeTab === 'orders' ? (
              <div className="space-y-4">
                {/* Active Order Card */}
                <div className="bg-[#111622] rounded-2xl border border-[#2563EB]/30 overflow-hidden relative">
                   <div className="absolute top-0 left-0 w-1 h-full bg-[#2563EB]"></div>
                   <div className="p-4 border-b border-white/5">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="text-[10px] uppercase font-bold text-[#2563EB] tracking-wider mb-1">{orderStatus}</p>
                          <h3 className="font-bold text-lg">Le Point Burger</h3>
                          <p className="text-xs text-gray-400">à 1,2 km • Kacyiru</p>
                        </div>
                        <div className="bg-[#22C55E]/10 text-[#22C55E] px-2 py-1 rounded text-xs font-bold">
                          4,50€
                        </div>
                      </div>
                      {orderStatus !== 'Récupération' && (
                        <div className="bg-white/5 rounded-xl p-3 mt-4 flex items-center justify-between border border-white/10">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-800 rounded-lg overflow-hidden shrink-0">
                               <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" alt="Portail client" />
                            </div>
                            <div>
                               <p className="text-xs font-bold">Instructions client</p>
                               <p className="text-[10px] text-gray-400">Portail noir, sonnez 2 fois.</p>
                            </div>
                          </div>
                          <button onClick={() => setIsClientPhotoModalOpen(true)} className="text-xs bg-white/10 hover:bg-white/20 transition px-3 py-1.5 rounded-md font-medium text-white">Voir</button>
                        </div>
                      )}
                   </div>
                   
                   <div className="p-4 bg-white/[0.02]">
                     <div className="flex gap-2">
                       <button onClick={() => setIsQRModalOpen(true)} className="flex-1 bg-white/10 hover:bg-white/20 transition text-white py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2">
                         <QrCode className="w-4 h-4" /> Scanner QR
                       </button>
                       <button 
                         onClick={() => {
                           if (orderStatus === 'Récupération') setOrderStatus('En route vers le client');
                           else if (orderStatus === 'En route vers le client') setOrderStatus('Arrivé');
                           else setOrderStatus('Livraison effectuée');
                         }}
                         className="flex-1 bg-[#2563EB] hover:bg-blue-600 transition text-white py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2">
                         {orderStatus === 'Récupération' ? 'Naviguer' : orderStatus === 'En route vers le client' ? 'Arrivé' : 'Terminer'}
                       </button>
                     </div>
                     <div className="mt-3 flex justify-center">
                        <button onClick={() => setIsPhotoModalOpen(true)} className="text-xs text-gray-500 font-medium flex items-center gap-1 hover:text-white transition">
                          <Camera className="w-3 h-3" /> Preuve de Livraison (Photo)
                        </button>
                     </div>
                   </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-[#111622] rounded-2xl p-5 border border-white/5 text-center">
                  <p className="text-sm text-gray-400 mb-1">Revenus Hebdomadaires</p>
                  <h3 className="text-3xl font-light mb-4">342,50€</h3>
                  
                  <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Livraisons</p>
                      <p className="font-bold">42</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Heures en Ligne</p>
                      <p className="font-bold">24.5</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating Action / Go Offline */}
      {isOnline && (
        <div className="absolute bottom-6 left-0 right-0 px-6 flex justify-center z-30">
          <button 
            onClick={() => setIsOnline(false)}
            className="bg-red-500/90 backdrop-blur text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg flex items-center gap-2 hover:bg-red-600 transition"
          >
            <Power className="w-4 h-4" /> PASSER HORS LIGNE
          </button>
        </div>
      )}

      {/* QR Scanner Modal */}
      <AnimatePresence>
        {isQRModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center px-6"
          >
            <button onClick={() => setIsQRModalOpen(false)} className="absolute top-8 right-6 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-2xl font-bold mb-2">Scanner QR du Client</h3>
            <p className="text-gray-400 mb-8 text-center max-w-[280px]">Demandez au client de montrer le code QR de livraison depuis l'application Herzal.</p>
            
            {/* Fake Camera Viewfinder */}
            <div className="w-64 h-64 border-2 border-dashed border-[#2563EB] rounded-3xl relative flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[#2563EB]/5"></div>
              <div className="w-full h-1 bg-[#2563EB] absolute top-1/2 -translate-y-1/2 animate-pulse shadow-[0_0_20px_#2563EB]"></div>
              {/* Corner markers */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-xl m-4"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-xl m-4"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-xl m-4"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white rounded-br-xl m-4"></div>
            </div>
            
            <p className="mt-8 text-gray-500 font-medium animate-pulse">En attente du Code QR...</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Photo Proof Modal */}
      <AnimatePresence>
        {isPhotoModalOpen && (
          <motion.div 
            initial={{ opacity: 0, y: "100%" }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: "100%" }}
            className="fixed inset-0 z-50 bg-[#0B0F19] flex flex-col px-5 pt-8 pb-10"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Preuve de Livraison</h3>
              <button onClick={() => setIsPhotoModalOpen(false)} className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>
            
            {/* Verification Steps Progress */}
            <div className="mb-8 px-2">
              <div className="flex justify-between relative">
                {/* Connecting Line */}
                <div className="absolute top-4 left-0 w-full h-[2px] bg-white/10 -translate-y-1/2 z-0"></div>
                {/* Active Line (mocked progress) */}
                <div className="absolute top-4 left-0 w-[50%] h-[2px] bg-[#22C55E] -translate-y-1/2 z-0"></div>
                
                {/* Step 1: Photo */}
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#22C55E] flex items-center justify-center ring-4 ring-[#0B0F19]">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-[10px] font-bold text-[#22C55E] uppercase tracking-wider">Photo</span>
                </div>
                
                {/* Step 2: GPS */}
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#2563EB] flex items-center justify-center ring-4 ring-[#0B0F19] shadow-[0_0_15px_rgba(37,99,235,0.5)]">
                    <Map className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-[10px] font-bold text-white uppercase tracking-wider">GPS</span>
                </div>
                
                {/* Step 3: QR Code */}
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#111622] border border-white/20 flex items-center justify-center ring-4 ring-[#0B0F19]">
                    <QrCode className="w-4 h-4 text-gray-500" />
                  </div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">QR Code</span>
                </div>
              </div>
            </div>

            <p className="text-gray-400 text-sm mb-6">Prenez une photo claire du colis devant la porte ou le portail du client. La position GPS sera automatiquement ajoutée.</p>

            <div className="flex-1 bg-gray-900 rounded-3xl border border-white/10 mb-6 relative overflow-hidden flex items-center justify-center">
              <Camera className="w-12 h-12 text-white/20" />
              <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur rounded-xl p-3 flex items-center gap-3">
                 <ShieldAlert className="w-5 h-5 text-[#22C55E]" />
                 <div>
                   <p className="text-xs font-bold text-white">GPS Vérifié</p>
                   <p className="text-[10px] text-gray-400">Lat: -1.9441° S, Long: 30.0619° E</p>
                 </div>
              </div>
            </div>

            <button className="w-full bg-white text-black py-4 rounded-full font-bold text-lg shadow-xl shadow-white/10 flex items-center justify-center gap-2">
              <div className="w-5 h-5 rounded-full border-2 border-black"></div> Prendre une Photo
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Client Photo/Instructions Modal */}
      <AnimatePresence>
        {isClientPhotoModalOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-50 bg-[#0B0F19]/95 backdrop-blur-sm flex flex-col p-5 items-center justify-center"
          >
            <button onClick={() => setIsClientPhotoModalOpen(false)} className="absolute top-8 right-5 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold mb-6 text-white w-full text-left">Photo du lieu (Client)</h3>
            <div className="w-full bg-[#111622] rounded-3xl overflow-hidden border border-white/10">
              <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop" className="w-full h-auto max-h-[50vh] object-cover" alt="Portail client" />
              <div className="p-5">
                <p className="text-sm font-bold text-[#2563EB] uppercase mb-1 tracking-wider">Instructions</p>
                <p className="text-gray-300 font-medium leading-relaxed">"C'est la maison avec le grand portail noir. Sonnez 2 fois, la sonnette est à gauche."</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
