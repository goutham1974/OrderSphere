import React, { useState, useEffect, useRef, useCallback } from "react";

// ─── Design Tokens for Starbucks Theme ─────────────────────────────────────────
const THEME_STYLES = {
  starbucks: {
    name: "Starbucks Warm Cream",
    bg: "#F2F0EB",
    cardBg: "#FBF8F0",
    border: "1.5px solid #E5E1D8",
    borderHover: "1.5px solid #27ac42ff",
    text: "#1E3932",
    textMuted: "#6F7E72",
    accent: "#006241",
    accentGlow: "rgba(0, 98, 65, 0.08)",
    accentSecondary: "#1E3932",
    accentSecondaryGlow: "rgba(30, 57, 50, 0.08)",
    green: "#006241",
    red: "#C22A22",
    blue: "#2D68C4",
    yellow: "#D29F13",
    cardRadius: "28px",
    shadow: "0 6px 18px rgba(30, 57, 50, 0.04)",
    glow: "none",
    fontFamily: "'Inter', sans-serif"
  }
};

const SECTION_BACKGROUNDS = {
  dashboard: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1600&q=80",
  orders: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1600&q=80",
  tracking: "https://images.unsplash.com/photo-1526367790999-015078648c7e?auto=format&fit=crop&w=1600&q=80",
  workflow: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1600&q=80",
  analytics: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=80",
  logs: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1600&q=80",
  health: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1600&q=80",
  admin: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=80"
};

const STATUSES = ["PLACED", "PAYMENT", "KITCHEN", "DELIVERY", "DELIVERED", "CANCELLED"];

const MENU_ITEMS = [
  // Beverages
  { name: "Caramel Macchiato", price: 240, image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=400&q=80", cat: "Beverages", desc: "Freshly steamed milk with vanilla-flavored syrup marked with espresso and caramel." },
  { name: "Pumpkin Spice Latte", price: 260, image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=400&q=80", cat: "Beverages", desc: "Signature espresso and steamed milk with pumpkin, cinnamon, nutmeg and clove." },
  { name: "Iced Shaken Espresso", price: 220, image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=400&q=80", cat: "Beverages", desc: "Rich espresso shaken, chilled and mellowed with sweetness and a touch of milk." },
  { name: "Matcha Green Tea Latte", price: 250, image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=400&q=80", cat: "Beverages", desc: "Smooth and creamy matcha sweetened just right and served with steamed milk." },
  
  // Bakery
  { name: "Avocado Toast", price: 290, image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=400&q=80", cat: "Bakery", desc: "Sliced avocado with a dash of spice on toasted sourdough bread." },
  { name: "Cinnamon Roll", price: 180, image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=400&q=80", cat: "Bakery", desc: "Sweet dough filled with cinnamon and sugar, topped with rich cream cheese icing." },
  { name: "Double Butter Croissant", price: 160, image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=400&q=80", cat: "Bakery", desc: "A classic butter croissant with flaky layers and a soft, airy center." },
  
  // Breakfast
  { name: "Spinach Feta Wrap", price: 240, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=400&q=80", cat: "Breakfast", desc: "Cage-free egg whites, spinach, feta cheese and tomatoes inside a whole-wheat wrap." },
  { name: "Blueberry Pancakes", price: 320, image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=400&q=80", cat: "Breakfast", desc: "Fluffy pancakes topped with fresh blueberries and maple syrup." },
  { name: "Acai Bowl", price: 350, image: "https://images.unsplash.com/photo-1590165482129-1b8b27698780?auto=format&fit=crop&w=400&q=80", cat: "Breakfast", desc: "Refreshing acai puree topped with granola, coconut flakes, and fresh fruit." },

  // Mains (Sandwiches / Wraps)
  { name: "Caprese Panini", price: 310, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=400&q=80", cat: "Mains", desc: "Fresh mozzarella, tomatoes, and basil pesto melted perfectly on ciabatta bread." },
  { name: "Smoked Salmon Bagel", price: 340, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80", cat: "Mains", desc: "Smoked salmon, cream cheese, and dill on a freshly toasted bagel." },
  { name: "Grilled Chicken Club", price: 380, image: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?auto=format&fit=crop&w=400&q=80", cat: "Mains", desc: "Grilled chicken breast, crispy bacon, lettuce, and mayo on toasted sourdough." },

  // Pizza
  { name: "Margherita Pizza", price: 450, image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=400&q=80", cat: "Pizza", desc: "Classic pizza with fresh mozzarella, tomatoes, and basil." },
  { name: "Pepperoni Feast", price: 520, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=400&q=80", cat: "Pizza", desc: "Generously topped with pepperoni slices and gooey cheese." },
  { name: "BBQ Chicken Pizza", price: 550, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80", cat: "Pizza", desc: "Grilled chicken, red onions, and cilantro with a tangy BBQ sauce." },

  // Burgers
  { name: "Classic Cheeseburger", price: 390, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80", cat: "Burgers", desc: "Juicy beef patty topped with melted cheddar, lettuce, and tomato." },
  { name: "Crispy Chicken Burger", price: 420, image: "https://images.unsplash.com/photo-1625869016589-38599aca9ce9?auto=format&fit=crop&w=400&q=80", cat: "Burgers", desc: "Fried chicken breast with spicy mayo and pickles on a brioche bun." },
  { name: "Veggie Burger", price: 350, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80", cat: "Burgers", desc: "Plant-based patty with fresh veggies and a vegan sauce." },

  // Sushi
  { name: "Spicy Tuna Roll", price: 480, image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80", cat: "Sushi", desc: "Fresh tuna mixed with spicy mayo, wrapped in seaweed and rice." },
  { name: "California Roll", price: 400, image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80", cat: "Sushi", desc: "Crab stick, avocado, and cucumber rolled in sushi rice." },
  { name: "Salmon Nigiri", price: 380, image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=400&q=80", cat: "Sushi", desc: "Slices of premium raw salmon over pressed vinegared rice." },

  // Salads
  { name: "Caesar Salad", price: 320, image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=400&q=80", cat: "Salads", desc: "Crisp romaine lettuce, parmesan cheese, and croutons with Caesar dressing." },
  { name: "Greek Salad", price: 350, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80", cat: "Salads", desc: "Tomatoes, cucumbers, red onions, feta cheese, and olives." },

  // Indian
  { name: "Chicken Tikka Masala", price: 450, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80", cat: "Indian", desc: "Roasted marinated chicken chunks in a spiced curry sauce." },
  { name: "Paneer Butter Masala", price: 400, image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=400&q=80", cat: "Indian", desc: "Cottage cheese cubes in a rich and creamy tomato gravy." },
  { name: "Garlic Naan", price: 120, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=400&q=80", cat: "Indian", desc: "Soft and fluffy Indian bread infused with garlic and cilantro." },

  // Chinese
  { name: "Kung Pao Chicken", price: 420, image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80", cat: "Chinese", desc: "Spicy stir-fry dish made with chicken, peanuts, vegetables, and chili peppers." },
  { name: "Dim Sum Platter", price: 480, image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=400&q=80", cat: "Chinese", desc: "A selection of steamed dumplings filled with shrimp and pork." },

  // Desserts
  { name: "Blueberry Muffin", price: 150, image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=400&q=80", cat: "Desserts", desc: "A delicious, soft muffin bursting with sweet, juicy blueberries." },
  { name: "Tiramisu", price: 320, image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=400&q=80", cat: "Desserts", desc: "Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone." },
  { name: "Chocolate Lava Cake", price: 280, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=400&q=80", cat: "Desserts", desc: "Warm chocolate cake with a molten, gooey center." }
]

const DRIVERS = ["Rahul K.", "Priya S.", "Amit V.", "Sneha M.", "Kiran B."];

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const fmt = (n) => n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
const fmtCur = (n) => "₹" + fmt(n);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function generateOrder(id) {
  const item = MENU_ITEMS[rand(0, MENU_ITEMS.length - 1)];
  const qty = rand(1, 3);
  const names = ["Arjun Sharma", "Meera Patel", "Rohit Gupta", "Ananya Singh", "Vikram Nair", "Priyanka Joshi"];
  return {
    id,
    customerName: names[rand(0, names.length - 1)],
    itemName: item.name,
    image: item.image,
    amount: item.price * qty,
    quantity: qty,
    status: "PLACED",
    driverName: DRIVERS[rand(0, DRIVERS.length - 1)],
    placedAt: new Date().toISOString(),
    lat: 12.9716 + (Math.random() - 0.5) * 0.05,
    lng: 77.5946 + (Math.random() - 0.5) * 0.05,
    driverLat: 12.9716 + (Math.random() - 0.5) * 0.08,
    driverLng: 77.5946 + (Math.random() - 0.5) * 0.08,
    logs: [{ ts: new Date().toISOString(), msg: `[OrderService] Order #${id} - Status: PLACED, Workflow started`, type: "info" }],
    eta: rand(20, 45),
    rating: null,
  };
}

// ─── CSS Injection ────────────────────────────────────────────────────────────
const injectCSS = (theme) => {
  const existing = document.getElementById("ordersphere-styles");
  if (existing) existing.remove();

  const s = document.createElement("style");
  s.id = "ordersphere-styles";
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700;800&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; transition: background-color 0.3s, border-color 0.3s; }
    
    body, #root { 
      background: linear-gradient(color-mix(in srgb, ${theme.bg} 85%, transparent), color-mix(in srgb, ${theme.bg} 85%, transparent)), url('/bg.png') no-repeat center center fixed;
      background-size: cover;
      color: ${theme.text}; 
      font-family: ${theme.fontFamily}, sans-serif; 
      height: 100vh;
      overflow: hidden;
    }
    
    .os-root { 
      display: flex; 
      height: 100vh; 
      background: transparent; 
      overflow: hidden;
    }
    
    .glass-card { 
      background: ${theme.cardBg}; 
      border: ${theme.border}; 
      border-radius: ${theme.cardRadius};
      box-shadow: ${theme.shadow};
      padding: 24px;
      position: relative;
      overflow: hidden;
      margin-bottom: 16px;
      transition: transform 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.25s ease;
    }

    .glass-card:hover {
      border-color: ${theme.borderHover};
      transform: ${theme.name.includes("Neo-Brutalist") ? "translate(-4px, -4px)" : theme.name.includes("Starbucks") ? "none" : "translateY(-2px)"};
      box-shadow: ${theme.name.includes("Neo-Brutalist") ? "12px 12px 0px #1A1A1A" : theme.shadow};
    }
    
    .glow-btn { 
      background: ${theme.name.includes("Starbucks") ? theme.accent : `linear-gradient(135deg, ${theme.accent}, ${theme.accentSecondary || theme.accent})`}; 
      color: ${theme.name.includes("Neo-Brutalist") ? "#1A1A1A" : "#fff"}; 
      border: ${theme.name.includes("Neo-Brutalist") ? "3.5px solid #1A1A1A" : "none"}; 
      border-radius: ${theme.name.includes("Starbucks") ? "100px" : theme.name.includes("Neo-Brutalist") ? "4px" : "12px"}; 
      padding: ${theme.name.includes("Starbucks") ? "12px 20px" : "12px 24px"}; 
      font-weight: 700; 
      cursor: pointer; 
      font-size: 14px; 
      letter-spacing: .5px; 
      transition: all 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275); 
      box-shadow: ${theme.name.includes("Neo-Brutalist") ? "6px 6px 0px #1A1A1A" : theme.name.includes("Starbucks") ? "none" : "0 4px 14px " + theme.accentGlow}; 
    }
    
    .glow-btn:hover { 
      transform: ${theme.name.includes("Neo-Brutalist") ? "translate(-3px, -3px)" : theme.name.includes("Starbucks") ? "none" : "translateY(-2px)"}; 
      background: ${theme.name.includes("Starbucks") ? "rgba(0, 98, 65, 0.9)" : "inherit"};
      box-shadow: ${theme.name.includes("Neo-Brutalist") ? "9px 9px 0px #1A1A1A" : theme.name.includes("Starbucks") ? "none" : "0 6px 20px " + theme.accentGlow}; 
    }
    
    .glow-btn:active { 
      transform: ${theme.name.includes("Neo-Brutalist") ? "translate(2px, 2px)" : "translateY(1px)"};
      box-shadow: ${theme.name.includes("Neo-Brutalist") ? "4px 4px 0px #1A1A1A" : "none"}; 
    }
    
    .nav-item { 
      display: flex; 
      align-items: center; 
      gap: 12px; 
      padding: 12px 16px; 
      border-radius: ${theme.name.includes("Starbucks") ? "100px" : theme.name.includes("Neo-Brutalist") ? "4px" : "10px"}; 
      cursor: pointer; 
      transition: all 0.2s; 
      font-size: 14px; 
      color: ${theme.textMuted}; 
      font-weight: 600; 
      text-decoration: none;
      border: 1.5px solid transparent;
      margin-bottom: 6px;
    }
    
    .nav-item:hover { 
      background: ${theme.accentGlow}; 
      color: ${theme.text};
      border-color: ${theme.name.includes("Neo-Brutalist") ? "#1A1A1A" : "transparent"};
      transform: ${theme.name.includes("Neo-Brutalist") ? "translate(-2px, -2px)" : "none"};
      box-shadow: ${theme.name.includes("Neo-Brutalist") ? "3px 3px 0px #1A1A1A" : "none"};
    }
    
    .nav-item.active { 
      background: ${theme.accentGlow}; 
      color: ${theme.accent}; 
      border: ${theme.name.includes("Neo-Brutalist") ? "3.5px solid #1A1A1A" : theme.name.includes("Starbucks") ? "1.5px solid " + theme.accent : "1.5px solid " + theme.accent};
      box-shadow: ${theme.name.includes("Neo-Brutalist") ? "5px 5px 0px #1A1A1A" : "none"};
      transform: ${theme.name.includes("Neo-Brutalist") ? "translate(-3px, -3px)" : "none"};
    }
    
    @keyframes pulse-ring {
      0% { transform: scale(1); opacity: .6; }
      100% { transform: scale(1.6); opacity: 0; }
    }
    
    @keyframes slide-in {
      from { opacity: 0; transform: translateY(16px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    @keyframes fade-in {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
    }
    
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    
    @keyframes toast-in {
      from { opacity: 0; transform: translateY(40px) scale(0.9); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    
    .slide-in { animation: slide-in .35s cubic-bezier(0.16, 1, 0.3, 1) both; }
    .fade-in { animation: fade-in .3s ease both; }
    .float { animation: float 3s ease-in-out infinite; }
    
    .status-badge { 
      display: inline-flex; 
      align-items: center; 
      gap: 6px; 
      padding: 4px 10px; 
      border-radius: ${theme.name.includes("Starbucks") ? "100px" : theme.name.includes("Neo-Brutalist") ? "0px" : "20px"}; 
      font-size: 11px; 
      font-weight: 700; 
      letter-spacing: .4px; 
      text-transform: uppercase;
      border: ${theme.name.includes("Neo-Brutalist") ? "2px solid #000" : "1px solid transparent"};
    }
    
    input, select, textarea { 
      background: ${theme.name.includes("Neo-Brutalist") ? "#fff" : theme.name.includes("Starbucks") ? "#fff" : "rgba(255,255,255,.03)"}; 
      border: ${theme.name.includes("Neo-Brutalist") ? "3px solid #000" : theme.name.includes("Starbucks") ? "1.5px solid #6F7E72" : "2px solid rgba(255,255,255,.12)"}; 
      border-radius: ${theme.name.includes("Starbucks") ? "100px" : theme.name.includes("Neo-Brutalist") ? "0px" : "10px"}; 
      color: ${theme.name.includes("Neo-Brutalist") ? "#000" : theme.name.includes("Starbucks") ? "#1E3932" : "#fff"}; 
      padding: ${theme.name.includes("Starbucks") ? "12px 20px" : "10px 14px"}; 
      font-size: 14px; 
      font-family: inherit;
      outline: none; 
      width: 100%; 
      transition: all .2s; 
      box-shadow: ${theme.name.includes("Neo-Brutalist") ? "3px 3px 0px #000" : "none"};
    }
    
    input:focus, select:focus, textarea:focus { 
      border-color: ${theme.accent}; 
      background: ${theme.name.includes("Neo-Brutalist") ? "#fff" : theme.name.includes("Starbucks") ? "#fff" : "rgba(255,107,53,.05)"};
      box-shadow: ${theme.name.includes("Neo-Brutalist") ? "1px 1px 0px #000" : theme.name.includes("Starbucks") ? "0 0 0 3px rgba(0, 98, 65, 0.15)" : "0 0 10px " + theme.accentGlow};
      transform: ${theme.name.includes("Neo-Brutalist") ? "translate(2px, 2px)" : "none"};
    }
    
    label { 
      font-size: ${theme.name.includes("Starbucks") ? "0.78rem" : "11px"}; 
      font-weight: 700; 
      letter-spacing: ${theme.name.includes("Starbucks") ? "0.04em" : ".8px"}; 
      color: ${theme.textMuted}; 
      text-transform: uppercase; 
      display: block; 
      margin-bottom: 6px; 
      font-family: ${theme.fontFamily};
    }
    
    .section-divider {
      height: 2px;
      background: ${theme.name.includes("Neo-Brutalist") ? "#000" : theme.name.includes("Starbucks") ? "#E5E1D8" : "rgba(255,255,255,0.08)"};
      margin: 20px 0;
      border: none;
    }
    
    .scrollbar-hide::-webkit-scrollbar { display: none; }
    .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
  `;
  document.head.appendChild(s);
};

// ─── Premium SVG Icons ────────────────────────────────────────────────────────
const SVG = {
  Dashboard: ({ color }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="9" />
      <rect x="14" y="3" width="7" height="5" />
      <rect x="14" y="12" width="7" height="9" />
      <rect x="3" y="16" width="7" height="5" />
    </svg>
  ),
  Cart: ({ color }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  ),
  Map: ({ color }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
      <line x1="9" y1="3" x2="9" y2="18" />
      <line x1="15" y1="6" x2="15" y2="21" />
    </svg>
  ),
  Workflow: ({ color }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
  Analytics: ({ color }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  ),
  Logs: ({ color }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  ),
  Health: ({ color }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  Admin: ({ color }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
  Theme: ({ color }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  )
};

// ─── Toast System ─────────────────────────────────────────────────────────────
let toastId = 0;
const toastListeners = new Set();
function addToast(msg, type = "success") {
  const id = ++toastId;
  toastListeners.forEach((fn) => fn({ id, msg, type, exiting: false }));
  setTimeout(() => toastListeners.forEach((fn) => fn({ id, msg, type, exiting: true })), 3200);
  setTimeout(() => toastListeners.forEach((fn) => fn({ id, remove: true })), 3700);
}

function ToastContainer({ theme }) {
  const [toasts, setToasts] = useState([]);
  useEffect(() => {
    const fn = (t) => {
      setToasts((prev) => {
        if (t.remove) return prev.filter((x) => x.id !== t.id);
        const existing = prev.find((x) => x.id === t.id);
        if (existing) return prev.map((x) => (x.id === t.id ? { ...x, exiting: t.exiting } : x));
        return [...prev, t];
      });
    };
    toastListeners.add(fn);
    return () => toastListeners.delete(fn);
  }, []);

  const colors = { success: theme.green, error: theme.red, info: theme.blue, warning: theme.yellow };
  return (
    <div style={{ position: "fixed", top: 20, right: 20, zIndex: 9999, display: "flex", flexDirection: "column", gap: 8 }}>
      {toasts.map((t) => (
        <div key={t.id} className={t.exiting ? "toast-exit" : "slide-in"} style={{
          background: theme.cardBg, 
          backdropFilter: "blur(16px)", 
          border: theme.name.includes("Neo-Brutalist") ? "3px solid #000" : `2px solid ${colors[t.type]}40`,
          borderLeft: theme.name.includes("Neo-Brutalist") ? "3px solid #000" : `4px solid ${colors[t.type]}`, 
          borderRadius: theme.name.includes("Neo-Brutalist") ? "0px" : "12px", 
          padding: "12px 18px",
          display: "flex", 
          alignItems: "center", 
          gap: 12, 
          minWidth: 280, 
          maxWidth: 360,
          boxShadow: theme.shadow,
          animation: "toast-in 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275) both"
        }}>
          <span style={{ fontSize: 18 }}>
            {t.type === "success" ? "✨" : t.type === "error" ? "🛑" : t.type === "warning" ? "⚠️" : "⚡"}
          </span>
          <span style={{ fontSize: 13, color: theme.text, flex: 1, fontWeight: 600 }}>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Sidebar component ────────────────────────────────────────────────────────
const NAV = [
  { id: "dashboard", icon: "Dashboard", label: "Dashboard" },
  { id: "orders", icon: "Cart", label: "Place Order" },
  { id: "myorders", icon: "Logs", label: "My Orders" },
  { id: "tracking", icon: "Map", label: "Live Tracking" },
  { id: "workflow", icon: "Workflow", label: "Workflow Engine" },
  { id: "analytics", icon: "Analytics", label: "Analytics" },
  { id: "logs", icon: "Logs", label: "Audit Timeline" },
  { id: "health", icon: "Health", label: "System Health" },
  { id: "admin", icon: "Admin", label: "Admin panel" },
];

function Sidebar({ page, setPage, theme, backendActive, loggedInUser, onLogout }) {
  const isNeobrutalist = theme.name.includes("Neo-Brutalist");
  const userRole = loggedInUser?.role?.toLowerCase() || "customer";
  
  const filteredNAV = NAV.filter(n => {
    if (userRole === "customer") {
      return n.id === "orders" || n.id === "tracking" || n.id === "myorders";
    }
    return true; // admin sees everything
  });

  const getLabel = (n) => {
    if (userRole === "customer") {
      if (n.id === "orders") return "Explore Menu";
      if (n.id === "tracking") return "Track Orders";
    }
    return n.label;
  };

  return (
    <div style={{
      width: 250, 
      flexShrink: 0, 
      height: "100vh", 
      position: "sticky", 
      top: 0,
      background: "#FBF8F0", 
      borderRight: theme.border,
      display: "flex", 
      flexDirection: "column", 
      padding: "24px 16px", 
      overflowY: "auto",
      boxShadow: "none"
    }}>
      {/* Brand */}
      <div style={{ paddingBottom: 20, marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 54, 
            height: 54, 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center"
          }}>
            <img src="/logo.png" alt="OrderSphere Logo" style={{ width: "100%", height: "100%", objectFit: "contain", transform: "scale(1.3)", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18, color: theme.text, letterSpacing: "-.5px" }}>OrderSphere</div>
            <div style={{ fontSize: 9, color: theme.textMuted, letterSpacing: "1px", fontWeight: 700 }}>ENTERPRISE FOOD ORCHESTRATION</div>
          </div>
        </div>
      </div>

      <hr className="section-divider" />

      {/* Connection Telemetry Section */}
      <div style={{ marginBottom: 20, padding: 10, background: backendActive ? `${theme.green}15` : `${theme.yellow}15`, borderRadius: 8, border: `1px solid ${backendActive ? theme.green : theme.yellow}40` }}>
        <div style={{ fontSize: 10, fontWeight: 800, color: backendActive ? theme.green : theme.yellow, display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: backendActive ? theme.green : theme.yellow, display: "inline-block" }} />
          {backendActive ? "REST API ACTIVE" : "SIMULATION ACTIVE"}
        </div>
        <div style={{ fontSize: 9, color: theme.textMuted, marginTop: 4 }}>
          {backendActive ? "Connected to Spring Boot" : "Running locally in-browser"}
        </div>
      </div>

      <hr className="section-divider" />

      {/* Navigation Section */}
      <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
        {filteredNAV.map((n) => {
          const IconComponent = SVG[n.icon];
          const isActive = page === n.id;
          return (
            <div 
              key={n.id} 
              className={`nav-item${isActive ? " active" : ""}`} 
              onClick={() => setPage(n.id)}
            >
              <IconComponent color={isActive ? theme.accent : theme.textMuted} />
              <span style={{ fontSize: 13, fontWeight: 700 }}>{getLabel(n)}</span>
              {n.id === "tracking" && (
                <span style={{ 
                  marginLeft: "auto", 
                  background: theme.green, 
                  borderRadius: "20px", 
                  padding: "1px 6px", 
                  fontSize: 9, 
                  color: "#fff", 
                  fontWeight: 800,
                  border: "none"
                }}>LIVE</span>
              )}
            </div>
          );
        })}
      </nav>

      <hr className="section-divider" />

      {/* User profile section */}
      <div style={{ marginTop: "auto", paddingTop: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ 
            width: 36, 
            height: 36, 
            borderRadius: "50%", 
            background: theme.accent, 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center", 
            fontSize: 16,
            border: "none"
          }}>{userRole === "customer" ? "👤" : "🔑"}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: theme.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {loggedInUser?.name || (userRole === "customer" ? "Customer" : "Admin")}
            </div>
            <div style={{ fontSize: 10, color: theme.textMuted }}>
              @{loggedInUser?.username}
            </div>
          </div>
          <button 
            onClick={onLogout}
            style={{ background: "none", border: "none", cursor: "pointer", color: theme.red, padding: 4, display: "flex" }}
            title="Sign out"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Status Badge Component ──────────────────────────────────────────────────
function StatusBadge({ status, theme }) {
  const statusColors = {
    PLACED: theme.blue,
    PAYMENT: theme.accentSecondary,
    KITCHEN: theme.yellow,
    DELIVERY: theme.accent,
    DELIVERED: theme.green,
    CANCELLED: theme.red,
  };
  const c = statusColors[status] || theme.textMuted;
  const isNeobrutalist = theme.name.includes("Neo-Brutalist");
  return (
    <span className="status-badge" style={{ 
      background: isNeobrutalist ? c : c + "15", 
      color: isNeobrutalist ? "#000" : c,
      borderColor: isNeobrutalist ? "#000" : c + "30"
    }}>
      {!isNeobrutalist && <span style={{ width: 6, height: 6, borderRadius: "50%", background: c, display: "inline-block" }} />}
      {status}
    </span>
  );
}

// ─── Sparkline Component ─────────────────────────────────────────────────────
function Sparkline({ data, theme }) {
  if (!data || !data.length) return null;
  const max = Math.max(...data), min = Math.min(...data);
  const W = 120, H = 40;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * W;
    const y = H - ((v - min) / (max - min || 1)) * H;
    return `${x},${y}`;
  }).join(" ");
  const area = `${pts} ${W},${H} 0,${H}`;
  return (
    <svg width="100%" height="40" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ display: "block" }}>
      <defs>
        <linearGradient id={`spark-glow-${theme.accent.replace("#","")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={theme.accent} stopOpacity="0.3" />
          <stop offset="100%" stopColor={theme.accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon fill={`url(#spark-glow-${theme.accent.replace("#","")})`} points={area} />
      <polyline fill="none" stroke={theme.accent} strokeWidth="2" strokeLinecap="round" points={pts} />
    </svg>
  );
}

// ─── Bar Chart Component ─────────────────────────────────────────────────────
function BarChart({ data, theme }) {
  const max = Math.max(...data.map((d) => d.v), 1);
  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 100, paddingTop: 16 }}>
        {data.map((d, i) => (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{ 
              width: "100%", 
              borderRadius: theme.name.includes("Neo-Brutalist") ? "0px" : "6px 6px 0 0", 
              background: theme.name.includes("Starbucks") ? theme.accent : `linear-gradient(to top, ${theme.accent}, ${theme.accentSecondary})`, 
              height: `${(d.v / max) * 100}%`, 
              minHeight: "4px",
              border: theme.name.includes("Neo-Brutalist") ? "2.5px solid #000" : "none",
              position: "relative",
              transition: "height 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
            }}>
              <div style={{ 
                position: "absolute", 
                top: -18, 
                left: "50%", 
                transform: "translateX(-50%)", 
                fontSize: 10, 
                color: theme.text, 
                fontWeight: 800,
                whiteSpace: "nowrap" 
              }}>{d.v}</div>
            </div>
            <div style={{ fontSize: 10, color: theme.textMuted, fontWeight: 700 }}>{d.k}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── KPI Card ────────────────────────────────────────────────────────────────
function KpiCard({ label, value, sub, icon, theme, trend }) {
  const isNeobrutalist = theme.name.includes("Neo-Brutalist");
  return (
    <div className="glass-card slide-in" style={{ 
      display: "flex", 
      flexDirection: "column", 
      justifyContent: "space-between",
      position: "relative" 
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 11, color: theme.textMuted, fontWeight: 700, letterSpacing: ".8px", textTransform: "uppercase", marginBottom: 4 }}>{label}</div>
          <div style={{ fontSize: 26, fontWeight: 800, color: theme.text, letterSpacing: "-1px" }}>{value}</div>
        </div>
        <div style={{ 
          width: 40, 
          height: 40, 
          borderRadius: isNeobrutalist ? "0px" : "10px", 
          background: theme.accentGlow, 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center", 
          fontSize: 20,
          border: isNeobrutalist ? "2px solid #000" : "none",
          boxShadow: isNeobrutalist ? "2px 2px 0px #000" : "none"
        }}>{icon}</div>
      </div>
      <div>
        {trend !== undefined && (
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ color: trend >= 0 ? theme.green : theme.red, fontSize: 12, fontWeight: 800 }}>
              {trend >= 0 ? "▲" : "▼"} {Math.abs(trend).toFixed(1)}%
            </span>
            <span style={{ fontSize: 10, color: theme.textMuted, fontWeight: 600 }}>vs past hour</span>
          </div>
        )}
        {sub && <div style={{ fontSize: 11, color: theme.textMuted, marginTop: 4 }}>{sub}</div>}
      </div>
    </div>
  );
}

// ─── Dashboard Page ──────────────────────────────────────────────────────────
function Dashboard({ orders, sparkData, theme }) {
  const total = orders.length;
  const delivered = orders.filter((o) => o.status === "DELIVERED").length;
  const cancelled = orders.filter((o) => o.status === "CANCELLED").length;
  const active = orders.filter((o) => ["PLACED", "PAYMENT", "KITCHEN", "DELIVERY"].includes(o.status)).length;
  const revenue = orders.filter((o) => o.status === "DELIVERED").reduce((s, o) => s + o.amount, 0);
  const recent = [...orders].reverse().slice(0, 5);

  const statusDist = STATUSES.map((s) => ({ k: s.slice(0, 4), v: orders.filter((o) => o.status === s).length || 0 }));

  return (
    <div className="slide-in" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.text }}>OrderSphere Control Desk</h1>
        <p style={{ color: theme.textMuted, fontSize: 13, marginTop: 4 }}>Distributed Camunda orchestration dashboard · Live updates every 2s</p>
      </div>

      {/* KPI Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
        <KpiCard label="All Orders" value={total} icon="📦" theme={theme} trend={8.4} />
        <KpiCard label="Total Revenue" value={fmtCur(revenue)} icon="💰" theme={theme} trend={12.1} />
        <KpiCard label="Success Ratio" value={total ? `${((delivered / (total - active || 1)) * 100).toFixed(0)}%` : "100%"} icon="🎯" theme={theme} sub={total ? `${delivered} Delivered · ${cancelled} Cancelled` : "No completed orders"} />
        <KpiCard label="Running Workflows" value={active} icon="⚙️" theme={theme} sub="Active Camunda tasks" />
      </div>

      {/* Charts & Graphs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 20 }}>
        <div className="glass-card">
          <div style={{ fontSize: 14, fontWeight: 800, color: theme.text, marginBottom: 16 }}>Orchestrator Processing Rate (24h)</div>
          <Sparkline data={sparkData} theme={theme} />
          <div style={{ display: "flex", justifySpace: "between", marginTop: 8 }}>
            <span style={{ fontSize: 10, color: theme.textMuted, fontWeight: 700 }}>00:00 AM</span>
            <span style={{ fontSize: 10, color: theme.textMuted, fontWeight: 700, marginLeft: "auto" }}>11:59 PM</span>
          </div>
        </div>
        <div className="glass-card">
          <div style={{ fontSize: 14, fontWeight: 800, color: theme.text, marginBottom: 8 }}>Order Distribution by State</div>
          <BarChart data={statusDist} theme={theme} />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass-card" style={{ border: theme.border }}>
        <h2 style={{ fontSize: 16, fontWeight: 800, color: theme.text, marginBottom: 16 }}>Real-Time Orchestration Queue</h2>
        {recent.length === 0 ? (
          <div style={{ color: theme.textMuted, fontSize: 13, textAlign: "center", padding: "32px 0" }}>
            No transaction records. Navigate to "Place Order" to start the workflow!
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {recent.map((o) => (
              <div key={o.id} style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: 12, 
                padding: "14px 18px", 
                border: theme.name.includes("Neo-Brutalist") ? "2px solid #1A1A1A" : "none",
                borderBottom: theme.name.includes("Neo-Brutalist") ? "2px solid #1A1A1A" : "1px solid rgba(255,255,255,0.06)",
                borderRadius: theme.name.includes("Neo-Brutalist") ? "4px" : "0px",
                background: theme.name.includes("Neo-Brutalist") ? "#FAF8F5" : "rgba(255,255,255,0.01)",
                marginBottom: theme.name.includes("Neo-Brutalist") ? "10px" : "0px",
                boxShadow: theme.name.includes("Neo-Brutalist") ? "3px 3px 0px #1A1A1A" : "none"
              }}>
                <img src={o.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&q=80"} alt={o.itemName} style={{ width: 48, height: 48, borderRadius: 8, objectFit: "cover" }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: theme.text }}>#{o.id} · {o.customerName}</div>
                  <div style={{ fontSize: 11, color: theme.textMuted }}>{o.itemName} · Qty: {o.quantity}</div>
                </div>
                <div style={{ marginRight: 16 }}>
                  <StatusBadge status={o.status} theme={theme} />
                </div>
                <div style={{ fontSize: 14, fontWeight: 800, color: theme.accent, textAlign: "right", minWidth: 70 }}>
                  {fmtCur(o.amount)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Place Order Page ────────────────────────────────────────────────────────
function PlaceOrder({ onPlaceOrder, isPlacing, theme, loggedInUser }) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const categories = ["All", ...new Set(MENU_ITEMS.map(m => m.cat))];
  const filtered = MENU_ITEMS.filter(m => 
    (activeCategory === "All" || m.cat === activeCategory) &&
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (item) => {
    setCart(prev => {
      const ex = prev.find(c => c.item.name === item.name);
      if (ex) return prev.map(c => c.item.name === item.name ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { item, qty: 1 }];
    });
  };

  const removeFromCart = (item) => {
    setCart(prev => {
      const ex = prev.find(c => c.item.name === item.name);
      if (!ex) return prev;
      if (ex.qty === 1) return prev.filter(c => c.item.name !== item.name);
      return prev.map(c => c.item.name === item.name ? { ...c, qty: c.qty - 1 } : c);
    });
  };

  const cartTotal = cart.reduce((s, c) => s + (c.item.price * c.qty), 0);
  const cartItemCount = cart.reduce((s, c) => s + c.qty, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const names = cart.map(c => `${c.item.name} x${c.qty}`).join(", ");
    onPlaceOrder({ customer: loggedInUser?.name || "Customer", item: { name: names, image: cart[0].item.image }, qty: 1, amount: cartTotal });
    setCart([]);
    setIsCartOpen(false);
  };

  return (
    <>
      <div className="slide-in" style={{ position: "relative" }}>
      {/* Top Header */}
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginBottom: 24, 
        gap: 16,
        position: "sticky",
        top: -32,
        paddingTop: 32,
        marginTop: -32,
        zIndex: 100,
        background: "inherit",
        backdropFilter: "blur(12px)"
      }}>
        <div style={{ flex: 1, maxWidth: 400, position: "relative" }}>
          <input 
            placeholder="Search for delicious food..." 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
            style={{ paddingLeft: 40, borderRadius: 100 }}
          />
          <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>🔍</div>
        </div>
        <button 
          onClick={() => setIsCartOpen(!isCartOpen)}
          className="glow-btn"
          style={{ display: "flex", alignItems: "center", gap: 10, position: "relative" }}
        >
          <SVG.Cart color="#fff" />
          <span>Cart</span>
          {cartItemCount > 0 && (
            <span style={{ position: "absolute", top: -8, right: -8, background: theme.red, color: "#fff", borderRadius: "50%", width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800 }}>
              {cartItemCount}
            </span>
          )}
        </button>
      </div>

      {/* Category Tabs */}
      <div className="scrollbar-hide" style={{ display: "flex", gap: 10, marginBottom: 24, overflowX: "auto", paddingBottom: 8 }}>
        {categories.map((c) => (
          <button 
            key={c} 
            onClick={() => setActiveCategory(c)} 
            style={{
              background: activeCategory === c ? theme.accent : "rgba(255,255,255,.05)",
              color: activeCategory === c ? "#1A1A1A" : theme.textMuted,
              border: `2px solid ${activeCategory === c ? theme.accent : "transparent"}`,
              borderRadius: "100px", 
              padding: "8px 20px", 
              fontSize: 13, 
              fontWeight: 800, 
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "all .2s"
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Product List */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
        {filtered.map((item) => {
          const inCart = cart.find(c => c.item.name === item.name);
          return (
            <div key={item.name} className="glass-card" style={{ padding: 0, border: theme.border, display: "flex", flexDirection: "column", overflow: "hidden" }}>
              <div style={{ height: 160, position: "relative" }}>
                <img src={item.image} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", top: 12, right: 12, background: "rgba(0,0,0,0.6)", color: "#fff", padding: "4px 8px", borderRadius: 6, fontSize: 11, fontWeight: 800, backdropFilter: "blur(4px)" }}>
                  {item.cat}
                </div>
              </div>
              <div style={{ padding: 20, display: "flex", flexDirection: "column", flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 800, color: theme.text, lineHeight: 1.2 }}>{item.name}</h3>
                  <div style={{ fontSize: 15, fontWeight: 800, color: theme.accent, marginLeft: 12 }}>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(item.price)}</div>
                </div>
                <p style={{ fontSize: 12, color: theme.textMuted, marginBottom: 16, lineHeight: 1.4, flex: 1 }}>{item.desc}</p>
                
                {inCart ? (
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: theme.accentGlow, border: `2px solid ${theme.accent}40`, borderRadius: 100, padding: "4px 6px" }}>
                    <button onClick={() => removeFromCart(item)} style={{ width: 32, height: 32, borderRadius: "50%", border: "none", background: theme.cardBg || "#fff", color: theme.accent, fontSize: 18, fontWeight: 800, cursor: "pointer" }}>−</button>
                    <span style={{ fontSize: 14, fontWeight: 800, color: theme.text }}>{inCart.qty}</span>
                    <button onClick={() => addToCart(item)} style={{ width: 32, height: 32, borderRadius: "50%", border: "none", background: theme.accent, color: "#fff", fontSize: 18, fontWeight: 800, cursor: "pointer" }}>+</button>
                  </div>
                ) : (
                  <button onClick={() => addToCart(item)} className="glow-btn" style={{ width: "100%", borderRadius: 100, padding: "10px", fontSize: 13, background: "rgba(255,255,255,0.05)", border: `2px solid ${theme.accent}40`, color: theme.accent, boxShadow: "none" }}>
                    ADD TO CART
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px 20px", color: theme.textMuted }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🍽️</div>
          <h3 style={{ fontSize: 18, fontWeight: 800, color: theme.text, marginBottom: 8 }}>No dishes found</h3>
          <p style={{ fontSize: 13 }}>Try searching for something else or explore other categories.</p>
        </div>
      )}
      </div>

      {/* Cart Sidebar Modal */}
      {isCartOpen && (
        <>
          <div onClick={() => setIsCartOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 900, backdropFilter: "blur(4px)" }} />
          <div className="slide-in" style={{ position: "fixed", top: 0, right: 0, bottom: 0, width: "100%", maxWidth: 400, background: theme.cardBg || "#fff", zIndex: 901, borderLeft: theme.border, display: "flex", flexDirection: "column", boxShadow: "-8px 0 32px rgba(0,0,0,0.15)" }}>
            <div style={{ padding: 24, borderBottom: theme.border, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: theme.text }}>Your Cart</h2>
              <button onClick={() => setIsCartOpen(false)} style={{ background: "none", border: "none", fontSize: 24, color: theme.textMuted, cursor: "pointer" }}>✕</button>
            </div>
            
            <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: "center", color: theme.textMuted, marginTop: 40 }}>
                  <SVG.Cart color={theme.textMuted} />
                  <p style={{ marginTop: 12, fontSize: 13, fontWeight: 600 }}>Your cart is empty.</p>
                  <p style={{ marginTop: 4, fontSize: 12 }}>Add some delicious items from the menu!</p>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  {cart.map((c) => (
                    <div key={c.item.name} style={{ display: "flex", gap: 16 }}>
                      <img src={c.item.image} alt={c.item.name} style={{ width: 64, height: 64, borderRadius: 12, objectFit: "cover" }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 14, fontWeight: 800, color: theme.text, marginBottom: 4 }}>{c.item.name}</div>
                        <div style={{ fontSize: 13, fontWeight: 800, color: theme.accent, marginBottom: 8 }}>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(c.item.price * c.qty)}</div>
                        <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "space-between", border: theme.border, borderRadius: 100, padding: "2px 4px", width: 80 }}>
                          <button onClick={() => removeFromCart(c.item)} style={{ width: 24, height: 24, borderRadius: "50%", border: "none", background: "none", color: theme.text, fontSize: 16, cursor: "pointer" }}>−</button>
                          <span style={{ fontSize: 12, fontWeight: 800, color: theme.text }}>{c.qty}</span>
                          <button onClick={() => addToCart(c.item)} style={{ width: 24, height: 24, borderRadius: "50%", border: "none", background: "none", color: theme.text, fontSize: 16, cursor: "pointer" }}>+</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {cart.length > 0 && (
              <div style={{ padding: 24, borderTop: theme.border, background: "rgba(255,255,255,0.02)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 13, color: theme.textMuted, fontWeight: 600 }}>Item Total</span>
                  <span style={{ fontSize: 13, color: theme.text, fontWeight: 700 }}>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(cartTotal)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                  <span style={{ fontSize: 13, color: theme.textMuted, fontWeight: 600 }}>Delivery Partner Fee</span>
                  <span style={{ fontSize: 13, color: theme.green, fontWeight: 800 }}>FREE</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
                  <span style={{ fontSize: 16, fontWeight: 800, color: theme.text }}>To Pay</span>
                  <span style={{ fontSize: 20, fontWeight: 800, color: theme.accent }}>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(cartTotal)}</span>
                </div>
                
                <button
                  className="glow-btn"
                  style={{ width: "100%", padding: 16, fontSize: 15 }}
                  disabled={isPlacing}
                  onClick={handleCheckout}
                >
                  {isPlacing ? "Processing..." : "Proceed to Checkout"}
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
}

// ─── My Orders Page (Past 24 Hours) ──────────────────────────────────────────
function MyOrders({ orders, theme, loggedInUser }) {
  const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
  
  const myOrders = orders.filter(o => {
    const isMine = o.customerName === (loggedInUser?.name || loggedInUser?.username || "Customer");
    const orderDate = o.placedAt ? new Date(o.placedAt) : new Date();
    const isRecent = orderDate >= twentyFourHoursAgo;
    return isMine && isRecent;
  }).sort((a, b) => {
    const da = a.placedAt ? new Date(a.placedAt) : new Date();
    const db = b.placedAt ? new Date(b.placedAt) : new Date();
    return db - da;
  });

  return (
    <div className="slide-in">
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 28, fontWeight: 800, color: theme.text }}>My Orders (Past 24 Hours)</h2>
        <p style={{ color: theme.textMuted, fontSize: 13 }}>Track your recent orders and view their current status.</p>
      </div>

      {myOrders.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 20px", background: "rgba(255,255,255,0.05)", borderRadius: 16, border: theme.border }}>
          <div style={{ fontSize: 40, marginBottom: 16 }}>🧾</div>
          <h3 style={{ fontSize: 18, fontWeight: 800, color: theme.text, marginBottom: 8 }}>No recent orders</h3>
          <p style={{ fontSize: 13, color: theme.textMuted }}>You haven't placed any orders in the past 24 hours.</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {myOrders.map(o => (
            <div key={o.id} className="glass-card" style={{ padding: 24, border: theme.border, display: "flex", alignItems: "center", gap: 24 }}>
              <div style={{ width: 80, height: 80, borderRadius: 12, overflow: "hidden", flexShrink: 0 }}>
                <img src={o.image || "https://loremflickr.com/400/300/food"} alt={o.itemName} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <div>
                    <h3 style={{ fontSize: 18, fontWeight: 800, color: theme.text }}>{o.itemName}</h3>
                    <div style={{ fontSize: 12, color: theme.textMuted }}>Order #{o.id} • Qty: {o.quantity || 1}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 18, fontWeight: 800, color: theme.accent }}>
                      {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(o.amount || 0)}
                    </div>
                    <div style={{ fontSize: 11, color: theme.textMuted, marginTop: 4 }}>
                      {o.placedAt ? new Date(o.placedAt).toLocaleTimeString() : "Just now"}
                    </div>
                  </div>
                </div>
                
                {/* Status Tracking Bar */}
                <div style={{ marginTop: 16 }}>
                  {o.status === "CANCELLED" ? (
                    <>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 12, fontWeight: 800, color: theme.red || "#EF4444" }}>
                        <span>🚫 Order Cancelled (Payment Failed)</span>
                        <span>Cancelled</span>
                      </div>
                      <div style={{ height: 6, background: "rgba(0,0,0,0.1)", borderRadius: 100, overflow: "hidden", display: "flex" }}>
                        <div style={{ height: "100%", background: theme.red || "#EF4444", width: "100%", transition: "width 0.5s ease" }} />
                      </div>
                      {o.logs && o.logs.length > 0 && (
                        <div style={{ marginTop: 8, fontSize: 11, color: theme.textMuted, fontStyle: "italic" }}>
                          Last log: {o.logs[o.logs.length - 1].msg}
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 11, fontWeight: 800 }}>
                        <span style={{ color: ["PLACED", "PAYMENT", "KITCHEN", "DELIVERY", "DELIVERED"].includes(o.status) ? theme.accent : theme.textMuted }}>Placed</span>
                        <span style={{ color: ["KITCHEN", "DELIVERY", "DELIVERED"].includes(o.status) ? theme.accent : theme.textMuted }}>Preparing</span>
                        <span style={{ color: ["DELIVERY", "DELIVERED"].includes(o.status) ? theme.accent : theme.textMuted }}>Out for Delivery</span>
                        <span style={{ color: o.status === "DELIVERED" ? theme.green : theme.textMuted }}>Delivered</span>
                      </div>
                      <div style={{ height: 6, background: "rgba(0,0,0,0.1)", borderRadius: 100, overflow: "hidden", display: "flex" }}>
                        <div style={{ height: "100%", background: theme.accent, width: 
                          o.status === "PLACED" || o.status === "PAYMENT" ? "25%" : 
                          o.status === "KITCHEN" ? "50%" : 
                          o.status === "DELIVERY" ? "75%" : 
                          o.status === "DELIVERED" ? "100%" : "0%",
                          transition: "width 0.5s ease"
                        }} />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Live Tracking Page ───────────────────────────────────────────────────────
function LiveTracking({ orders, theme }) {
  const activeOrders = orders.filter((o) => ["PLACED", "PAYMENT", "KITCHEN", "DELIVERY"].includes(o.status));

  return (
    <div className="slide-in">
      <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.text, marginBottom: 4 }}>Active Delivery Map</h1>
      <p style={{ color: theme.textMuted, fontSize: 13, marginBottom: 20 }}>Orchestrating active deliveries · Live coordinates fetched from GPS system</p>

      {activeOrders.length === 0 ? (
        <div className="glass-card" style={{ padding: 48, textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🗺️</div>
          <div style={{ color: theme.textMuted, fontSize: 14, fontWeight: 600 }}>No active deliveries on the map. Place an order to see driver locations!</div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 16 }}>
          {activeOrders.map((o) => (
            <div key={o.id} className="glass-card" style={{ display: "flex", flexDirection: "column", gap: 12, border: theme.border }}>
              {/* Simulated Map Graphic */}
              <div style={{ 
                borderRadius: theme.name.includes("Neo-Brutalist") ? "0px" : theme.name.includes("Starbucks") ? "24px" : "10px", 
                overflow: "hidden", 
                position: "relative", 
                height: 180, 
                background: theme.name.includes("Neo-Brutalist") ? "#E5E7EB" : theme.name.includes("Starbucks") ? "#E5E1D8" : "linear-gradient(135deg, #0F172A, #1E293B)",
                border: theme.name.includes("Neo-Brutalist") ? "3px solid #000" : theme.name.includes("Starbucks") ? "1.5px solid #6F7E72" : "2px solid rgba(255,255,255,0.12)"
              }}>
                {/* Simulated grid */}
                <div style={{ position: "absolute", inset: 0, opacity: 0.15, backgroundSize: "20px 20px", backgroundImage: "linear-gradient(to right, grey 1px, transparent 1px), linear-gradient(to bottom, grey 1px, transparent 1px)" }} />
                
                {/* Route Path line */}
                <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 300 180">
                  <path d="M 60 140 Q 150 90 240 40" fill="none" stroke={theme.accent} strokeWidth="3" strokeDasharray="6 6" />
                </svg>

                {/* Restaurant location */}
                <div style={{ position: "absolute", bottom: "20%", left: "20%", transform: "translate(-50%, 50%)" }}>
                  <div style={{ 
                    width: 28, 
                    height: 28, 
                    borderRadius: "50%", 
                    background: theme.blue, 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center", 
                    fontSize: 14,
                    border: "2px solid #FFF",
                    boxShadow: "0 0 10px rgba(59, 130, 246, 0.5)"
                  }}>🍴</div>
                </div>

                {/* Customer location */}
                <div style={{ position: "absolute", top: "20%", right: "20%", transform: "translate(50%, -50%)" }}>
                  <div style={{ 
                    width: 28, 
                    height: 28, 
                    borderRadius: "50%", 
                    background: theme.green, 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center", 
                    fontSize: 14,
                    border: "2px solid #FFF",
                    boxShadow: "0 0 10px rgba(34, 197, 94, 0.5)"
                  }}>🏠</div>
                </div>

                {/* Active driver locator */}
                {o.status === "DELIVERY" && (
                  <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}>
                    <div style={{ 
                      width: 32, 
                      height: 32, 
                      borderRadius: "50%", 
                      background: theme.accent, 
                      display: "flex", 
                      alignItems: "center", 
                      justifyContent: "center", 
                      fontSize: 16,
                      border: "2px solid #FFF",
                      boxShadow: `0 0 15px ${theme.accent}`,
                      animation: "float 2s ease-in-out infinite"
                    }}>🚗</div>
                  </div>
                )}
                
                <div style={{ position: "absolute", bottom: 8, left: 8, background: "rgba(0,0,0,.7)", borderRadius: 4, padding: "2px 8px", fontSize: 9, color: "#fff", fontWeight: 700 }}>
                  ROUTE: RESTAURANT ➔ CUSTOMER
                </div>
              </div>

              {/* Order Info */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginTop: 4 }}>
                <div>
                  <h3 style={{ fontSize: 14, fontWeight: 800, color: theme.text }}>Order #{o.id} · {o.itemName}</h3>
                  <p style={{ fontSize: 11, color: theme.textMuted, marginTop: 2 }}>Recipient: {o.customerName}</p>
                </div>
                <StatusBadge status={o.status} theme={theme} />
              </div>

              {o.status === "DELIVERY" && (
                <div style={{ 
                  background: theme.name.includes("Neo-Brutalist") ? "#fff" : "rgba(255,255,255,.02)", 
                  border: theme.border, 
                  borderRadius: theme.cardRadius, 
                  padding: "8px 12px", 
                  display: "flex", 
                  justifyContent: "space-between",
                  fontSize: 12,
                  fontWeight: 700
                }}>
                  <span style={{ color: theme.textMuted }}>Driver Assigned:</span>
                  <span style={{ color: theme.text }}>{o.driverName}</span>
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 700 }}>
                <span style={{ color: theme.textMuted }}>Estimated Time (ETA):</span>
                <span style={{ color: theme.yellow }}>~{o.eta} mins</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Workflow Engine Visualizer Page ──────────────────────────────────────────
function WorkflowPage({ orders, theme }) {
  const [selected, setSelected] = useState(null);
  const order = selected ? orders.find((o) => o.id === selected) : orders[orders.length - 1];

  const steps = ["PLACED", "PAYMENT", "KITCHEN", "DELIVERY", "DELIVERED"];
  const cancelStep = order?.status === "CANCELLED";
  const currentIdx = cancelStep ? 1 : steps.indexOf(order?.status ?? "PLACED");

  return (
    <div className="slide-in">
      <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.text, marginBottom: 4 }}>Camunda Workflow Visualizer</h1>
      <p style={{ color: theme.textMuted, fontSize: 13, marginBottom: 20 }}>Inspect individual process engines executing BPMN flows asynchronously</p>

      <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 16 }}>
        {/* Left Side: Order list */}
        <div className="glass-card scrollbar-hide" style={{ maxHeight: 480, overflowY: "auto", border: theme.border }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: theme.textMuted, letterSpacing: ".8px", textTransform: "uppercase", marginBottom: 12 }}>Process Instances</div>
          {orders.length === 0 && <div style={{ color: theme.textMuted, fontSize: 12, textAlign: "center", padding: 20 }}>No active process engines</div>}
          {[...orders].reverse().map((o) => (
            <div 
              key={o.id} 
              onClick={() => setSelected(o.id)} 
              style={{
                padding: "10px 12px",
                borderRadius: theme.name.includes("Neo-Brutalist") ? "4px" : "8px",
                cursor: "pointer",
                transition: "all .2s",
                marginBottom: 8,
                background: order?.id === o.id ? theme.accentGlow : (theme.name.includes("Neo-Brutalist") ? "#FAF8F5" : "transparent"),
                border: theme.name.includes("Neo-Brutalist") 
                  ? "2px solid #1A1A1A" 
                  : (order?.id === o.id ? `2px solid ${theme.accent}` : "2px solid transparent"),
                boxShadow: (theme.name.includes("Neo-Brutalist") && order?.id === o.id) ? "3px 3px 0px #1A1A1A" : "none",
                transform: (theme.name.includes("Neo-Brutalist") && order?.id === o.id) ? "translate(-2px, -2px)" : "none"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 13, fontWeight: 800, color: theme.text }}>Process #{o.id}</span>
                <StatusBadge status={o.status} theme={theme} />
              </div>
              <div style={{ fontSize: 10, color: theme.textMuted, marginTop: 4, fontWeight: 600 }}>{o.customerName}</div>
            </div>
          ))}
        </div>

        {/* Right Side: BPMN nodes execution */}
        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: 20, border: theme.border }}>
          {!order ? (
            <div style={{ textAlign: "center", padding: 48, color: theme.textMuted }}>Select a running process instance to inspect</div>
          ) : (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: theme.border, paddingBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: theme.text }}>Instance ID: {order.id}</div>
                  <div style={{ fontSize: 12, color: theme.textMuted, marginTop: 2, fontWeight: 600 }}>
                    Correlation ID: {order.id}-uuid · Item: {order.itemName} · {fmtCur(order.amount)}
                  </div>
                </div>
                <StatusBadge status={order.status} theme={theme} />
              </div>

              {/* Visual BPMN Map */}
              <div style={{ display: "flex", justifyCenter: "center", alignItems: "center", padding: "32px 0", flexWrap: "wrap", rowGap: 24 }}>
                {steps.map((s, i) => {
                  const done = i < currentIdx || (order.status === "DELIVERED" && i === steps.length - 1);
                  const active = i === currentIdx && !cancelStep;
                  const color = active ? theme.accent : done ? theme.green : theme.textMuted;
                  return (
                    <div key={s} style={{ display: "flex", alignItems: "center" }}>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, minWidth: 80 }}>
                        <div style={{
                          width: 52, 
                          height: 52, 
                          borderRadius: theme.name.includes("Neo-Brutalist") ? "4px" : "50%",
                          background: done || active 
                            ? (theme.name.includes("Neo-Brutalist") ? color : color + "15") 
                            : (theme.name.includes("Neo-Brutalist") ? "#FFFFFF" : "rgba(255,255,255,.01)"),
                          border: theme.name.includes("Neo-Brutalist") ? "3px solid #1A1A1A" : `3px solid ${color}`,
                          display: "flex", 
                          alignItems: "center", 
                          justifyContent: "center",
                          fontSize: 22, 
                          position: "relative",
                          boxShadow: (theme.name.includes("Neo-Brutalist") && active) 
                            ? "4px 4px 0px #1A1A1A" 
                            : (active ? `0 0 16px ${color}` : "none"),
                          animation: active ? "float 2s ease-in-out infinite" : "none",
                          color: (theme.name.includes("Neo-Brutalist") && (done || active)) ? "#1A1A1A" : "inherit"
                        }}>
                          {s === "PLACED" && "📋"}
                          {s === "PAYMENT" && "💳"}
                          {s === "KITCHEN" && "🍳"}
                          {s === "DELIVERY" && "🚗"}
                          {s === "DELIVERED" && "✅"}
                          
                          {active && (
                            <span style={{ 
                              position: "absolute", 
                              inset: -4, 
                              borderRadius: "50%", 
                              border: `2px solid ${color}`, 
                              animation: "pulse-ring 1.5s ease infinite" 
                            }} />
                          )}
                        </div>
                        <span style={{ 
                          fontSize: 10, 
                          fontWeight: 800, 
                          color: active ? theme.accent : color, 
                          textTransform: "uppercase" 
                        }}>{s}</span>
                      </div>
                      {i < steps.length - 1 && (
                        <div style={{ 
                          width: 50, 
                          height: 3, 
                          background: i < currentIdx ? theme.green : "rgba(255,255,255,.1)", 
                          margin: "0 0 16px",
                          position: "relative" 
                        }}>
                          {i < currentIdx && <div style={{ position: "absolute", right: 0, top: -3, width: 8, height: 8, borderRadius: "50%", background: theme.green }} />}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {cancelStep && (
                <div style={{ textAlign: "center", color: theme.red, fontSize: 13, fontWeight: 700, padding: 12, border: `2px dashed ${theme.red}`, borderRadius: theme.cardRadius }}>
                  🚨 Process Instance Terminated: Payment Failure Compensating Transaction executed.
                </div>
              )}

              {/* Event Logs */}
              <div style={{ marginTop: 12, borderTop: theme.border, paddingTop: 16 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: theme.textMuted, letterSpacing: ".8px", textTransform: "uppercase", marginBottom: 12 }}>Process Event Log</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 150, overflowY: "auto" }} className="scrollbar-hide">
                  {order.logs && order.logs.map((l, i) => (
                    <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: l.type === "error" ? theme.red : l.type === "success" ? theme.green : theme.blue, flexShrink: 0, marginTop: 5 }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 12, color: theme.text, fontWeight: 600 }}>{l.msg}</div>
                        <div style={{ fontSize: 10, color: theme.textMuted }}>{new Date(l.ts).toLocaleTimeString()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Analytics Page ──────────────────────────────────────────────────────────
function Analytics({ orders, theme }) {
  const byStatus = STATUSES.map((s) => ({ status: s, count: orders.filter((o) => o.status === s).length }));
  const totalRev = orders.filter((o) => o.status === "DELIVERED").reduce((s, o) => s + o.amount, 0);
  const avgOrder = orders.length ? totalRev / orders.length : 0;
  const topItems = MENU_ITEMS.map((m) => ({ name: m.name, image: m.image, count: orders.filter((o) => o.itemName === m.name).length })).sort((a, b) => b.count - a.count).slice(0, 5);

  return (
    <div className="slide-in">
      <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.text, marginBottom: 4 }}>Orchestration Analytics</h1>
      <p style={{ color: theme.textMuted, fontSize: 13, marginBottom: 20 }}>System throughput reports and revenue indicators</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 20 }}>
        <KpiCard label="Average Invoice" value={fmtCur(avgOrder)} icon="📈" theme={theme} />
        <KpiCard label="Successful Revenue" value={fmtCur(totalRev)} icon="💎" theme={theme} />
        <KpiCard label="Workflow Completion Rate" value={`${orders.length ? ((orders.filter(o => o.status === "DELIVERED").length / orders.length) * 100).toFixed(1) : "100"}%`} icon="🎯" theme={theme} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 16 }}>
        {/* Status Breakdown */}
        <div className="glass-card" style={{ border: theme.border }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: theme.text, marginBottom: 16 }}>Execution State breakdown</div>
          {byStatus.filter(b => b.count > 0).map((b) => (
            <div key={b.status} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifySpace: "between", marginBottom: 4, fontSize: 12, fontWeight: 700 }}>
                <span style={{ color: theme.textMuted }}>{b.status}</span>
                <span style={{ color: theme.text }}>{b.count}</span>
              </div>
              <div style={{ height: 6, borderRadius: 3, background: "rgba(255,255,255,.05)", overflow: "hidden" }}>
                <div style={{ height: "100%", background: theme.accent, width: orders.length ? `${(b.count / orders.length) * 100}%` : "0%", transition: "width .5s ease" }} />
              </div>
            </div>
          ))}
          {byStatus.every(b => b.count === 0) && <div style={{ color: theme.textMuted, fontSize: 12, textAlign: "center", padding: 20 }}>No database entities yet</div>}
        </div>

        {/* Top items */}
        <div className="glass-card" style={{ border: theme.border }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: theme.text, marginBottom: 16 }}>Top Requested Catalog Items</div>
          {topItems.filter(t => t.count > 0).map((t, i) => (
            <div key={t.name} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 0", borderBottom: theme.border }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: theme.accent, minWidth: 20 }}>#{i + 1}</span>
              <img src={t.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&q=80"} alt={t.name} style={{ width: 32, height: 32, borderRadius: 8, objectFit: "cover" }} />
              <span style={{ fontSize: 13, color: theme.text, flex: 1, fontWeight: 700 }}>{t.name}</span>
              <span style={{ fontSize: 13, fontWeight: 800, color: theme.accent }}>{t.count}x</span>
            </div>
          ))}
          {topItems.every(t => t.count === 0) && <div style={{ color: theme.textMuted, fontSize: 12, textAlign: "center", padding: 20 }}>No items ordered</div>}
        </div>
      </div>
    </div>
  );
}

// ─── Audit Logs Page ──────────────────────────────────────────────────────────
function AuditLogs({ orders, theme }) {
  const allLogs = orders.flatMap((o) => (o.logs || []).map((l) => ({ ...l, orderId: o.id }))).sort((a, b) => new Date(b.ts) - new Date(a.ts));
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? allLogs : allLogs.filter((l) => l.type === filter);
  const typeColor = { info: theme.blue, success: theme.green, error: theme.red, warning: theme.yellow };

  return (
    <div className="slide-in">
      <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.text, marginBottom: 4 }}>Orchestrator Audit Logs</h1>
      <p style={{ color: theme.textMuted, fontSize: 13, marginBottom: 20 }}>Unified transaction log from Order, Payment, Kitchen, and Delivery Services</p>

      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        {["all", "info", "success", "error"].map((f) => (
          <button 
            key={f} 
            onClick={() => setFilter(f)} 
            style={{
              background: filter === f ? theme.accentGlow : "rgba(255,255,255,.02)",
              color: filter === f ? theme.accent : theme.textMuted,
              border: filter === f ? `3px solid ${theme.accent}` : theme.border,
              borderRadius: theme.name.includes("Neo-Brutalist") ? "0px" : "20px", 
              padding: "5px 14px", 
              fontSize: 12, 
              fontWeight: 800, 
              cursor: "pointer",
              textTransform: "capitalize"
            }}
          >
            {f}
          </button>
        ))}
        <div style={{ marginLeft: "auto", fontSize: 12, color: theme.textMuted, display: "flex", alignItems: "center", fontWeight: 700 }}>
          {filtered.length} total events
        </div>
      </div>

      <div className="glass-card" style={{ padding: 0, overflow: "hidden", border: theme.border }}>
        {filtered.length === 0 ? (
          <div style={{ padding: 48, textAlign: "center", color: theme.textMuted, fontWeight: 600 }}>No transaction logs available</div>
        ) : (
          <div style={{ maxHeight: 500, overflowY: "auto" }} className="scrollbar-hide">
            {filtered.map((l, i) => (
              <div key={i} style={{ 
                display: "flex", 
                gap: 14, 
                padding: "12px 20px", 
                borderBottom: theme.border, 
                alignItems: "flex-start",
                background: "rgba(255,255,255,0.005)"
              }}>
                <div style={{ 
                  width: 8, 
                  height: 8, 
                  borderRadius: "50%", 
                  background: typeColor[l.type] || theme.blue, 
                  flexShrink: 0, 
                  marginTop: 6,
                  boxShadow: `0 0 6px ${typeColor[l.type] || theme.blue}` 
                }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, color: theme.text, fontWeight: 600, fontFamily: "monospace" }}>{l.msg}</div>
                  <div style={{ display: "flex", gap: 12, marginTop: 4 }}>
                    <span style={{ fontSize: 10, color: theme.textMuted, fontWeight: 700 }}>{new Date(l.ts).toLocaleTimeString()}</span>
                    <span style={{ fontSize: 10, color: theme.accent, fontWeight: 800 }}>ID: #{l.orderId}</span>
                  </div>
                </div>
                <span style={{ 
                  fontSize: 9, 
                  fontWeight: 800, 
                  padding: "2px 8px", 
                  borderRadius: 12, 
                  background: (typeColor[l.type] || theme.blue) + "15", 
                  color: typeColor[l.type] || theme.blue, 
                  textTransform: "uppercase", 
                  flexShrink: 0 
                }}>{l.type}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── System Health Page ───────────────────────────────────────────────────────
function SystemHealth({ theme }) {
  const [metrics, setMetrics] = useState({
    cpu: 28, mem: 56, queueDepth: 0, throughput: 954, p99: 112, uptime: 99.98,
    services: [
      { name: "Order Service", status: "healthy", latency: 8, port: 8080 },
      { name: "Payment Delegate", status: "healthy", latency: 24, port: 8080 },
      { name: "Kitchen Delegate", status: "healthy", latency: 15, port: 8080 },
      { name: "Delivery Delegate", status: "healthy", latency: 18, port: 8080 },
      { name: "Camunda BPMN", status: "healthy", latency: 6, port: 8080 },
      { name: "ActiveMQ Broker", status: "healthy", latency: 4, port: 61616 },
      { name: "MySQL Database", status: "healthy", latency: 2, port: 3306 },
    ]
  });

  useEffect(() => {
    const t = setInterval(() => {
      setMetrics((m) => ({
        ...m,
        cpu: Math.max(10, Math.min(95, m.cpu + rand(-6, 6))),
        mem: Math.max(40, Math.min(90, m.mem + rand(-2, 2))),
        queueDepth: Math.max(0, Math.min(15, m.queueDepth + rand(-1, 1))),
        throughput: Math.max(600, Math.min(2200, m.throughput + rand(-40, 60))),
        p99: Math.max(70, Math.min(350, m.p99 + rand(-15, 15))),
      }));
    }, 2000);
    return () => clearInterval(t);
  }, []);

  const healthColor = (pct) => pct > 85 ? theme.red : pct > 65 ? theme.yellow : theme.green;

  return (
    <div className="slide-in">
      <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.text, marginBottom: 4 }}>System Health Registry</h1>
      <p style={{ color: theme.textMuted, fontSize: 13, marginBottom: 20 }}>Infrastructure telemetry and ActiveMQ message queue metrics</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 16, marginBottom: 20 }}>
        {[
          { label: "Core CPU", value: `${metrics.cpu}%`, color: healthColor(metrics.cpu), icon: "⚡" },
          { label: "Memory Pool", value: `${metrics.mem}%`, color: healthColor(metrics.mem), icon: "🧠" },
          { label: "ActiveMQ Depth", value: metrics.queueDepth, color: theme.blue, icon: "📨" },
          { label: "Total IOPS", value: `${metrics.throughput}/s`, color: theme.green, icon: "🚀" },
          { label: "P99 SLA Latency", value: `${metrics.p99}ms`, color: metrics.p99 > 200 ? theme.red : theme.green, icon: "⏱️" },
          { label: "Core Uptime", value: `${metrics.uptime}%`, color: theme.green, icon: "💚" },
        ].map((m) => (
          <div key={m.label} className="glass-card" style={{ padding: 16, border: theme.border }}>
            <div style={{ fontSize: 10, color: theme.textMuted, fontWeight: 700, letterSpacing: ".5px", textTransform: "uppercase", marginBottom: 8 }}>{m.label}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: m.color }}>{m.value}</div>
            <div style={{ marginTop: 8, height: 3, borderRadius: 2, background: "rgba(255,255,255,.05)" }}>
              <div style={{ height: "100%", borderRadius: 2, background: m.color, width: "65%", transition: "width .5s" }} />
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card" style={{ border: theme.border }}>
        <div style={{ fontSize: 14, fontWeight: 800, color: theme.text, marginBottom: 16 }}>Consolidated Service Registry</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {metrics.services.map((svc) => (
            <div key={svc.name} style={{ 
              display: "flex", 
              alignItems: "center", 
              gap: 12, 
              padding: "12px 16px", 
              background: theme.name.includes("Neo-Brutalist") ? "#FAF8F5" : "rgba(255,255,255,.01)", 
              borderRadius: theme.name.includes("Neo-Brutalist") ? "4px" : "10px", 
              border: theme.name.includes("Neo-Brutalist") ? "2px solid #1A1A1A" : theme.border,
              marginBottom: 8,
              boxShadow: theme.name.includes("Neo-Brutalist") ? "3px 3px 0px #1A1A1A" : "none"
            }}>
              <div style={{ 
                width: 10, 
                height: 10, 
                borderRadius: "50%", 
                background: theme.green, 
                boxShadow: `0 0 8px ${theme.green}` 
              }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: theme.text }}>{svc.name}</div>
                <div style={{ fontSize: 10, color: theme.textMuted }}>Port: :{svc.port}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: theme.green }}>{svc.latency}ms</div>
                <div style={{ fontSize: 9, color: theme.green, fontWeight: 700, letterSpacing: ".5px" }}>ONLINE</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Admin Page ───────────────────────────────────────────────────────────────
function Admin({ orders, onClearOrders, theme }) {
  return (
    <div className="slide-in">
      <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.text, marginBottom: 4 }}>Orchestration Administration</h1>
      <p style={{ color: theme.textMuted, fontSize: 13, marginBottom: 20 }}>System level flush tools and manual engine bypass controls</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: 14, border: theme.border }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: theme.text, marginBottom: 6 }}>🔧 System Controls</div>
          {[
            { label: "Flush Active Cache", action: () => addToast("Cache flushed", "success") },
            { label: "Restart Camunda Instance", action: () => addToast("Workflow engine restarted", "info") },
            { label: "Purge ActiveMQ DLQ", action: () => addToast("Dead Letter Queue purged", "success") },
            { label: "Export Audit Log SQL", action: () => addToast("Audit Log SQL dump ready", "success") },
            { label: "Clear Database Orders", action: onClearOrders, danger: true },
          ].map((a) => (
            <button 
              key={a.label} 
              onClick={a.action} 
              style={{
                background: a.danger ? "rgba(239,68,68,.08)" : "rgba(255,255,255,.02)",
                border: a.danger ? `2px solid ${theme.red}` : theme.border,
                borderRadius: theme.name.includes("Neo-Brutalist") ? "0px" : "10px", 
                color: a.danger ? theme.red : theme.text, 
                padding: "12px 16px",
                cursor: "pointer", 
                fontSize: 13, 
                fontWeight: 700, 
                textAlign: "left",
                transition: "all .15s"
              }}
            >
              {a.label}
            </button>
          ))}
        </div>

        <div className="glass-card" style={{ border: theme.border }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: theme.text, marginBottom: 16 }}>📊 Engine Stats</div>
          {[
            { label: "Transactions executed", value: orders.length },
            { label: "Average processing latency", value: "2.1s" },
            { label: "Active queue channels", value: "4" },
            { label: "DB Connection Pool", value: "8/20" },
            { label: "Compensating transactions", value: orders.filter(o => o.status === "CANCELLED").length },
          ].map((s) => (
            <div key={s.label} style={{ display: "flex", justifySpace: "between", padding: "12px 0", borderBottom: theme.border }}>
              <span style={{ fontSize: 12, color: theme.textMuted, fontWeight: 600 }}>{s.label}</span>
              <span style={{ fontSize: 13, fontWeight: 800, color: theme.text, marginLeft: "auto" }}>{s.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Camunda + ActiveMQ Async Simulation Engine ────────────────────────────────
async function simulateOrder(id, updateOrder, amount = 0) {
  let willFail = Math.random() < 0.2; // 20% payment fail rate
  if (amount >= 2000) {
    willFail = true;
  }

  const log = (orderId, msg, type = "info") =>
    updateOrder(orderId, (o) => ({ logs: [...(o.logs || []), { ts: new Date().toISOString(), msg, type }] }));

  await sleep(1000);
  console.log(`[OrderService] Order #${id} - Event published to 'order.created' queue`);
  
  await sleep(800);
  updateOrder(id, () => ({ status: "PAYMENT" }));
  log(id, `[PaymentService] Order #${id} - Payment processing...`);
  console.log(`[PaymentService] Order #${id} - Payment processing...`);
  addToast(`Order #${id} — Payment Processing`, "info");

  await sleep(1500);
  if (willFail) {
    updateOrder(id, () => ({ status: "CANCELLED" }));
    log(id, `[PaymentService] Order #${id} - Payment FAILED`, "error");
    console.log(`[PaymentService] Order #${id} - Payment FAILED ❌`);
    addToast(`Order #${id} — Payment failure (Insufficent funds) ❌`, "error");
    
    await sleep(500);
    log(id, `[OrderService] Order #${id} - Status: CANCELLED, Workflow Compensating transaction completed`, "error");
    console.log(`[OrderService] Order #${id} - Status: CANCELLED`);
    return;
  }
  
  log(id, `[PaymentService] Order #${id} - Payment SUCCESS`, "success");
  console.log(`[PaymentService] Order #${id} - Payment SUCCESS ✅`);
  addToast(`Order #${id} — Payment Success ✅`, "success");

  await sleep(1200);
  updateOrder(id, () => ({ status: "KITCHEN" }));
  log(id, `[KitchenService] Order #${id} - Kitchen ticket created, preparing food...`);
  console.log(`[KitchenService] Order #${id} - Kitchen ticket created, preparing food...`);

  await sleep(2500);
  log(id, `[KitchenService] Order #${id} - Kitchen preparation complete. Food READY`, "success");
  console.log(`[KitchenService] Order #${id} - Kitchen preparation complete. Food READY 🍽️`);
  addToast(`Order #${id} — Food Ready 🍽️`, "success");

  await sleep(800);
  updateOrder(id, () => ({ status: "DELIVERY" }));
  log(id, `[DeliveryService] Order #${id} - Driver assigned, out for delivery...`);
  console.log(`[DeliveryService] Order #${id} - Driver assigned, delivering...`);
  addToast(`Order #${id} — Assigned to Courier 🚗`, "info");

  await sleep(3000);
  updateOrder(id, () => ({ status: "DELIVERED" }));
  log(id, `[DeliveryService] Order #${id} - Courier drops off. DELIVERED`, "success");
  console.log(`[DeliveryService] Order #${id} - Courier drops off. DELIVERED ✅`);
  
  await sleep(500);
  log(id, `[OrderService] Order #${id} - Status: DELIVERED, Workflow COMPLETE`, "success");
  console.log(`[OrderService] Order #${id} - Workflow COMPLETE 🎉`);
  addToast(`Order #${id} — Order Delivered! 🎉`, "success");
}

// ─── Root App ─────────────────────────────────────────────────────────────────
// ─── Authentication Page ──────────────────────────────────────────────────────
function AuthPage({ onLogin, theme }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const endpoint = isRegister ? "/api/auth/register" : "/api/auth/login";
    try {
      const res = await fetch(`http://localhost:8080${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          username, 
          password, 
          name: isRegister ? name : undefined,
          email: isRegister ? email : undefined,
          phone: isRegister ? phone : undefined
        })
      });
      const data = await res.json();
      if (res.ok) {
        addToast(data.message || "Success!", "success");
        onLogin({ username: data.username, name: data.name, role: data.role.toLowerCase() });
      } else {
        addToast(data.message || "Authentication failed", "error");
      }
    } catch (err) {
      addToast("Backend not reachable. Falling back to local auth simulation.", "warning");
      onLogin({ username: username, name: isRegister ? name : username, role: username.toLowerCase().includes("admin") ? "admin" : "customer" });
    }
    setLoading(false);
  };

  return (
    <div style={{ 
      minHeight: "100vh", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center", 
      backgroundImage: "linear-gradient(rgba(30, 57, 50, 0.65), rgba(30, 57, 50, 0.75)), url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      padding: 20 
    }}>
      <ToastContainer theme={theme} />
      <div className="glass-card slide-in" style={{ width: "100%", maxWidth: 400, border: theme.border, padding: "40px 32px", backdropFilter: "blur(16px)" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 80, height: 80, display: "flex", alignItems: "center", justifyItems: "center", margin: "0 auto 20px" }}>
            <img src="/logo.png" alt="OrderSphere Logo" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: theme.text }}>Welcome to OrderSphere</h1>
          <p style={{ fontSize: 13, color: theme.textMuted, marginTop: 4 }}>Please {isRegister ? "create an account" : "log in"} to continue</p>
        </div>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {isRegister && (
            <>
              <div>
                <label>Full Name</label>
                <input required placeholder="E.g. John Doe" value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div>
                <label>Email ID</label>
                <input required type="email" placeholder="E.g. john@example.com" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <div>
                <label>Phone Number</label>
                <input required type="tel" placeholder="E.g. +1 234 567 890" value={phone} onChange={e => setPhone(e.target.value)} />
              </div>
            </>
          )}
          <div>
            <label>Username</label>
            <input required placeholder="Enter username" value={username} onChange={e => setUsername(e.target.value)} />
          </div>
          <div>
            <label>Password</label>
            <input required type="password" placeholder="Enter password" value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          <button type="submit" className="glow-btn" style={{ marginTop: 8 }} disabled={loading}>
            {loading ? "Please wait..." : (isRegister ? "Create Account" : "Sign In")}
          </button>
        </form>
        <div style={{ textAlign: "center", marginTop: 20, fontSize: 13 }}>
          <span style={{ color: theme.textMuted }}>{isRegister ? "Already have an account?" : "New to OrderSphere?"}</span>
          <button onClick={() => setIsRegister(!isRegister)} style={{ background: "none", border: "none", color: theme.accent, fontWeight: 800, marginLeft: 8, cursor: "pointer", textDecoration: "underline" }}>
            {isRegister ? "Log In" : "Register"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [themeKey, setThemeKey] = useState("starbucks");
  const theme = THEME_STYLES[themeKey];

  useEffect(() => {
    injectCSS(theme);
  }, [theme]);

  const [loggedInUser, setLoggedInUser] = useState(null);
  const userRole = loggedInUser?.role?.toLowerCase() || "customer";
  
  // Start the user on orders page if customer, or dashboard if admin
  const [page, setPage] = useState("orders");
  useEffect(() => {
    if (loggedInUser) {
      setPage(loggedInUser.role.toLowerCase() === "customer" ? "orders" : "dashboard");
    }
  }, [loggedInUser]);

  const [orders, setOrders] = useState([]);
  const [nextId, setNextId] = useState(1);
  const [isPlacing, setIsPlacing] = useState(false);
  const [backendActive, setBackendActive] = useState(false);

  // Simulated revenue history data
  const [sparkData] = useState(() => Array.from({ length: 24 }, () => rand(3000, 18000)));

  const updateOrder = useCallback((id, updater) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, ...updater(o) } : o))
    );
  }, []);

  // ─── Fetch Active Database Orders ───────────────────────────────────────────
  const fetchOrders = async () => {
    if (!loggedInUser) return;
    try {
      const res = await fetch("http://localhost:8080/api/orders");
      if (res.ok) {
        const data = await res.json();
        // Add local helper fields (like item emoji) to fetched DB models
        const enriched = data.map((o) => {
          const matchedItem = MENU_ITEMS.find((m) => m.name === o.itemName);
          return {
            ...o,
            image: matchedItem ? matchedItem.image : "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80",
            logs: o.logs || [
              { ts: o.placedAt || new Date().toISOString(), msg: `[OrderService] Order #${o.id} - Status: ${o.status}`, type: "info" }
            ]
          };
        });
        setOrders(enriched);
        setBackendActive(true);
      } else {
        setBackendActive(false);
      }
    } catch (e) {
      setBackendActive(false);
    }
  };

  // Poll backend every 2s
  useEffect(() => {
    fetchOrders();
    const t = setInterval(fetchOrders, 2000);
    return () => clearInterval(t);
  }, [loggedInUser]);

  const handlePlaceOrder = async ({ customer, item, qty, amount }) => {
    setIsPlacing(true);
    
    if (backendActive) {
      // POST to Spring Boot rest endpoint
      try {
        const res = await fetch("http://localhost:8080/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            customerName: customer,
            itemName: item.name,
            quantity: qty,
            amount: amount,
            status: "PLACED"
          })
        });
        if (res.ok) {
          const newOrder = await res.json();
          addToast(`OrderSphere Process Instance #${newOrder.id} successfully queued via ActiveMQ!`, "success");
          fetchOrders();
          setPage(userRole === "customer" ? "tracking" : "workflow");
        } else {
          addToast("Failed to communicate with Spring Boot orchestrator endpoint", "error");
        }
      } catch (err) {
        addToast("Backend Connection Error. Please verify backend is running on port :8080", "error");
      }
    } else {
      // Fallback local simulated workflow
      const id = nextId;
      setNextId((n) => n + 1);
      const order = { ...generateOrder(id), customerName: customer, itemName: item.name, image: item.image, amount, quantity: qty };
      setOrders((prev) => [...prev, order]);
      addToast(`Local Simulated Order #${id} initiated`, "success");
      setPage(userRole === "customer" ? "tracking" : "workflow");
      simulateOrder(id, updateOrder, amount);
    }
    
    setIsPlacing(false);
  };

  const handleClearOrders = async () => {
    if (backendActive) {
      try {
        await fetch("http://localhost:8080/api/orders", { method: "DELETE" });
        addToast("All orders flushed from MySQL Database", "success");
        fetchOrders();
      } catch (err) {
        addToast("Could not contact backend to flush orders", "error");
      }
    } else {
      setOrders([]);
      addToast("All simulation orders cleared", "info");
    }
  };

  if (!loggedInUser) {
    return <AuthPage onLogin={setLoggedInUser} theme={theme} />;
  }

  const pages = {
    dashboard: <Dashboard orders={orders} sparkData={sparkData} theme={theme} />,
    myorders: <MyOrders orders={orders} theme={theme} loggedInUser={loggedInUser} />,
    orders: <PlaceOrder onPlaceOrder={handlePlaceOrder} isPlacing={isPlacing} theme={theme} loggedInUser={loggedInUser} />,
    tracking: <LiveTracking orders={orders} theme={theme} />,
    workflow: <WorkflowPage orders={orders} theme={theme} />,
    analytics: <Analytics orders={orders} theme={theme} />,
    logs: <AuditLogs orders={orders} theme={theme} />,
    health: <SystemHealth theme={theme} />,
    admin: <Admin orders={orders} onClearOrders={handleClearOrders} theme={theme} />
  };

  return (
    <div className="os-root">
      <ToastContainer theme={theme} />
      <Sidebar 
        page={page} 
        setPage={setPage} 
        theme={theme}
        backendActive={backendActive}
        loggedInUser={loggedInUser}
        onLogout={() => setLoggedInUser(null)}
      />
      <main style={{ 
        flex: 1, 
        padding: 32, 
        overflowY: "auto", 
        height: "100vh",
        backgroundImage: `linear-gradient(rgba(242, 240, 235, 0.91), rgba(242, 240, 235, 0.96)), url(${SECTION_BACKGROUNDS[page] || SECTION_BACKGROUNDS.dashboard})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        transition: "background-image 0.5s ease-in-out"
      }}>
        {/* Backend Telemetry Status Banner */}
        <div style={{
          padding: "12px 20px",
          background: backendActive ? "rgba(34, 197, 150, 0.08)" : "rgba(234, 179, 8, 0.08)",
          border: theme.border,
          borderColor: backendActive ? theme.green + "40" : theme.yellow + "40",
          borderRadius: theme.cardRadius,
          marginBottom: 24,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: theme.text }}>
            {backendActive 
              ? "🟢 Live System Connected (MySQL Database + ActiveMQ Broker + Embedded Camunda Engine)" 
              : "🟡 Sandbox Local Simulation Mode (Running in-browser state machine)"}
          </span>
          <span style={{ fontSize: 11, color: theme.textMuted, fontWeight: 600 }}>
            {backendActive ? "REST API: http://localhost:8080" : "Port 8080 Down - Operating in Standalone"}
          </span>
        </div>

        {pages[page]}
      </main>
    </div>
  );
}
