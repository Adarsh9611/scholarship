import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Initialize theme
const savedTheme = localStorage.getItem("theme") || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);

// Google Fonts
const link = document.createElement("link");
link.rel = "stylesheet";
link.href = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap";
document.head.appendChild(link);

// Global reset and animations
const style = document.createElement("style");
style.textContent = `
  :root {
    --bg-primary: #080C14;
    --bg-secondary: #0F1B2D;
    --bg-card: #132038;
    --border-color: rgba(255, 255, 255, 0.05);
    --text-primary: #E2E8F0;
    --text-secondary: #94A3B8;
    --text-muted: #64748B;
    --text-bright: #F1F5F9;
    --text-heading: #FFFFFF;
    --glass-bg: rgba(19, 32, 56, 0.5);
    --sidebar-bg: rgba(6, 11, 20, 0.65);
    --navbar-bg: rgba(8, 12, 20, 0.3);
    --card-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);
    --card-hover-bg: rgba(255, 255, 255, 0.02);
    --card-hover-border: rgba(99, 102, 241, 0.25);
    --card-hover-shadow: 0 12px 40px 0 rgba(99, 102, 241, 0.15);
    --sidebar-logo-text: #FFFFFF;
    --input-bg: rgba(255, 255, 255, 0.02);
    --input-border: rgba(255, 255, 255, 0.05);
    --active-sidebar-bg: linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(168, 85, 247, 0.25));
    --active-sidebar-border: rgba(99, 102, 241, 0.4);
    --scrollbar-thumb: rgba(99, 102, 241, 0.3);
    --scrollbar-track: rgba(8, 12, 20, 0.5);
    --notif-bell-bg: rgba(255, 255, 255, 0.03);
    --modal-backdrop: rgba(6, 11, 20, 0.6);
  }

  [data-theme='light'] {
    --bg-primary: #F8FAFC;
    --bg-secondary: #F1F5F9;
    --bg-card: #FFFFFF;
    --border-color: rgba(15, 23, 42, 0.08);
    --text-primary: #1E293B;
    --text-secondary: #475569;
    --text-muted: #64748B;
    --text-bright: #0F172A;
    --text-heading: #0F172A;
    --glass-bg: rgba(255, 255, 255, 0.75);
    --sidebar-bg: rgba(241, 245, 249, 0.85);
    --navbar-bg: rgba(248, 250, 252, 0.6);
    --card-shadow: 0 8px 30px rgba(0, 0, 0, 0.04);
    --card-hover-bg: rgba(99, 102, 241, 0.02);
    --card-hover-border: rgba(99, 102, 241, 0.3);
    --card-hover-shadow: 0 12px 30px rgba(99, 102, 241, 0.15);
    --sidebar-logo-text: #0F172A;
    --input-bg: rgba(0, 0, 0, 0.03);
    --input-border: rgba(0, 0, 0, 0.08);
    --active-sidebar-bg: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.15));
    --active-sidebar-border: rgba(99, 102, 241, 0.25);
    --scrollbar-thumb: rgba(99, 102, 241, 0.2);
    --scrollbar-track: rgba(241, 245, 249, 0.5);
    --notif-bell-bg: rgba(0, 0, 0, 0.03);
    --modal-backdrop: rgba(15, 23, 42, 0.4);
  }

  *, *::before, *::after { 
    box-sizing: border-box; 
    margin: 0; 
    padding: 0; 
    transition: background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  body { 
    background: var(--bg-primary); 
    color: var(--text-primary); 
    font-family: 'Inter', sans-serif;
    overflow-x: hidden;
  }
  ::-webkit-scrollbar { 
    width: 6px; 
    height: 6px;
  }
  ::-webkit-scrollbar-track { 
    background: var(--scrollbar-track); 
  }
  ::-webkit-scrollbar-thumb { 
    background: var(--scrollbar-thumb); 
    border-radius: 99px; 
  }
  ::-webkit-scrollbar-thumb:hover { 
    background: rgba(168, 85, 247, 0.5); 
  }
  input[type=range] { 
    cursor: pointer; 
  }
  a { 
    color: inherit; 
    text-decoration: none;
  }
  
  /* Animations */
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes slideUp {
    from { 
      opacity: 0; 
      transform: translateY(20px); 
    }
    to { 
      opacity: 1; 
      transform: translateY(0); 
    }
  }
  @keyframes pulseGlow {
    0% { box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.4); }
    70% { box-shadow: 0 0 0 8px rgba(99, 102, 241, 0); }
    100% { box-shadow: 0 0 0 0 rgba(99, 102, 241, 0); }
  }
  @keyframes borderGlow {
    0% { border-color: rgba(99, 102, 241, 0.2); }
    50% { border-color: rgba(168, 85, 247, 0.5); }
    100% { border-color: rgba(99, 102, 241, 0.2); }
  }
  
  .animate-fade-in {
    animation: fadeIn 0.4s ease-out forwards;
  }
  .animate-slide-up {
    animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }
  .glass-card {
    background: var(--glass-bg) !important;
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--border-color) !important;
    box-shadow: var(--card-shadow) !important;
  }
  .glass-card:hover {
    transform: translateY(-4px) !important;
    border-color: var(--card-hover-border) !important;
    box-shadow: var(--card-hover-shadow) !important;
  }
  
  /* Sidebar Link styling */
  .sidebar-link {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    border-radius: 8px;
    font-size: 13.5px;
    font-weight: 500;
    color: var(--text-secondary);
    text-decoration: none;
    transition: all 0.2s ease-in-out;
    border: 1px solid transparent;
  }
  .sidebar-link:hover {
    color: var(--text-bright);
    background: var(--card-hover-bg);
    transform: translateX(4px);
  }
  .sidebar-link.active {
    color: var(--text-heading) !important;
    background: var(--active-sidebar-bg) !important;
    border-color: var(--active-sidebar-border) !important;
    box-shadow: 0 4px 20px rgba(99, 102, 241, 0.15) !important;
  }

  .text-input {
    background: var(--input-bg) !important;
    border: 1px solid var(--border-color) !important;
    color: var(--text-primary) !important;
  }
  .text-input::placeholder {
    color: var(--text-muted) !important;
  }
  .text-input:focus {
    border-color: rgba(99, 102, 241, 0.4) !important;
    background: var(--input-bg) !important;
    box-shadow: 0 0 8px rgba(99, 102, 241, 0.15) !important;
    outline: none !important;
  }
`;
document.head.appendChild(style);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
