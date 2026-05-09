import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Heart, Smartphone, ArrowRight, Loader2 } from "lucide-react";
import PhoneCard from "../components/PhoneCard";
import { phoneService } from "../services/api";

export default function Wishlist({ wishlist, onToggleWishlist, selectedPhones, onCompare }) {
  const [favoritePhones, setFavoritePhones] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const allPhones = await phoneService.getAll();
        setFavoritePhones(allPhones.filter(p => wishlist.includes(p.id)));
      } catch (error) {
        console.error("Failed to fetch wishlist phones:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchFavorites();
  }, [wishlist]);

  return (
    <div className="min-h-screen pt-32 pb-24 bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-red-50 dark:bg-red-500/10 rounded-2xl border border-red-100 dark:border-red-500/20">
              <Heart className="w-6 h-6 text-red-500 fill-red-500" />
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-zinc-900 dark:text-white tracking-tighter">
              MY <span className="text-red-500">WISHLIST</span>
            </h1>
          </div>
          <p className="text-zinc-500 dark:text-zinc-400 text-lg max-w-2xl">
            Keep track of the devices you're interested in. Compare them or view details anytime.
          </p>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-40 gap-4">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
            <p className="text-zinc-500 font-bold animate-pulse">Loading your favorites...</p>
          </div>
        ) : favoritePhones.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {favoritePhones.map((phone) => (
              <PhoneCard 
                key={phone.id} 
                phone={phone} 
                isCompared={selectedPhones.includes(phone.id)}
                onCompare={onCompare}
                isFavorite={true}
                onToggleFavorite={() => onToggleWishlist(phone.id)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-40 text-center">
            <div className="w-32 h-32 bg-zinc-100 dark:bg-zinc-900 rounded-[40px] flex items-center justify-center mb-8 border border-zinc-200 dark:border-zinc-800">
              <Heart className="w-12 h-12 text-zinc-300 dark:text-zinc-700" />
            </div>
            <h3 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tighter mb-4">Your wishlist is empty</h3>
            <p className="text-zinc-500 dark:text-zinc-400 text-lg max-w-md mb-12">
              Start exploring our catalog and save the devices you love to see them here.
            </p>
            <button 
              onClick={() => window.location.hash = "#catalog"}
              className="px-10 py-5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-3xl font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-2xl flex items-center gap-3 group"
            >
              Browse Catalog
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
