import { useState, useEffect, useRef, useCallback } from "react";
import Login from "./Login.jsx";

const PAGES_DATA = Array.from({ length: 70 }, (_, i) => ({
  id: i + 1,
  name: [
    "TechVibe Store","FreshBites Café","Urban Fitness","GlowSkin Beauty",
    "HomeNest Decor","AutoZone Pro","PetPals Shop","TravelBliss Co",
    "EduSpark Academy","GreenLeaf Organic","StyleHub Fashion","MindfulWellness",
    "CraftBrew Co","LegalEase Firm","RealtyPro Group","DentalCare Plus",
    "FoodieExpress","SportZone Elite","TechRepair Hub","BabyGlow Boutique",
    "LuxeWatch Store","VeggieWorld Market","CodeCamp Pro","SpaRelax Center",
    "MotoRide Shop","CloudBiz Solutions","ArtStudio Lab","KidsLearn Hub",
    "FinanceWise Co","YogaFlow Studio","GourmetKitchen","BuildRight Homes",
    "NatureCure Herbal","SnapPhoto Studio","EcoWear Clothing","StarDine Restaurant",
    "AutoGlass Pro","CleanSweep Services","MusicMania Store","ReadMore Books",
    "JewelCraft Design","PlantParent Shop","SecureGuard Systems","ThriftTrove Store",
    "BeachWave Resort","BioHealth Clinic","FurEver Pets","VoltPower Electric",
    "DesignCo Agency","FreshFlower Bloom","GameZone Arena","LegalHelp Pro",
    "SmartHome Tech","AquaFit Pool","WoodCraft Studio","SkyLine Realty",
    "PureFoods Deli","RunnersPeak Shoes","GlassArt Gallery","ZenMind App",
    "IronGym Fitness","LocalBuzz News","BrewCraft Beer","ClothingVault",
    "PhotoMoments Studio","GreenCity Park","TechTalk Community","BrandBoost Agency",
    "SweetTreats Bakery","HomeFix Services"
  ][i],
  followers: Math.floor(Math.random() * 50000) + 1000,
  category: ["E-commerce","Food & Dining","Health & Fitness","Beauty","Technology","Real Estate","Education","Travel"][Math.floor(Math.random() * 8)],
  status: Math.random() > 0.15 ? "active" : "paused",
  lastPost: `${Math.floor(Math.random() * 6) + 1}h ago`,
  engagement: (Math.random() * 8 + 1).toFixed(1) + "%",
  pendingPosts: Math.floor(Math.random() * 5),
}));

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
  * { box-sizing: border-box; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: #111; }
  ::-webkit-scrollbar-thumb { background: #1877f2; border-radius: 2px; }
  .nav-btn { background: none; border: none; cursor: pointer; padding: 10px 18px; border-radius: 8px; font-family: inherit; font-size: 13px; font-weight: 500; transition: all 0.2s; display: flex; align-items: center; gap: 8px; }
  .nav-btn:hover { background: rgba(24,119,242,0.12); }
  .nav-btn.active { background: rgba(24,119,242,0.2); color: #4a9eff; border: 1px solid rgba(24,119,242,0.3); }
  .card { background: #111318; border: 1px solid #1e2128; border-radius: 12px; padding: 20px; }
  .btn-primary { background: #1877f2; color: white; border: none; cursor: pointer; padding: 10px 20px; border-radius: 8px; font-family: inherit; font-weight: 600; font-size: 13px; transition: all 0.2s; }
  .btn-primary:hover { background: #1565d8; transform: translateY(-1px); }
  .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
  .btn-ghost { background: #1a1f28; color: #9aa0ab; border: 1px solid #252b35; cursor: pointer; padding: 8px 14px; border-radius: 7px; font-family: inherit; font-size: 12px; transition: all 0.2s; }
  .btn-ghost:hover { background: #21283a; color: #e8eaed; border-color: #1877f2; }
  .btn-ghost.sel { background: #0d2044; color: #4a9eff; border-color: #1877f2; }
  .btn-danger { background: #1a0a0a; color: #f87171; border: 1px solid #3a1515; cursor: pointer; padding: 8px 14px; border-radius: 7px; font-family: inherit; font-size: 12px; transition: all 0.2s; }
  .btn-danger:hover { background: #2a1010; border-color: #ef4444; }
  .input { background: #13171f; border: 1px solid #252b35; color: #e8eaed; padding: 10px 14px; border-radius: 8px; font-family: inherit; font-size: 13px; outline: none; transition: border 0.2s; width: 100%; }
  .input:focus { border-color: #1877f2; }
  .input::placeholder { color: #4a5568; }
  .select { background: #13171f; border: 1px solid #252b35; color: #e8eaed; padding: 9px 12px; border-radius: 8px; font-family: inherit; font-size: 12px; outline: none; cursor: pointer; width: 100%; }
  .tag { font-size: 10px; font-weight: 600; padding: 3px 8px; border-radius: 4px; letter-spacing: 0.5px; text-transform: uppercase; }
  .page-card { background: #111318; border: 1px solid #1e2128; border-radius: 10px; padding: 14px; cursor: pointer; transition: all 0.15s; position: relative; }
  .page-card:hover { border-color: #2a3548; transform: translateY(-1px); }
  .page-card.selected { border-color: #1877f2; background: #0d1929; }
  .stat-card { background: #111318; border: 1px solid #1e2128; border-radius: 12px; padding: 20px 24px; }
  .spin { animation: spin 1s linear infinite; display: inline-block; }
  @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
  .fade-in { animation: fadeIn 0.3s ease; }
  .chat-bubble { padding: 12px 16px; border-radius: 12px; max-width: 80%; font-size: 13px; line-height: 1.6; }
  .pulse { animation: pulse 1.2s infinite; }
  @keyframes pulse { 0%,100%{opacity:0.3} 50%{opacity:1} }
  textarea { resize: vertical; }
  .claw-task-card { background: #0d1117; border: 1px solid #1e2631; border-radius: 10px; padding: 14px 16px; cursor: pointer; transition: all 0.15s; }
  .claw-task-card:hover { border-color: #ff6b35; background: #130d08; }
  .claw-log { font-family: 'Space Mono', monospace; font-size: 11px; line-height: 1.8; color: #6b7280; background: #0a0c0f; border: 1px solid #1a1e26; border-radius: 8px; padding: 14px; max-height: 280px; overflow-y: auto; }
  .claw-log .log-success { color: #34d399; }
  .claw-log .log-error { color: #f87171; }
  .claw-log .log-info { color: #60a5fa; }
  .claw-log .log-warn { color: #fbbf24; }
  .status-dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
  .status-dot.online { background: #34d399; box-shadow: 0 0 6px #34d39980; animation: glow 2s infinite; }
  .status-dot.offline { background: #f87171; }
  .status-dot.checking { background: #fbbf24; animation: pulse 1s infinite; }
  @keyframes glow { 0%,100%{box-shadow:0 0 4px #34d39960} 50%{box-shadow:0 0 10px #34d399} }
`;

const categories = ["All","E-commerce","Food & Dining","Health & Fitness","Beauty","Technology","Real Estate","Education","Travel"];
const tones = ["Professional","Casual & Fun","Urgent/Promotional","Inspirational","Educational","Storytelling"];
const postTypes = ["Product Promotion","Brand Awareness","Event Announcement","Customer Testimonial","Educational Tip","Sale/Offer","Behind the Scenes"];
const adObjectives = ["Traffic","Conversions","Engagement","Lead Generation","Brand Awareness","Reach","App Installs"];

const CLAW_TASK_TEMPLATES = [
  {
    id: "bulk_post",
    icon: "✏️",
    title: "Bulk Post Generator",
    desc: "Generate & post to all selected Facebook pages",
    template: (pages, brief) => `You are a Facebook marketing agent. Generate a unique engaging post for each of these Facebook pages and simulate posting them:\n\nPages: ${pages}\nBrief: ${brief}\nTone: Professional with emojis\n\nFor each page, write:\n1. The post caption (with emojis, 150-200 chars)\n2. 5 hashtags\n3. Best time to post\n\nFormat as a clear list per page.`,
    color: "#1877f2",
  },
  {
    id: "ad_campaign",
    icon: "🎯",
    title: "Ad Campaign Launch",
    desc: "Create full ad copy + targeting strategy",
    template: (pages, brief) => `You are a Facebook Ads specialist. Create a complete ad campaign strategy:\n\nPages: ${pages}\nCampaign Brief: ${brief}\n\nProvide:\n1. Headline (40 chars max)\n2. Primary text (125 chars)\n3. Target audience profile\n4. Budget recommendation\n5. Best ad format\n6. Expected KPIs\n\nBe specific and actionable.`,
    color: "#8b5cf6",
  },
  {
    id: "content_calendar",
    icon: "📅",
    title: "7-Day Content Calendar",
    desc: "Plan a week of posts for selected pages",
    template: (pages, brief) => `You are a social media strategist. Create a 7-day Facebook content calendar.\n\nPages: ${pages}\nBrand Focus: ${brief}\n\nFor each day (Mon-Sun) provide:\n- Post theme\n- Caption preview\n- Post format (image/video/carousel)\n- Optimal posting time\n\nMake it varied and engaging.`,
    color: "#f59e0b",
  },
  {
    id: "engagement_audit",
    icon: "📊",
    title: "Engagement Strategy Audit",
    desc: "Analyze and improve page engagement",
    template: (pages, brief) => `You are a Facebook marketing analyst. Perform an engagement strategy audit.\n\nPages: ${pages}\nCurrent issue: ${brief}\n\nProvide:\n1. Top 3 engagement problems\n2. Recommended post frequency per page type\n3. Content mix ratio (promo vs value vs engagement)\n4. CTA optimization tips\n5. Audience interaction tactics\n6. Quick wins to implement this week`,
    color: "#10b981",
  },
  {
    id: "competitor_analysis",
    icon: "🔍",
    title: "Competitor Content Analysis",
    desc: "Research competitors and suggest improvements",
    template: (pages, brief) => `You are a competitive intelligence specialist. Analyze competitor Facebook strategy.\n\nOur pages: ${pages}\nCompetitors / Industry: ${brief}\n\nProvide:\n1. Common competitor content patterns\n2. Gaps we can exploit\n3. Winning content formats in this industry\n4. Suggested unique angles\n5. Hashtag strategy\n6. Engagement hooks to steal`,
    color: "#ec4899",
  },
  {
    id: "crisis_response",
    icon: "🚨",
    title: "Crisis Response Templates",
    desc: "Generate response templates for negative comments",
    template: (pages, brief) => `You are a social media crisis manager. Create response templates.\n\nPages: ${pages}\nSituation: ${brief}\n\nCreate 5 professional response templates for:\n1. Angry customer complaint\n2. Negative review response\n3. Product issue acknowledgment\n4. Delay/outage apology\n5. Positive escalation (turning negative to positive)\n\nKeep each under 150 chars, empathetic and brand-appropriate.`,
    color: "#ef4444",
  },
];

export default function App() {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");

  // Pages
  const [selectedPages, setSelectedPages] = useState([]);
  const [filterCategory, setFilterCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Content
  const [generatedContent, setGeneratedContent] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [selectedTone, setSelectedTone] = useState("Professional");
  const [selectedPostType, setSelectedPostType] = useState("Product Promotion");
  const [selectedObjective, setSelectedObjective] = useState("Engagement");
  const [budget, setBudget] = useState("50");
  const [audience, setAudience] = useState("");

  // Chat
  const [chatMessages, setChatMessages] = useState([
    { role: "assistant", content: "👋 Hello! I'm your Facebook Marketing AI Agent. I can help you create posts, ad copies, campaign strategies, and more for all 70 of your pages. What would you like to work on today?" }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatEndRef = useRef(null);

  // OpenClaw integration
  const [clawGatewayUrl, setClawGatewayUrl] = useState(localStorage.getItem("claw_url") || "");
  const [clawToken, setClawToken] = useState(localStorage.getItem("claw_token") || "");
  const [clawStatus, setClawStatus] = useState("offline"); // online | offline | checking
  const [clawBrief, setClawBrief] = useState("");
  const [clawSelectedTask, setClawSelectedTask] = useState(null);
  const [clawRunning, setClawRunning] = useState(false);
  const [clawLogs, setClawLogs] = useState([
    { type: "info", msg: "OpenClaw Gateway not connected. Enter your Gateway URL and token above." }
  ]);
  const [clawResult, setClawResult] = useState(null);
  const [clawHistory, setClawHistory] = useState([]);

  // Auth
  useEffect(() => {
    const netlifyIdentity = window.netlifyIdentity;
    if (netlifyIdentity) {
      const currentUser = netlifyIdentity.currentUser();
      if (currentUser) setUser(currentUser);
      setAuthChecked(true);
      netlifyIdentity.on("login", (u) => setUser(u));
      netlifyIdentity.on("logout", () => setUser(null));
    } else {
      setAuthChecked(true);
    }
  }, []);

  const logout = () => { window.netlifyIdentity?.logout(); setUser(null); };

  const filteredPages = PAGES_DATA.filter(p => {
    return (filterCategory === "All" || p.category === filterCategory) &&
      p.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const togglePageSelect = (id) => setSelectedPages(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  const selectAll = () => selectedPages.length === filteredPages.length ? setSelectedPages([]) : setSelectedPages(filteredPages.map(p => p.id));

  const callClaude = async (systemPrompt, userMessage) => {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: systemPrompt,
        messages: [{ role: "user", content: userMessage }]
      })
    });
    const data = await response.json();
    return data.content?.[0]?.text || "Error generating content.";
  };

  // OpenClaw gateway check
  const checkClawStatus = useCallback(async (url, token) => {
    if (!url) { setClawStatus("offline"); return; }
    setClawStatus("checking");
    try {
      const res = await fetch(`${url}/__openclaw__/status`, {
        headers: token ? { "Authorization": `Bearer ${token}` } : {}
      });
      setClawStatus(res.ok || res.status === 401 ? "online" : "offline");
    } catch {
      // Try alternative health endpoint
      try {
        await fetch(`${url}/`, { signal: AbortSignal.timeout(3000) });
        setClawStatus("online");
      } catch {
        setClawStatus("offline");
      }
    }
  }, []);

  const saveClawConfig = () => {
    localStorage.setItem("claw_url", clawGatewayUrl);
    localStorage.setItem("claw_token", clawToken);
    addClawLog("info", `Gateway configured: ${clawGatewayUrl}`);
    checkClawStatus(clawGatewayUrl, clawToken);
  };

  const addClawLog = (type, msg) => {
    const time = new Date().toLocaleTimeString();
    setClawLogs(prev => [...prev.slice(-50), { type, msg: `[${time}] ${msg}` }]);
  };

  // Run OpenClaw task — sends via webhook to gateway OR falls back to Claude
  const runClawTask = async () => {
    if (!clawBrief.trim()) { addClawLog("error", "Please enter a task brief first."); return; }
    const task = clawSelectedTask || CLAW_TASK_TEMPLATES[0];
    const pageNames = selectedPages.length > 0
      ? PAGES_DATA.filter(p => selectedPages.includes(p.id)).map(p => p.name).join(", ")
      : "All 70 pages";

    setClawRunning(true);
    setClawResult(null);
    addClawLog("info", `Starting task: "${task.title}"`);
    addClawLog("info", `Target pages: ${selectedPages.length > 0 ? selectedPages.length : 70} pages`);

    const prompt = task.template(pageNames, clawBrief);

    // Try to send to OpenClaw Gateway webhook
    if (clawGatewayUrl && clawToken) {
      addClawLog("info", `Connecting to OpenClaw Gateway: ${clawGatewayUrl}`);
      try {
        const hookPayload = {
          message: prompt,
          source: "SocialCommand Dashboard",
          task_id: task.id,
          pages: pageNames,
          timestamp: new Date().toISOString()
        };

        const res = await fetch(`${clawGatewayUrl}/hooks`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(clawToken && { "Authorization": `Bearer ${clawToken}`, "X-Hook-Token": clawToken })
          },
          body: JSON.stringify(hookPayload),
          signal: AbortSignal.timeout(10000)
        });

        if (res.ok) {
          const data = await res.json().catch(() => ({}));
          addClawLog("success", `✓ Task dispatched to OpenClaw Gateway!`);
          addClawLog("success", `Agent is processing your request...`);
          addClawLog("info", `Check your connected channel (Telegram/Discord/Slack) for the response.`);
          setClawResult({
            type: "gateway",
            content: `Task successfully sent to your OpenClaw agent!\n\n📡 Your agent is now executing: "${task.title}"\n\n🔔 You'll receive the response on your configured messaging channel (Telegram, Discord, WhatsApp, etc.)\n\nTask ID: ${task.id}_${Date.now()}\nPages targeted: ${pageNames}\nBrief: ${clawBrief}`,
            raw: data
          });
          setClawHistory(prev => [{ task: task.title, pages: pageNames, brief: clawBrief, time: new Date().toLocaleString(), status: "sent" }, ...prev.slice(0, 9)]);
          setClawRunning(false);
          return;
        } else {
          addClawLog("warn", `Gateway returned ${res.status}. Falling back to Claude AI...`);
        }
      } catch (err) {
        addClawLog("warn", `Could not reach OpenClaw gateway (${err.message}). Using Claude AI directly...`);
      }
    } else {
      addClawLog("info", "No gateway configured. Running task with Claude AI directly...");
    }

    // Fallback: run task with Claude AI directly
    addClawLog("info", "Calling Claude AI agent...");
    try {
      const result = await callClaude(
        `You are an expert Facebook marketing agent managing 70 business pages for a marketing agency. Execute tasks thoroughly, be specific and actionable. Format output clearly with sections.`,
        prompt
      );
      addClawLog("success", `✓ Task completed by Claude AI agent!`);
      setClawResult({ type: "claude", content: result });
      setClawHistory(prev => [{ task: task.title, pages: pageNames, brief: clawBrief, time: new Date().toLocaleString(), status: "completed" }, ...prev.slice(0, 9)]);
    } catch (err) {
      addClawLog("error", `Agent error: ${err.message}`);
    }
    setClawRunning(false);
  };

  // Content generators
  const generateBulkPosts = async () => {
    if (!aiPrompt.trim()) return;
    if (selectedPages.length === 0) { alert("Please select at least one page first!"); return; }
    setIsGenerating(true);
    setGeneratedContent([]);
    const pagesToGenerate = PAGES_DATA.filter(p => selectedPages.includes(p.id)).slice(0, 5);
    const results = [];
    for (const page of pagesToGenerate) {
      const sys = `You are an expert Facebook marketing copywriter. Return ONLY a JSON object with: "caption" (post text with emojis, max 200 chars), "hashtags" (5 relevant hashtags string), "cta" (call to action). No markdown.`;
      const msg = `Page: ${page.name} | Category: ${page.category} | Type: ${selectedPostType} | Tone: ${selectedTone} | Brief: ${aiPrompt}`;
      try {
        const raw = await callClaude(sys, msg);
        const parsed = JSON.parse(raw.replace(/```json|```/g, "").trim());
        results.push({ page, ...parsed });
      } catch {
        results.push({ page, caption: `✨ Exciting news from ${page.name}! ${aiPrompt}`, hashtags: "#business #marketing #growth #socialmedia #facebook", cta: "Learn More" });
      }
    }
    if (selectedPages.length > 5) results.push({ _note: true, count: selectedPages.length - 5 });
    setGeneratedContent(results);
    setIsGenerating(false);
  };

  const generateAdCopy = async () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    const page = selectedPages.length > 0 ? PAGES_DATA.find(p => p.id === selectedPages[0]) : PAGES_DATA[0];
    const sys = `You are a Facebook Ads expert. Return ONLY JSON: "headline" (40 chars), "primaryText" (125 chars), "description" (30 chars), "adBodyLong" (200 chars), "audienceSuggestion". No markdown.`;
    const msg = `Page: ${page.name} | Objective: ${selectedObjective} | Budget: $${budget}/day | Audience: ${audience || "General"} | Brief: ${aiPrompt}`;
    try {
      const raw = await callClaude(sys, msg);
      setGeneratedContent([{ page, isAd: true, ...JSON.parse(raw.replace(/```json|```/g, "").trim()) }]);
    } catch {
      setGeneratedContent([{ page, isAd: true, headline: `${page.name} - Special Offer!`, primaryText: `Don't miss out! ${aiPrompt}`, description: "Shop Now", adBodyLong: `Discover amazing deals at ${page.name}. ${aiPrompt}. Limited time offer!`, audienceSuggestion: `${page.category} enthusiasts, ages 25-45` }]);
    }
    setIsGenerating(false);
  };

  const sendChatMessage = async () => {
    if (!chatInput.trim() || isChatLoading) return;
    const userMsg = chatInput.trim();
    setChatInput("");
    setChatMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setIsChatLoading(true);
    try {
      const reply = await callClaude(
        `You are an expert Facebook Marketing AI Agent for a marketing agency managing 70 Facebook business pages. Help with content strategy, post writing, ad campaigns, audience targeting, engagement tactics. Pages span: E-commerce, Food & Dining, Health & Fitness, Beauty, Technology, Real Estate, Education, Travel. Be concise and actionable.`,
        userMsg
      );
      setChatMessages(prev => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setChatMessages(prev => [...prev, { role: "assistant", content: "Sorry, error. Please try again." }]);
    }
    setIsChatLoading(false);
  };

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [chatMessages]);

  const totalFollowers = PAGES_DATA.reduce((s, p) => s + p.followers, 0);
  const activePages = PAGES_DATA.filter(p => p.status === "active").length;
  const pendingTotal = PAGES_DATA.reduce((s, p) => s + p.pendingPosts, 0);

  if (!authChecked) return <div style={{ background: "#0a0c0f", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ color: "#1877f2", fontSize: 28 }} className="spin">⟳</div></div>;
  if (!user) return <Login onLogin={setUser} />;

  const NAV_TABS = [
    { id: "dashboard", icon: "⬛", label: "Dashboard" },
    { id: "pages", icon: "📄", label: "Pages Manager" },
    { id: "create", icon: "✏️", label: "Create Content" },
    { id: "ads", icon: "🎯", label: "Ad Campaigns" },
    { id: "agent", icon: "🤖", label: "AI Agent Chat" },
    { id: "openclaw", icon: "🦞", label: "OpenClaw Agent", badge: clawStatus === "online" },
    { id: "schedule", icon: "📅", label: "Scheduler" },
  ];

  return (
    <div style={{ fontFamily: "'DM Sans','Segoe UI',sans-serif", background: "#0a0c0f", minHeight: "100vh", color: "#e8eaed" }}>
      <style>{STYLES}</style>
      <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>

        {/* ── Sidebar ── */}
        <div style={{ width: 224, background: "#0d0f14", borderRight: "1px solid #1a1e26", display: "flex", flexDirection: "column", padding: "20px 12px", flexShrink: 0 }}>
          <div style={{ marginBottom: 28, padding: "0 6px", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, background: "linear-gradient(135deg,#1877f2,#0a5bbf)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>📣</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: "-0.3px" }}>SocialCommand</div>
              <div style={{ fontSize: 10, color: "#1877f2", fontFamily: "Space Mono" }}>70 PAGES ACTIVE</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {NAV_TABS.map(tab => (
              <button key={tab.id} className={`nav-btn ${activeTab === tab.id ? "active" : ""}`} onClick={() => setActiveTab(tab.id)}
                style={{ color: activeTab === tab.id ? "#4a9eff" : "#6b7280", textAlign: "left", position: "relative" }}>
                <span>{tab.icon}</span>
                {tab.label}
                {tab.badge && <span className="status-dot online" style={{ marginLeft: "auto" }} />}
                {tab.id === "openclaw" && clawStatus === "offline" && <span className="status-dot offline" style={{ marginLeft: "auto" }} />}
                {tab.id === "openclaw" && clawStatus === "checking" && <span className="status-dot checking" style={{ marginLeft: "auto" }} />}
              </button>
            ))}
          </div>

          <div style={{ marginTop: "auto" }}>
            <div style={{ background: "#111827", border: "1px solid #1e2631", borderRadius: 10, padding: 12 }}>
              <div style={{ fontSize: 11, color: "#4a5568", marginBottom: 4, fontFamily: "Space Mono" }}>SIGNED IN AS</div>
              <div style={{ fontSize: 12, color: "#9aa0ab", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user?.user_metadata?.full_name || user?.email?.split("@")[0]}</div>
              <div style={{ fontSize: 10, color: "#374151", overflow: "hidden", textOverflow: "ellipsis", marginBottom: 10 }}>{user?.email}</div>
              <button onClick={logout} style={{ background: "none", border: "1px solid #1e2631", borderRadius: 6, color: "#4a5568", fontSize: 11, cursor: "pointer", padding: "5px 10px", fontFamily: "inherit", width: "100%", transition: "all 0.2s" }}
                onMouseOver={e => { e.currentTarget.style.borderColor = "#ef4444"; e.currentTarget.style.color = "#ef4444"; }}
                onMouseOut={e => { e.currentTarget.style.borderColor = "#1e2631"; e.currentTarget.style.color = "#4a5568"; }}>
                Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* ── Main Content ── */}
        <div style={{ flex: 1, overflowY: "auto", padding: "28px 32px" }}>

          {/* ─── DASHBOARD ─── */}
          {activeTab === "dashboard" && (
            <div className="fade-in">
              <div style={{ marginBottom: 28, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <h1 style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.5px" }}>Marketing Command Center</h1>
                  <p style={{ color: "#4a5568", fontSize: 13, marginTop: 4 }}>Welcome back, {user?.user_metadata?.full_name || user?.email?.split("@")[0]} 👋</p>
                </div>
                <div style={{ fontSize: 11, color: "#2a3548", fontFamily: "Space Mono" }}>{new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
                {[
                  { label: "Total Pages", value: "70", sub: `${activePages} active`, color: "#1877f2", icon: "📄" },
                  { label: "Total Followers", value: (totalFollowers/1000).toFixed(0)+"K", sub: "across all pages", color: "#10b981", icon: "👥" },
                  { label: "Pending Posts", value: pendingTotal, sub: "ready to publish", color: "#f59e0b", icon: "📝" },
                  { label: "Avg Engagement", value: "4.8%", sub: "this week", color: "#8b5cf6", icon: "📈" },
                ].map((s,i) => (
                  <div key={i} className="stat-card">
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <div>
                        <div style={{ fontSize: 11, color: "#4a5568", fontFamily: "Space Mono", marginBottom: 8 }}>{s.label.toUpperCase()}</div>
                        <div style={{ fontSize: 28, fontWeight: 700, color: s.color, letterSpacing: "-1px" }}>{s.value}</div>
                        <div style={{ fontSize: 11, color: "#6b7280", marginTop: 4 }}>{s.sub}</div>
                      </div>
                      <span style={{ fontSize: 22 }}>{s.icon}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 20 }}>
                <div className="card">
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 16, color: "#9aa0ab" }}>TOP PERFORMING PAGES</div>
                  {PAGES_DATA.slice(0,6).map(p => (
                    <div key={p.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #1a1e26" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 36, height: 36, background: `hsl(${p.id*37%360},60%,30%)`, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "white" }}>{p.name.charAt(0)}</div>
                        <div><div style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</div><div style={{ fontSize: 11, color: "#4a5568" }}>{p.category}</div></div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontSize: 12, fontWeight: 600, color: "#10b981" }}>{p.engagement}</div>
                        <div style={{ fontSize: 10, color: "#4a5568" }}>{(p.followers/1000).toFixed(1)}K</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="card">
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 16, color: "#9aa0ab" }}>QUICK ACTIONS</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {[
                      { label: "🦞 Run OpenClaw Agent", desc: "Automate with your local agent", action: () => setActiveTab("openclaw"), special: true },
                      { label: "✏️ Generate Bulk Posts", desc: "Create AI content for all pages", action: () => setActiveTab("create") },
                      { label: "🎯 Launch Ad Campaign", desc: "Set up new ad campaigns", action: () => setActiveTab("ads") },
                      { label: "🤖 Ask AI Agent", desc: "Strategy & content help", action: () => setActiveTab("agent") },
                    ].map((a,i) => (
                      <button key={i} onClick={a.action} style={{ background: a.special ? "#130a00" : "#13171f", border: `1px solid ${a.special ? "#3a1a00" : "#1e2631"}`, borderRadius: 9, padding: "12px 14px", cursor: "pointer", textAlign: "left", transition: "all 0.15s" }}
                        onMouseOver={e => e.currentTarget.style.borderColor = a.special ? "#ff6b35" : "#1877f2"}
                        onMouseOut={e => e.currentTarget.style.borderColor = a.special ? "#3a1a00" : "#1e2631"}>
                        <div style={{ fontSize: 13, fontWeight: 500 }}>{a.label}</div>
                        <div style={{ fontSize: 11, color: "#4a5568", marginTop: 2 }}>{a.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── PAGES MANAGER ─── */}
          {activeTab === "pages" && (
            <div className="fade-in">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
                <div><h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.5px" }}>Pages Manager</h1><p style={{ color: "#4a5568", fontSize: 12, marginTop: 3 }}>{selectedPages.length} of {filteredPages.length} selected</p></div>
                <div style={{ display: "flex", gap: 10 }}>
                  <button className="btn-ghost" onClick={selectAll}>{selectedPages.length === filteredPages.length ? "Deselect All" : "Select All"}</button>
                  {selectedPages.length > 0 && <button className="btn-primary" onClick={() => setActiveTab("create")}>✏️ Create Content ({selectedPages.length})</button>}
                </div>
              </div>
              <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
                <input className="input" placeholder="🔍  Search pages..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} style={{ width: 240 }} />
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {categories.map(cat => <button key={cat} className={`btn-ghost ${filterCategory===cat?"sel":""}`} onClick={() => setFilterCategory(cat)}>{cat}</button>)}
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 12 }}>
                {filteredPages.map(page => (
                  <div key={page.id} className={`page-card ${selectedPages.includes(page.id)?"selected":""}`} onClick={() => togglePageSelect(page.id)}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                      <div style={{ width: 38, height: 38, background: `hsl(${page.id*37%360},55%,28%)`, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "white" }}>{page.name.charAt(0)}</div>
                      <div style={{ display: "flex", gap: 5 }}>
                        {page.pendingPosts > 0 && <span className="tag" style={{ background: "#1a2a0f", color: "#86efac" }}>{page.pendingPosts}</span>}
                        <span className="tag" style={{ background: page.status==="active"?"#0a2416":"#1f1008", color: page.status==="active"?"#34d399":"#fb923c" }}>{page.status}</span>
                      </div>
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 3 }}>{page.name}</div>
                    <div style={{ fontSize: 11, color: "#4a5568", marginBottom: 10 }}>{page.category}</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}>
                      <div style={{ fontSize: 10, color: "#6b7280" }}>👥 {(page.followers/1000).toFixed(1)}K</div>
                      <div style={{ fontSize: 10, color: "#10b981" }}>📊 {page.engagement}</div>
                    </div>
                    {selectedPages.includes(page.id) && <div style={{ position: "absolute", top: 10, right: 10, width: 18, height: 18, background: "#1877f2", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "white" }}>✓</div>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ─── CREATE CONTENT ─── */}
          {activeTab === "create" && (
            <div className="fade-in">
              <div style={{ marginBottom: 24 }}><h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.5px" }}>AI Content Generator</h1><p style={{ color: "#4a5568", fontSize: 12, marginTop: 3 }}>{selectedPages.length > 0 ? `${selectedPages.length} pages selected` : "No pages selected"}</p></div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 24 }}>
                <div className="card">
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 12, fontFamily: "Space Mono" }}>CONTENT BRIEF</div>
                  <textarea className="input" placeholder="What to post about?" value={aiPrompt} onChange={e => setAiPrompt(e.target.value)} style={{ minHeight: 90, marginBottom: 14 }} />
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 8, fontFamily: "Space Mono" }}>TONE</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
                    {tones.map(t => <button key={t} className={`btn-ghost ${selectedTone===t?"sel":""}`} onClick={() => setSelectedTone(t)} style={{ fontSize: 11 }}>{t}</button>)}
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 8, fontFamily: "Space Mono" }}>POST TYPE</div>
                  <select className="select" value={selectedPostType} onChange={e => setSelectedPostType(e.target.value)} style={{ marginBottom: 16 }}>{postTypes.map(t => <option key={t}>{t}</option>)}</select>
                  {selectedPages.length === 0 && <div style={{ fontSize: 12, color: "#f59e0b", marginBottom: 14, padding: "8px 12px", background: "#1a1405", borderRadius: 7, border: "1px solid #2a2005" }}>⚠️ Select pages first in Pages Manager</div>}
                  <button className="btn-primary" onClick={generateBulkPosts} disabled={isGenerating||!aiPrompt.trim()} style={{ width: "100%" }}>{isGenerating ? <><span className="spin">⟳</span> Generating...</> : `✨ Generate for ${selectedPages.length||0} Pages`}</button>
                </div>
                <div>
                  {isGenerating && <div className="card" style={{ textAlign: "center", padding: 40 }}><div className="spin" style={{ fontSize: 32, marginBottom: 12 }}>⟳</div><div style={{ color: "#4a9eff" }}>Crafting personalized posts...</div></div>}
                  {!isGenerating && generatedContent.length === 0 && <div className="card" style={{ textAlign: "center", padding: 50, border: "1px dashed #1e2631" }}><div style={{ fontSize: 40, marginBottom: 12 }}>✍️</div><div style={{ color: "#4a5568", fontSize: 13 }}>Fill the brief and click Generate</div></div>}
                  {!isGenerating && generatedContent.map((item,i) => item._note ? (
                    <div key={i} className="card" style={{ textAlign: "center", border: "1px dashed #252b35", marginBottom: 14 }}><div style={{ color: "#4a5568", fontSize: 13 }}>+{item.count} more posts will generate on publish</div></div>
                  ) : (
                    <div key={i} className="card fade-in" style={{ marginBottom: 14 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{ width: 30, height: 30, background: `hsl(${item.page.id*37%360},55%,28%)`, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "white", fontSize: 12 }}>{item.page.name.charAt(0)}</div>
                          <span style={{ fontSize: 13, fontWeight: 600 }}>{item.page.name}</span>
                        </div>
                        <span className="tag" style={{ background: "#0a2416", color: "#34d399" }}>✓ Ready</span>
                      </div>
                      <div style={{ fontSize: 13, color: "#d1d5db", lineHeight: 1.6, marginBottom: 10, padding: 12, background: "#13171f", borderRadius: 8 }}>{item.caption}</div>
                      <div style={{ fontSize: 11, color: "#4a9eff", marginBottom: 10 }}>{item.hashtags}</div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <span style={{ fontSize: 11, background: "#0d2044", color: "#60a5fa", padding: "4px 10px", borderRadius: 5 }}>CTA: {item.cta}</span>
                        <button className="btn-primary" style={{ fontSize: 11, padding: "6px 14px", marginLeft: "auto" }}>📅 Schedule</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ─── ADS ─── */}
          {activeTab === "ads" && (
            <div className="fade-in">
              <div style={{ marginBottom: 24 }}><h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.5px" }}>Ad Campaign Creator</h1><p style={{ color: "#4a5568", fontSize: 12, marginTop: 3 }}>AI-powered Facebook Ads copy generation</p></div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 24 }}>
                <div className="card">
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 14, fontFamily: "Space Mono" }}>CAMPAIGN SETUP</div>
                  <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 6 }}>Ad Objective</label>
                  <select className="select" value={selectedObjective} onChange={e => setSelectedObjective(e.target.value)} style={{ marginBottom: 14 }}>{adObjectives.map(o => <option key={o}>{o}</option>)}</select>
                  <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 6 }}>Daily Budget (USD)</label>
                  <input className="input" type="number" value={budget} onChange={e => setBudget(e.target.value)} style={{ marginBottom: 14 }} />
                  <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 6 }}>Target Audience</label>
                  <input className="input" placeholder="e.g. Women 25-45, interested in fitness" value={audience} onChange={e => setAudience(e.target.value)} style={{ marginBottom: 14 }} />
                  <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 6 }}>Ad Brief</label>
                  <textarea className="input" placeholder="What is this ad promoting?" value={aiPrompt} onChange={e => setAiPrompt(e.target.value)} style={{ minHeight: 80, marginBottom: 14 }} />
                  <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 6 }}>Target Page</label>
                  <select className="select" style={{ marginBottom: 16 }} onChange={e => setSelectedPages([parseInt(e.target.value)])}>{PAGES_DATA.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
                  <button className="btn-primary" onClick={generateAdCopy} disabled={isGenerating||!aiPrompt.trim()} style={{ width: "100%" }}>{isGenerating ? <><span className="spin">⟳</span> Generating...</> : "🎯 Generate Ad Copy"}</button>
                </div>
                <div>
                  {isGenerating && <div className="card" style={{ textAlign: "center", padding: 50 }}><div className="spin" style={{ fontSize: 32 }}>⟳</div><div style={{ marginTop: 12, color: "#4a9eff" }}>Creating ad copy...</div></div>}
                  {!isGenerating && generatedContent.length > 0 && generatedContent[0].isAd && (
                    <div className="card fade-in">
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 16, fontFamily: "Space Mono" }}>AD PREVIEW — {generatedContent[0].page?.name}</div>
                      <div style={{ background: "#13171f", borderRadius: 10, padding: 18, border: "1px solid #1e2631", marginBottom: 14 }}>
                        <div style={{ fontSize: 11, color: "#4a5568", marginBottom: 8 }}>📢 SPONSORED</div>
                        <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>{generatedContent[0].headline}</div>
                        <div style={{ fontSize: 13, color: "#9aa0ab", lineHeight: 1.6, marginBottom: 12 }}>{generatedContent[0].primaryText}</div>
                        <div style={{ background: "#1a2030", height: 100, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#374151", fontSize: 12, marginBottom: 12 }}>🖼️ Ad Image</div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div style={{ fontSize: 12, color: "#6b7280" }}>{generatedContent[0].description}</div>
                          <div style={{ background: "#1877f2", color: "white", padding: "6px 16px", borderRadius: 6, fontSize: 12, fontWeight: 600 }}>Learn More</div>
                        </div>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
                        <div style={{ background: "#13171f", borderRadius: 8, padding: 12 }}>
                          <div style={{ fontSize: 10, color: "#4a5568", fontFamily: "Space Mono", marginBottom: 4 }}>FULL AD BODY</div>
                          <div style={{ fontSize: 12, color: "#d1d5db", lineHeight: 1.5 }}>{generatedContent[0].adBodyLong}</div>
                        </div>
                        <div style={{ background: "#13171f", borderRadius: 8, padding: 12 }}>
                          <div style={{ fontSize: 10, color: "#4a5568", fontFamily: "Space Mono", marginBottom: 4 }}>AUDIENCE</div>
                          <div style={{ fontSize: 12, color: "#d1d5db", lineHeight: 1.5 }}>{generatedContent[0].audienceSuggestion}</div>
                          <div style={{ marginTop: 8, fontSize: 11, color: "#f59e0b" }}>💰 ${budget}/day • 🎯 {selectedObjective}</div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button className="btn-primary" style={{ flex: 1 }}>🚀 Launch Campaign</button>
                        <button className="btn-ghost">💾 Save</button>
                      </div>
                    </div>
                  )}
                  {!isGenerating && (generatedContent.length===0||!generatedContent[0]?.isAd) && <div className="card" style={{ textAlign: "center", padding: 50, border: "1px dashed #1e2631" }}><div style={{ fontSize: 40, marginBottom: 12 }}>🎯</div><div style={{ color: "#4a5568", fontSize: 13 }}>Configure campaign and generate AI-powered ad copy</div></div>}
                </div>
              </div>
            </div>
          )}

          {/* ─── AI AGENT CHAT ─── */}
          {activeTab === "agent" && (
            <div className="fade-in" style={{ height: "calc(100vh - 100px)", display: "flex", flexDirection: "column" }}>
              <div style={{ marginBottom: 16 }}><h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.5px" }}>AI Marketing Agent</h1><p style={{ color: "#4a5568", fontSize: 12, marginTop: 3 }}>Your personal Facebook marketing strategist</p></div>
              <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 14, paddingBottom: 14 }}>
                {chatMessages.map((msg,i) => (
                  <div key={i} style={{ display: "flex", justifyContent: msg.role==="user"?"flex-end":"flex-start", gap: 10 }}>
                    {msg.role==="assistant" && <div style={{ width: 32, height: 32, background: "linear-gradient(135deg,#1877f2,#0a5bbf)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>🤖</div>}
                    <div className="chat-bubble" style={{ background: msg.role==="user"?"#0d2044":"#111318", border: `1px solid ${msg.role==="user"?"#1877f240":"#1e2128"}`, whiteSpace: "pre-wrap" }}>{msg.content}</div>
                  </div>
                ))}
                {isChatLoading && <div style={{ display: "flex", gap: 10 }}><div style={{ width: 32, height: 32, background: "linear-gradient(135deg,#1877f2,#0a5bbf)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>🤖</div><div className="chat-bubble" style={{ background: "#111318", border: "1px solid #1e2128" }}><span className="pulse">●</span> <span className="pulse" style={{ animationDelay: "0.2s" }}>●</span> <span className="pulse" style={{ animationDelay: "0.4s" }}>●</span></div></div>}
                <div ref={chatEndRef} />
              </div>
              <div style={{ borderTop: "1px solid #1e2631", paddingTop: 12 }}>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                  {["📊 Analyze my engagement","💡 Content ideas for e-commerce","🎯 Ad targeting tips","📅 Best posting times"].map(q => (
                    <button key={q} className="btn-ghost" style={{ fontSize: 11 }} onClick={() => setChatInput(q)}>{q}</button>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <input className="input" placeholder="Ask about strategy, content, ads..." value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key==="Enter" && sendChatMessage()} />
                  <button className="btn-primary" onClick={sendChatMessage} disabled={isChatLoading||!chatInput.trim()} style={{ padding: "10px 20px", whiteSpace: "nowrap" }}>Send →</button>
                </div>
              </div>
            </div>
          )}

          {/* ─── OPENCLAW AGENT ─── */}
          {activeTab === "openclaw" && (
            <div className="fade-in">
              {/* Header */}
              <div style={{ marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
                    <span style={{ fontSize: 28 }}>🦞</span>
                    <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.5px" }}>OpenClaw Agent</h1>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#0d1117", border: `1px solid ${clawStatus==="online"?"#1a4a2a":clawStatus==="checking"?"#3a2a00":"#2a1a1a"}`, borderRadius: 20, padding: "4px 12px" }}>
                      <span className={`status-dot ${clawStatus}`} />
                      <span style={{ fontSize: 11, fontFamily: "Space Mono", color: clawStatus==="online"?"#34d399":clawStatus==="checking"?"#fbbf24":"#f87171" }}>
                        {clawStatus==="online"?"CONNECTED":clawStatus==="checking"?"CHECKING...":"DISCONNECTED"}
                      </span>
                    </div>
                  </div>
                  <p style={{ color: "#4a5568", fontSize: 12 }}>Connect your self-hosted OpenClaw gateway to automate Facebook marketing tasks</p>
                </div>
                <a href="https://openclaw.ai" target="_blank" rel="noreferrer" style={{ fontSize: 11, color: "#ff6b35", textDecoration: "none", background: "#1a0d05", border: "1px solid #3a1a05", borderRadius: 6, padding: "6px 12px" }}>
                  Install OpenClaw →
                </a>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 20 }}>

                {/* Left: Config + Tasks */}
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

                  {/* Gateway Config */}
                  <div className="card" style={{ border: "1px solid #1e2631" }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 14, fontFamily: "Space Mono", display: "flex", alignItems: "center", gap: 8 }}>
                      ⚙️ GATEWAY CONNECTION
                    </div>
                    <label style={{ fontSize: 11, color: "#4a5568", display: "block", marginBottom: 5 }}>Gateway URL</label>
                    <input className="input" placeholder="https://your-server.com or http://localhost:18789" value={clawGatewayUrl} onChange={e => setClawGatewayUrl(e.target.value)} style={{ marginBottom: 10, fontSize: 12 }} />
                    <label style={{ fontSize: 11, color: "#4a5568", display: "block", marginBottom: 5 }}>Gateway Token</label>
                    <input className="input" type="password" placeholder="Your OpenClaw auth token" value={clawToken} onChange={e => setClawToken(e.target.value)} style={{ marginBottom: 12, fontSize: 12 }} />
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="btn-primary" onClick={saveClawConfig} style={{ flex: 1, fontSize: 12 }}>Save & Connect</button>
                      <button className="btn-ghost" onClick={() => checkClawStatus(clawGatewayUrl, clawToken)} style={{ fontSize: 12 }}>Test</button>
                    </div>
                    <div style={{ marginTop: 12, fontSize: 11, color: "#374151", lineHeight: 1.6 }}>
                      💡 <strong style={{ color: "#4a5568" }}>Expose your gateway:</strong> Run <code style={{ background: "#0a0c0f", padding: "1px 5px", borderRadius: 3, color: "#60a5fa" }}>openclaw gateway --port 18789</code> then use Tailscale, ngrok, or a reverse proxy to get a public URL.
                    </div>
                  </div>

                  {/* Task Templates */}
                  <div className="card">
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 14, fontFamily: "Space Mono" }}>🎯 TASK TEMPLATES</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {CLAW_TASK_TEMPLATES.map(task => (
                        <div key={task.id} className="claw-task-card" onClick={() => setClawSelectedTask(task)}
                          style={{ border: `1px solid ${clawSelectedTask?.id===task.id ? task.color+"60" : "#1e2631"}`, background: clawSelectedTask?.id===task.id ? task.color+"10" : "#0d1117" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <span style={{ fontSize: 18 }}>{task.icon}</span>
                            <div>
                              <div style={{ fontSize: 12, fontWeight: 600, color: clawSelectedTask?.id===task.id ? task.color : "#e8eaed" }}>{task.title}</div>
                              <div style={{ fontSize: 10, color: "#4a5568", marginTop: 1 }}>{task.desc}</div>
                            </div>
                            {clawSelectedTask?.id===task.id && <span style={{ marginLeft: "auto", color: task.color, fontSize: 14 }}>✓</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* History */}
                  {clawHistory.length > 0 && (
                    <div className="card">
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 12, fontFamily: "Space Mono" }}>📋 RECENT TASKS</div>
                      {clawHistory.map((h,i) => (
                        <div key={i} style={{ padding: "8px 0", borderBottom: "1px solid #1a1e26", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div>
                            <div style={{ fontSize: 12, color: "#9aa0ab" }}>{h.task}</div>
                            <div style={{ fontSize: 10, color: "#374151" }}>{h.time}</div>
                          </div>
                          <span className="tag" style={{ background: "#0a2416", color: "#34d399" }}>{h.status}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right: Run panel + logs + result */}
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

                  {/* Task Runner */}
                  <div className="card" style={{ border: "1px solid #1e2631" }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 14, fontFamily: "Space Mono" }}>
                      🚀 RUN AGENT TASK
                    </div>

                    {/* Selected task display */}
                    {clawSelectedTask ? (
                      <div style={{ background: "#0d1117", border: `1px solid ${clawSelectedTask.color}40`, borderRadius: 10, padding: "12px 16px", marginBottom: 14, display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{ fontSize: 24 }}>{clawSelectedTask.icon}</span>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: clawSelectedTask.color }}>{clawSelectedTask.title}</div>
                          <div style={{ fontSize: 11, color: "#4a5568" }}>{clawSelectedTask.desc}</div>
                        </div>
                      </div>
                    ) : (
                      <div style={{ background: "#0d1117", border: "1px dashed #1e2631", borderRadius: 10, padding: "12px 16px", marginBottom: 14, textAlign: "center", color: "#374151", fontSize: 12 }}>
                        ← Select a task template from the left
                      </div>
                    )}

                    {/* Page selection summary */}
                    <div style={{ background: "#0d1117", border: "1px solid #1a1e26", borderRadius: 8, padding: "10px 14px", marginBottom: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ fontSize: 12, color: "#6b7280" }}>Target pages</div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 13, fontWeight: 600, color: "#4a9eff" }}>{selectedPages.length > 0 ? `${selectedPages.length} selected` : "All 70 pages"}</span>
                        <button className="btn-ghost" onClick={() => setActiveTab("pages")} style={{ fontSize: 10, padding: "4px 8px" }}>Change</button>
                      </div>
                    </div>

                    <label style={{ fontSize: 11, color: "#4a5568", display: "block", marginBottom: 6 }}>Task Brief / Instructions</label>
                    <textarea className="input" placeholder={clawSelectedTask ? `e.g. ${clawSelectedTask.desc}...` : "Describe the task you want the agent to perform..."} value={clawBrief} onChange={e => setClawBrief(e.target.value)} style={{ minHeight: 80, marginBottom: 14 }} />

                    <button
                      onClick={runClawTask}
                      disabled={clawRunning || !clawBrief.trim()}
                      style={{
                        width: "100%", border: "none", cursor: clawRunning || !clawBrief.trim() ? "not-allowed" : "pointer",
                        padding: "12px 20px", borderRadius: 9, fontFamily: "inherit", fontWeight: 700, fontSize: 14,
                        background: clawRunning ? "#1a1208" : "linear-gradient(135deg, #ff6b35, #e55a2b)",
                        color: clawRunning ? "#6b7280" : "white", transition: "all 0.2s",
                        opacity: !clawBrief.trim() ? 0.5 : 1,
                        display: "flex", alignItems: "center", justifyContent: "center", gap: 10
                      }}>
                      {clawRunning ? <><span className="spin">⟳</span> Agent Running...</> : <><span>🦞</span> Run OpenClaw Agent</>}
                    </button>

                    <div style={{ fontSize: 11, color: "#2a3548", textAlign: "center", marginTop: 8 }}>
                      {clawStatus === "online" ? "✓ Will dispatch to your OpenClaw gateway" : "Will run via Claude AI (connect gateway for full automation)"}
                    </div>
                  </div>

                  {/* Logs */}
                  <div className="card">
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 10, fontFamily: "Space Mono", display: "flex", justifyContent: "space-between" }}>
                      <span>📟 AGENT LOGS</span>
                      <button className="btn-ghost" style={{ fontSize: 10, padding: "3px 8px" }} onClick={() => setClawLogs([])}>Clear</button>
                    </div>
                    <div className="claw-log">
                      {clawLogs.length === 0 ? <span style={{ color: "#2a3548" }}>No logs yet.</span> : clawLogs.map((l,i) => (
                        <div key={i} className={`log-${l.type}`}>{l.msg}</div>
                      ))}
                    </div>
                  </div>

                  {/* Result */}
                  {clawResult && (
                    <div className="card fade-in" style={{ border: "1px solid #1a3a1a" }}>
                      <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 12, fontFamily: "Space Mono", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ color: "#34d399" }}>✓ AGENT RESULT {clawResult.type === "gateway" ? "(via OpenClaw)" : "(via Claude AI)"}</span>
                        <button className="btn-ghost" style={{ fontSize: 10, padding: "3px 8px" }} onClick={() => navigator.clipboard.writeText(clawResult.content)}>📋 Copy</button>
                      </div>
                      <div style={{ fontSize: 13, color: "#d1d5db", lineHeight: 1.8, whiteSpace: "pre-wrap", background: "#0a0c0f", borderRadius: 8, padding: 16, maxHeight: 400, overflowY: "auto", border: "1px solid #1a1e26" }}>
                        {clawResult.content}
                      </div>
                      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                        <button className="btn-primary" style={{ flex: 1 }}>📅 Send to Scheduler</button>
                        <button className="btn-ghost">💾 Save Result</button>
                        <button className="btn-ghost">✉️ Share</button>
                      </div>
                    </div>
                  )}

                  {/* Setup guide (shown when not connected) */}
                  {clawStatus !== "online" && (
                    <div className="card" style={{ border: "1px solid #1e2631" }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 14, fontFamily: "Space Mono" }}>📋 OPENCLAW SETUP GUIDE</div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                        {[
                          { step: "1", title: "Install OpenClaw", cmd: "iwr -useb https://openclaw.ai/install.ps1 | iex", note: "Windows PowerShell" },
                          { step: "2", title: "Run onboarding", cmd: "openclaw onboard", note: "Follow the wizard to set up Claude API key" },
                          { step: "3", title: "Start gateway", cmd: "openclaw gateway --port 18789", note: "Starts on localhost:18789" },
                          { step: "4", title: "Expose publicly", cmd: "openclaw gateway --tailscale", note: "Or use ngrok / reverse proxy for remote access" },
                          { step: "5", title: "Enable webhooks", cmd: 'openclaw config set hooks.enabled true', note: "Allows dashboard to send tasks to your agent" },
                        ].map((s) => (
                          <div key={s.step} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                            <div style={{ width: 24, height: 24, borderRadius: 6, background: "#1a0d05", border: "1px solid #3a1a05", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#ff6b35", fontWeight: 700, flexShrink: 0, fontFamily: "Space Mono" }}>{s.step}</div>
                            <div>
                              <div style={{ fontSize: 12, fontWeight: 600, color: "#9aa0ab", marginBottom: 3 }}>{s.title}</div>
                              <code style={{ fontSize: 11, background: "#0a0c0f", border: "1px solid #1a1e26", padding: "3px 8px", borderRadius: 4, color: "#60a5fa", display: "block", marginBottom: 3 }}>{s.cmd}</code>
                              <div style={{ fontSize: 10, color: "#374151" }}>{s.note}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ─── SCHEDULER ─── */}
          {activeTab === "schedule" && (
            <div className="fade-in">
              <div style={{ marginBottom: 24 }}><h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.5px" }}>Bulk Scheduler</h1><p style={{ color: "#4a5568", fontSize: 12, marginTop: 3 }}>Schedule posts across all your pages</p></div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
                <div className="card">
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 14, fontFamily: "Space Mono" }}>SCHEDULE SETTINGS</div>
                  <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 6 }}>Date & Time</label>
                  <input className="input" type="datetime-local" style={{ marginBottom: 14 }} />
                  <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 6 }}>Frequency</label>
                  <select className="select" style={{ marginBottom: 14 }}><option>Once</option><option>Daily</option><option>3x per week</option><option>Weekly</option></select>
                  <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 8 }}>Apply to</label>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
                    {["All Pages","E-commerce","Food & Dining","Health","Beauty"].map(g => <button key={g} className="btn-ghost" style={{ fontSize: 11 }}>{g}</button>)}
                  </div>
                  <button className="btn-primary" style={{ width: "100%" }}>📅 Schedule Posts</button>
                </div>
                <div className="card">
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 14, fontFamily: "Space Mono" }}>UPCOMING</div>
                  {[
                    { time: "Today 2:00 PM", pages: 12, content: "Weekend Sale Posts" },
                    { time: "Today 5:30 PM", pages: 8, content: "Evening Engagement" },
                    { time: "Tomorrow 9:00 AM", pages: 15, content: "Morning Promotion" },
                    { time: "Tomorrow 1:00 PM", pages: 25, content: "Afternoon Product Posts" },
                    { time: "Wed 10:00 AM", pages: 70, content: "Weekly Newsletter" },
                  ].map((item,i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 0", borderBottom: "1px solid #1a1e26" }}>
                      <div><div style={{ fontSize: 13, fontWeight: 500 }}>{item.content}</div><div style={{ fontSize: 11, color: "#4a5568", marginTop: 2 }}>{item.time} • {item.pages} pages</div></div>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button className="btn-ghost" style={{ fontSize: 10, padding: "4px 8px" }}>✏️</button>
                        <button className="btn-ghost" style={{ fontSize: 10, padding: "4px 8px", color: "#ef4444" }}>✕</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card">
                <div style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 16, fontFamily: "Space Mono" }}>OPTIMAL POSTING TIMES — AI RECOMMENDED</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 8 }}>
                  {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(day => (
                    <div key={day} style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 11, color: "#6b7280", marginBottom: 8, fontFamily: "Space Mono" }}>{day}</div>
                      {["9am","12pm","3pm","6pm","9pm"].map(time => {
                        const v = Math.random();
                        return <div key={time} title={`${day} ${time}`} style={{ height: 28, background: v>0.55?`rgba(24,119,242,${v})`:"#1a1e26", borderRadius: 4, marginBottom: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: v>0.55?"white":"#2a3548", cursor: "pointer" }}>{v>0.65?time:""}</div>;
                      })}
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: 11, color: "#374151", marginTop: 10 }}>Darker = higher engagement potential</div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
