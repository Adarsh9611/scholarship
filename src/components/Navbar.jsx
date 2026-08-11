import { useState, useEffect } from "react";

export default function Navbar({ title, subtitle }) {
  const [showNotifs, setShowNotifs] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
  };

  const notifications = [
    { id: 1, text: "AICTE essay deadline tomorrow", time: "2h ago", color: "#F87171" },
    { id: 2, text: "Tata Trust shortlisted you", time: "5h ago", color: "#34D399" },
    { id: 3, text: "New scholarship match found", time: "1d ago", color: "#818CF8" },
  ];

  return (
    <header style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "24px 28px 16px",
      fontFamily: "'Inter', sans-serif",
      position: "relative",
      borderBottom: "1px solid var(--border-color)",
      background: "var(--navbar-bg)",
      backdropFilter: "blur(8px)",
      WebkitBackdropFilter: "blur(8px)",
    }}>
      <div className="animate-fade-in">
        <h1 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: 24, fontWeight: 700, margin: 0,
          background: "linear-gradient(135deg, var(--text-heading) 60%, #A855F7)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>{title}</h1>
        {subtitle && (
          <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4, fontWeight: 400 }}>{subtitle}</p>
        )}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 16, position: "relative" }}>
        {/* Search */}
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "var(--input-bg)",
          border: "1px solid var(--border-color)",
          borderRadius: 8, padding: "8px 14px",
          boxShadow: "inset 0 2px 4px rgba(0,0,0,0.1)",
          transition: "all 0.3s",
        }} className="search-container">
          <span style={{ fontSize: 14, filter: theme === "dark" ? "grayscale(100%) brightness(1.5)" : "none" }}>🔍</span>
          <input placeholder="Search scholarships..." style={{
            background: "none", border: "none", outline: "none",
            color: "var(--text-primary)", fontSize: 13, width: 180,
          }} />
          <style>{`
            .search-container:focus-within {
              border-color: rgba(99, 102, 241, 0.4) !important;
              box-shadow: 0 0 12px rgba(99, 102, 241, 0.15) !important;
              background: var(--input-bg) !important;
            }
          `}</style>
        </div>

        {/* Theme toggle */}
        <button onClick={toggleTheme} style={{
          width: 38, height: 38, borderRadius: 8,
          background: "var(--notif-bell-bg)",
          border: "1px solid var(--border-color)",
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer", fontSize: 17, color: "var(--text-secondary)",
          transition: "all 0.2s",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(99, 102, 241, 0.3)"; e.currentTarget.style.color = "var(--text-primary)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border-color)"; e.currentTarget.style.color = "var(--text-secondary)"; }}
        title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        {/* Notification bell */}
        <div style={{ position: "relative" }}>
          <button onClick={() => setShowNotifs(!showNotifs)} style={{
            width: 38, height: 38, borderRadius: 8,
            background: "var(--notif-bell-bg)",
            border: "1px solid var(--border-color)",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", fontSize: 17, color: "var(--text-secondary)",
            transition: "all 0.2s",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(99, 102, 241, 0.3)"; e.currentTarget.style.color = "var(--text-bright)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border-color)"; e.currentTarget.style.color = "var(--text-secondary)"; }}
          >
            🔔
            <span style={{
              position: "absolute", top: 8, right: 8,
              width: 8, height: 8, borderRadius: "50%",
              background: "#F5C842",
              boxShadow: "0 0 6px #F5C842",
            }} />
          </button>

          {showNotifs && (
            <div style={{
              position: "absolute", top: 46, right: 0,
              width: 300, background: "var(--glass-bg)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid var(--border-color)",
              borderRadius: 12, zIndex: 100,
              overflow: "hidden",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)",
              animation: "slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards",
            }}>
              <div style={{
                padding: "14px 18px", borderBottom: "1px solid var(--border-color)",
                fontSize: 13, fontWeight: 600, color: "var(--text-bright)",
              }}>Notifications</div>
              {notifications.map(n => (
                <div key={n.id} style={{
                  padding: "12px 18px", borderBottom: "1px solid var(--border-color)",
                  display: "flex", gap: 12, alignItems: "flex-start",
                  transition: "background 0.2s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "var(--card-hover-bg)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                >
                  <span style={{
                    width: 8, height: 8, borderRadius: "50%",
                    background: n.color, marginTop: 6, flexShrink: 0,
                    boxShadow: `0 0 8px ${n.color}`,
                  }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, color: "var(--text-primary)", margin: 0, lineHeight: 1.4 }}>{n.text}</p>
                    <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 3 }}>{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
