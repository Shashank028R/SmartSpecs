import { motion, AnimatePresence } from "motion/react";
import { X, Smartphone, ArrowRight } from "lucide-react";

export default function ComparisonBar({ selectedPhones, comparedPhones, onClear, onCompareNow }) {
  return (
    <AnimatePresence>
      {selectedPhones.length > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] w-full max-w-2xl px-6"
        >
          <div className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 p-4 rounded-[32px] shadow-2xl flex items-center justify-between gap-6 border border-zinc-800 dark:border-zinc-200">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-4">
                {comparedPhones.map(p => (
                  <div key={p.id} className="relative group">
                    <img 
                      src={p.image} 
                      className="w-12 h-12 rounded-2xl border-4 border-zinc-900 dark:border-white object-cover shadow-lg" 
                    />
                  </div>
                ))}
                {Array.from({ length: Math.max(0, 4 - selectedPhones.length) }).map((_, i) => (
                  <div key={i} className="w-12 h-12 rounded-2xl border-4 border-zinc-900 dark:border-white bg-zinc-800 dark:bg-zinc-100 flex items-center justify-center text-zinc-500">
                    <Smartphone className="w-4 h-4" />
                  </div>
                ))}
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-black uppercase tracking-widest leading-none mb-1">
                  {selectedPhones.length} {selectedPhones.length === 1 ? "Device" : "Devices"}
                </p>
                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Selected</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={onClear}
                className="p-3 text-zinc-500 hover:text-white dark:hover:text-zinc-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <button 
                onClick={onCompareNow}
                disabled={selectedPhones.length < 2}
                className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${
                  selectedPhones.length >= 2
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:scale-105"
                  : "bg-zinc-800 dark:bg-zinc-100 text-zinc-600 cursor-not-allowed"
                }`}
              >
                Compare Now
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
