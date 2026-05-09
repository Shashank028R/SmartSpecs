import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Smartphone, ArrowRight, TrendingUp, ShieldCheck, HelpCircle, Zap, Loader2 } from "lucide-react";
import PhoneCard from "../components/PhoneCard";
import ComparisonBar from "../components/ComparisonBar";
import { phoneService } from "../services/api";

export default function Home({ onNavigate, selectedPhones, onCompare, onClear, wishlist, onToggleWishlist }) {
  const [trendingPhones, setTrendingPhones] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [allPhones, setAllPhones] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [trending, all] = await Promise.all([
          phoneService.getTrending(),
          phoneService.getAll()
        ]);
        setTrendingPhones(trending.slice(0, 5));
        setAllPhones(all);
      } catch (error) {
        console.error("Failed to fetch phones:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 dark:bg-blue-600/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-zinc-900/10 dark:bg-white/5 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 dark:bg-zinc-900 rounded-full border border-zinc-200 dark:border-zinc-800 mb-6">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-widest">
                Compare the latest tech
              </span>
            </div>
            <div className="flex flex-col items-center gap-6 mb-8">
              <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 bg-blue-600/20 blur-2xl rounded-full animate-pulse" />
                <div className="relative p-6 bg-zinc-900 dark:bg-white rounded-3xl shadow-2xl">
                  <Zap className="w-12 h-12 text-blue-600 fill-blue-600" />
                </div>
              </div>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-zinc-900 dark:text-white leading-[0.9]">
                SMART<span className="text-blue-600">SPEC</span>
              </h1>
            </div>
            <p className="text-lg md:text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Nobel framework for intelligent specification and data analysis using smartspec
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button 
              onClick={() => onNavigate("comparison")}
              className="group px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-2xl font-bold flex items-center gap-3 hover:scale-105 transition-all"
            >
              Start Comparison
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => onNavigate("guide")}
              className="px-8 py-4 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-2xl font-bold hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all"
            >
              Transfer Guide
            </button>
          </motion.div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-24 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-white tracking-tighter mb-4">
                TRENDING <span className="text-blue-600">NOW</span>
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400">
                The most searched and compared devices this week.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => onNavigate("comparison")}
                className="hidden md:flex items-center gap-2 text-sm font-bold text-zinc-900 dark:text-white hover:text-blue-600 transition-colors"
              >
                View Comparison
                <ArrowRight className="w-4 h-4" />
              </button>
              <button 
                onClick={() => onNavigate("catalog")}
                className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:underline transition-colors"
              >
                View All Devices
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-4 col-span-full">
                <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
                <p className="text-zinc-500 font-bold animate-pulse">Fetching latest trends...</p>
              </div>
            ) : (
              trendingPhones.map((phone) => (
                <motion.div key={phone.id} variants={itemVariants}>
                  <PhoneCard 
                    phone={phone} 
                    isCompared={selectedPhones.includes(phone.id)}
                    onCompare={onCompare}
                    isFavorite={wishlist.includes(phone.id)}
                    onToggleFavorite={() => onToggleWishlist(phone.id)}
                  />
                </motion.div>
              ))
            )}
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <button 
              onClick={() => onNavigate("catalog")}
              className="group p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-left hover:scale-105 hover:shadow-xl hover:shadow-blue-600/5 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Smartphone className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">Advanced Filters</h3>
              <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Filter by performance, battery, display, and camera to find the exact match for your needs.
              </p>
            </button>

            <button 
              onClick={() => onNavigate("guide")}
              className="group p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-left hover:scale-105 hover:shadow-xl hover:shadow-blue-600/5 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <HelpCircle className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">Transfer Guides</h3>
              <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Step-by-step instructions on moving your data between iOS and Android seamlessly.
              </p>
            </button>

            <button 
              onClick={() => onNavigate("admin")}
              className="group p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-left hover:scale-105 hover:shadow-xl hover:shadow-blue-600/5 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <ShieldCheck className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">Admin Control</h3>
              <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Powerful dashboard for managing device listings and tracking user trends.
              </p>
            </button>
          </div>
        </div>
      </section>
      
      <ComparisonBar 
        selectedPhones={selectedPhones}
        comparedPhones={allPhones.filter(p => selectedPhones.includes(p.id))}
        onClear={onClear}
        onCompareNow={() => onNavigate("comparison")}
      />
    </div>
  );
}
