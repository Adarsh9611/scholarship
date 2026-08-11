import { useState } from "react";
import Navbar from "../components/Navbar";

const initialProfile = {
  name: "Arjun Kumar",
  email: "arjun.kumar@example.com",
  phone: "+91 98765 43210",
  college: "Dr. Babasaheb Ambedkar Technological University",
  course: "B.Tech Computer Science",
  year: "Final Year (4th)",
  cgpa: "8.9",
  dob: "2002-04-15",
  city: "Nashik",
  state: "Maharashtra",
  income: "Below ₹2.5 LPA",
  category: "OBC",
  skills: ["Python", "React", "Machine Learning", "Node.js", "MongoDB"],
  achievements: [
    "1st Place – National Coding Olympiad 2024",
    "Published paper on crop disease detection using CV",
    "Led college coding club with 200+ members",
  ],
};

const scoreBars = [
  { label: "Academic Info", pct: 100, color: "#34D399" },
  { label: "Personal Details", pct: 90, color: "#818CF8" },
  { label: "Essays", pct: 65, color: "#F5C842" },
  { label: "Documents", pct: 80, color: "#4F46E5" },
  { label: "Achievements", pct: 70, color: "#F87171" },
];

export default function Profile() {
  const [profile, setProfile] = useState(initialProfile);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile);
  const [newSkill, setNewSkill] = useState("");

  const handleSave = () => { setProfile(draft); setEditing(false); };
  const handleCancel = () => { setDraft(profile); setEditing(false); };

  const addSkill = () => {
    if (newSkill.trim()) {
      setDraft({ ...draft, skills: [...draft.skills, newSkill.trim()] });
      setNewSkill("");
    }
  };
  const removeSkill = (s) => setDraft({ ...draft, skills: draft.skills.filter(x => x !== s) });

  const overallScore = Math.round(scoreBars.reduce((s, b) => s + b.pct, 0) / scoreBars.length);
  const circumference = 2 * Math.PI * 40;
  const offset = circumference * (1 - overallScore / 100);

  return (
    <div style={{ flex: 1, background: "var(--bg-secondary)", minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>
      <Navbar title="My Profile" subtitle="Manage your academic and personal information" />

      <div style={{ padding: "24px 28px 40px", display: "grid", gridTemplateColumns: "300px 1fr", gap: 20, alignItems: "start" }}>

        {/* Left: Score + avatar */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          <div style={{ background: "var(--bg-card)", borderRadius: 12, border: "1px solid var(--border-color)", padding: 24, textAlign: "center" }}>
            <div style={{
              width: 80, height: 80, borderRadius: "50%",
              background: "linear-gradient(135deg,#4F46E5,#818CF8)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 28, fontWeight: 700, color: "#fff",
              margin: "0 auto 12px",
            }}>AK</div>
            <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, fontWeight: 700, color: "var(--text-bright)" }}>{profile.name}</div>
            <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>{profile.course}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{profile.college.split(" ").slice(0, 3).join(" ")}...</div>

            <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
              <svg width="100" height="100" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="var(--border-color)" strokeWidth="8" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="#4F46E5" strokeWidth="8"
                  strokeDasharray={circumference} strokeDashoffset={offset}
                  strokeLinecap="round" transform="rotate(-90 50 50)" />
                <text x="50" y="54" textAnchor="middle" fontFamily="Space Grotesk" fontSize="20" fontWeight="700" fill="var(--text-bright)">{overallScore}%</text>
              </svg>
            </div>
            <div style={{ fontSize: 13, color: "#818CF8", fontWeight: 600 }}>Clarity Score</div>
          </div>

          {/* Score breakdown */}
          <div style={{ background: "var(--bg-card)", borderRadius: 12, border: "1px solid var(--border-color)", padding: 20 }}>
            <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 600, color: "var(--text-primary)", marginBottom: 14 }}>Profile Completeness</div>
            {scoreBars.map(b => (
              <div key={b.label} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--text-secondary)", marginBottom: 5 }}>
                  <span>{b.label}</span><span style={{ color: b.color }}>{b.pct}%</span>
                </div>
                <div style={{ height: 4, borderRadius: 99, background: "var(--border-color)" }}>
                  <div style={{ height: 4, borderRadius: 99, background: b.color, width: `${b.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Details */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          <div style={{ background: "var(--bg-card)", borderRadius: 12, border: "1px solid var(--border-color)", padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
              <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>Academic Information</div>
              {!editing
                ? <button onClick={() => setEditing(true)} style={{ padding: "6px 14px", borderRadius: 7, background: "rgba(79,70,229,0.12)", border: "1px solid rgba(79,70,229,0.3)", color: "#818CF8", fontSize: 12, cursor: "pointer" }}>Edit Profile</button>
                : <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={handleSave} style={{ padding: "6px 14px", borderRadius: 7, background: "#4F46E5", border: "none", color: "#fff", fontSize: 12, cursor: "pointer", fontWeight: 600 }}>Save</button>
                    <button onClick={handleCancel} style={{ padding: "6px 14px", borderRadius: 7, background: "var(--notif-bell-bg)", border: "1px solid var(--border-color)", color: "var(--text-secondary)", fontSize: 12, cursor: "pointer" }}>Cancel</button>
                  </div>
              }
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[
                { label: "Full Name", key: "name" },
                { label: "Email", key: "email" },
                { label: "Phone", key: "phone" },
                { label: "Date of Birth", key: "dob", type: "date" },
                { label: "College", key: "college" },
                { label: "Course", key: "course" },
                { label: "Year", key: "year" },
                { label: "CGPA", key: "cgpa" },
                { label: "City", key: "city" },
                { label: "State", key: "state" },
                { label: "Family Income", key: "income" },
                { label: "Category", key: "category" },
              ].map(f => (
                <div key={f.key}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 5, textTransform: "uppercase", letterSpacing: 0.4 }}>{f.label}</div>
                  {editing
                    ? <input className="text-input" value={draft[f.key]} onChange={e => setDraft({ ...draft, [f.key]: e.target.value })} type={f.type || "text"} style={{
                        width: "100%", padding: "8px 10px", borderRadius: 7, boxSizing: "border-box",
                        background: "var(--input-bg)", border: "1px solid var(--border-color)",
                        color: "var(--text-primary)", fontSize: 13, outline: "none",
                      }} />
                    : <div style={{ fontSize: 13.5, color: "var(--text-primary)", fontWeight: 500 }}>{profile[f.key]}</div>
                  }
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div style={{ background: "var(--bg-card)", borderRadius: 12, border: "1px solid var(--border-color)", padding: 20 }}>
            <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 14 }}>Skills & Expertise</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: editing ? 12 : 0 }}>
              {(editing ? draft : profile).skills.map(s => (
                <span key={s} style={{
                  padding: "5px 12px", borderRadius: 99, fontSize: 12.5, fontWeight: 500,
                  background: "rgba(79,70,229,0.15)", color: "#818CF8", border: "1px solid rgba(79,70,229,0.25)",
                  display: "flex", alignItems: "center", gap: 6,
                }}>
                  {s}
                  {editing && <span onClick={() => removeSkill(s)} style={{ cursor: "pointer", opacity: 0.6 }}>✕</span>}
                </span>
              ))}
            </div>
            {editing && (
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <input className="text-input" value={newSkill} onChange={e => setNewSkill(e.target.value)} onKeyDown={e => e.key === "Enter" && addSkill()} placeholder="Add a skill..." style={{
                  flex: 1, padding: "7px 10px", borderRadius: 7, background: "var(--input-bg)",
                  border: "1px solid var(--border-color)", color: "var(--text-primary)", fontSize: 13, outline: "none",
                }} />
                <button onClick={addSkill} style={{ padding: "7px 14px", borderRadius: 7, background: "#4F46E5", border: "none", color: "#fff", fontSize: 13, cursor: "pointer" }}>Add</button>
              </div>
            )}
          </div>

          {/* Achievements */}
          <div style={{ background: "var(--bg-card)", borderRadius: 12, border: "1px solid var(--border-color)", padding: 20 }}>
            <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 14 }}>Achievements & Extras</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {profile.achievements.map((a, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <span style={{ fontSize: 16, marginTop: 1 }}>🏅</span>
                  <span style={{ fontSize: 13.5, color: "var(--text-secondary)", lineHeight: 1.5 }}>{a}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
