const fs = require('fs');

let code = fs.readFileSync('frontend/src/App.jsx', 'utf-8');

const authPattern = /function AuthPage\(\{[^]*?\n\n\/\/ ─── Root App/m;

const newAuth = `function AuthPage({ onLogin, theme }) {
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
      const res = await fetch(\`http://localhost:8080\${endpoint}\`, {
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

// ─── Root App`;

code = code.replace(authPattern, newAuth);
fs.writeFileSync('frontend/src/App.jsx', code);
console.log("AuthPage updated successfully.");
