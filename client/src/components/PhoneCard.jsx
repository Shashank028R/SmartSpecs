import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Battery, Camera, Cpu, Monitor, TrendingUp, X, ShieldCheck, Zap, Gauge, Heart, ArrowUpRight, ArrowRight } from "lucide-react";

export default function PhoneCard({ phone, isCompared, onCompare, isFavorite, onToggleFavorite }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -10 }}
        className="group relative bg-white dark:bg-zinc-900 rounded-[40px] overflow-hidden border border-zinc-200 dark:border-zinc-800 hover:border-blue-600/50 transition-all duration-500 flex flex-col sm:flex-row min-h-[360px] shadow-xl hover:shadow-2xl shadow-zinc-200/50 dark:shadow-none"
      >
        {phone.trending && (
          <div className="absolute top-6 left-6 z-10 flex items-center gap-2 px-4 py-1.5 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-lg shadow-blue-600/20">
            <TrendingUp className="w-3 h-3" />
            Trending
          </div>
        )}

        <div className="w-full sm:w-1/3 aspect-[4/5] sm:aspect-auto overflow-hidden bg-zinc-100 dark:bg-zinc-800 relative">
          <img
            src={phone.image}
            alt={phone.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/20 dark:from-black/20 to-transparent" />
        </div>

        <div className="flex-1 p-10 flex flex-col justify-center relative">
          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-2">
                {phone.brand}
              </p>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white leading-none tracking-tight group-hover:text-blue-600 transition-colors">
                {phone.name}
              </h3>
            </div>
            <div className="flex flex-col items-end gap-3">
              <p className="text-2xl font-bold text-zinc-900 dark:text-white tracking-tight">
                ₹{phone.price.toLocaleString("en-IN")}
              </p>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite?.();
                }}
                className={`p-3 rounded-2xl transition-all border ${
                  isFavorite 
                  ? "bg-red-500 border-red-500 text-white" 
                  : "bg-zinc-50 dark:bg-zinc-800 border-zinc-100 dark:border-zinc-700 text-zinc-400 hover:text-red-500 hover:border-red-500/50"
                }`}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-10">
            {[
              { icon: <Cpu className="w-4 h-4" />, label: "Processor", value: phone.specs.processor },
              { icon: <Battery className="w-4 h-4" />, label: "Battery", value: phone.specs.battery },
              { icon: <Monitor className="w-4 h-4" />, label: "Display", value: phone.specs.display },
              { icon: <Camera className="w-4 h-4" />, label: "Camera", value: phone.specs.camera }
            ].map((spec, i) => (
              <div key={i} className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <div className="text-blue-600">{spec.icon}</div>
                  <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider">{spec.label}</span>
                </div>
                <span className="text-xs font-bold text-zinc-900 dark:text-white truncate">{spec.value}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-4">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex-1 py-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 text-zinc-900 dark:text-white rounded-2xl text-[10px] font-bold uppercase tracking-wider hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-all flex items-center justify-center gap-2 group/btn"
            >
              View Details
              <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => onCompare?.(phone)}
              className={`px-8 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-wider transition-all ${
                isCompared 
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                : "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:scale-105"
              }`}
            >
              {isCompared ? "Selected" : "Compare"}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Details Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl bg-white dark:bg-zinc-900 rounded-[60px] overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-8 right-8 p-3 bg-zinc-100 dark:bg-zinc-800 rounded-full text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors z-10 border border-zinc-200 dark:border-zinc-700"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex flex-col md:flex-row h-full">
                <div className="w-full md:w-2/5 aspect-square md:aspect-auto bg-zinc-100 dark:bg-zinc-800 relative">
                  <img src={phone.image} alt={phone.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-zinc-900 via-transparent to-transparent" />
                </div>
                <div className="flex-1 p-12 overflow-y-auto max-h-[85vh] scrollbar-hide">
                  <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.4em] mb-4">{phone.brand}</p>
                  <h2 className="text-5xl md:text-7xl font-black text-zinc-900 dark:text-white tracking-tighter mb-8 leading-none">{phone.name}</h2>
                  
                  <div className="flex items-center gap-6 mb-12">
                    <p className="text-5xl font-black text-zinc-900 dark:text-white tracking-tighter">₹{phone.price.toLocaleString("en-IN")}</p>
                    <div className="px-4 py-1.5 bg-blue-50 dark:bg-blue-500/10 text-blue-600 text-[10px] font-black uppercase tracking-widest rounded-full border border-blue-100 dark:border-blue-500/20">
                      In Stock
                    </div>
                    <button 
                      onClick={() => onToggleFavorite?.()}
                      className={`p-4 rounded-2xl transition-all border ${
                        isFavorite 
                        ? "bg-red-500 border-red-500 text-white" 
                        : "bg-zinc-50 dark:bg-zinc-800 border-zinc-100 dark:border-zinc-700 text-zinc-400 hover:text-red-500 hover:border-red-500/50"
                      }`}
                    >
                      <Heart className={`w-6 h-6 ${isFavorite ? "fill-current" : ""}`} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-12">
                      {/* Photo Samples */}
                      {phone.samplePhotos && phone.samplePhotos.length > 0 && (
                        <div>
                          <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
                            <Camera className="w-4 h-4 text-blue-600" />
                            Photo Samples
                          </h4>
                          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
                            {phone.samplePhotos.map((photo, i) => (
                              <div key={i} className="flex-shrink-0 w-72 aspect-video rounded-[32px] overflow-hidden border border-zinc-200 dark:border-zinc-800 snap-start relative group">
                                <img src={photo} alt={`Sample ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Performance Metrics */}
                      <div>
                        <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
                          <Gauge className="w-4 h-4 text-blue-600" />
                          Performance Metrics
                        </h4>
                        <div className="grid grid-cols-1 gap-4">
                          {[
                            { label: "Antutu Score", value: phone.specs.antutuScore?.toLocaleString() || "N/A", icon: <Cpu className="w-4 h-4" /> },
                            { label: "GPU Performance", value: phone.specs.gpuScore ? `${phone.specs.gpuScore}%` : "N/A", icon: <Zap className="w-4 h-4" /> },
                            { label: "Repairability", value: phone.specs.repairabilityScore ? `${phone.specs.repairabilityScore}/10` : "N/A", icon: <ShieldCheck className="w-4 h-4" /> },
                          ].map((spec, i) => (
                            <div key={i} className="flex items-center justify-between p-6 bg-zinc-50 dark:bg-zinc-800 rounded-[32px] border border-zinc-100 dark:border-zinc-700 hover:border-blue-600/30 transition-colors">
                              <div className="flex items-center gap-4">
                                <div className="text-blue-600">{spec.icon}</div>
                                <span className="text-xs font-black text-zinc-500 uppercase tracking-widest">{spec.label}</span>
                              </div>
                              <span className="text-lg font-black text-zinc-900 dark:text-white tracking-tighter">{spec.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-12">
                      {/* Core Specs */}
                      <div>
                        <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
                          <Zap className="w-4 h-4 text-blue-600" />
                          Core Specifications
                        </h4>
                        <div className="grid grid-cols-1 gap-4">
                          {[
                            { label: "Processor", value: phone.specs.processor, icon: <Cpu className="w-4 h-4" /> },
                            { label: "RAM", value: phone.specs.ram, icon: <Zap className="w-4 h-4" /> },
                            { label: "Storage", value: phone.specs.storage, icon: <ShieldCheck className="w-4 h-4" /> },
                            { label: "Battery", value: phone.specs.battery, icon: <Battery className="w-4 h-4" /> },
                            { label: "Display", value: phone.specs.display, icon: <Monitor className="w-4 h-4" /> },
                            { label: "Camera", value: phone.specs.camera, icon: <Camera className="w-4 h-4" /> },
                          ].map((spec, i) => (
                            <div key={i} className="p-6 bg-zinc-50 dark:bg-zinc-800 rounded-[32px] border border-zinc-100 dark:border-zinc-700 hover:border-blue-600/30 transition-colors">
                              <div className="flex items-center gap-3 mb-3">
                                <div className="text-blue-600">{spec.icon}</div>
                                <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{spec.label}</span>
                              </div>
                              <span className="text-sm font-bold text-zinc-900 dark:text-white leading-tight block tracking-tight">{spec.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Purchase Links */}
                      {phone.purchaseLinks && phone.purchaseLinks.length > 0 && (
                        <div>
                          <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
                            <TrendingUp className="w-4 h-4 text-blue-600" />
                            Official Stores
                          </h4>
                          <div className="grid grid-cols-1 gap-4">
                            {phone.purchaseLinks.map((link, i) => (
                              <a 
                                key={i}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between p-6 bg-zinc-50 dark:bg-zinc-800 rounded-[32px] border border-zinc-100 dark:border-zinc-700 hover:border-blue-600/50 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all group"
                              >
                                <div className="flex items-center gap-4">
                                  <div className="w-12 h-12 bg-white dark:bg-zinc-900 rounded-2xl flex items-center justify-center font-black text-zinc-300 group-hover:text-blue-600 transition-colors border border-zinc-100 dark:border-zinc-800">
                                    {link.site[0]}
                                  </div>
                                  <div>
                                    <span className="text-sm font-bold text-zinc-900 dark:text-white block tracking-tight">{link.site}</span>
                                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Verified Seller</span>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <span className="text-xl font-black text-zinc-900 dark:text-white block tracking-tighter">₹{link.price.toLocaleString("en-IN")}</span>
                                  <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest flex items-center justify-end gap-2">
                                    Buy <ArrowUpRight className="w-3 h-3" />
                                  </span>
                                </div>
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-16 pt-12 border-t border-zinc-100 dark:border-zinc-800">
                    <button 
                      onClick={() => {
                        onCompare?.(phone);
                        setIsModalOpen(false);
                      }}
                      className={`w-full py-6 rounded-[32px] text-sm font-black uppercase tracking-widest transition-all ${
                        isCompared 
                        ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed" 
                        : "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:scale-[1.02] shadow-2xl shadow-zinc-900/20"
                      }`}
                    >
                      {isCompared ? "Already in Comparison" : "Add to Comparison"}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
