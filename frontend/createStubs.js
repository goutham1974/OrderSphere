const fs = require('fs');
const path = require('path');

const src = 'd:/Goutham/Projects/TAP-OrderSphere/frontend/src';
const dirs = ['theme', 'api', 'hooks', 'components', 'pages'];
dirs.forEach(d => fs.mkdirSync(path.join(src, d), { recursive: true }));

const files = {
  'theme/theme.js': `export const THEME_STYLES = { starbucks: { green: '#00704A', text: '#333', textMuted: '#666', border: '1px solid #eee', cardRadius: '8px' } };\nexport const injectCSS = () => {};`,
  'api/apiClient.js': `export const checkBackendHealth = async () => true;`,
  'hooks/useAuth.js': `import { useState } from 'react';\nexport const useAuth = () => { const [authUser, setAuthUser] = useState(null); const [userRole, setUserRole] = useState('customer'); return { authUser, userRole, login: (role, user) => { setAuthUser(user); setUserRole(role); }, register: () => {}, logout: () => setAuthUser(null) }; };`,
  'hooks/useOrders.js': `import { useState } from 'react';\nexport const useOrders = () => { const [orders, setOrders] = useState([]); return { orders, isPlacing: false, handlePlaceOrder: () => {}, handleClearOrders: () => {} }; };`,
  'components/Toast.jsx': `import React from 'react';\nexport const ToastContainer = () => <div/>;\nexport const addToast = () => {};`,
  'components/Sidebar.jsx': `import React from 'react';\nexport const Sidebar = () => <div/>;`,
  'pages/LoginScreen.jsx': `import React from 'react';\nexport const LoginScreen = ({ onLogin }) => <div style={{padding:50}}><button onClick={() => onLogin('admin', {name: 'Admin'})}>Login Admin</button></div>;`,
  'pages/Dashboard.jsx': `import React from 'react';\nexport const Dashboard = () => <div>Dashboard Stub</div>;`,
  'pages/PlaceOrder.jsx': `import React from 'react';\nexport const PlaceOrder = () => <div>Place Order Stub</div>;`,
  'pages/LiveTracking.jsx': `import React from 'react';\nexport const LiveTracking = () => <div>Live Tracking Stub</div>;`,
  'pages/CustomerHistory.jsx': `import React from 'react';\nexport const CustomerHistory = () => <div>Customer History Stub</div>;`,
  'pages/WorkflowPage.jsx': `import React from 'react';\nexport const WorkflowPage = () => <div>Workflow Stub</div>;`,
  'pages/Analytics.jsx': `import React from 'react';\nexport const Analytics = () => <div>Analytics Stub</div>;`,
  'pages/AuditLogs.jsx': `import React from 'react';\nexport const AuditLogs = () => <div>Audit Logs Stub</div>;`,
  'pages/SystemHealth.jsx': `import React from 'react';\nexport const SystemHealth = () => <div>System Health Stub</div>;`,
  'pages/Admin.jsx': `import React from 'react';\nexport const Admin = () => <div>Admin Stub</div>;`
};

for (let [filePath, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(src, filePath), content);
}
console.log('Stubs created');
