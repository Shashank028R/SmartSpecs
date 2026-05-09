import { motion } from "motion/react";
import { 
  BarChart3, 
  Cpu, 
  ShieldCheck, 
  TrendingUp, 
  Zap, 
  Smartphone, 
  Search, 
  History, 
  Heart,
  ArrowRight
} from "lucide-react";

export default function Features({ onNavigate }) {
  const features = [
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Deep Comparison",
      description: "Compare up to 4 devices side-by-side with detailed technical specs. Our comparison engine highlights the key differences automatically.",
      color: "bg-blue-500",
      details: ["Side-by-side specs", "Difference highlighting", "Up to 4 devices", "Export comparison"]
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "Performance Metrics",
      description: "Real-world benchmarks including Antutu and GPU performance scores. We don't just show specs; we show how they perform.",
      color: "bg-purple-500",
      details: ["Antutu benchmarks", "GPU performance %", "Thermal throttling data", "Gaming FPS estimates"]
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Verified Specs",
      description: "Every specification is verified against official manufacturer data. No more guessing or relying on unofficial leaks.",
      color: "bg-emerald-500",
      details: ["Official data only", "Regular updates", "Manual verification", "Source links"]
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Price Tracking",
      description: "Real-time price monitoring across major official retailers. Find the best deal without visiting multiple sites.",
      color: "bg-orange-500",
      details: ["Live price updates", "Multiple retailers", "Price history", "Deal alerts"]
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-24 bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-500/10 rounded-full border border-blue-100 dark:border-blue-500/20 mb-6"
          >
            <Zap className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Powerful Features</span>
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-bold text-zinc-900 dark:text-white tracking-tight leading-none mb-6">
            Everything you need to <br />
            <span className="text-blue-600">choose wisely</span>
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-xl font-medium">
            SmartSpec provides a suite of advanced tools designed for tech enthusiasts and casual buyers alike.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-10 bg-white dark:bg-zinc-900 rounded-[40px] border border-zinc-200 dark:border-zinc-800 hover:border-blue-600/50 transition-all group"
            >
              <div className="flex flex-col lg:flex-row gap-8">
                <div className={`w-20 h-20 shrink-0 ${feature.color} rounded-[24px] flex items-center justify-center text-white shadow-xl group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4 tracking-tight">{feature.title}</h3>
                  <p className="text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed mb-8 text-lg">
                    {feature.description}
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    {feature.details.map((detail, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm font-bold text-zinc-400">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                        {detail}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Preview Section */}
        <div className="bg-zinc-900 dark:bg-white rounded-[60px] p-12 lg:p-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent" />
          </div>
          
          <div className="flex flex-col lg:flex-row items-center gap-16 relative z-10">
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-4xl lg:text-6xl font-bold text-white dark:text-zinc-900 tracking-tight leading-none mb-8">
                Ready to see it <br />
                <span className="opacity-50">in action?</span>
              </h2>
              <p className="text-white/70 dark:text-zinc-500 text-xl font-medium mb-12">
                Start comparing devices now and experience the power of SmartSpec.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => onNavigate("catalog")}
                  className="px-10 py-5 bg-blue-600 text-white rounded-3xl font-bold text-sm uppercase tracking-wider hover:scale-105 transition-all shadow-2xl flex items-center justify-center gap-3 group"
                >
                  Explore Catalog
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={() => onNavigate("comparison")}
                  className="px-10 py-5 bg-white/10 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-3xl font-bold text-sm uppercase tracking-wider border border-white/20 dark:border-zinc-200 hover:bg-white/20 dark:hover:bg-zinc-200 transition-all"
                >
                  Try Comparison
                </button>
              </div>
            </div>
            
            <div className="flex-1 grid grid-cols-2 gap-4">
              {[
                { icon: <Search className="w-6 h-6" />, label: "Smart Search" },
                { icon: <History className="w-6 h-6" />, label: "History" },
                { icon: <Heart className="w-6 h-6" />, label: "Wishlist" },
                { icon: <Smartphone className="w-6 h-6" />, label: "Device Sync" },
              ].map((item, i) => (
                <div key={i} className="p-8 bg-white/5 dark:bg-zinc-50 rounded-[32px] border border-white/10 dark:border-zinc-200 flex flex-col items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white">
                    {item.icon}
                  </div>
                  <span className="text-xs font-bold text-white dark:text-zinc-900 uppercase tracking-widest">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
