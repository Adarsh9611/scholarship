import { useState } from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", icon: "📊", path: "/" },
  { label: "Scholarships", icon: "🏆", path: "/scholarships" },
  { label: "Applications", icon: "📄", path: "/applications" },
];

const toolItems = [
  { label: "Essay Generator", icon: "✍️", path: "/essay-generator" },
  { label: "Expense Tracker", icon: "🧾", path: "/expenses" },
  { label: "Burn Rate", icon: "📉", path: "/burn-rate" },
];

const accountItems = [
  { label: "Profile", icon: "👤", path: "/profile" },
  { label: "Settings", icon: "⚙️", path: "/settings" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside style={{
      width: collapsed ? 64 : 220,
      minHeight: "100vh",
      background: "var(--sidebar-bg)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      borderRight: "1px solid var(--border-color)",
      display: "flex",
      flexDirection: "column",
      transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      fontFamily: "'Inter', sans-serif",
      zIndex: 10,
    }}>
      {/* Logo */}
      <div style={{
        padding: "24px 16px 20px",
        borderBottom: "1px solid var(--border-color)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        {!collapsed && (
          <span style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 20, fontWeight: 700, color: "var(--sidebar-logo-text)", letterSpacing: -0.5,
            display: "flex", alignItems: "center", gap: 8,
          }}>
            <span style={{
              width: 8, height: 8, borderRadius: "50%", background: "#818CF8",
              boxShadow: "0 0 10px #818CF8", display: "inline-block",
            }} />
            Clarity
          </span>
        )}
        <button onClick={() => setCollapsed(!collapsed)} style={{
          background: "var(--notif-bell-bg)", border: "1px solid var(--border-color)", 
          borderRadius: 6, color: "var(--text-secondary)", width: 28, height: 28,
          cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.2s",
        }}>
          {collapsed ? "→" : "←"}
        </button>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "16px 10px", display: "flex", flexDirection: "column", gap: 4 }}>
        {!collapsed && <SectionLabel label="Main" />}
        {navItems.map(item => <NavItem key={item.path} item={item} collapsed={collapsed} />)}
        {!collapsed && <SectionLabel label="Tools" />}
        {toolItems.map(item => <NavItem key={item.path} item={item} collapsed={collapsed} />)}
        {!collapsed && <SectionLabel label="Account" />}
        {accountItems.map(item => <NavItem key={item.path} item={item} collapsed={collapsed} />)}
      </nav>

      {/* User */}
      {!collapsed && (
        <div style={{ padding: "16px 12px", borderTop: "1px solid var(--border-color)" }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "10px 12px", borderRadius: 8, background: "var(--input-bg)",
            border: "1px solid var(--border-color)",
          }}>
            <div style={{
              width: 30, height: 30, borderRadius: "50%",
              background: "linear-gradient(135deg,#6366F1,#A855F7)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 700, color: "#fff", flexShrink: 0,
              boxShadow: "0 0 10px rgba(99, 102, 241, 0.3)",
            }}>AK</div>
            <div style={{ overflow: "hidden" }}>
              <p style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text-bright)", margin: 0, whiteSpace: "nowrap", textOverflow: "ellipsis" }}>Arjun Kumar</p>
              <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Final Year · CS</span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

function SectionLabel({ label }) {
  return (
    <div style={{
      fontSize: 10, fontWeight: 600, letterSpacing: 1, color: "var(--text-muted)",
      padding: "14px 10px 6px", textTransform: "uppercase",
    }}>{label}</div>
  );
}

function NavItem({ item, collapsed }) {
  return (
    <NavLink to={item.path} end className="sidebar-link" style={{ justifyContent: collapsed ? "center" : "flex-start" }}>
      <span style={{ fontSize: 16, display: "inline-flex", alignItems: "center" }}>{item.icon}</span>
      {!collapsed && <span>{item.label}</span>}
    </NavLink>
  );
}
