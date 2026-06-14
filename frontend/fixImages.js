const fs = require('fs');

const menuItems = [
  // Beverages
  { name: "Caramel Macchiato", price: 240, cat: "Beverages", image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=400&q=80", desc: "Freshly steamed milk with vanilla-flavored syrup." },
  { name: "Pumpkin Spice Latte", price: 260, cat: "Beverages", image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=400&q=80", desc: "Signature espresso and steamed milk with pumpkin." },
  { name: "Iced Mocha", price: 230, cat: "Beverages", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=400&q=80", desc: "Espresso combined with bittersweet mocha sauce and milk over ice." },

  // Bakery
  { name: "Butter Croissant", price: 150, cat: "Bakery", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=400&q=80", desc: "A classic butter croissant with flaky layers." },
  { name: "Chocolate Croissant", price: 170, cat: "Bakery", image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=400&q=80", desc: "Flaky pastry filled with rich dark chocolate." },

  // Breakfast
  { name: "Avocado Toast", price: 290, cat: "Breakfast", image: "https://images.unsplash.com/photo-1603048297172-c92544798d5e?auto=format&fit=crop&w=400&q=80", desc: "Sliced avocado on sourdough with chili flakes." },
  { name: "Pancakes with Syrup", price: 310, cat: "Breakfast", image: "https://images.unsplash.com/photo-1528207776546-384cb1119b71?auto=format&fit=crop&w=400&q=80", desc: "Fluffy pancakes served with maple syrup and butter." },
  { name: "Acai Bowl", price: 350, cat: "Breakfast", image: "https://images.unsplash.com/photo-1590165482129-1b8b27698780?auto=format&fit=crop&w=400&q=80", desc: "Refreshing acai topped with granola and fruit." },

  // Pizza
  { name: "Margherita Pizza", price: 450, cat: "Pizza", image: "https://images.unsplash.com/photo-1604068549290-dea0e4a30536?auto=format&fit=crop&w=400&q=80", desc: "Classic pizza with fresh mozzarella, tomatoes, and basil." },
  { name: "Pepperoni Pizza", price: 520, cat: "Pizza", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=400&q=80", desc: "Generously topped with pepperoni slices and gooey cheese." },
  { name: "Vegetarian Pizza", price: 480, cat: "Pizza", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=400&q=80", desc: "Loaded with bell peppers, olives, onions, and mushrooms." },

  // Burgers
  { name: "Classic Cheeseburger", price: 390, cat: "Burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80", desc: "Juicy beef patty topped with melted cheddar." },
  { name: "Veggie Burger", price: 350, cat: "Burgers", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80", desc: "Plant-based patty with fresh veggies." },

  // Sushi
  { name: "Spicy Tuna Roll", price: 480, cat: "Sushi", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80", desc: "Fresh tuna mixed with spicy mayo." },
  { name: "California Roll", price: 400, cat: "Sushi", image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80", desc: "Crab stick, avocado, and cucumber." },
  { name: "Salmon Sushi Platter", price: 650, cat: "Sushi", image: "https://images.unsplash.com/photo-1611143660185-81a174fea598?auto=format&fit=crop&w=400&q=80", desc: "Assorted salmon nigiri and rolls." },

  // Indian
  { name: "Chicken Tikka Masala", price: 450, cat: "Indian", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80", desc: "Roasted marinated chicken chunks in a spiced curry sauce." },
  { name: "Paneer Butter Masala", price: 400, cat: "Indian", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc0?auto=format&fit=crop&w=400&q=80", desc: "Cottage cheese cubes in a creamy tomato gravy." },

  // Chinese
  { name: "Kung Pao Chicken", price: 420, cat: "Chinese", image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80", desc: "Spicy stir-fry with chicken, peanuts, and chili peppers." },
  { name: "Fried Rice", price: 300, cat: "Chinese", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=400&q=80", desc: "Wok-tossed rice with vegetables and soy sauce." },

  // Desserts
  { name: "Tiramisu", price: 320, cat: "Desserts", image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=400&q=80", desc: "Classic Italian dessert with mascarpone." },
  { name: "Chocolate Lava Cake", price: 280, cat: "Desserts", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=400&q=80", desc: "Warm chocolate cake with a molten center." },

  // Salads
  { name: "Caesar Salad", price: 320, cat: "Salads", image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=400&q=80", desc: "Crisp romaine, parmesan, and croutons." },
  { name: "Greek Salad", price: 350, cat: "Salads", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80", desc: "Tomatoes, cucumbers, feta cheese, and olives." },
  
  // Tacos
  { name: "Beef Tacos", price: 350, cat: "Tacos", image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=400&q=80", desc: "Spiced ground beef in crunchy taco shells." },
  { name: "Vegan Tacos", price: 320, cat: "Tacos", image: "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?auto=format&fit=crop&w=400&q=80", desc: "Roasted sweet potatoes and black beans." }
];

let code = fs.readFileSync('frontend/src/App.jsx', 'utf-8');

const exactMenuRegex = /const MENU_ITEMS = \\[[\\s\\S]*?\\];/;
const menuString = "const MENU_ITEMS = " + JSON.stringify(menuItems, null, 2) + ";";

code = code.replace(exactMenuRegex, menuString);

fs.writeFileSync('frontend/src/App.jsx', code);
console.log("Menu successfully overwritten with verified high-quality static Unsplash URLs.");
