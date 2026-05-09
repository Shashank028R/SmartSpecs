import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  Menu, 
  X, 
  Smartphone, 
  Zap, 
  Moon, 
  Sun, 
  Bell, 
  User, 
  ChevronDown,
  LogOut,
  LayoutDashboard,
  Heart,
  ArrowRight,
  Monitor
} from "lucide-react";
import { useTheme } from "../context/ThemeContext.jsx";

export default function Navbar({ activePage, onNavigate, user, onLogout, wishlistCount }) {
  const { isDark, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "features", label: "Features", icon: <Zap className="w-4 h-4" /> },
    { id: "catalog", label: "All Devices", icon: <Monitor className="w-4 h-4" /> },
    { id: "comparison", label: "Compare", icon: <Smartphone className="w-4 h-4" /> },
    { id: "wishlist", label: "Wishlist", icon: <Heart className="w-4 h-4" />, badge: wishlistCount },
  ];

  const handleNavClick = (id) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
      isScrolled 
      ? "py-4 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800 shadow-sm" 
      : "py-6 bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button 
          onClick={() => onNavigate("home")}
          className="flex items-center gap-3 group"
        >
          <div className="p-2 bg-zinc-900 dark:bg-white rounded-xl shadow-lg transition-transform group-hover:scale-110">
            <Zap className="w-5 h-5 text-blue-600 fill-blue-600" />
          </div>
          <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
            SMART<span className="text-blue-600">SPEC</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-2 bg-zinc-100 dark:bg-zinc-900 p-1.5 rounded-2xl border border-zinc-200 dark:border-zinc-800">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 relative ${
                activePage === item.id
                ? "bg-white dark:bg-zinc-800 text-blue-600 shadow-sm"
                : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
              }`}
            >
              {item.icon}
              {item.label}
              {item.badge > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-600 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white dark:border-zinc-900">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <button 
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className="p-3 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-blue-600 rounded-full border-2 border-white dark:border-zinc-950" />
          </button>

          <button 
            onClick={toggleTheme}
            className="p-3 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <div className="h-6 w-px bg-zinc-200 dark:bg-zinc-800 mx-2" />

          {user ? (
            <div className="relative">
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-3 p-1.5 pr-4 bg-zinc-100 dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-blue-600/50 transition-all"
              >
                <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
                  {user.email[0].toUpperCase()}
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-zinc-900 dark:text-white leading-none mb-0.5">Admin</p>
                  <p className="text-[10px] text-zinc-500 truncate max-w-[100px]">{user.email}</p>
                </div>
                <ChevronDown className={`w-4 h-4 text-zinc-400 transition-transform ${isProfileOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full right-0 mt-4 w-64 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl p-4"
                  >
                    <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-2xl mb-2">
                      <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Logged in as</p>
                      <p className="text-sm font-bold text-zinc-900 dark:text-white truncate">{user.email}</p>
                    </div>
                    <button 
                      onClick={() => { onNavigate("admin"); setIsProfileOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      Admin Dashboard
                    </button>
                    <button 
                      onClick={() => { onLogout(); setIsProfileOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button 
              onClick={() => onNavigate("login")}
              className="px-6 py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-2xl font-bold hover:opacity-90 transition-opacity shadow-lg shadow-zinc-900/10"
            >
              Sign In
            </button>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-3 text-zinc-900 dark:text-white"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 overflow-hidden"
          >
            <div className="p-6 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl font-bold transition-all ${
                    activePage === item.id
                    ? "bg-blue-600 text-white"
                    : "bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    {item.label}
                  </div>
                  {item.badge > 0 && (
                    <span className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-xs">
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
              
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <button 
                  onClick={toggleTheme}
                  className="flex items-center justify-center gap-2 p-4 bg-zinc-50 dark:bg-zinc-900 rounded-2xl font-bold text-zinc-900 dark:text-white"
                >
                  {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                  Theme
                </button>
                {user ? (
                  <button 
                    onClick={() => { onLogout(); setIsMobileMenuOpen(false); }}
                    className="flex items-center justify-center gap-2 p-4 bg-red-50 dark:bg-red-500/10 rounded-2xl font-bold text-red-500"
                  >
                    <LogOut className="w-5 h-5" />
                    Sign Out
                  </button>
                ) : (
                  <button 
                    onClick={() => { onNavigate("login"); setIsMobileMenuOpen(false); }}
                    className="flex items-center justify-center gap-2 p-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-2xl font-bold"
                  >
                    <User className="w-5 h-5" />
                    Sign In
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
