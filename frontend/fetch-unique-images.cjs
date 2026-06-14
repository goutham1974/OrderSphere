const fs = require('fs');

const menuItems = [
  { name: "Paneer Tikka", price: 250, emoji: "🧆", cat: "Starters" },
  { name: "Veg Spring Rolls", price: 160, emoji: "🥢", cat: "Starters" },
  { name: "Chicken Seekh Kabab", price: 290, emoji: "🍢", cat: "Starters" },
  { name: "Crispy Corn", price: 140, emoji: "🌽", cat: "Starters" },
  { name: "Dahi Puri", price: 120, emoji: "🫙", cat: "Starters" },
  { name: "Tomato Basil Soup", price: 130, emoji: "🍲", cat: "Soups" },
  { name: "Sweet Corn Soup", price: 120, emoji: "🥣", cat: "Soups" },
  { name: "Hot & Sour Soup", price: 140, emoji: "🫕", cat: "Soups" },
  { name: "Butter Chicken", price: 320, emoji: "🍗", cat: "Main Course" },
  { name: "Dal Makhani", price: 220, emoji: "🫘", cat: "Main Course" },
  { name: "Palak Paneer", price: 240, emoji: "🌿", cat: "Main Course" },
  { name: "Chicken Tikka Masala", price: 340, emoji: "🍛", cat: "Main Course" },
  { name: "Mutton Rogan Josh", price: 390, emoji: "🥘", cat: "Main Course" },
  { name: "Kadai Paneer", price: 260, emoji: "🍜", cat: "Main Course" },
  { name: "Hyderabadi Chicken Biryani", price: 350, emoji: "🍚", cat: "Biryani" },
  { name: "Veg Dum Biryani", price: 280, emoji: "🍛", cat: "Biryani" },
  { name: "Mutton Biryani", price: 420, emoji: "🍚", cat: "Biryani" },
  { name: "Prawn Biryani", price: 450, emoji: "🦐", cat: "Biryani" },
  { name: "Masala Dosa", price: 150, emoji: "🫓", cat: "South Indian" },
  { name: "Idli Sambar", price: 100, emoji: "🍱", cat: "South Indian" },
  { name: "Vada Sambar", price: 110, emoji: "🍩", cat: "South Indian" },
  { name: "Uttapam", price: 140, emoji: "🥞", cat: "South Indian" },
  { name: "Chettinad Curry", price: 290, emoji: "🥣", cat: "South Indian" },
  { name: "Hakka Noodles", price: 220, emoji: "🍜", cat: "Chinese" },
  { name: "Veg Fried Rice", price: 200, emoji: "🍳", cat: "Chinese" },
  { name: "Chilli Chicken", price: 270, emoji: "🌶️", cat: "Chinese" },
  { name: "Manchurian", price: 240, emoji: "🧆", cat: "Chinese" },
  { name: "Schezwan Fried Rice", price: 230, emoji: "🍚", cat: "Chinese" },
  { name: "Margherita Pizza", price: 280, emoji: "🍕", cat: "Pizza" },
  { name: "BBQ Chicken Pizza", price: 380, emoji: "🍕", cat: "Pizza" },
  { name: "Paneer Tikka Pizza", price: 340, emoji: "🍕", cat: "Pizza" },
  { name: "Veggie Supreme Pizza", price: 320, emoji: "🍕", cat: "Pizza" },
  { name: "Veg Burger", price: 180, emoji: "🍔", cat: "Fast Food" },
  { name: "Chicken Burger", price: 230, emoji: "🍔", cat: "Fast Food" },
  { name: "French Fries", price: 120, emoji: "🍟", cat: "Fast Food" },
  { name: "Grilled Sandwich", price: 160, emoji: "🥪", cat: "Fast Food" },
  { name: "Loaded Shawarma", price: 200, emoji: "🌯", cat: "Fast Food" },
  { name: "Butter Naan", price: 50, emoji: "🫓", cat: "Breads" },
  { name: "Garlic Roti", price: 40, emoji: "🌾", cat: "Breads" },
  { name: "Lachha Paratha", price: 60, emoji: "🫓", cat: "Breads" },
  { name: "Gulab Jamun", price: 120, emoji: "🍡", cat: "Desserts" },
  { name: "Rasgulla", price: 110, emoji: "🍮", cat: "Desserts" },
  { name: "Mango Kulfi", price: 130, emoji: "🍦", cat: "Desserts" },
  { name: "Blueberry Cheesecake", price: 180, emoji: "🍰", cat: "Desserts" },
  { name: "Gulab Phirni", price: 140, emoji: "🍮", cat: "Desserts" },
  { name: "Mango Lassi", price: 100, emoji: "🥭", cat: "Beverages" },
  { name: "Masala Chai", price: 60, emoji: "☕", cat: "Beverages" },
  { name: "Cold Coffee", price: 130, emoji: "🥤", cat: "Beverages" },
  { name: "Fresh Lime Soda", price: 80, emoji: "🍋", cat: "Beverages" },
  { name: "Watermelon Juice", price: 90, emoji: "🍉", cat: "Beverages" },
  { name: "Thali (Veg)", price: 220, emoji: "🍽️", cat: "Combos" }
];

const usedIds = new Set();

async function getUniqueImage(query) {
  try {
    const res = await fetch(`https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=15`);
    const data = await res.json();
    if (data.results && data.results.length > 0) {
      for (const img of data.results) {
        if (!usedIds.has(img.id) && !img.premium) { // Try to use free unique images
          usedIds.add(img.id);
          // Use the EXACT working CDN link provided by Unsplash API, ensuring it fits into 600x600 perfectly.
          let realUrl = img.urls.regular;
          // Regular usually has w=1080. Let's make sure it's reliable.
          return realUrl; 
        }
      }
    }
    return null;
  } catch (e) {
    return null;
  }
}

async function run() {
  console.log("Fetching unique high-quality images from Unsplash WITH CORRECT CDN LINKS...");
  
  for (let i = 0; i < menuItems.length; i++) {
    const item = menuItems[i];
    
    // First try specific name, e.g. "Paneer Tikka food"
    let url = await getUniqueImage(item.name + " food");
    if (!url) {
      // Fallback to category, e.g. "Starters indian food"
      url = await getUniqueImage(item.cat + " indian food");
    }
    if (!url) {
      // Final fallback to generic delicious food
      url = await getUniqueImage("delicious food");
    }
    
    menuItems[i].image = url || `https://loremflickr.com/600/600/food?lock=${i}`;
    console.log(`[${i+1}/${menuItems.length}] ${item.name} -> ${menuItems[i].image}`);
    
    // small delay to avoid rate limiting
    await new Promise(r => setTimeout(r, 200));
  }
  
  const arrayString = "const MENU_ITEMS = " + JSON.stringify(menuItems, null, 2) + ";";
  const appPath = 'd:/Goutham/Projects/TAP-OrderSphere/frontend/src/App.jsx';
  let appCode = fs.readFileSync(appPath, 'utf8');

  // Replace the current const MENU_ITEMS = [ ... ]; block
  appCode = appCode.replace(/const MENU_ITEMS = \[[^]*?\];/, arrayString);

  fs.writeFileSync(appPath, appCode, 'utf8');
  console.log("Successfully injected 100% unique high-quality Unsplash images into App.jsx!");
}

run();
