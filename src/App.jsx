import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Scholarships from "./pages/Scholarships";
import MyApplications from "./pages/MyApplications";
import EssayGenerator from "./pages/EssayGenerator";
import ExpenseTracker from "./pages/ExpenseTracker";
import BurnRate from "./pages/BurnRate";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg-secondary)" }}>
        <Sidebar />
        <Routes>
          <Route path="/"                element={<Dashboard />} />
          <Route path="/scholarships"    element={<Scholarships />} />
          <Route path="/applications"    element={<MyApplications />} />
          <Route path="/essay-generator" element={<EssayGenerator />} />
          <Route path="/expenses"        element={<ExpenseTracker />} />
          <Route path="/burn-rate"       element={<BurnRate />} />
          <Route path="/profile"         element={<Profile />} />
          <Route path="*" element={
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12, color: "#64748B" }}>
              <div style={{ fontSize: 64 }}>🔍</div>
              <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 22, fontWeight: 700, color: "#E2E8F0" }}>Page Not Found</div>
              <a href="/" style={{ color: "#818CF8", fontSize: 14 }}>← Back to Dashboard</a>
            </div>
          } />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
