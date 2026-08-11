import { useState } from "react";
import Navbar from "../components/Navbar";

const templates = [
  { id: 1, label: "Why I Deserve This Scholarship", icon: "🎯" },
  { id: 2, label: "My Academic Journey", icon: "📚" },
  { id: 3, label: "Career Goals & Aspirations", icon: "🚀" },
  { id: 4, label: "Financial Need Statement", icon: "💼" },
  { id: 5, label: "Community Contribution", icon: "🤝" },
  { id: 6, label: "Overcoming Challenges", icon: "💪" },
];

const tones = ["Formal", "Conversational", "Inspiring", "Academic"];
const lengths = ["Short (200 words)", "Medium (400 words)", "Long (600 words)"];

const sampleEssay = `Growing up in a modest household in Nashik, education was always the beacon my family looked up to. My journey through computer science has not just been an academic pursuit — it has been a mission to bridge the digital divide in my community.

Throughout my undergraduate years, I have maintained a consistent CGPA of 8.9, while simultaneously leading the college's coding club and mentoring over 40 first-year students. These experiences have shaped me into someone who believes that knowledge is most powerful when shared.

The AICTE Merit Scholarship would allow me to pursue advanced research in artificial intelligence — a field I believe holds the key to solving real-world problems in agriculture, healthcare, and education for rural India. With this support, I aim to complete my final year project on crop disease detection using computer vision, potentially impacting thousands of farmers across Maharashtra.

I am not just seeking financial assistance — I am seeking the opportunity to prove that talent and determination, when supported, can create lasting change. This scholarship would be an investment not just in my future, but in the future of the communities I am committed to serving.`;

export default function EssayGenerator() {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [tone, setTone] = useState("Formal");
  const [length, setLength] = useState("Medium (400 words)");
  const [scholarship, setScholarship] = useState("");
  const [keywords, setKeywords] = useState("");
  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [essay, setEssay] = useState("");
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    if (!selectedTemplate) return;
    setLoading(true);
    setGenerated(false);
    setTimeout(() => {
      setEssay(sampleEssay);
      setLoading(false);
      setGenerated(true);
    }, 2000);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(essay);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ flex: 1, background: "var(--bg-primary)", minHeight: "100vh", fontFamily: "'Inter', sans-serif" }} className="animate-fade-in">
      <Navbar title="Essay Generator" subtitle="AI-powered scholarship essay drafts tailored to your profile" />

      <div style={{ padding: "24px 28px 40px", display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 20, alignItems: "start" }} className="animate-slide-up">

        {/* Left: Controls */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* Template picker */}
          <div className="glass-card" style={{ borderRadius: 12, padding: 20 }}>
            <Label>Choose a Template</Label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 12 }}>
              {templates.map(t => (
                <button key={t.id} onClick={() => setSelectedTemplate(t.id)} style={{
                  display: "flex", alignItems: "center", gap: 8,
                  padding: "10px 12px", borderRadius: 8, cursor: "pointer",
                  background: selectedTemplate === t.id ? "rgba(99, 102, 241, 0.15)" : "var(--input-bg)",
                  border: `1px solid ${selectedTemplate === t.id ? "rgba(99, 102, 241, 0.4)" : "var(--border-color)"}`,
                  color: selectedTemplate === t.id ? "#818CF8" : "var(--text-secondary)",
                  fontSize: 12.5, fontWeight: 600, textAlign: "left",
                  transition: "all 0.2s",
                }}>
                  <span style={{ fontSize: 18 }}>{t.icon}</span>
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scholarship name */}
          <div className="glass-card" style={{ borderRadius: 12, padding: 20 }}>
            <Label>Scholarship Name (optional)</Label>
            <input
              value={scholarship}
              onChange={e => setScholarship(e.target.value)}
              placeholder="e.g. AICTE Merit Scholarship"
              className="text-input"
              style={{
                width: "100%", marginTop: 10, padding: "10px 12px",
                background: "var(--input-bg)", border: "1px solid var(--border-color)",
                borderRadius: 8, color: "var(--text-primary)", fontSize: 13, outline: "none",
                boxSizing: "border-box", transition: "all 0.2s",
              }}
            />
          </div>

          {/* Keywords */}
          <div className="glass-card" style={{ borderRadius: 12, padding: 20 }}>
            <Label>Key Highlights / Keywords</Label>
            <textarea
              value={keywords}
              onChange={e => setKeywords(e.target.value)}
              placeholder="e.g. CGPA 8.9, coding club president, AI research, rural impact..."
              rows={3}
              className="text-input"
              style={{
                width: "100%", marginTop: 10, padding: "10px 12px",
                background: "var(--input-bg)", border: "1px solid var(--border-color)",
                borderRadius: 8, color: "var(--text-primary)", fontSize: 13, outline: "none",
                resize: "vertical", fontFamily: "Inter", boxSizing: "border-box",
                transition: "all 0.2s",
              }}
            />
            <style>{`
              .text-input:focus {
                border-color: rgba(99, 102, 241, 0.4) !important;
                background: var(--input-bg) !important;
                box-shadow: 0 0 8px rgba(99, 102, 241, 0.15) !important;
              }
            `}</style>
          </div>

          {/* Tone + Length */}
          <div className="glass-card" style={{ borderRadius: 12, padding: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <Label>Tone</Label>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 10 }}>
                {tones.map(t => (
                  <button key={t} onClick={() => setTone(t)} style={{
                    padding: "7px 12px", borderRadius: 6, cursor: "pointer", textAlign: "left",
                    background: tone === t ? "rgba(99, 102, 241, 0.15)" : "transparent",
                    border: `1px solid ${tone === t ? "rgba(99, 102, 241, 0.3)" : "var(--border-color)"}`,
                    color: tone === t ? "#818CF8" : "var(--text-muted)", fontSize: 13,
                    transition: "all 0.2s",
                  }}>{t}</button>
                ))}
              </div>
            </div>
            <div>
              <Label>Length</Label>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 10 }}>
                {lengths.map(l => (
                  <button key={l} onClick={() => setLength(l)} style={{
                    padding: "7px 12px", borderRadius: 6, cursor: "pointer", textAlign: "left",
                    background: length === l ? "rgba(99, 102, 241, 0.15)" : "transparent",
                    border: `1px solid ${length === l ? "rgba(99, 102, 241, 0.3)" : "var(--border-color)"}`,
                    color: length === l ? "#818CF8" : "var(--text-muted)", fontSize: 13,
                    transition: "all 0.2s",
                  }}>{l}</button>
                ))}
              </div>
            </div>
          </div>

          <button onClick={handleGenerate} disabled={!selectedTemplate || loading} style={{
            padding: "13px 0", borderRadius: 10,
            background: selectedTemplate ? "linear-gradient(135deg, #6366F1, #A855F7)" : "var(--border-color)",
            border: "none", color: selectedTemplate ? "#fff" : "var(--text-muted)",
            fontSize: 14, fontWeight: 600, cursor: selectedTemplate ? "pointer" : "not-allowed",
            letterSpacing: 0.3,
            transition: "all 0.2s",
            boxShadow: selectedTemplate ? "0 4px 15px rgba(99, 102, 241, 0.3)" : "none",
          }}
          onMouseEnter={(e) => { if (selectedTemplate) e.currentTarget.style.boxShadow = "0 6px 20px rgba(99, 102, 241, 0.4)"; }}
          onMouseLeave={(e) => { if (selectedTemplate) e.currentTarget.style.boxShadow = "0 4px 15px rgba(99, 102, 241, 0.3)"; }}
          >
            {loading ? "✨ Generating..." : "✨ Generate Essay"}
          </button>
        </div>

        {/* Right: Output */}
        <div className="glass-card" style={{ borderRadius: 12, padding: 20, minHeight: 400 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>Generated Essay</span>
            {generated && (
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={handleCopy} style={{
                  padding: "6px 14px", borderRadius: 6, fontSize: 12, cursor: "pointer",
                  background: copied ? "rgba(52,211,153,0.15)" : "var(--notif-bell-bg)",
                  border: "1px solid var(--border-color)",
                  color: copied ? "#34D399" : "var(--text-secondary)",
                  transition: "all 0.2s",
                }}>{copied ? "✓ Copied!" : "Copy"}</button>
                <button style={{
                  padding: "6px 14px", borderRadius: 6, fontSize: 12, cursor: "pointer",
                  background: "rgba(99, 102, 241, 0.12)", border: "1px solid rgba(99, 102, 241, 0.25)", color: "#818CF8",
                  transition: "all 0.2s",
                }}>Download</button>
              </div>
            )}
          </div>

          {loading && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 300, gap: 16 }}>
              <div style={{ width: 40, height: 40, border: "3px solid rgba(99,102,241,0.2)", borderTop: "3px solid #818CF8", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
              <p style={{ color: "var(--text-muted)", fontSize: 13 }}>Crafting your essay with AI...</p>
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
          )}

          {!loading && !generated && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 300, gap: 12, color: "var(--text-muted)" }}>
              <span style={{ fontSize: 48 }}>✍️</span>
              <p style={{ fontSize: 14 }}>Select a template and click Generate</p>
            </div>
          )}

          {!loading && generated && (
            <div style={{ fontSize: 14, color: "var(--text-primary)", lineHeight: 1.8, whiteSpace: "pre-wrap", animation: "fadeIn 0.5s ease-out" }}>{essay}</div>
          )}
        </div>

      </div>
    </div>
  );
}

function Label({ children }) {
  return <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", letterSpacing: 0.3, textTransform: "uppercase" }}>{children}</div>;
}
