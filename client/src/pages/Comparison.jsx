import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, SlidersHorizontal, X, Check, ArrowUpDown, History, Share2, Copy, CheckCircle2, Loader2 } from "lucide-react";
import { BRANDS, FEATURES } from "../constants";
import PhoneCard from "../components/PhoneCard";
import ComparisonBar from "../components/ComparisonBar";
import { phoneService } from "../services/api";

export default function Comparison({ 
  selectedPhones, 
  onCompare, 
  onClear, 
  onAddToHistory, 
  comparisonHistory,
  wishlist,
  onToggleWishlist
}) {
  const [phones, setPhones] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    priceRange: [0, 200000],
    brands: [],
    features: [],
  });
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("name");
  const [isComparing, setIsComparing] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    const fetchPhones = async () => {
      try {
        const data = await phoneService.getAll();
        setPhones(data);
      } catch (error) {
        console.error("Failed to fetch phones:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPhones();
  }, []);

  useEffect(() => {
    if (isComparing && selectedPhones.length >= 2) {
      onAddToHistory(selectedPhones);
    }
  }, [isComparing]);

  const handleShare = () => {
    const ids = selectedPhones.join(",");
    const url = `${window.location.origin}/#comparison?compare=${ids}`;
    navigator.clipboard.writeText(url);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const comparedPhones = useMemo(() => {
    return phones.filter(p => selectedPhones.includes(p.id));
  }, [phones, selectedPhones]);

  const filteredPhones = useMemo(() => {
    return phones.filter((phone) => {
      const matchesSearch = phone.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          phone.brand.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesPrice = phone.price >= filters.priceRange[0] && phone.price <= filters.priceRange[1];
      
      const matchesBrand = filters.brands.length === 0 || filters.brands.includes(phone.brand);
      
      const matchesFeatures = filters.features.length === 0 || filters.features.every(feature => {
        return !!phone.specs[feature];
      });

      return matchesSearch && matchesPrice && matchesBrand && matchesFeatures;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return a.name.localeCompare(b.name);
    });
  }, [phones, searchQuery, filters, sortBy]);

  const toggleBrand = (brand) => {
    setFilters(prev => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter(b => b !== brand)
        : [...prev.brands, brand]
    }));
  };

  const toggleFeature = (feature) => {
    setFilters(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }));
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pt-8 pb-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl font-black text-zinc-900 dark:text-white tracking-tighter mb-4">
            COMPARE <span className="text-blue-600">DEVICES</span>
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400">
            Find the perfect phone by filtering through our extensive database.
          </p>
        </div>

        {/* Search and Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
            <input
              type="text"
              placeholder="Search by model or brand..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition-all"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className={`p-4 rounded-2xl font-bold transition-all ${
                showHistory 
                ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900" 
                : "bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800"
              }`}
            >
              <History className="w-5 h-5" />
            </button>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-6 py-4 rounded-2xl font-bold transition-all ${
                showFilters 
                ? "bg-blue-600 text-white" 
                : "bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800"
              }`}
            >
              <SlidersHorizontal className="w-5 h-5" />
              Filters
              {(filters.brands.length > 0 || filters.features.length > 0) && (
                <span className="ml-1 px-2 py-0.5 bg-white/20 rounded-full text-xs">
                  {filters.brands.length + filters.features.length}
                </span>
              )}
            </button>
            <div className="relative group">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none pl-6 pr-12 py-4 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-2xl font-bold focus:outline-none cursor-pointer"
              >
                <option value="name">Name</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <ArrowUpDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* History Panel */}
        <AnimatePresence>
          {showHistory && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-8"
            >
              <div className="p-8 bg-zinc-50 dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800">
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-widest mb-6 flex items-center gap-2">
                  <History className="w-4 h-4" />
                  Comparison History
                </h3>
                {isLoading ? (
                  <div className="flex items-center gap-3 py-4">
                    <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                    <p className="text-sm text-zinc-500 font-bold">Loading history...</p>
                  </div>
                ) : comparisonHistory.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {comparisonHistory.map((item) => {
                      const historyPhones = phones.filter(p => item.phoneIds.includes(p.id));
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            onClear();
                            historyPhones.forEach(p => onCompare(p));
                            setIsComparing(true);
                            setShowHistory(false);
                          }}
                          className="p-4 bg-white dark:bg-zinc-800 rounded-2xl border border-zinc-200 dark:border-zinc-700 hover:border-blue-600 transition-all text-left"
                        >
                          <div className="flex -space-x-4 mb-3">
                            {historyPhones.map(p => (
                              <img key={p.id} src={p.image} className="w-10 h-10 rounded-full border-2 border-white dark:border-zinc-800 object-cover" />
                            ))}
                          </div>
                          <p className="text-sm font-bold text-zinc-900 dark:text-white truncate">
                            {historyPhones.map(p => p.name).join(" vs ")}
                          </p>
                          <p className="text-[10px] text-zinc-400 mt-1">
                            {new Date(item.timestamp).toLocaleDateString()}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm italic">No recent comparisons.</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-8"
            >
              <div className="p-8 bg-zinc-50 dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                  {/* Brand Filter */}
                  <div>
                    <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-widest mb-6">
                      Brands
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {BRANDS.map(brand => (
                        <button
                          key={brand}
                          onClick={() => toggleBrand(brand)}
                          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                            filters.brands.includes(brand)
                            ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900"
                            : "bg-white dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700"
                          }`}
                        >
                          {brand}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Feature Filter */}
                  <div>
                    <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-widest mb-6">
                      Key Features
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {FEATURES.map(feature => (
                        <button
                          key={feature}
                          onClick={() => toggleFeature(feature)}
                          className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                            filters.features.includes(feature)
                            ? "bg-blue-600 text-white"
                            : "bg-white dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700"
                          }`}
                        >
                          <span className="capitalize">{feature}</span>
                          {filters.features.includes(feature) && <Check className="w-4 h-4" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Filter */}
                  <div>
                    <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-widest mb-6">
                      Price Range
                    </h3>
                    <div className="space-y-4">
                      <input
                        type="range"
                        min="0"
                        max="200000"
                        step="5000"
                        value={filters.priceRange[1]}
                        onChange={(e) => setFilters(prev => ({ ...prev, priceRange: [0, parseInt(e.target.value)] }))}
                        className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                      <div className="flex justify-between text-sm font-bold text-zinc-900 dark:text-white">
                        <span>₹0</span>
                        <span>Up to ₹{filters.priceRange[1].toLocaleString("en-IN")}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-zinc-200 dark:border-zinc-800 flex justify-end gap-4">
                  <button
                    onClick={() => setFilters({ priceRange: [0, 200000], brands: [], features: [] })}
                    className="px-6 py-2 text-sm font-bold text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
                  >
                    Reset All
                  </button>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="px-6 py-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-xl text-sm font-bold"
                  >
                    Apply Filters
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Grid */}
        {!isComparing ? (
          <div className="flex flex-col gap-8">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-32 gap-4">
                <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
                <p className="text-zinc-500 font-bold animate-pulse">Loading devices...</p>
              </div>
            ) : (
              <AnimatePresence mode="popLayout">
                {filteredPhones.map((phone) => (
                  <div key={phone.id}>
                    <PhoneCard 
                      phone={phone} 
                      isCompared={selectedPhones.includes(phone.id)}
                      onCompare={onCompare}
                      isFavorite={wishlist.includes(phone.id)}
                      onToggleFavorite={() => onToggleWishlist(phone.id)}
                    />
                  </div>
                ))}
              </AnimatePresence>
            )}
          </div>
        ) : (
          <div className="bg-zinc-50 dark:bg-zinc-900 rounded-[40px] border border-zinc-200 dark:border-zinc-800 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr>
                  <th className="p-8 border-b border-zinc-200 dark:border-zinc-800 w-1/5">
                    <div className="flex flex-col gap-4">
                      <button 
                        onClick={() => setIsComparing(false)}
                        className="text-sm font-bold text-blue-600 hover:underline text-left"
                      >
                        ← Back to Search
                      </button>
                      <button 
                        onClick={handleShare}
                        className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs font-bold text-zinc-900 dark:text-white hover:border-blue-600 transition-all"
                      >
                        {copySuccess ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Share2 className="w-4 h-4" />}
                        {copySuccess ? "Link Copied!" : "Share Comparison"}
                      </button>
                    </div>
                  </th>
                  {comparedPhones.map(phone => (
                    <th key={phone.id} className="p-8 border-b border-zinc-200 dark:border-zinc-800 w-1/5">
                      <div className="flex flex-col items-center text-center">
                        <img src={phone.image} alt={phone.name} className="w-24 h-24 object-cover rounded-xl mb-4" />
                        <h3 className="font-bold text-zinc-900 dark:text-white leading-tight">{phone.name}</h3>
                        <p className="text-sm text-zinc-500 mt-1">₹{phone.price.toLocaleString("en-IN")}</p>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { label: "Processor", key: "processor" },
                  { label: "RAM", key: "ram" },
                  { label: "Storage", key: "storage" },
                  { label: "Battery", key: "battery" },
                  { label: "Display", key: "display" },
                  { label: "Camera", key: "camera" },
                  { label: "Charging", key: "charging" },
                  { label: "Antutu Score", key: "antutuScore", format: (v) => v?.toLocaleString() || "N/A" },
                  { label: "GPU Score", key: "gpuScore", format: (v) => v ? `${v}%` : "N/A" },
                  { label: "Repairability", key: "repairabilityScore", format: (v) => v ? `${v}/10` : "N/A" },
                  { 
                    label: "Best Price", 
                    key: "purchaseLinks", 
                    format: (links) => {
                      if (!links || links.length === 0) return "N/A";
                      const minPrice = Math.min(...links.map(l => l.price));
                      return `₹${minPrice.toLocaleString("en-IN")}`;
                    }
                  },
                  { 
                    label: "Buy At", 
                    key: "purchaseLinks", 
                    format: (links) => {
                      if (!links || links.length === 0) return "N/A";
                      return (
                        <div className="flex flex-wrap gap-2">
                          {links.map((link, i) => (
                            <a 
                              key={i} 
                              href={link.url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="px-3 py-1 bg-blue-600/10 text-blue-600 text-[10px] font-bold uppercase tracking-widest rounded-full border border-blue-600/20 hover:bg-blue-600 hover:text-white transition-all"
                            >
                              {link.site}
                            </a>
                          ))}
                        </div>
                      );
                    }
                  },
                ].map((row) => (
                  <tr key={row.label} className="group">
                    <td className="p-8 border-b border-zinc-200 dark:border-zinc-800 font-bold text-zinc-400 uppercase text-xs tracking-widest">
                      {row.label}
                    </td>
                    {comparedPhones.map(phone => {
                      const value = row.key === "purchaseLinks" ? phone[row.key] : phone.specs[row.key];
                      return (
                        <td key={phone.id} className="p-8 border-b border-zinc-200 dark:border-zinc-800">
                          <span className="text-sm font-bold text-zinc-900 dark:text-white">
                            {row.format ? row.format(value) : value}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Floating Compare Bar */}
        {!isComparing && (
          <ComparisonBar 
            selectedPhones={selectedPhones}
            comparedPhones={comparedPhones}
            onClear={onClear}
            onCompareNow={() => setIsComparing(true)}
          />
        )}

        {filteredPhones.length === 0 && (
          <div className="py-24 text-center">
            <div className="inline-flex p-6 bg-zinc-50 dark:bg-zinc-900 rounded-full mb-6">
              <X className="w-12 h-12 text-zinc-400" />
            </div>
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">No phones found</h3>
            <p className="text-zinc-500 dark:text-zinc-400">Try adjusting your filters or search query.</p>
          </div>
        )}
      </div>
    </div>
  );
}
