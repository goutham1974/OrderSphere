const fs = require('fs');

const menuItems = [
  // ── Starters ──
  { name: "Paneer Tikka", price: 250, emoji: "🧆", cat: "Starters", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80" },
  { name: "Veg Spring Rolls", price: 160, emoji: "🥢", cat: "Starters", image: "https://images.unsplash.com/photo-1555126634-ae23444a7f05?auto=format&fit=crop&w=600&q=80" },
  { name: "Chicken Seekh Kabab", price: 290, emoji: "🍢", cat: "Starters", image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=600&q=80" },
  { name: "Crispy Corn", price: 140, emoji: "🌽", cat: "Starters", image: "https://images.unsplash.com/photo-1596662951362-40f413d7890b?auto=format&fit=crop&w=600&q=80" },
  { name: "Dahi Puri", price: 120, emoji: "🫙", cat: "Starters", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80" },
  // ── Soups ──
  { name: "Tomato Basil Soup", price: 130, emoji: "🍲", cat: "Soups", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80" },
  { name: "Sweet Corn Soup", price: 120, emoji: "🥣", cat: "Soups", image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4850?auto=format&fit=crop&w=600&q=80" },
  { name: "Hot & Sour Soup", price: 140, emoji: "🫕", cat: "Soups", image: "https://images.unsplash.com/photo-1512003867696-6d5ce6835040?auto=format&fit=crop&w=600&q=80" },
  // ── Main Course ──
  { name: "Butter Chicken", price: 320, emoji: "🍗", cat: "Main Course", image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=600&q=80" },
  { name: "Dal Makhani", price: 220, emoji: "🫘", cat: "Main Course", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80" },
  { name: "Palak Paneer", price: 240, emoji: "🌿", cat: "Main Course", image: "https://images.unsplash.com/photo-1601050690117-94f5f6af8bdc?auto=format&fit=crop&w=600&q=80" },
  { name: "Chicken Tikka Masala", price: 340, emoji: "🍛", cat: "Main Course", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80" },
  { name: "Mutton Rogan Josh", price: 390, emoji: "🥘", cat: "Main Course", image: "https://images.unsplash.com/photo-1514516345957-556ca7d90a29?auto=format&fit=crop&w=600&q=80" },
  { name: "Kadai Paneer", price: 260, emoji: "🍜", cat: "Main Course", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc0?auto=format&fit=crop&w=600&q=80" },
  // ── Biryani ──
  { name: "Hyderabadi Chicken Biryani", price: 350, emoji: "🍚", cat: "Biryani", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80" },
  { name: "Veg Dum Biryani", price: 280, emoji: "🍛", cat: "Biryani", image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=600&q=80" },
  { name: "Mutton Biryani", price: 420, emoji: "🍚", cat: "Biryani", image: "https://images.unsplash.com/photo-1589302168068-964664d93cb0?auto=format&fit=crop&w=600&q=80" },
  { name: "Prawn Biryani", price: 450, emoji: "🦐", cat: "Biryani", image: "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?auto=format&fit=crop&w=600&q=80" },
  // ── South Indian ──
  { name: "Masala Dosa", price: 150, emoji: "🫓", cat: "South Indian", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80" },
  { name: "Idli Sambar", price: 100, emoji: "🍱", cat: "South Indian", image: "https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?auto=format&fit=crop&w=600&q=80" },
  { name: "Vada Sambar", price: 110, emoji: "🍩", cat: "South Indian", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80" },
  { name: "Uttapam", price: 140, emoji: "🥞", cat: "South Indian", image: "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=600&q=80" },
  { name: "Chettinad Curry", price: 290, emoji: "🥣", cat: "South Indian", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80" },
  // ── Chinese ──
  { name: "Hakka Noodles", price: 220, emoji: "🍜", cat: "Chinese", image: "https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=600&q=80" },
  { name: "Veg Fried Rice", price: 200, emoji: "🍳", cat: "Chinese", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80" },
  { name: "Chilli Chicken", price: 270, emoji: "🌶️", cat: "Chinese", image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=600&q=80" },
  { name: "Manchurian", price: 240, emoji: "🧆", cat: "Chinese", image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=600&q=80" },
  { name: "Schezwan Fried Rice", price: 230, emoji: "🍚", cat: "Chinese", image: "https://images.unsplash.com/photo-1596662951362-40f413d7890b?auto=format&fit=crop&w=600&q=80" },
  // ── Pizza ──
  { name: "Margherita Pizza", price: 280, emoji: "🍕", cat: "Pizza", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80" },
  { name: "BBQ Chicken Pizza", price: 380, emoji: "🍕", cat: "Pizza", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80" },
  { name: "Paneer Tikka Pizza", price: 340, emoji: "🍕", cat: "Pizza", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80" },
  { name: "Veggie Supreme Pizza", price: 320, emoji: "🍕", cat: "Pizza", image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=600&q=80" },
  // ── Fast Food ──
  { name: "Veg Burger", price: 180, emoji: "🍔", cat: "Fast Food", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80" },
  { name: "Chicken Burger", price: 230, emoji: "🍔", cat: "Fast Food", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80" },
  { name: "French Fries", price: 120, emoji: "🍟", cat: "Fast Food", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80" },
  { name: "Grilled Sandwich", price: 160, emoji: "🥪", cat: "Fast Food", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80" },
  { name: "Loaded Shawarma", price: 200, emoji: "🌯", cat: "Fast Food", image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=600&q=80" },
  // ── Breads ──
  { name: "Butter Naan", price: 50, emoji: "🫓", cat: "Breads", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80" },
  { name: "Garlic Roti", price: 40, emoji: "🌾", cat: "Breads", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80" },
  { name: "Lachha Paratha", price: 60, emoji: "🫓", cat: "Breads", image: "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=600&q=80" },
  // ── Desserts ──
  { name: "Gulab Jamun", price: 120, emoji: "🍡", cat: "Desserts", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80" },
  { name: "Rasgulla", price: 110, emoji: "🍮", cat: "Desserts", image: "https://images.unsplash.com/photo-1579372785834-8c83e18a45de?auto=format&fit=crop&w=600&q=80" },
  { name: "Mango Kulfi", price: 130, emoji: "🍦", cat: "Desserts", image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=600&q=80" },
  { name: "Blueberry Cheesecake", price: 180, emoji: "🍰", cat: "Desserts", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80" },
  { name: "Gulab Phirni", price: 140, emoji: "🍮", cat: "Desserts", image: "https://images.unsplash.com/photo-1551024506-0cb989b6a153?auto=format&fit=crop&w=600&q=80" },
  // ── Beverages ──
  { name: "Mango Lassi", price: 100, emoji: "🥭", cat: "Beverages", image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80" },
  { name: "Masala Chai", price: 60, emoji: "☕", cat: "Beverages", image: "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=600&q=80" },
  { name: "Cold Coffee", price: 130, emoji: "🥤", cat: "Beverages", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80" },
  { name: "Fresh Lime Soda", price: 80, emoji: "🍋", cat: "Beverages", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80" },
  { name: "Watermelon Juice", price: 90, emoji: "🍉", cat: "Beverages", image: "https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?auto=format&fit=crop&w=600&q=80" },
  // ── Combos ──
  { name: "Thali (Veg)", price: 220, emoji: "🍽️", cat: "Combos", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80" }
];

const brokenUrls = new Set([
  'https://images.unsplash.com/photo-1555126634-ae23444a7f05?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1596662951362-40f413d7890b?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1548943487-a2e4e43b4850?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1601050690117-94f5f6af8bdc?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1631452180519-c014fe946bc0?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1589302168068-964664d93cb0?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1579372785834-8c83e18a45de?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1551024506-0cb989b6a153?auto=format&fit=crop&w=600&q=80'
]);

const fallbacks = {
  "Starters": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
  "Soups": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80",
  "Main Course": "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=600&q=80",
  "Biryani": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
  "South Indian": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80",
  "Chinese": "https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=600&q=80",
  "Pizza": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80",
  "Fast Food": "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80",
  "Desserts": "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80",
  "Beverages": "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80"
};

const fixedArray = menuItems.map(item => {
  if (brokenUrls.has(item.image)) {
    return { ...item, image: fallbacks[item.cat] || item.image };
  }
  return item;
});

const arrayString = "const MENU_ITEMS = " + JSON.stringify(fixedArray, null, 2) + ";";

const appPath = 'd:/Goutham/Projects/TAP-OrderSphere/frontend/src/App.jsx';
let appCode = fs.readFileSync(appPath, 'utf8');

// Replace the current const MENU_ITEMS = [ ... ]; block
appCode = appCode.replace(/const MENU_ITEMS = \[[^]*?\];/, arrayString);

fs.writeFileSync(appPath, appCode, 'utf8');
console.log("Restored original high quality images and patched broken links!");
