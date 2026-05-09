import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Loader2, Search, SlidersHorizontal } from "lucide-react";
import PhoneCard from "../components/PhoneCard";
import { phoneService } from "../services/api";

export default function Catalog({ selectedPhones, onCompare, wishlist, onToggleWishlist }) {
  const [allPhones, setAllPhones] = useState([]);
  const [filteredPhones, setFilteredPhones] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");

  useEffect(() => {
    const fetchPhones = async () => {
      try {
        const phones = await phoneService.getAll();
        setAllPhones(phones);
        setFilteredPhones(phones);
      } catch (error) {
        console.error("Failed to fetch phones:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPhones();
  }, []);

  useEffect(() => {
    let filtered = allPhones;
    
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedBrand !== "All") {
      filtered = filtered.filter(p => p.brand === selectedBrand);
    }

    setFilteredPhones(filtered);
  }, [searchQuery, selectedBrand, allPhones]);

  const brands = ["All", ...new Set(allPhones.map(p => p.brand))];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl font-black text-zinc-900 dark:text-white tracking-tighter mb-4">
            DEVICE <span className="text-blue-600">CATALOG</span>
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-lg max-w-2xl">
            Explore our comprehensive database of the latest smartphones. Filter by brand or search for specific models.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-6 mb-12">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400 group-focus-within:text-blue-600 transition-colors" />
            <input 
              type="text"
              placeholder="Search for a phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
            />
          </div>
          <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
            <div className="flex items-center gap-2 px-4 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-zinc-400">
              <SlidersHorizontal className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-widest">Brands</span>
            </div>
            {brands.map(brand => (
              <button
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                className={`px-6 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                  selectedBrand === brand
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                  : "bg-white dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                }`}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        {/* Results Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-40 gap-4 col-span-full">
              <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
              <p className="text-zinc-500 font-bold animate-pulse">Loading catalog...</p>
            </div>
          ) : filteredPhones.length > 0 ? (
            filteredPhones.map((phone) => (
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
          ) : (
            <div className="flex flex-col items-center justify-center py-40 gap-4 col-span-full text-center">
              <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-900 rounded-3xl flex items-center justify-center mb-4">
                <Search className="w-10 h-10 text-zinc-400" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">No phones found</h3>
              <p className="text-zinc-500 dark:text-zinc-400">Try adjusting your search or filters.</p>
              <button 
                onClick={() => { setSearchQuery(""); setSelectedBrand("All"); }}
                className="mt-4 px-8 py-3 bg-blue-600 text-white rounded-2xl font-bold hover:opacity-90 transition-all"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
