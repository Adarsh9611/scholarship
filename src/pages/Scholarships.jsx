import { useState } from "react";
import Navbar from "../components/Navbar";

const allScholarships = [
  { id: 1, name: "AICTE Merit Scholarship", org: "AICTE", amount: 50000, deadline: "Jun 30, 2025", match: 98, category: "Merit", status: "Open", tags: ["Engineering", "Merit"], desc: "For meritorious students in technical institutions approved by AICTE." },
  { id: 2, name: "Tata Trust Fellowship", org: "Tata Trust", amount: 120000, deadline: "Jul 15, 2025", match: 84, category: "Fellowship", status: "Open", tags: ["STEM", "Leadership"], desc: "Supporting future leaders in science, technology, and social innovation." },
  { id: 3, name: "NSP Central Scheme", org: "Govt of India", amount: 36000, deadline: "Aug 1, 2025", match: 77, category: "Government", status: "Open", tags: ["Any stream", "Need-based"], desc: "National Scholarship Portal central sector scheme for college students." },
  { id: 4, name: "Sitara Foundation Grant", org: "Sitara Foundation", amount: 75000, deadline: "Aug 20, 2025", match: 71, category: "NGO", status: "Open", tags: ["Women", "CS"], desc: "Empowering women in computing and digital sciences." },
  { id: 5, name: "HDFC Badhte Kadam", org: "HDFC Bank", amount: 45000, deadline: "Sep 5, 2025", match: 65, category: "Corporate", status: "Open", tags: ["Need-based", "Any stream"], desc: "Supporting deserving students from low-income families across India." },
  { id: 6, name: "Infosys Foundation Award", org: "Infosys Foundation", amount: 60000, deadline: "Sep 15, 2025", match: 60, category: "Corporate", status: "Coming Soon", tags: ["Engineering", "Innovation"], desc: "Recognizing innovative thinkers in engineering and technology." },
];

const categories = ["All", "Merit", "Fellowship", "Government", "NGO", "Corporate"];

export default function Scholarships() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = allScholarships.filter(s => {
    const matchCat = activeCategory === "All" || s.category === activeCategory;
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.org.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div style={{ flex: 1, background: "var(--bg-primary)", minHeight: "100vh", fontFamily: "'Inter', sans-serif" }} className="animate-fade-in">
      <Navbar title="Scholarships" subtitle="Browse and apply to scholarships matched for you" />

      <div style={{ padding: "24px 28px 40px" }} className="animate-slide-up">

        {/* Search + Filters */}
        <div style={{ display: "flex", gap: 12, marginBottom: 24, alignItems: "center", flexWrap: "wrap" }}>
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="🔍  Search scholarships..."
            className="text-input"
            style={{
              flex: 1, minWidth: 200, padding: "10px 14px",
              background: "var(--input-bg)", border: "1px solid var(--border-color)",
              borderRadius: 8, color: "var(--text-primary)", fontSize: 14, outline: "none",
              transition: "all 0.2s",
            }}
          />
          {categories.map(c => (
            <button key={c} onClick={() => setActiveCategory(c)} style={{
              padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600,
              border: "1px solid",
              borderColor: activeCategory === c ? "rgba(99, 102, 241, 0.4)" : "var(--border-color)",
              background: activeCategory === c ? "linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(168, 85, 247, 0.15))" : "var(--card-hover-bg)",
              color: activeCategory === c ? "#818CF8" : "var(--text-muted)",
              cursor: "pointer",
              transition: "all 0.2s",
              boxShadow: activeCategory === c ? "0 0 10px rgba(99, 102, 241, 0.15)" : "none",
            }}
            onMouseEnter={e => { if (activeCategory !== c) e.currentTarget.style.color = "var(--text-bright)"; }}
            onMouseLeave={e => { if (activeCategory !== c) e.currentTarget.style.color = "var(--text-muted)"; }}
            >{c}</button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
          {filtered.map(s => (
            <ScholarshipCard key={s.id} s={s} onSelect={() => setSelected(s)} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 0", color: "var(--text-muted)" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
            <p style={{ fontSize: 15 }}>No scholarships found. Try a different filter.</p>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div onClick={() => setSelected(null)} style={{
          position: "fixed", inset: 0, background: "var(--modal-backdrop)",
          backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200,
          animation: "fadeIn 0.3s ease-out",
        }}>
          <div onClick={e => e.stopPropagation()} className="glass-card" style={{
            borderRadius: 16, padding: 28,
            width: 440,
            animation: "slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 99, background: "rgba(99, 102, 241, 0.15)", color: "#818CF8", fontWeight: 600, border: "1px solid rgba(99, 102, 241, 0.25)" }}>{selected.category}</span>
              <button onClick={() => setSelected(null)} style={{ background: "var(--notif-bell-bg)", border: "1px solid var(--border-color)", borderRadius: 6, color: "var(--text-muted)", cursor: "pointer", width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>✕</button>
            </div>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 20, fontWeight: 700, color: "var(--text-bright)", margin: "0 0 4px" }}>{selected.name}</h2>
            <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 16 }}>{selected.org}</p>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 20 }}>{selected.desc}</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
              {[
                { label: "Award Amount", value: `₹${selected.amount.toLocaleString("en-IN")}` },
                { label: "Deadline", value: selected.deadline },
                { label: "Match Score", value: `${selected.match}%` },
                { label: "Status", value: selected.status },
              ].map(item => (
                <div key={item.label} style={{ background: "var(--input-bg)", border: "1px solid var(--border-color)", borderRadius: 8, padding: "10px 14px" }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>{item.label}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>{item.value}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button style={{
                flex: 1, padding: "11px 0", borderRadius: 8,
                background: "linear-gradient(135deg,#6366F1,#A855F7)", border: "none", color: "#fff",
                fontSize: 14, fontWeight: 600, cursor: "pointer",
                boxShadow: "0 4px 12px rgba(99,102,241,0.25)",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 18px rgba(99,102,241,0.35)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "0 4px 12px rgba(99,102,241,0.25)"}
              >Apply Now</button>
              <button style={{
                padding: "11px 16px", borderRadius: 8,
                background: "var(--notif-bell-bg)", border: "1px solid var(--border-color)",
                color: "var(--text-secondary)", fontSize: 14, cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.color = "var(--text-bright)"}
              onMouseLeave={e => e.currentTarget.style.color = "var(--text-secondary)"}
              >Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ScholarshipCard({ s, onSelect }) {
  const matchColor = s.match >= 90 ? "#34D399" : s.match >= 75 ? "#F5C842" : "#818CF8";
  return (
    <div onClick={onSelect} className="glass-card" style={{
      borderRadius: 12,
      padding: 20, cursor: "pointer",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
        <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 99, background: "rgba(99, 102, 241, 0.15)", color: "#818CF8", fontWeight: 600, border: "1px solid rgba(99, 102, 241, 0.25)" }}>{s.category}</span>
        <span style={{ fontSize: 12, fontWeight: 700, color: matchColor, textShadow: `0 0 6px ${matchColor}40` }}>{s.match}% match</span>
      </div>
      <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 15, fontWeight: 600, color: "var(--text-bright)", margin: "0 0 4px" }}>{s.name}</h3>
      <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 14 }}>{s.org}</p>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 18, fontWeight: 700, fontFamily: "'Space Grotesk',sans-serif", color: "var(--text-bright)" }}>₹{(s.amount / 1000).toFixed(0)}K</span>
        <span style={{ fontSize: 12, color: "var(--text-muted)" }}>📅 {s.deadline}</span>
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 12, flexWrap: "wrap" }}>
        {s.tags.map(t => (
          <span key={t} style={{ fontSize: 11, padding: "3px 8px", borderRadius: 4, background: "var(--notif-bell-bg)", border: "1px solid var(--border-color)", color: "var(--text-secondary)" }}>{t}</span>
        ))}
      </div>
    </div>
  );
}
