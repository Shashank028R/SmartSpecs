import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BarChart3, 
  Users, 
  Smartphone, 
  Plus, 
  Search, 
  MoreVertical, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  Settings,
  LogOut,
  Zap,
  Image as ImageIcon,
  X,
  Menu,
  ArrowRight,
  Check,
  Globe,
  Tag,
  Moon,
  Sun,
  Trash2,
  Edit2,
  ExternalLink,
  Loader2
} from "lucide-react";
import { phoneService } from "../services/api";
import { BRANDS } from "../constants";
import { useTheme } from "../context/ThemeContext.jsx";

export default function Admin({ onLogout, onNavigate }) {
  const { isDark, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [phones, setPhones] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingPhone, setEditingPhone] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [message, setMessage] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    brand: BRANDS[0],
    price: "",
    image: "",
    trending: false,
    purchaseLinks: [],
    samplePhotos: [],
    specs: {
      processor: "",
      ram: "",
      storage: "",
      battery: "",
      display: "",
      camera: "",
      charging: "",
      antutuScore: "",
      repairabilityScore: "",
      gpuScore: ""
    }
  });

  useEffect(() => {
    fetchPhones();
  }, []);

  const fetchPhones = async () => {
    setIsLoading(true);
    try {
      const data = await phoneService.getAll();
      setPhones(data);
    } catch (error) {
      console.error("Failed to fetch phones:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.startsWith("specs.")) {
      const specKey = name.split(".")[1];
      setFormData(prev => ({
        ...prev,
        specs: { ...prev.specs, [specKey]: type === "number" ? Number(value) : value }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === "checkbox" ? checked : type === "number" ? Number(value) : value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingPhone) {
        await phoneService.update(editingPhone.id, formData);
        setMessage({ type: "success", text: "Phone updated successfully!" });
      } else {
        await phoneService.add(formData);
        setMessage({ type: "success", text: "Phone added successfully!" });
      }
      setIsAddModalOpen(false);
      setEditingPhone(null);
      resetForm();
      fetchPhones();
    } catch (error) {
      setMessage({ type: "error", text: "Operation failed. Please try again." });
    }
    setTimeout(() => setMessage(null), 3000);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this phone?")) return;
    try {
      await phoneService.delete(id);
      setMessage({ type: "success", text: "Phone deleted successfully!" });
      fetchPhones();
    } catch (error) {
      setMessage({ type: "error", text: "Failed to delete phone." });
    }
    setTimeout(() => setMessage(null), 3000);
  };

  const handleEdit = (phone) => {
    setEditingPhone(phone);
    setFormData({
      name: phone.name,
      brand: phone.brand,
      price: phone.price,
      image: phone.image,
      trending: phone.trending,
      purchaseLinks: phone.purchaseLinks || [],
      samplePhotos: phone.samplePhotos || [],
      specs: { ...phone.specs }
    });
    setIsAddModalOpen(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      brand: BRANDS[0],
      price: "",
      image: "",
      trending: false,
      purchaseLinks: [],
      samplePhotos: [],
      specs: {
        processor: "",
        ram: "",
        storage: "",
        battery: "",
        display: "",
        camera: "",
        charging: "",
        antutuScore: "",
        repairabilityScore: "",
        gpuScore: ""
      }
    });
  };

  const handleAddLink = () => {
    setFormData(prev => ({
      ...prev,
      purchaseLinks: [...prev.purchaseLinks, { site: "", price: "", url: "" }]
    }));
  };

  const handleRemoveLink = (index) => {
    setFormData(prev => ({
      ...prev,
      purchaseLinks: prev.purchaseLinks.filter((_, i) => i !== index)
    }));
  };

  const handleLinkChange = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      purchaseLinks: prev.purchaseLinks.map((link, i) => 
        i === index ? { ...link, [field]: field === "price" ? Number(value) : value } : link
      )
    }));
  };

  const handleAddSamplePhoto = () => {
    setFormData(prev => ({
      ...prev,
      samplePhotos: [...prev.samplePhotos, ""]
    }));
  };

  const handleRemoveSamplePhoto = (index) => {
    setFormData(prev => ({
      ...prev,
      samplePhotos: prev.samplePhotos.filter((_, i) => i !== index)
    }));
  };

  const handleSamplePhotoChange = (index, value) => {
    setFormData(prev => ({
      ...prev,
      samplePhotos: prev.samplePhotos.map((photo, i) => i === index ? value : photo)
    }));
  };

  const filteredPhones = phones.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = [
    { label: "Total Devices", value: phones.length.toString(), icon: <Smartphone className="w-5 h-5" />, trend: "+12%", up: true },
    { label: "Active Brands", value: BRANDS.length.toString(), icon: <Globe className="w-5 h-5" />, trend: "+2", up: true },
    { label: "Comparisons", value: "156k", icon: <BarChart3 className="w-5 h-5" />, trend: "-3%", up: false },
    { label: "Trending Now", value: phones.filter(p => p.trending).length.toString(), icon: <TrendingUp className="w-5 h-5" />, trend: "+18%", up: true },
  ];

  if (isLoading && phones.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex transition-colors duration-300">
      {/* Mobile Header */}
      <div 
        onClick={() => window.location.href = "/"}
        className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 z-[60] flex items-center justify-between px-6 cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-zinc-900 dark:bg-white rounded-xl shadow-sm">
            <Zap className="w-5 h-5 text-blue-600 fill-blue-600" />
          </div>
          <span className="text-lg font-black tracking-tighter text-zinc-900 dark:text-white">
            SMART<span className="text-blue-600">SPEC</span>
          </span>
        </div>
        <button 
          onClick={(e) => {
            e.stopPropagation();
            setIsSidebarOpen(!isSidebarOpen);
          }}
          className="p-2 text-zinc-900 dark:text-white"
        >
          {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-zinc-950/60 backdrop-blur-sm z-[70] lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 w-64 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 z-[80] flex flex-col transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="p-8">
          <div 
            onClick={() => window.location.href = "/"}
            className="flex items-center gap-3 mb-12 cursor-pointer"
          >
            <div className="p-2 bg-zinc-900 dark:bg-white rounded-xl shadow-sm">
              <Zap className="w-5 h-5 text-blue-600 fill-blue-600" />
            </div>
            <span className="text-lg font-black tracking-tighter text-zinc-900 dark:text-white">
              SMART<span className="text-blue-600">SPEC</span>
            </span>
          </div>

          <nav className="space-y-2">
            {[
              { id: "dashboard", label: "Dashboard", icon: <BarChart3 className="w-5 h-5" /> },
              { id: "devices", label: "Devices", icon: <Smartphone className="w-5 h-5" /> },
              { id: "brands", label: "Brands", icon: <Globe className="w-5 h-5" /> },
              { id: "users", label: "Users", icon: <Users className="w-5 h-5" /> },
              { id: "settings", label: "Settings", icon: <Settings className="w-5 h-5" /> },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === item.id
                    ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-lg shadow-zinc-900/10"
                    : "text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-8 space-y-4 border-t border-zinc-200 dark:border-zinc-800">
          <button 
            onClick={() => window.location.href = "/"}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all"
          >
            <ArrowRight className="w-5 h-5 rotate-180" />
            Back to Site
          </button>
          <button 
            onClick={toggleTheme}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            {isDark ? "Light Mode" : "Dark Mode"}
          </button>
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto pt-24 lg:pt-12">
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`fixed top-8 right-8 z-[110] px-6 py-4 rounded-2xl shadow-2xl font-bold text-white ${
              message.type === "success" ? "bg-green-500" : "bg-red-500"
            }`}
          >
            {message.text}
          </motion.div>
        )}

        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tighter mb-2 uppercase">
              {activeTab} <span className="text-blue-600">Management</span>
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm">
              {activeTab === "dashboard" ? "Track platform performance and key metrics." : `Manage your ${activeTab} catalog and settings.`}
            </p>
          </div>
          <button 
            onClick={() => {
              resetForm();
              setEditingPhone(null);
              setIsAddModalOpen(true);
            }}
            className="flex items-center gap-2 px-6 py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-2xl font-bold hover:opacity-90 transition-opacity shadow-lg shadow-zinc-900/10"
          >
            <Plus className="w-5 h-5" />
            Add {activeTab === "brands" ? "Brand" : "Device"}
          </button>
        </header>

        {activeTab === "dashboard" && (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-2xl text-zinc-900 dark:text-white">
                      {stat.icon}
                    </div>
                    <div className={`flex items-center gap-1 text-xs font-bold ${stat.up ? "text-green-500" : "text-red-500"}`}>
                      {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                      {stat.trend}
                    </div>
                  </div>
                  <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-1">
                    {stat.label}
                  </p>
                  <h3 className="text-3xl font-black text-zinc-900 dark:text-white">
                    {stat.value}
                  </h3>
                </motion.div>
              ))}
            </div>

            {/* Recent Devices Table */}
            <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
              <div className="p-8 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center gap-4">
                  <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Recent Devices</h2>
                  <button 
                    onClick={() => onNavigate("catalog")}
                    className="text-xs font-bold text-blue-600 hover:underline"
                  >
                    View All Catalog
                  </button>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input
                    type="text"
                    placeholder="Search catalog..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-zinc-50 dark:bg-zinc-800/50">
                      <th className="px-8 py-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Device</th>
                      <th className="px-8 py-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Brand</th>
                      <th className="px-8 py-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Price</th>
                      <th className="px-8 py-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Antutu</th>
                      <th className="px-8 py-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Status</th>
                      <th className="px-8 py-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {filteredPhones.slice(0, 10).map((phone) => (
                      <tr key={phone.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                        <td className="px-8 py-4">
                          <div className="flex items-center gap-3">
                            <img src={phone.image} className="w-10 h-10 rounded-lg object-cover" referrerPolicy="no-referrer" />
                            <span className="font-bold text-zinc-900 dark:text-white">{phone.name}</span>
                          </div>
                        </td>
                        <td className="px-8 py-4 text-sm text-zinc-500 dark:text-zinc-400">{phone.brand}</td>
                        <td className="px-8 py-4 text-sm font-bold text-zinc-900 dark:text-white">₹{phone.price.toLocaleString("en-IN")}</td>
                        <td className="px-8 py-4 text-sm font-bold text-zinc-500 dark:text-zinc-400">{phone.specs.antutuScore?.toLocaleString() || "N/A"}</td>
                        <td className="px-8 py-4">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                            phone.trending 
                            ? "bg-blue-600/10 text-blue-600" 
                            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500"
                          }`}>
                            {phone.trending ? "Trending" : "Active"}
                          </span>
                        </td>
                        <td className="px-8 py-4">
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => handleEdit(phone)}
                              className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-lg transition-colors text-blue-600"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDelete(phone.id)}
                              className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors text-red-500"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {activeTab === "brands" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {BRANDS.map((brand) => (
              <motion.div
                key={brand}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 group hover:border-blue-600/50 transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-zinc-50 dark:bg-zinc-800 rounded-2xl flex items-center justify-center text-zinc-400 group-hover:text-blue-600 transition-colors">
                    <Globe className="w-6 h-6" />
                  </div>
                  <button className="p-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-xl transition-colors">
                    <MoreVertical className="w-4 h-4 text-zinc-400" />
                  </button>
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">{brand}</h3>
                <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                  {phones.filter(p => p.brand === brand).length} Models
                </p>
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === "devices" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search all devices..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>
              <button className="px-6 py-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm font-bold text-zinc-900 dark:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Filter by Brand
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {filteredPhones.map((phone) => (
                <div key={phone.id} className="p-4 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex items-center gap-6 group hover:border-blue-600/50 transition-all">
                  <img src={phone.image} className="w-16 h-16 rounded-xl object-cover" referrerPolicy="no-referrer" />
                  <div className="flex-1">
                    <h3 className="font-bold text-zinc-900 dark:text-white">{phone.name}</h3>
                    <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">{phone.brand}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-zinc-900 dark:text-white">₹{phone.price.toLocaleString("en-IN")}</p>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Price</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleEdit(phone)}
                      className="p-3 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-xl transition-colors text-blue-600"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => handleDelete(phone.id)}
                      className="p-3 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-xl transition-colors text-red-500"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-[40px] overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800"
            >
              <div className="p-8 border-b border-zinc-200 dark:border-zinc-800 flex justify-between items-center">
                <h2 className="text-2xl font-black text-zinc-900 dark:text-white tracking-tighter uppercase">
                  {editingPhone ? "Edit" : "Add New"} <span className="text-blue-600">{activeTab === "brands" ? "Brand" : "Device"}</span>
                </h2>
                <button 
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-zinc-400" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-8 max-h-[70vh] overflow-y-auto space-y-8">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Device Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" 
                      placeholder="iPhone 15 Pro" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Brand</label>
                    <select 
                      name="brand"
                      value={formData.brand}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    >
                      {BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Price (₹)</label>
                    <input 
                      type="number" 
                      name="price"
                      required
                      value={formData.price}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" 
                      placeholder="79999" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Trending</label>
                    <div className="flex items-center gap-3 px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-2xl">
                      <input 
                        type="checkbox" 
                        name="trending"
                        checked={formData.trending}
                        onChange={handleInputChange}
                        className="w-5 h-5 rounded border-zinc-300 text-blue-600 focus:ring-blue-600"
                      />
                      <span className="text-sm font-bold text-zinc-500">Feature on Home Page</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Image URL</label>
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <input 
                        type="text" 
                        name="image"
                        required
                        value={formData.image}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" 
                        placeholder="https://images.unsplash.com/..." 
                      />
                    </div>
                    {formData.image && (
                      <div className="w-16 h-16 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 flex-shrink-0">
                        <img 
                          src={formData.image} 
                          alt="Preview" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                          onError={(e) => e.target.src = "https://picsum.photos/seed/error/200/200"}
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-tighter">Technical Specifications</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Processor</label>
                      <input 
                        type="text" 
                        name="specs.processor"
                        value={formData.specs.processor}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" 
                        placeholder="A17 Pro" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">RAM</label>
                      <input 
                        type="text" 
                        name="specs.ram"
                        value={formData.specs.ram}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" 
                        placeholder="8GB LPDDR5X" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Storage</label>
                      <input 
                        type="text" 
                        name="specs.storage"
                        value={formData.specs.storage}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" 
                        placeholder="256GB UFS 4.0" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Battery</label>
                      <input 
                        type="text" 
                        name="specs.battery"
                        value={formData.specs.battery}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" 
                        placeholder="5000 mAh" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Display</label>
                      <input 
                        type="text" 
                        name="specs.display"
                        value={formData.specs.display}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" 
                        placeholder='6.7" LTPO OLED' 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Camera</label>
                      <input 
                        type="text" 
                        name="specs.camera"
                        value={formData.specs.camera}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" 
                        placeholder="48MP + 12MP + 12MP" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Antutu Score</label>
                      <input 
                        type="number" 
                        name="specs.antutuScore"
                        value={formData.specs.antutuScore}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" 
                        placeholder="1500000" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">GPU Score (%)</label>
                      <input 
                        type="number" 
                        name="specs.gpuScore"
                        value={formData.specs.gpuScore}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" 
                        placeholder="95" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Charging</label>
                      <input 
                        type="text" 
                        name="specs.charging"
                        value={formData.specs.charging}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" 
                        placeholder="120W Wired, 50W Wireless" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Repairability (/10)</label>
                      <input 
                        type="number" 
                        name="specs.repairabilityScore"
                        value={formData.specs.repairabilityScore}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" 
                        placeholder="7" 
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-tighter">Price Comparison Links</h3>
                    <button 
                      type="button"
                      onClick={handleAddLink}
                      className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" /> Add Link
                    </button>
                  </div>
                  <div className="space-y-4">
                    {formData.purchaseLinks.map((link, index) => (
                      <div key={index} className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-zinc-50 dark:bg-zinc-800 rounded-2xl border border-zinc-200 dark:border-zinc-800 relative group">
                        <button 
                          type="button"
                          onClick={() => handleRemoveLink(index)}
                          className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                        >
                          <X className="w-3 h-3" />
                        </button>
                        <div>
                          <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Website Name</label>
                          <input 
                            type="text" 
                            value={link.site}
                            onChange={(e) => handleLinkChange(index, "site", e.target.value)}
                            className="w-full px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-600/20" 
                            placeholder="Amazon" 
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Price (₹)</label>
                          <input 
                            type="number" 
                            value={link.price}
                            onChange={(e) => handleLinkChange(index, "price", e.target.value)}
                            className="w-full px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-600/20" 
                            placeholder="159900" 
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Purchase URL</label>
                          <input 
                            type="text" 
                            value={link.url}
                            onChange={(e) => handleLinkChange(index, "url", e.target.value)}
                            className="w-full px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-600/20" 
                            placeholder="https://amazon.in/..." 
                          />
                        </div>
                      </div>
                    ))}
                    {formData.purchaseLinks.length === 0 && (
                      <p className="text-center py-4 text-xs font-bold text-zinc-400 uppercase tracking-widest border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl">
                        No purchase links added yet
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-tighter">Photo Samples</h3>
                    <button 
                      type="button"
                      onClick={handleAddSamplePhoto}
                      className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" /> Add Photo
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {formData.samplePhotos.map((photo, index) => (
                      <div key={index} className="relative group">
                        <input 
                          type="text" 
                          value={photo}
                          onChange={(e) => handleSamplePhotoChange(index, e.target.value)}
                          className="w-full px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-600/20 pr-10" 
                          placeholder="https://picsum.photos/..." 
                        />
                        <button 
                          type="button"
                          onClick={() => handleRemoveSamplePhoto(index)}
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-red-500 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    {formData.samplePhotos.length === 0 && (
                      <p className="col-span-full text-center py-4 text-xs font-bold text-zinc-400 uppercase tracking-widest border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl">
                        No sample photos added
                      </p>
                    )}
                  </div>
                </div>

                <div className="p-8 border-t border-zinc-200 dark:border-zinc-800 flex gap-4 bg-zinc-50 dark:bg-zinc-800/50 -mx-8 -mb-8">
                  <button 
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="flex-1 py-4 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-2xl font-bold hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:opacity-90 transition-all shadow-lg shadow-blue-600/20"
                  >
                    {editingPhone ? "Update" : "Save"} Device
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
