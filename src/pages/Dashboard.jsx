import Navbar from "../components/Navbar";

const stats = [
  { label: "Total Applied", value: "14", change: "+3 this month", pos: true, icon: "📄" },
  { label: "Shortlisted", value: "6", change: "2 new", pos: true, icon: "⭐" },
  { label: "Total Funding", value: "₹2.4L", change: "Potential", pos: true, icon: "💰" },
  { label: "Runway Left", value: "47d", change: "Low funds", pos: false, icon: "⚠️" },
];

const scholarships = [
  { name: "AICTE Merit Scholarship", amount: "₹50,000", deadline: "Jun 30", match: "98%", matchColor: "#34D399", bg: "rgba(79,70,229,0.12)", icon: "🏅" },
  { name: "Tata Trust Fellowship", amount: "₹1,20,000", deadline: "Jul 15", match: "84%", matchColor: "#F5C842", bg: "rgba(245,200,66,0.10)", icon: "🏢" },
  { name: "NSP Central Scheme", amount: "₹36,000", deadline: "Aug 1", match: "77%", matchColor: "#818CF8", bg: "rgba(52,211,153,0.10)", icon: "🎓" },
];

const timeline = [
  { title: "AICTE Essay — Draft 1 due", date: "Tomorrow · Jun 14", tag: "Urgent", tagColor: "#F87171", tagBg: "rgba(248,113,113,0.1)", dot: "#F87171" },
  { title: "Submit Tata Trust application", date: "Jun 18 · 5 days left", tag: "In progress", tagColor: "#F5C842", tagBg: "rgba(245,200,66,0.1)", dot: "#F5C842" },
  { title: "Upload LOR — NSP Scheme", date: "Jun 25 · 12 days left", tag: "Pending docs", tagColor: "#818CF8", tagBg: "rgba(129,140,248,0.1)", dot: "#818CF8" },
  { title: "Sitara Foundation — Result", date: "Jul 3 · Awaiting", tag: "Submitted ✓", tagColor: "#34D399", tagBg: "rgba(52,211,153,0.1)", dot: "#34D399" },
];

const expenses = [
  { label: "Rent", amount: "₹5,100", pct: 85, color: "#818CF8" },
  { label: "Food", amount: "₹3,000", pct: 50, color: "#34D399" },
  { label: "Transport", amount: "₹1,800", pct: 30, color: "#F5C842" },
  { label: "Stationery", amount: "₹1,200", pct: 20, color: "#F87171" },
  { label: "Other", amount: "₹780", pct: 12, color: "#64748B" },
];

const scoreBars = [
  { label: "Academic", pct: 90, color: "#818CF8" },
  { label: "Essays", pct: 65, color: "#F5C842" },
  { label: "Documents", pct: 80, color: "#34D399" },
];

const circumference = 2 * Math.PI * 36;
const offset = circumference * (1 - 0.78);

export default function Dashboard() {
  return (
    <div style={{ flex: 1, background: "var(--bg-primary)", minHeight: "100vh", fontFamily: "'Inter', sans-serif" }} className="animate-fade-in">
      <Navbar title="Good morning, Arjun 👋" subtitle="You have 3 deadlines this week. Stay on track." />

      <div style={{ padding: "28px 28px 40px" }} className="animate-slide-up">

        {/* Stats Row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
          {stats.map(s => (
            <div key={s.label} className="glass-card" style={{
              borderRadius: 12,
              padding: "18px 20px",
            }}>
              <div style={{ fontSize: 11.5, fontWeight: 500, color: "var(--text-muted)", letterSpacing: 0.3, marginBottom: 8, textTransform: "uppercase" }}>{s.label}</div>
              <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 26, fontWeight: 700, color: "var(--text-bright)", lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 12, marginTop: 6, color: s.pos ? "#34D399" : "#F87171", fontWeight: 500 }}>{s.icon} {s.change}</div>
            </div>
          ))}
        </div>

        {/* Mid Row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
          {/* Clarity Score */}
          <div className="glass-card" style={{ borderRadius: 12, padding: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
              Profile Clarity Score
              <span style={{ fontSize: 12, color: "#818CF8", fontWeight: 500, cursor: "pointer", transition: "color 0.2s" }}
              onMouseEnter={(e) => e.currentTarget.style.color = "#A855F7"}
              onMouseLeave={(e) => e.currentTarget.style.color = "#818CF8"}>Improve →</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <svg width="90" height="90" viewBox="0 0 90 90" style={{ filter: "drop-shadow(0 0 8px rgba(99, 102, 241, 0.4))" }}>
                <circle cx="45" cy="45" r="36" fill="none" stroke="var(--border-color)" strokeWidth="8" />
                <circle cx="45" cy="45" r="36" fill="none" stroke="url(#indigoPurpleGrad)" strokeWidth="8"
                  strokeDasharray={circumference} strokeDashoffset={offset}
                  strokeLinecap="round" transform="rotate(-90 45 45)" />
                <defs>
                  <linearGradient id="indigoPurpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#A855F7" />
                  </linearGradient>
                </defs>
                <text x="45" y="50" textAnchor="middle" fontFamily="Space Grotesk" fontSize="18" fontWeight="700" fill="var(--text-bright)">78%</text>
              </svg>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 22, fontWeight: 700, color: "var(--text-bright)" }}>Strong</div>
                <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>Matches 23 scholarships</p>
                <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
                  {scoreBars.map(b => (
                    <div key={b.label} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--text-secondary)" }}>
                      <span style={{ width: 80 }}>{b.label}</span>
                      <div style={{ flex: 1, height: 4, borderRadius: 99, background: "var(--border-color)" }}>
                        <div style={{ width: `${b.pct}%`, height: 4, borderRadius: 99, background: b.color, boxShadow: `0 0 6px ${b.color}` }} />
                      </div>
                      <span style={{ fontWeight: 600 }}>{b.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Recommended */}
          <div className="glass-card" style={{ borderRadius: 12, padding: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
              Recommended
              <span style={{ fontSize: 12, color: "#818CF8", fontWeight: 500, cursor: "pointer", transition: "color 0.2s" }}
              onMouseEnter={(e) => e.currentTarget.style.color = "#A855F7"}
              onMouseLeave={(e) => e.currentTarget.style.color = "#818CF8"}>View all →</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {scholarships.map(s => (
                <div key={s.name} style={{
                  display: "flex", alignItems: "center", gap: 12, padding: 12,
                  borderRadius: 10, background: "var(--input-bg)",
                  border: "1px solid var(--border-color)", cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--card-hover-border)"; e.currentTarget.style.transform = "translateX(4px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border-color)"; e.currentTarget.style.transform = "none"; }}
                >
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>{s.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 500, color: "var(--text-primary)" }}>{s.name}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{s.amount} · Deadline {s.deadline}</div>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: "3px 9px", borderRadius: 99, background: `${s.matchColor}15`, color: s.matchColor }}>{s.match} match</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16 }}>
          {/* Timeline */}
          <div className="glass-card" style={{ borderRadius: 12, padding: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
              Application Timeline
              <span style={{ fontSize: 12, color: "#818CF8", fontWeight: 500, cursor: "pointer", transition: "color 0.2s" }}
              onMouseEnter={(e) => e.currentTarget.style.color = "#A855F7"}
              onMouseLeave={(e) => e.currentTarget.style.color = "#818CF8"}>Full view →</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {timeline.map((t, i) => (
                <div key={t.title} style={{ display: "flex", gap: 14, paddingBottom: i < timeline.length - 1 ? 16 : 0 }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0, width: 20 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: t.dot, marginTop: 3, boxShadow: `0 0 6px ${t.dot}` }} />
                    {i < timeline.length - 1 && <div style={{ flex: 1, width: 1, background: "var(--border-color)", marginTop: 4 }} />}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)" }}>{t.title}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{t.date}</div>
                    <span style={{ display: "inline-block", fontSize: 11, padding: "2px 8px", borderRadius: 4, marginTop: 6, fontWeight: 500, background: t.tagBg, color: t.tagColor }}>{t.tag}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Expenses */}
          <div className="glass-card" style={{ borderRadius: 12, padding: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 4, display: "flex", justifyContent: "space-between" }}>
              Monthly Expenses
              <span style={{ fontSize: 12, color: "#818CF8", fontWeight: 500, cursor: "pointer", transition: "color 0.2s" }}
              onMouseEnter={(e) => e.currentTarget.style.color = "#A855F7"}
              onMouseLeave={(e) => e.currentTarget.style.color = "#818CF8"}>Track →</span>
            </div>
            <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 22, fontWeight: 700, color: "var(--text-bright)", marginBottom: 4 }}>
              ₹12,480 <span style={{ fontSize: 13, color: "var(--text-muted)", fontFamily: "Inter", fontWeight: 400 }}>/ ₹18,000</span>
            </div>
            <div style={{ fontSize: 12, color: "#F87171", marginBottom: 16, fontWeight: 500 }}>₹5,520 remaining · 17 days left</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {expenses.map(e => (
                <div key={e.label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 12.5, color: "var(--text-secondary)", width: 90 }}>{e.label}</span>
                  <div style={{ flex: 1, height: 6, borderRadius: 99, background: "var(--border-color)" }}>
                    <div style={{ width: `${e.pct}%`, height: 6, borderRadius: 99, background: e.color, boxShadow: `0 0 6px ${e.color}` }} />
                  </div>
                  <span style={{ fontSize: 12, color: "var(--text-secondary)", width: 50, textAlign: "right", fontWeight: 500 }}>{e.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
