import { useState } from "react";
import Navbar from "../components/Navbar";

const applications = [
  { id: 1, name: "AICTE Merit Scholarship", org: "AICTE", amount: "₹50,000", applied: "Jun 1, 2025", deadline: "Jun 30, 2025", status: "Under Review", progress: 70 },
  { id: 2, name: "Tata Trust Fellowship", org: "Tata Trust", amount: "₹1,20,000", applied: "May 28, 2025", deadline: "Jul 15, 2025", status: "Shortlisted", progress: 85 },
  { id: 3, name: "Sitara Foundation Grant", org: "Sitara Foundation", amount: "₹75,000", applied: "May 20, 2025", deadline: "Aug 20, 2025", status: "Submitted", progress: 100 },
  { id: 4, name: "NSP Central Scheme", org: "Govt of India", amount: "₹36,000", applied: "Jun 5, 2025", deadline: "Aug 1, 2025", status: "Draft", progress: 40 },
  { id: 5, name: "HDFC Badhte Kadam", org: "HDFC Bank", amount: "₹45,000", applied: "Jun 8, 2025", deadline: "Sep 5, 2025", status: "Rejected", progress: 100 },
];

const statusConfig = {
  "Draft":        { color: "#94A3B8", bg: "rgba(148,163,184,0.1)" },
  "Submitted":    { color: "#818CF8", bg: "rgba(129,140,248,0.1)" },
  "Under Review": { color: "#F5C842", bg: "rgba(245,200,66,0.1)" },
  "Shortlisted":  { color: "#34D399", bg: "rgba(52,211,153,0.1)" },
  "Rejected":     { color: "#F87171", bg: "rgba(248,113,113,0.1)" },
};

const tabs = ["All", "Draft", "Submitted", "Under Review", "Shortlisted", "Rejected"];

export default function MyApplications() {
  const [activeTab, setActiveTab] = useState("All");

  const filtered = activeTab === "All"
    ? applications
    : applications.filter(a => a.status === activeTab);

  const counts = tabs.reduce((acc, t) => {
    acc[t] = t === "All" ? applications.length : applications.filter(a => a.status === t).length;
    return acc;
  }, {});

  return (
    <div style={{ flex: 1, background: "var(--bg-secondary)", minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>
      <Navbar title="My Applications" subtitle="Track the status of every scholarship you've applied to" />

      <div style={{ padding: "24px 28px 40px" }}>

        {/* Summary cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 12, marginBottom: 24 }}>
          {["Submitted", "Under Review", "Shortlisted", "Draft", "Rejected"].map(s => {
            const cfg = statusConfig[s];
            return (
              <div key={s} style={{ background: "var(--bg-card)", borderRadius: 10, border: "1px solid var(--border-color)", padding: "14px 16px" }}>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>{s}</div>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 24, fontWeight: 700, color: cfg.color }}>{counts[s] || 0}</div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, marginBottom: 20, borderBottom: "1px solid var(--border-color)", paddingBottom: 0 }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)} style={{
              padding: "9px 16px", borderRadius: "8px 8px 0 0",
              background: activeTab === t ? "var(--bg-card)" : "transparent",
              border: "1px solid",
              borderColor: activeTab === t ? "var(--border-color)" : "transparent",
              borderBottom: activeTab === t ? "1px solid var(--bg-card)" : "1px solid transparent",
              color: activeTab === t ? "#818CF8" : "var(--text-muted)",
              fontSize: 13, fontWeight: 500, cursor: "pointer",
            }}>
              {t} {counts[t] > 0 && <span style={{ fontSize: 11, opacity: 0.7 }}>({counts[t]})</span>}
            </button>
          ))}
        </div>

        {/* Table */}
        <div style={{ background: "var(--bg-card)", borderRadius: 12, border: "1px solid var(--border-color)", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                {["Scholarship", "Organization", "Amount", "Applied", "Deadline", "Progress", "Status", ""].map(h => (
                  <th key={h} style={{ padding: "13px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((a, i) => {
                const cfg = statusConfig[a.status];
                return (
                  <tr key={a.id} style={{ borderBottom: i < filtered.length - 1 ? "1px solid var(--border-color)" : "none" }}>
                    <td style={{ padding: "14px 16px", fontWeight: 500, color: "var(--text-primary)" }}>{a.name}</td>
                    <td style={{ padding: "14px 16px", color: "var(--text-muted)" }}>{a.org}</td>
                    <td style={{ padding: "14px 16px", color: "#34D399", fontWeight: 600, fontFamily: "'Space Grotesk',sans-serif" }}>{a.amount}</td>
                    <td style={{ padding: "14px 16px", color: "var(--text-muted)" }}>{a.applied}</td>
                    <td style={{ padding: "14px 16px", color: "var(--text-muted)" }}>{a.deadline}</td>
                    <td style={{ padding: "14px 16px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ flex: 1, height: 4, borderRadius: 99, background: "var(--border-color)", minWidth: 60 }}>
                          <div style={{ width: `${a.progress}%`, height: 4, borderRadius: 99, background: cfg.color }} />
                        </div>
                        <span style={{ fontSize: 11, color: "var(--text-muted)", width: 28 }}>{a.progress}%</span>
                      </div>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 99, background: cfg.bg, color: cfg.color }}>{a.status}</span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <button style={{ background: "var(--notif-bell-bg)", border: "1px solid var(--border-color)", borderRadius: 6, padding: "5px 10px", color: "var(--text-secondary)", fontSize: 12, cursor: "pointer" }}>View</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
