import { useState } from "react";
import Navbar from "../components/Navbar";

const initialExpenses = [
  { id: 1, category: "Rent", description: "Monthly Room Rent", amount: 5100, date: "Jun 1, 2025", icon: "🏠" },
  { id: 2, category: "Food", description: "Grocery & Mess", amount: 3000, date: "Jun 3, 2025", icon: "🍽️" },
  { id: 3, category: "Transport", description: "Bus & Auto Fare", amount: 1800, date: "Jun 5, 2025", icon: "🚌" },
  { id: 4, category: "Stationery", description: "Notebooks & Pens", amount: 1200, date: "Jun 7, 2025", icon: "📓" },
  { id: 5, category: "Other", description: "Mobile Recharge", amount: 399, date: "Jun 9, 2025", icon: "📱" },
  { id: 6, category: "Other", description: "Coffee & Snacks", amount: 381, date: "Jun 11, 2025", icon: "☕" },
];

const categories = ["Rent", "Food", "Transport", "Stationery", "Other"];
const categoryColors = {
  Rent: "#818CF8", Food: "#34D399", Transport: "#F5C842", Stationery: "#F87171", Other: "#64748B",
};
const categoryIcons = {
  Rent: "🏠", Food: "🍽️", Transport: "🚌", Stationery: "📓", Other: "📦",
};

const BUDGET = 18000;

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState(initialExpenses);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ category: "Food", description: "", amount: "" });
  const [filterCat, setFilterCat] = useState("All");

  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const remaining = BUDGET - total;
  const pct = Math.min((total / BUDGET) * 100, 100);

  const byCategory = categories.map(c => ({
    name: c,
    total: expenses.filter(e => e.category === c).reduce((s, e) => s + e.amount, 0),
    color: categoryColors[c],
    icon: categoryIcons[c],
  }));

  const filtered = filterCat === "All" ? expenses : expenses.filter(e => e.category === filterCat);

  const addExpense = () => {
    if (!form.description || !form.amount) return;
    const newExp = {
      id: Date.now(),
      category: form.category,
      description: form.description,
      amount: parseFloat(form.amount),
      date: new Date().toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" }),
      icon: categoryIcons[form.category],
    };
    setExpenses([newExp, ...expenses]);
    setForm({ category: "Food", description: "", amount: "" });
    setShowForm(false);
  };

  const deleteExpense = (id) => setExpenses(expenses.filter(e => e.id !== id));

  return (
    <div style={{ flex: 1, background: "var(--bg-secondary)", minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>
      <Navbar title="Expense Tracker" subtitle="Monitor your monthly spending and stay within budget" />

      <div style={{ padding: "24px 28px 40px" }}>

        {/* Budget overview */}
        <div style={{ background: "var(--bg-card)", borderRadius: 12, border: "1px solid var(--border-color)", padding: 24, marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>June 2025 Budget</div>
              <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, fontWeight: 700, color: "var(--text-bright)" }}>
                ₹{total.toLocaleString("en-IN")}
                <span style={{ fontSize: 15, color: "var(--text-muted)", fontWeight: 400 }}> / ₹{BUDGET.toLocaleString("en-IN")}</span>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 4 }}>Remaining</div>
              <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 22, fontWeight: 700, color: remaining < 3000 ? "#F87171" : "#34D399" }}>
                ₹{remaining.toLocaleString("en-IN")}
              </div>
            </div>
          </div>
          <div style={{ height: 8, borderRadius: 99, background: "var(--border-color)" }}>
            <div style={{
              height: 8, borderRadius: 99, width: `${pct}%`,
              background: pct > 85 ? "#F87171" : pct > 65 ? "#F5C842" : "#4F46E5",
              transition: "width 0.5s",
            }} />
          </div>
          <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 8 }}>{pct.toFixed(0)}% of budget used · 17 days remaining</div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 20 }}>

          {/* Category breakdown */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "var(--bg-card)", borderRadius: 12, border: "1px solid var(--border-color)", padding: 20 }}>
              <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 16 }}>By Category</div>
              {byCategory.map(c => (
                <div key={c.name} style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
                    <span style={{ color: "var(--text-secondary)" }}>{c.icon} {c.name}</span>
                    <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>₹{c.total.toLocaleString("en-IN")}</span>
                  </div>
                  <div style={{ height: 5, borderRadius: 99, background: "var(--border-color)" }}>
                    <div style={{ height: 5, borderRadius: 99, background: c.color, width: `${(c.total / BUDGET) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Add Expense */}
            <button onClick={() => setShowForm(!showForm)} style={{
              padding: "12px", borderRadius: 10,
              background: "linear-gradient(135deg,#4F46E5,#6D28D9)",
              border: "none", color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer",
            }}>+ Add Expense</button>

            {showForm && (
              <div style={{ background: "var(--bg-card)", borderRadius: 12, border: "1px solid var(--border-color)", padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
                <select className="text-input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={{
                  padding: "9px 12px", borderRadius: 8, background: "var(--input-bg)",
                  border: "1px solid var(--border-color)", color: "var(--text-primary)", fontSize: 13, outline: "none",
                }}>
                  {categories.map(c => <option key={c} value={c} style={{ background: "var(--bg-card)", color: "var(--text-primary)" }}>{c}</option>)}
                </select>
                <input placeholder="Description" className="text-input" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} style={{
                  padding: "9px 12px", borderRadius: 8, background: "var(--input-bg)",
                  border: "1px solid var(--border-color)", color: "var(--text-primary)", fontSize: 13, outline: "none",
                }} />
                <input placeholder="Amount (₹)" type="number" className="text-input" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} style={{
                  padding: "9px 12px", borderRadius: 8, background: "var(--input-bg)",
                  border: "1px solid var(--border-color)", color: "var(--text-primary)", fontSize: 13, outline: "none",
                }} />
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={addExpense} style={{ flex: 1, padding: "9px", borderRadius: 8, background: "#4F46E5", border: "none", color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Add</button>
                  <button onClick={() => setShowForm(false)} style={{ flex: 1, padding: "9px", borderRadius: 8, background: "var(--notif-bell-bg)", border: "1px solid var(--border-color)", color: "var(--text-secondary)", fontSize: 13, cursor: "pointer" }}>Cancel</button>
                </div>
              </div>
            )}
          </div>

          {/* Transactions */}
          <div style={{ background: "var(--bg-card)", borderRadius: 12, border: "1px solid var(--border-color)", padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>Transactions</div>
              <div style={{ display: "flex", gap: 6 }}>
                {["All", ...categories].map(c => (
                  <button key={c} onClick={() => setFilterCat(c)} style={{
                    padding: "4px 10px", borderRadius: 6, fontSize: 11, cursor: "pointer",
                    background: filterCat === c ? "rgba(79,70,229,0.2)" : "transparent",
                    border: `1px solid ${filterCat === c ? "rgba(79,70,229,0.4)" : "var(--border-color)"}`,
                    color: filterCat === c ? "#818CF8" : "var(--text-muted)",
                  }}>{c}</button>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {filtered.map(e => (
                <div key={e.id} style={{
                  display: "flex", alignItems: "center", gap: 12, padding: "12px",
                  borderRadius: 9, background: "var(--input-bg)",
                  border: "1px solid var(--border-color)",
                }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 8, flexShrink: 0,
                    background: `${categoryColors[e.category]}18`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
                  }}>{e.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 500, color: "var(--text-primary)" }}>{e.description}</div>
                    <div style={{ fontSize: 11.5, color: "var(--text-muted)", marginTop: 2 }}>{e.category} · {e.date}</div>
                  </div>
                  <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 15, fontWeight: 600, color: "#F87171" }}>-₹{e.amount.toLocaleString("en-IN")}</div>
                  <button onClick={() => deleteExpense(e.id)} style={{ background: "none", border: "none", color: "#4F5B7A", cursor: "pointer", fontSize: 16, padding: "0 4px" }}>✕</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
