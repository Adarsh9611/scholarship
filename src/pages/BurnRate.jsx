import { useState } from "react";
import Navbar from "../components/Navbar";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const historicalData = [
  { month: "Mar", spent: 14200, income: 18000 },
  { month: "Apr", spent: 15800, income: 18000 },
  { month: "May", spent: 13500, income: 18000 },
  { month: "Jun", spent: 12480, income: 18000 },
];

const projectedData = [
  { month: "Jul", spent: 13200 },
  { month: "Aug", spent: 13800 },
  { month: "Sep", spent: 14200 },
];

const tips = [
  { icon: "🍱", text: "Cook at home 3x/week — saves ~₹900/month on food expenses." },
  { icon: "🚶", text: "Walk for trips under 1km — saves ~₹300/month on transport." },
  { icon: "📚", text: "Use college library instead of buying books — saves ~₹500/semester." },
  { icon: "💡", text: "Apply for 2 more scholarships this month to extend runway by 30 days." },
];

export default function BurnRate() {
  const [budget, setBudget] = useState(18000);
  const [savings, setSavings] = useState(5000);

  const currentSpend = 12480;
  const burnRate = currentSpend; // per month
  const daysLeft = Math.floor((savings / burnRate) * 30);
  const dangerLevel = daysLeft < 30 ? "red" : daysLeft < 60 ? "yellow" : "green";
  const dangerColor = { red: "#F87171", yellow: "#F5C842", green: "#34D399" }[dangerLevel];

  const maxVal = 20000;

  return (
    <div style={{ flex: 1, background: "var(--bg-primary)", minHeight: "100vh", fontFamily: "'Inter', sans-serif" }} className="animate-fade-in">
      <Navbar title="Burn Rate Calculator" subtitle="Forecast how long your funds will last and optimize spending" />

      <div style={{ padding: "24px 28px 40px" }} className="animate-slide-up">

        {/* KPI cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
          {[
            { label: "Monthly Burn Rate", value: `₹${burnRate.toLocaleString("en-IN")}`, sub: "Current month", color: "#818CF8" },
            { label: "Current Savings", value: `₹${savings.toLocaleString("en-IN")}`, sub: "Available balance", color: "#34D399" },
            { label: "Runway Left", value: `${daysLeft} days`, sub: "Without new income", color: dangerColor },
            { label: "Budget Utilization", value: `${((currentSpend / budget) * 100).toFixed(0)}%`, sub: "of monthly budget", color: "#F5C842" },
          ].map(k => (
            <div key={k.label} className="glass-card" style={{ borderRadius: 12, padding: "18px 20px" }}>
              <div style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>{k.label}</div>
              <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 24, fontWeight: 700, color: k.color, textShadow: `0 0 8px ${k.color}40` }}>{k.value}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{k.sub}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 20, marginBottom: 20 }}>

          {/* Spend vs Income Bar Chart */}
          <div className="glass-card" style={{ borderRadius: 12, padding: 20 }}>
            <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 4 }}>Spend vs Income</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 20 }}>Historical + AI Forecast (shaded)</div>

            <div style={{ display: "flex", alignItems: "flex-end", gap: 16, height: 160, paddingBottom: 8, borderBottom: "1px solid var(--border-color)" }}>
              {historicalData.map(d => (
                <div key={d.month} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, flex: 1 }}>
                  <div style={{ display: "flex", gap: 4, alignItems: "flex-end", height: 130 }}>
                    <div style={{ width: 18, background: "linear-gradient(to top, #6366F1, #818CF8)", borderRadius: "4px 4px 0 0", height: `${(d.income / maxVal) * 130}px`, boxShadow: "0 0 6px rgba(99,102,241,0.3)" }} />
                    <div style={{ width: 18, background: "linear-gradient(to top, #EF4444, #F87171)", borderRadius: "4px 4px 0 0", height: `${(d.spent / maxVal) * 130}px`, boxShadow: "0 0 6px rgba(239,68,68,0.3)" }} />
                  </div>
                  <span style={{ fontSize: 11, color: "var(--text-secondary)" }}>{d.month}</span>
                </div>
              ))}
              {projectedData.map(d => (
                <div key={d.month} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, flex: 1 }}>
                  <div style={{ display: "flex", gap: 4, alignItems: "flex-end", height: 130 }}>
                    <div style={{ width: 18, background: "rgba(99, 102, 241, 0.15)", borderRadius: "4px 4px 0 0", height: `${(18000 / maxVal) * 130}px`, border: "1px dashed rgba(99, 102, 241, 0.4)" }} />
                    <div style={{ width: 18, background: "rgba(239, 68, 68, 0.15)", borderRadius: "4px 4px 0 0", height: `${(d.spent / maxVal) * 130}px`, border: "1px dashed rgba(239, 68, 68, 0.4)" }} />
                  </div>
                  <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{d.month}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
              {[{ color: "#6366F1", label: "Income" }, { color: "#EF4444", label: "Spend" }].map(l => (
                <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--text-secondary)" }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: l.color }} />
                  {l.label}
                </div>
              ))}
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginLeft: 4 }}>· Dashed = AI Forecast</div>
            </div>
          </div>

          {/* Runway Simulator */}
          <div className="glass-card" style={{ borderRadius: 12, padding: 20 }}>
            <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 16 }}>Runway Simulator</div>

            <div style={{ marginBottom: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--text-secondary)", marginBottom: 8 }}>
                <span>Monthly Budget</span>
                <span style={{ color: "var(--text-bright)", fontWeight: 600 }}>₹{budget.toLocaleString("en-IN")}</span>
              </div>
              <input type="range" min={5000} max={30000} step={500} value={budget}
                onChange={e => setBudget(Number(e.target.value))}
                style={{ width: "100%", accentColor: "#6366F1", cursor: "pointer" }} />
            </div>

            <div style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--text-secondary)", marginBottom: 8 }}>
                <span>Current Savings</span>
                <span style={{ color: "var(--text-bright)", fontWeight: 600 }}>₹{savings.toLocaleString("en-IN")}</span>
              </div>
              <input type="range" min={0} max={50000} step={500} value={savings}
                onChange={e => setSavings(Number(e.target.value))}
                style={{ width: "100%", accentColor: "#34D399", cursor: "pointer" }} />
            </div>

            <div style={{ background: `${dangerColor}10`, border: `1px solid ${dangerColor}30`, borderRadius: 10, padding: "16px", textAlign: "center", transition: "all 0.3s" }}>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4, textTransform: "uppercase" }}>Estimated Runway</div>
              <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 32, fontWeight: 700, color: dangerColor, textShadow: `0 0 10px ${dangerColor}40` }}>{daysLeft} days</div>
              <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 4, fontWeight: 500 }}>
                {dangerLevel === "red" ? "⚠️ Critical — apply for scholarships NOW" : dangerLevel === "yellow" ? "⚡ Moderate — consider reducing expenses" : "✅ You're in good shape"}
              </div>
            </div>
          </div>
        </div>

        {/* Saving Tips */}
        <div className="glass-card" style={{ borderRadius: 12, padding: 20 }}>
          <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 16 }}>💡 AI Saving Tips</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12 }}>
            {tips.map((t, i) => (
              <div key={i} style={{
                display: "flex", gap: 12, alignItems: "flex-start", padding: "12px 14px",
                borderRadius: 9, background: "var(--input-bg)", border: "1px solid var(--border-color)",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "var(--card-hover-border)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border-color)"}
              >
                <span style={{ fontSize: 22, flexShrink: 0 }}>{t.icon}</span>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>{t.text}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
