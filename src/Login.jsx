import { useEffect } from "react";

export default function Login({ onLogin }) {
  useEffect(() => {
    if (window.netlifyIdentity) {
      window.netlifyIdentity.on("login", (user) => {
        onLogin(user);
        window.netlifyIdentity.close();
      });
    }
  }, [onLogin]);

  const openLogin = () => {
    if (window.netlifyIdentity) {
      window.netlifyIdentity.open("login");
    }
  };

  return (
    <div style={{
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      background: "#0a0c0f",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes pulse-ring { 0%{transform:scale(0.9);opacity:0.6} 100%{transform:scale(1.4);opacity:0} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .login-btn {
          background: #1877f2;
          color: white;
          border: none;
          cursor: pointer;
          padding: 14px 40px;
          border-radius: 10px;
          font-family: inherit;
          font-weight: 700;
          font-size: 15px;
          transition: all 0.2s;
          letter-spacing: -0.2px;
          position: relative;
        }
        .login-btn:hover { background: #1565d8; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(24,119,242,0.35); }
        .grid-dot { position: absolute; width: 1px; height: 1px; background: #1e2631; border-radius: 50%; }
      `}</style>

      {/* Background grid */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, #1e2631 1px, transparent 1px)", backgroundSize: "40px 40px", opacity: 0.4 }} />

      {/* Glow */}
      <div style={{ position: "absolute", width: 500, height: 500, background: "radial-gradient(circle, rgba(24,119,242,0.08) 0%, transparent 70%)", borderRadius: "50%", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} />

      <div style={{ position: "relative", textAlign: "center", animation: "fadeUp 0.6s ease both" }}>
        {/* Logo */}
        <div style={{ marginBottom: 32, animation: "float 4s ease-in-out infinite" }}>
          <div style={{ position: "relative", display: "inline-block" }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: 20, background: "#1877f2", animation: "pulse-ring 2s ease-out infinite" }} />
            <div style={{ width: 72, height: 72, background: "linear-gradient(135deg, #1877f2, #0a5bbf)", borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, position: "relative" }}>
              📣
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 8 }}>
          <span style={{ fontSize: 11, fontFamily: "Space Mono", color: "#1877f2", letterSpacing: 3, textTransform: "uppercase" }}>Marketing Agency</span>
        </div>
        <h1 style={{ fontSize: 38, fontWeight: 800, color: "#e8eaed", letterSpacing: "-1.5px", marginBottom: 12, lineHeight: 1.1 }}>
          Social<span style={{ color: "#1877f2" }}>Command</span>
        </h1>
        <p style={{ color: "#4a5568", fontSize: 14, marginBottom: 40, maxWidth: 320, margin: "0 auto 40px", lineHeight: 1.6 }}>
          AI-powered dashboard for managing your 70 Facebook pages, posts & ad campaigns
        </p>

        <button className="login-btn" onClick={openLogin}>
          Sign in to your account →
        </button>

        <div style={{ marginTop: 20, fontSize: 11, color: "#2a3548" }}>
          Contact your admin to get access
        </div>

        {/* Feature pills */}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 48, flexWrap: "wrap" }}>
          {["✏️ AI Post Generator", "🎯 Ad Campaigns", "📅 Bulk Scheduler", "🤖 AI Agent Chat"].map(f => (
            <div key={f} style={{ background: "#111318", border: "1px solid #1e2128", borderRadius: 20, padding: "6px 14px", fontSize: 11, color: "#4a5568" }}>{f}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
