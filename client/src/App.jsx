import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Comparison from "./pages/Comparison";
import Guide from "./pages/Guide";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Wishlist from "./pages/Wishlist";
import Catalog from "./pages/Catalog";
import Reviews from "./components/Reviews";
import { motion, AnimatePresence } from "motion/react";
import { Smartphone, Zap, Loader2 } from "lucide-react";
import { wishlistService, historyService, notificationService, authService } from "./services/api";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [user, setUser] = useState(() => authService.getCurrentUser());
  const [selectedPhones, setSelectedPhones] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [comparisonHistory, setComparisonHistory] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAtBottom, setIsAtBottom] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (currentPage !== "home") {
        setIsAtBottom(false);
        return;
      }
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      
      // Show when within 200px of the bottom
      if (windowHeight + scrollTop >= documentHeight - 200) {
        setIsAtBottom(true);
      } else {
        setIsAtBottom(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentPage]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [wish, hist, notifs] = await Promise.all([
          wishlistService.get(),
          historyService.get(),
          notificationService.get(),
        ]);
        setWishlist(wish);
        setComparisonHistory(hist);
        setNotifications(notifs);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const toggleCompare = (phone) => {
    setSelectedPhones(prev => 
      prev.includes(phone.id) 
        ? prev.filter(id => id !== phone.id)
        : prev.length < 4 ? [...prev, phone.id] : prev
    );
  };

  const toggleWishlist = async (phoneId) => {
    try {
      const next = await wishlistService.toggle(phoneId);
      setWishlist(next);
    } catch (error) {
      console.error("Failed to toggle wishlist:", error);
    }
  };

  const addToHistory = async (phoneIds) => {
    if (phoneIds.length < 2) return;
    try {
      const next = await historyService.add(phoneIds);
      setComparisonHistory(next);
    } catch (error) {
      console.error("Failed to add to history:", error);
    }
  };

  const markNotificationAsRead = async (id) => {
    try {
      const next = await notificationService.markAsRead(id);
      setNotifications(next);
    } catch (error) {
      console.error("Failed to mark notification as read:", error);
    }
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleLogin = async (email, password) => {
    try {
      const user = await authService.login(email, password);
      setUser(user);
      
      if (user.role === "admin") {
        setCurrentPage("admin");
      } else if (currentPage === "admin") {
        // If they tried to log in to admin but aren't an admin
        throw new Error("This account does not have administrative privileges.");
      } else {
        setCurrentPage("home");
      }
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    setCurrentPage("home");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return (
          <Home 
            onNavigate={handleNavigate} 
            selectedPhones={selectedPhones}
            onCompare={toggleCompare}
            onClear={() => setSelectedPhones([])}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
          />
        );
      case "comparison":
        return (
          <Comparison 
            selectedPhones={selectedPhones}
            onCompare={toggleCompare}
            onClear={() => setSelectedPhones([])}
            onAddToHistory={addToHistory}
            comparisonHistory={comparisonHistory}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
          />
        );
      case "guide":
        return <Guide />;
      case "login":
        return <Login onLogin={handleLogin} />;
      case "wishlist":
        return (
          <Wishlist 
            wishlist={wishlist} 
            onToggleWishlist={toggleWishlist}
            onCompare={toggleCompare}
            selectedPhones={selectedPhones}
          />
        );
      case "catalog":
        return (
          <Catalog 
            selectedPhones={selectedPhones}
            onCompare={toggleCompare}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
          />
        );
      case "admin":
        return user?.role === "admin" ? <Admin onLogout={handleLogout} onNavigate={handleNavigate} /> : <Login onLogin={handleLogin} />;
      default:
        return (
          <Home 
            onNavigate={handleNavigate} 
            selectedPhones={selectedPhones}
            onCompare={toggleCompare}
            onClear={() => setSelectedPhones([])}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300">
      {currentPage !== "admin" && (
        <Navbar 
          onNavigate={handleNavigate} 
          currentPage={currentPage} 
          isAdmin={user?.role === "admin"} 
          wishlistCount={wishlist.length}
          notifications={notifications}
          onMarkRead={markNotificationAsRead}
          user={user}
          onLogout={handleLogout}
        />
      )}
      
      <AnimatePresence mode="wait">
        <motion.main
          key={currentPage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          {renderPage()}
        </motion.main>
      </AnimatePresence>

      {currentPage === "home" && selectedPhones.length === 0 && (
        <Reviews user={user} />
      )}

      {currentPage !== "admin" && (
        <footer className="bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 py-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="p-2 bg-zinc-900 dark:bg-white rounded-xl shadow-sm">
                <Zap className="w-4 h-4 text-blue-600 fill-blue-600" />
              </div>
              <span className="text-xl font-black tracking-tighter text-zinc-900 dark:text-white">
                SMART<span className="text-blue-600">SPEC</span>
              </span>
            </div>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-8">
              Nobel framework for intelligent specification and data analysis using smartspec
            </p>
            <div className="flex justify-center gap-8 mb-8">
              {["Facebook", "Instagram", "GitHub"].map((social) => (
                <button key={social} className="text-sm font-bold text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                  {social}
                </button>
              ))}
            </div>
            <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
              © 2026 SmartSpec. All rights reserved.
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}
