const fs = require('fs');

let code = fs.readFileSync('frontend/src/App.jsx', 'utf-8');

// 1. Sidebar Replacement
const sidebarPattern = /function Sidebar\(\{[^]*?\n\n\/\/ ─── Status Badge Component/m;

const newSidebar = `function Sidebar({ page, setPage, theme, backendActive, loggedInUser, onLogout }) {
  const isNeobrutalist = theme.name.includes("Neo-Brutalist");
  const userRole = loggedInUser?.role?.toLowerCase() || "customer";
  
  const filteredNAV = NAV.filter(n => {
    if (userRole === "customer") {
      return n.id === "orders" || n.id === "tracking";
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
          <div className="float" style={{
            width: 42, 
            height: 42, 
            borderRadius: "100px", 
            background: theme.accent,
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center", 
            fontSize: 22,
            border: "none",
            boxShadow: "none"
          }}>☕</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18, color: theme.text, letterSpacing: "-.5px" }}>OrderSphere</div>
            <div style={{ fontSize: 9, color: theme.textMuted, letterSpacing: "1px", fontWeight: 700 }}>ORCHESTRATION</div>
          </div>
        </div>
      </div>

      <hr className="section-divider" />

      {/* Connection Telemetry Section */}
      <div style={{ marginBottom: 20, padding: 10, background: backendActive ? \`\${theme.green}15\` : \`\${theme.yellow}15\`, borderRadius: 8, border: \`1px solid \${backendActive ? theme.green : theme.yellow}40\` }}>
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
              className={\`nav-item\${isActive ? " active" : ""}\`} 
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

// ─── Status Badge Component`;

code = code.replace(sidebarPattern, newSidebar);

// 2. PlaceOrder Replacement
const placeOrderPattern = /function PlaceOrder\(\{[^]*?\n\n\/\/ ─── Live Tracking Page/m;

const newPlaceOrder = `function PlaceOrder({ onPlaceOrder, isPlacing, theme, loggedInUser }) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const categories = ["All", "Beverages", "Bakery", "Breakfast", "Mains", "Desserts"];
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
    const names = cart.map(c => \`\${c.item.name} x\${c.qty}\`).join(", ");
    onPlaceOrder({ customer: loggedInUser?.name || "Customer", item: { name: names, image: cart[0].item.image }, qty: 1, amount: cartTotal });
    setCart([]);
    setIsCartOpen(false);
  };

  return (
    <div className="slide-in" style={{ position: "relative" }}>
      {/* Top Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, gap: 16 }}>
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
              border: \`2px solid \${activeCategory === c ? theme.accent : "transparent"}\`,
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
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: theme.accentGlow, border: \`2px solid \${theme.accent}40\`, borderRadius: 100, padding: "4px 6px" }}>
                    <button onClick={() => removeFromCart(item)} style={{ width: 32, height: 32, borderRadius: "50%", border: "none", background: theme.cardBg || "#fff", color: theme.accent, fontSize: 18, fontWeight: 800, cursor: "pointer" }}>−</button>
                    <span style={{ fontSize: 14, fontWeight: 800, color: theme.text }}>{inCart.qty}</span>
                    <button onClick={() => addToCart(item)} style={{ width: 32, height: 32, borderRadius: "50%", border: "none", background: theme.accent, color: "#fff", fontSize: 18, fontWeight: 800, cursor: "pointer" }}>+</button>
                  </div>
                ) : (
                  <button onClick={() => addToCart(item)} className="glow-btn" style={{ width: "100%", borderRadius: 100, padding: "10px", fontSize: 13, background: "rgba(255,255,255,0.05)", border: \`2px solid \${theme.accent}40\`, color: theme.accent, boxShadow: "none" }}>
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
    </div>
  );
}

// ─── Live Tracking Page`;

code = code.replace(placeOrderPattern, newPlaceOrder);

// 3. Auth Component and Root App Replacement
const appPattern = /export default function App\(\) \{[^]*$/m;

const newApp = `// ─── Authentication Page ──────────────────────────────────────────────────────
function AuthPage({ onLogin, theme }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const endpoint = isRegister ? "/api/auth/register" : "/api/auth/login";
    try {
      const res = await fetch(\`http://localhost:8080\${endpoint}\`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, name: isRegister ? name : undefined })
      });
      const data = await res.json();
      if (res.ok) {
        addToast(data.message || "Success!", "success");
        onLogin({ username: data.username, name: data.name, role: data.role.toLowerCase() });
      } else {
        addToast(data.message || "Authentication failed", "error");
      }
    } catch (err) {
      addToast("Server connection error. Ensure backend is running.", "error");
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: theme.bg, padding: 20 }}>
      <ToastContainer theme={theme} />
      <div className="glass-card slide-in" style={{ width: "100%", maxWidth: 400, border: theme.border, padding: "40px 32px" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div className="float" style={{ width: 64, height: 64, borderRadius: "50%", background: theme.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, margin: "0 auto 16px" }}>☕</div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: theme.text }}>Welcome to OrderSphere</h1>
          <p style={{ fontSize: 13, color: theme.textMuted, marginTop: 4 }}>Please {isRegister ? "create an account" : "log in"} to continue</p>
        </div>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {isRegister && (
            <div>
              <label>Full Name</label>
              <input required placeholder="E.g. John Doe" value={name} onChange={e => setName(e.target.value)} />
            </div>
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
              { ts: o.placedAt || new Date().toISOString(), msg: \`[OrderService] Order #\${o.id} - Status: \${o.status}\`, type: "info" }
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
          addToast(\`OrderSphere Process Instance #\${newOrder.id} successfully queued via ActiveMQ!\`, "success");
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
      addToast(\`Local Simulated Order #\${id} initiated\`, "success");
      setPage(userRole === "customer" ? "tracking" : "workflow");
      simulateOrder(id, updateOrder);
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
        minHeight: "100vh",
        backgroundImage: \`linear-gradient(rgba(242, 240, 235, 0.91), rgba(242, 240, 235, 0.96)), url(\${SECTION_BACKGROUNDS[page] || SECTION_BACKGROUNDS.dashboard})\`,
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
`;

code = code.replace(appPattern, newApp);

fs.writeFileSync('frontend/src/App.jsx', code);
console.log("Successfully replaced Sidebar, PlaceOrder, AuthPage, and App in App.jsx!");
