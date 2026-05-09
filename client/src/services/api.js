import { MOCK_PHONES } from "../mockData";

// Simulating network latency
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const phoneService = {
  async getAll() {
    const response = await fetch("/api/phones");
    if (!response.ok) throw new Error("Failed to fetch phones");
    return response.json();
  },

  async getById(id) {
    const response = await fetch(`/api/phones/${id}`);
    if (!response.ok) throw new Error("Failed to fetch phone");
    return response.json();
  },

  async getTrending() {
    const phones = await this.getAll();
    return phones.filter(p => p.trending);
  },

  async add(phone) {
    const response = await fetch("/api/phones", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(phone),
    });
    if (!response.ok) throw new Error("Failed to add phone");
    return response.json();
  },

  async update(id, updates) {
    const response = await fetch(`/api/phones/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    if (!response.ok) throw new Error("Failed to update phone");
    return response.json();
  },

  async delete(id) {
    const response = await fetch(`/api/phones/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete phone");
    return true;
  }
};

export const wishlistService = {
  async get() {
    await delay(400);
    const stored = localStorage.getItem("wishlist");
    return stored ? JSON.parse(stored) : [];
  },

  async toggle(id) {
    await delay(200);
    const current = await this.get();
    const next = current.includes(id) 
      ? current.filter(item => item !== id)
      : [...current, id];
    localStorage.setItem("wishlist", JSON.stringify(next));
    return next;
  }
};

export const historyService = {
  async get() {
    await delay(400);
    const stored = localStorage.getItem("comparisonHistory");
    return stored ? JSON.parse(stored) : [];
  },

  async add(phoneIds) {
    await delay(300);
    const current = await this.get();
    const newItem = {
      id: Math.random().toString(36).substr(2, 9),
      phoneIds,
      timestamp: Date.now(),
    };
    const next = [newItem, ...current].slice(0, 10); // Keep last 10
    localStorage.setItem("comparisonHistory", JSON.stringify(next));
    return next;
  }
};

export const notificationService = {
  async get() {
    await delay(600);
    const stored = localStorage.getItem("notifications");
    if (stored) return JSON.parse(stored);
    
    // Initial mock notifications if none exist
    const initial = [
      {
        id: "1",
        type: "price-drop",
        title: "Price Drop Alert!",
        message: "iPhone 15 Pro Max is now ₹5,000 cheaper.",
        timestamp: Date.now() - 3600000,
        read: false,
      },
      {
        id: "2",
        type: "new-arrival",
        title: "New Arrival",
        message: "Samsung Galaxy S24 Ultra is now available for comparison.",
        timestamp: Date.now() - 86400000,
        read: true,
      },
    ];
    localStorage.setItem("notifications", JSON.stringify(initial));
    return initial;
  },

  async markAsRead(id) {
    await delay(100);
    const current = await this.get();
    const next = current.map(n => n.id === id ? { ...n, read: true } : n);
    localStorage.setItem("notifications", JSON.stringify(next));
    return next;
  }
};

export const reviewService = {
  async get() {
    const response = await fetch("/api/reviews");
    if (!response.ok) throw new Error("Failed to fetch reviews");
    return response.json();
  },

  async add(review) {
    const response = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(review),
    });
    if (!response.ok) throw new Error("Failed to add review");
    return response.json();
  }
};

export const authService = {
  async login(email, password) {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || "Login failed");
    }
    
    localStorage.setItem("user", JSON.stringify(data.user));
    localStorage.setItem("token", data.token);
    return data.user;
  },

  async register(name, email, password) {
    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || "Registration failed");
    }
    
    localStorage.setItem("user", JSON.stringify(data.user));
    localStorage.setItem("token", data.token);
    return data.user;
  },

  async logout() {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  },

  getCurrentUser() {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  }
};
