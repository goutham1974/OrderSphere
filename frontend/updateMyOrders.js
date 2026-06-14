const fs = require('fs');

let code = fs.readFileSync('frontend/src/App.jsx', 'utf-8');

const myOrdersComponent = `// ─── My Orders Page (Past 24 Hours) ──────────────────────────────────────────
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
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Live Tracking Page
`;

const navSearch = "const NAV = [";
const navEnd = "];";
let navIndex = code.indexOf(navSearch);
if (navIndex !== -1) {
    let navEndIndex = code.indexOf(navEnd, navIndex);
    let navStr = code.substring(navIndex, navEndIndex + navEnd.length);
    if (!navStr.includes("myorders")) {
        navStr = navStr.replace('{ id: "tracking"', '{ id: "myorders", icon: "Logs", label: "My Orders" },\\n  { id: "tracking"');
        code = code.substring(0, navIndex) + navStr + code.substring(navEndIndex + navEnd.length);
    }
}

code = code.replace('return n.id === "orders" || n.id === "tracking";', 'return n.id === "orders" || n.id === "tracking" || n.id === "myorders";');

if (!code.includes("function MyOrders")) {
    const trackStart = "// ─── Live Tracking Page";
    code = code.replace(trackStart, myOrdersComponent);
}

if (!code.includes("myorders: <MyOrders")) {
    code = code.replace('orders: <PlaceOrder', 'myorders: <MyOrders orders={orders} theme={theme} loggedInUser={loggedInUser} />,\\n    orders: <PlaceOrder');
}

fs.writeFileSync('frontend/src/App.jsx', code);
console.log("Successfully added MyOrders functionality (Cleaned script).");
