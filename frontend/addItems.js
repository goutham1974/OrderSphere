const fs = require('fs');

let code = fs.readFileSync('frontend/src/App.jsx', 'utf-8');

// Replace MENU_ITEMS
const menuStart = "const MENU_ITEMS = [";
const menuEnd = "];\n\nconst DRIVERS";

let menuIndexStart = code.indexOf(menuStart);
let menuIndexEnd = code.indexOf(menuEnd) + 2;

const newMenu = `const MENU_ITEMS = [
  // Beverages
  { name: "Caramel Macchiato", price: 240, image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=400&q=80", cat: "Beverages", desc: "Freshly steamed milk with vanilla-flavored syrup marked with espresso and caramel." },
  { name: "Pumpkin Spice Latte", price: 260, image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=400&q=80", cat: "Beverages", desc: "Signature espresso and steamed milk with pumpkin, cinnamon, nutmeg and clove." },
  { name: "Iced Shaken Espresso", price: 220, image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=400&q=80", cat: "Beverages", desc: "Rich espresso shaken, chilled and mellowed with sweetness and a touch of milk." },
  { name: "Matcha Green Tea Latte", price: 250, image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=400&q=80", cat: "Beverages", desc: "Smooth and creamy matcha sweetened just right and served with steamed milk." },
  
  // Bakery
  { name: "Avocado Toast", price: 290, image: "https://images.unsplash.com/photo-1603048297172-c92544798d5e?auto=format&fit=crop&w=400&q=80", cat: "Bakery", desc: "Sliced avocado with a dash of spice on toasted sourdough bread." },
  { name: "Cinnamon Roll", price: 180, image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=400&q=80", cat: "Bakery", desc: "Sweet dough filled with cinnamon and sugar, topped with rich cream cheese icing." },
  { name: "Double Butter Croissant", price: 160, image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=400&q=80", cat: "Bakery", desc: "A classic butter croissant with flaky layers and a soft, airy center." },
  
  // Breakfast
  { name: "Spinach Feta Wrap", price: 240, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=400&q=80", cat: "Breakfast", desc: "Cage-free egg whites, spinach, feta cheese and tomatoes inside a whole-wheat wrap." },
  { name: "Blueberry Pancakes", price: 320, image: "https://images.unsplash.com/photo-1528207776546-384cb1119b71?auto=format&fit=crop&w=400&q=80", cat: "Breakfast", desc: "Fluffy pancakes topped with fresh blueberries and maple syrup." },
  { name: "Acai Bowl", price: 350, image: "https://images.unsplash.com/photo-1590165482129-1b8b27698780?auto=format&fit=crop&w=400&q=80", cat: "Breakfast", desc: "Refreshing acai puree topped with granola, coconut flakes, and fresh fruit." },

  // Mains (Sandwiches / Wraps)
  { name: "Caprese Panini", price: 310, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=400&q=80", cat: "Mains", desc: "Fresh mozzarella, tomatoes, and basil pesto melted perfectly on ciabatta bread." },
  { name: "Smoked Salmon Bagel", price: 340, image: "https://images.unsplash.com/photo-1512800109927-4a0d84d125db?auto=format&fit=crop&w=400&q=80", cat: "Mains", desc: "Smoked salmon, cream cheese, and dill on a freshly toasted bagel." },
  { name: "Grilled Chicken Club", price: 380, image: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?auto=format&fit=crop&w=400&q=80", cat: "Mains", desc: "Grilled chicken breast, crispy bacon, lettuce, and mayo on toasted sourdough." },

  // Pizza
  { name: "Margherita Pizza", price: 450, image: "https://images.unsplash.com/photo-1604068549290-dea0e4a30536?auto=format&fit=crop&w=400&q=80", cat: "Pizza", desc: "Classic pizza with fresh mozzarella, tomatoes, and basil." },
  { name: "Pepperoni Feast", price: 520, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=400&q=80", cat: "Pizza", desc: "Generously topped with pepperoni slices and gooey cheese." },
  { name: "BBQ Chicken Pizza", price: 550, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80", cat: "Pizza", desc: "Grilled chicken, red onions, and cilantro with a tangy BBQ sauce." },

  // Burgers
  { name: "Classic Cheeseburger", price: 390, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80", cat: "Burgers", desc: "Juicy beef patty topped with melted cheddar, lettuce, and tomato." },
  { name: "Crispy Chicken Burger", price: 420, image: "https://images.unsplash.com/photo-1615486171448-4af6260a9f3b?auto=format&fit=crop&w=400&q=80", cat: "Burgers", desc: "Fried chicken breast with spicy mayo and pickles on a brioche bun." },
  { name: "Veggie Burger", price: 350, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80", cat: "Burgers", desc: "Plant-based patty with fresh veggies and a vegan sauce." },

  // Sushi
  { name: "Spicy Tuna Roll", price: 480, image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80", cat: "Sushi", desc: "Fresh tuna mixed with spicy mayo, wrapped in seaweed and rice." },
  { name: "California Roll", price: 400, image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80", cat: "Sushi", desc: "Crab stick, avocado, and cucumber rolled in sushi rice." },
  { name: "Salmon Nigiri", price: 380, image: "https://images.unsplash.com/photo-1611143660185-81a174fea598?auto=format&fit=crop&w=400&q=80", cat: "Sushi", desc: "Slices of premium raw salmon over pressed vinegared rice." },

  // Salads
  { name: "Caesar Salad", price: 320, image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=400&q=80", cat: "Salads", desc: "Crisp romaine lettuce, parmesan cheese, and croutons with Caesar dressing." },
  { name: "Greek Salad", price: 350, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80", cat: "Salads", desc: "Tomatoes, cucumbers, red onions, feta cheese, and olives." },

  // Indian
  { name: "Chicken Tikka Masala", price: 450, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80", cat: "Indian", desc: "Roasted marinated chicken chunks in a spiced curry sauce." },
  { name: "Paneer Butter Masala", price: 400, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc0?auto=format&fit=crop&w=400&q=80", cat: "Indian", desc: "Cottage cheese cubes in a rich and creamy tomato gravy." },
  { name: "Garlic Naan", price: 120, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=400&q=80", cat: "Indian", desc: "Soft and fluffy Indian bread infused with garlic and cilantro." },

  // Chinese
  { name: "Kung Pao Chicken", price: 420, image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80", cat: "Chinese", desc: "Spicy stir-fry dish made with chicken, peanuts, vegetables, and chili peppers." },
  { name: "Dim Sum Platter", price: 480, image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=400&q=80", cat: "Chinese", desc: "A selection of steamed dumplings filled with shrimp and pork." },

  // Desserts
  { name: "Blueberry Muffin", price: 150, image: "https://images.unsplash.com/photo-1605197135061-db1eb65bbac2?auto=format&fit=crop&w=400&q=80", cat: "Desserts", desc: "A delicious, soft muffin bursting with sweet, juicy blueberries." },
  { name: "Tiramisu", price: 320, image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=400&q=80", cat: "Desserts", desc: "Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone." },
  { name: "Chocolate Lava Cake", price: 280, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=400&q=80", cat: "Desserts", desc: "Warm chocolate cake with a molten, gooey center." }
]`;

code = code.substring(0, menuIndexStart) + newMenu + code.substring(menuIndexEnd);

// Replace categories in PlaceOrder
const catStart = 'const categories = ["All", "Beverages", "Bakery", "Breakfast", "Mains", "Desserts"];';
const newCat = 'const categories = ["All", ...new Set(MENU_ITEMS.map(m => m.cat))];';
code = code.replace(catStart, newCat);

fs.writeFileSync('frontend/src/App.jsx', code);
console.log("Successfully updated App.jsx with new items and dynamic categories.");
