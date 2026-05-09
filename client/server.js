import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

import { MOCK_PHONES } from "./src/mockData.js";
import { MOCK_USERS } from "./src/mockUsers.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock database
  let reviews = [
    { id: 1, name: "Rahul Sharma", text: "Best site for mobile specs! Very accurate.", rating: 5, date: new Date().toISOString() },
    { id: 2, name: "Priya Patel", text: "Helped me choose my S24 Ultra easily.", rating: 5, date: new Date().toISOString() },
    { id: 3, name: "Amit Gupta", text: "Comparison tool is very smooth and fast.", rating: 4, date: new Date().toISOString() },
    { id: 4, name: "Sneha Reddy", text: "Dark mode looks amazing on my OLED.", rating: 5, date: new Date().toISOString() },
    { id: 5, name: "Vikram Singh", text: "Clean UI, no annoying ads like other sites.", rating: 5, date: new Date().toISOString() },
    { id: 6, name: "Anjali Verma", text: "The wishlist feature is super useful.", rating: 4, date: new Date().toISOString() },
    { id: 7, name: "Rajesh Kumar", text: "Price alerts are surprisingly accurate.", rating: 5, date: new Date().toISOString() },
    { id: 8, name: "Sunita Devi", text: "I don't like the font choice much.", rating: 2, date: new Date().toISOString() },
    { id: 9, name: "Arjun Kapoor", text: "Comparison history is a total lifesaver.", rating: 5, date: new Date().toISOString() },
    { id: 10, name: "Kavita Rao", text: "The app crashed once while searching.", rating: 1, date: new Date().toISOString() },
  ];

  let phones = [...MOCK_PHONES];
  let users = [...MOCK_USERS];

  // API Routes
  app.get("/api/phones", (req, res) => {
    res.json(phones);
  });

  app.get("/api/phones/:id", (req, res) => {
    const phone = phones.find(p => p.id === req.params.id);
    if (!phone) return res.status(404).json({ error: "Phone not found" });
    res.json(phone);
  });

  app.post("/api/phones", (req, res) => {
    const newPhone = {
      ...req.body,
      id: Date.now().toString(),
      purchaseLinks: req.body.purchaseLinks || []
    };
    phones = [newPhone, ...phones];
    res.status(201).json(newPhone);
  });

  app.put("/api/phones/:id", (req, res) => {
    const index = phones.findIndex(p => p.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: "Phone not found" });
    phones[index] = { ...phones[index], ...req.body };
    res.json(phones[index]);
  });

  app.delete("/api/phones/:id", (req, res) => {
    phones = phones.filter(p => p.id !== req.params.id);
    res.status(204).send();
  });

  app.get("/api/reviews", (req, res) => {
    res.json(reviews);
  });

  app.post("/api/reviews", (req, res) => {
    const { name, text, rating } = req.body;
    if (!name || !text || !rating) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const newReview = {
      id: Date.now(),
      name,
      text,
      rating: parseInt(rating),
      date: new Date().toISOString(),
    };
    reviews = [newReview, ...reviews];
    res.status(201).json(newReview);
  });

  app.post("/api/login", (req, res) => {
    const { email, password } = req.body;
    
    const user = users.find(u => (u.email === email || u.name === email) && u.password === password);
    
    if (user) {
      const { password, ...userWithoutPassword } = user;
      return res.json({
        user: userWithoutPassword,
        token: user.role === "admin" ? "admin-jwt-token" : "user-jwt-token",
      });
    }

    res.status(401).json({ error: "Invalid email or password" });
  });

  app.post("/api/register", (req, res) => {
    const { name, email, password } = req.body;
    
    if (users.find(u => u.email === email)) {
      return res.status(400).json({ error: "Email already exists" });
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      role: "user"
    };

    users.push(newUser);
    const { password: _, ...userWithoutPassword } = newUser;
    
    res.status(201).json({
      user: userWithoutPassword,
      token: "user-jwt-token"
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
