
import { useEffect, useState } from "react";
import "./App.css";
import { authService } from "./services/authService";
import DecisionFlowchart from "./components/DecisionFlowchart";
const API = "http://localhost:8080";

function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

function safeText(value, fallback = "") {
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  return fallback;
}

export default function App() {
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [authMode, setAuthMode] = useState("login");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  const [authForm, setAuthForm] = useState({
    name: "",
    userCode: "",
    privateCode: "",
  });

  const [page, setPage] = useState("dashboard");
  const [situation, setSituation] = useState("");
  const [options, setOptions] = useState("");
  const [goals, setGoals] = useState("");
  const [constraints, setConstraints] = useState("");
  const [result, setResult] = useState(null);
  const [selected, setSelected] = useState(0);
  const [decisions, setDecisions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");

  const aiData =
    result?.data && typeof result.data === "object"
      ? result.data
      : {};

  const possibilities = safeArray(aiData.possibilities);

  // Restore an existing session on page load.
  useEffect(() => {
    let active = true;

    authService.getCurrentUser()
      .then((data) => {
        if (active) setUser(data);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });

    return () => {
      active = false;
    };
  }, []);

  // Load only the signed-in user's decisions.
  async function loadDecisions() {
    try {
      const response = await fetch(
        `${API}/api/decisions/page?page=0&size=100&sortBy=createdAt&direction=desc`,
        { credentials: "include" }
      );

      if (!response.ok) {
        if (response.status === 401) setUser(null);
        throw new Error("Could not load decisions.");
      }

      const data = await response.json();
      setDecisions(safeArray(data.content));
    } catch (err) {
      console.error("Decision loading error:", err);
      setDecisions([]);
    }
  }

  useEffect(() => {
    if (user) loadDecisions();
    else setDecisions([]);
  }, [user]);

  async function submitAuth(event) {
    event.preventDefault();
    setAuthLoading(true);
    setAuthError("");

    try {
      const details = authMode === "register"
        ? {
            name: authForm.name.trim(),
            userCode: authForm.userCode.trim(),
            privateCode: authForm.privateCode,
          }
        : {
            userCode: authForm.userCode.trim(),
            privateCode: authForm.privateCode,
          };

      if (authMode === "register" && authForm.privateCode.length < 10) {
        throw new Error("Your private code must contain at least 10 characters.");
      }

      const data = authMode === "register"
        ? await authService.register(details)
        : await authService.login(details);

      setUser(data);
      setAuthForm({ name: "", userCode: "", privateCode: "" });
    } catch (err) {
      setAuthError(err.message || "Authentication failed.");
    } finally {
      setAuthLoading(false);
    }
  }

  async function logout() {
    try {
      await authService.logout();
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      setUser(null);
      setDecisions([]);
      setResult(null);
      setPage("dashboard");
    }
  }

  async function generatePossibilities(event) {
    event.preventDefault();

    if (situation.trim().length < 10) {
      setError("Please describe your situation in at least 10 characters.");
      return;
    }

    setLoading(true);
    setError("");
    setSaveMessage("");
    setResult(null);
    setSelected(0);

    try {
      const response = await fetch(`${API}/api/ai/possibilities`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          situation: situation.trim(),
          existing_options: options
            .split("\n")
            .map((item) => item.trim())
            .filter(Boolean),
          goals: goals.trim(),
          constraints: constraints.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || data.detail || "AI generation failed."
        );
      }

      if (!data || typeof data !== "object") {
        throw new Error("Invalid response received from AI service.");
      }

      setResult(data);
      setPage("explore");
    } catch (err) {
      setError(err.message || "Unable to connect to the AI service.");
    } finally {
      setLoading(false);
    }
  }

  async function saveDecision() {
    if (!situation.trim()) {
      setSaveMessage("No decision available to save.");
      return;
    }

    setSaving(true);
    setSaveMessage("");

    try {
      const response = await fetch(`${API}/api/decisions`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: situation.trim().slice(0, 150),
          description: situation.trim(),
          decisionType: "PERSONAL",
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Could not save your decision.");
      }

      setSaveMessage("Decision saved successfully!");
      await loadDecisions();
    } catch (err) {
      setSaveMessage(err.message);
    } finally {
      setSaving(false);
    }
  }

  function startNewDecision() {
    setSituation("");
    setOptions("");
    setGoals("");
    setConstraints("");
    setResult(null);
    setSelected(0);
    setError("");
    setSaveMessage("");
    setPage("create");
  }

  function navigate(nextPage) {
    if (nextPage === "explore" && !result) return;
    setPage(nextPage);
  }

  if (checkingSession) {
    return (
      <div className="screen-center">
        <div className="loading-mark">D</div>
        <p>Preparing your decision space...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="auth-screen">
        <div className="auth-decoration">
          <div className="auth-orbit orbit-one" />
          <div className="auth-orbit orbit-two" />
          <div className="auth-brand">
            <div className="brand-icon">D</div>
            <span>Decision<strong>Helper</strong></span>
          </div>
          <div className="auth-message">
            <span className="eyebrow">A CLEARER WAY FORWARD</span>
            <h1>Good decisions begin with <em>better questions.</em></h1>
            <p>
              Explore possibilities, understand trade-offs and find a
              direction that makes sense for you.
            </p>
            <div className="auth-points">
              <span>✦ Explore different paths</span>
              <span>✦ Compare what matters</span>
              <span>✦ Keep your decisions organised</span>
            </div>
          </div>
          <div className="auth-footer">THINK CLEARLY. CHOOSE WISELY.</div>
        </div>

        <div className="auth-panel">
          <form className="auth-card" onSubmit={submitAuth}>
            <span className="eyebrow">YOUR PERSONAL WORKSPACE</span>
            <h2>
              {authMode === "login" ? "Welcome back." : "Create your space."}
            </h2>
            <p className="auth-subtitle">
              {authMode === "login"
                ? "Sign in with your user code to continue."
                : "Set up your account with a name and unique user code."}
            </p>

            {authMode === "register" && (
              <label>
                Your name
                <input
                  required
                  minLength={2}
                  maxLength={60}
                  value={authForm.name}
                  onChange={(e) =>
                    setAuthForm({ ...authForm, name: e.target.value })
                  }
                  placeholder="Enter your name"
                />
              </label>
            )}

            <label>
              User code
              <input
                required
                minLength={3}
                maxLength={100}
                value={authForm.userCode}
                onChange={(e) =>
                  setAuthForm({ ...authForm, userCode: e.target.value })
                }
                placeholder="Choose or enter your user code"
                autoComplete="username"
              />
            </label>

            <label>
              Private code
              <input
                required
                minLength={authMode === "register" ? 10 : 1}
                type="password"
                value={authForm.privateCode}
                onChange={(e) =>
                  setAuthForm({ ...authForm, privateCode: e.target.value })
                }
                placeholder={authMode === "register"
                  ? "At least 10 characters"
                  : "Enter your private code"}
                autoComplete={authMode === "register" ? "new-password" : "current-password"}
              />
            </label>

            {authError && <div className="error-box">{authError}</div>}

            <button className="primary-btn auth-submit" disabled={authLoading}>
              {authLoading
                ? "Please wait..."
                : authMode === "login"
                  ? "Enter my workspace"
                  : "Create my account"}
              <span>↗</span>
            </button>

            <p className="auth-switch">
              {authMode === "login"
                ? "New to Decision Helper?"
                : "Already have an account?"}
              <button
                type="button"
                onClick={() => {
                  setAuthMode(authMode === "login" ? "register" : "login");
                  setAuthError("");
                }}
              >
                {authMode === "login" ? "Create account" : "Sign in"}
              </button>
            </p>

            <p className="privacy-note">
              Your private code is used for sign-in. Keep it confidential.
            </p>
          </form>
        </div>
      </div>
    );
  }

  const pageTitle = {
    dashboard: "Dashboard",
    create: "New Decision",
    explore: "Explore Options",
    history: "Decision History",
  }[page];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">D</div>
          <div>
            <h2>Decision<span>Helper</span></h2>
            <small>Think clearly. Choose wisely.</small>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>
        <nav>
          <button className={`nav-item ${page === "dashboard" ? "active" : ""}`}
            onClick={() => navigate("dashboard")}>
            ◫ <span>Dashboard</span>
          </button>
          <button className={`nav-item ${page === "create" ? "active" : ""}`}
            onClick={startNewDecision}>
            ＋ <span>New Decision</span>
          </button>
          <button className={`nav-item ${page === "explore" ? "active" : ""}`}
            disabled={!result}
            onClick={() => navigate("explore")}>
            ✧ <span>Explore Options</span>
          </button>
          <button className={`nav-item ${page === "history" ? "active" : ""}`}
            onClick={() => navigate("history")}>
            ◷ <span>Decision History</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-mini">
            <div className="avatar">{user.name?.charAt(0)?.toUpperCase() || "U"}</div>
            <div className="profile-copy">
              <strong>{user.name}</strong>
              <small>@{user.userCode}</small>
            </div>
          </div>
          <button className="logout-btn" onClick={logout}>↪ Sign out</button>
          <div className="version">DECISION HELPER · 2.0</div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace / </span>
            <strong>{pageTitle}</strong>
          </div>
          <div className="topbar-right">
            <span className="avatar">
              {user.name?.charAt(0)?.toUpperCase() || "U"}
            </span>
            <span>{user.name}</span>
          </div>
        </header>

        {page === "dashboard" && (
          <section className="content">
            <div className="welcome-row">
              <div>
                <span className="eyebrow">YOUR DECISION SPACE</span>
                <h1>Make your next move <span>with clarity.</span></h1>
                <p>Welcome, {user.name}. Turn confusing situations into possibilities you can understand and compare.</p>
              </div>
              <button className="primary-btn" onClick={startNewDecision}>＋ New Decision</button>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <span>Total decisions</span>
                <strong>{decisions.length}</strong>
                <small>Saved in your workspace</small>
              </div>
              <div className="stat-card">
                <span>AI exploration</span>
                <strong className="stat-green">Ready</strong>
                <small>Generate possibilities locally</small>
              </div>
              <div className="stat-card">
                <span>Current possibilities</span>
                <strong>{possibilities.length}</strong>
                <small>In this exploration</small>
              </div>
            </div>

            <div className="section-heading">
              <div><h2>Start exploring</h2><p>Choose a starting point for your next decision.</p></div>
            </div>

            <div className="action-grid">
              <button className="action-card" onClick={startNewDecision}>
                <div className="action-icon burgundy">✧</div>
                <h3>Describe a problem</h3>
                <p>Explain your situation in your own words. You don't need to know all your options.</p>
                <span>Start here ↗</span>
              </button>
              <button className="action-card" onClick={() => navigate("history")}>
                <div className="action-icon gold">◷</div>
                <h3>Review decisions</h3>
                <p>Return to decisions you've previously saved in your workspace.</p>
                <span>View history ↗</span>
              </button>
              <button className="action-card" onClick={() => navigate("explore")}>
                <div className="action-icon ivory">◇</div>
                <h3>Explore possibilities</h3>
                <p>Review AI suggestions, trade-offs, requirements and uncertainties.</p>
                <span>Explore options ↗</span>
              </button>
            </div>

            <div className="section-heading history-heading">
              <div><h2>Recent decisions</h2><p>Your latest saved work.</p></div>
              <button className="text-btn" onClick={() => navigate("history")}>View all →</button>
            </div>
            <DecisionList decisions={decisions.slice(0, 4)} />
          </section>
        )}

        {page === "create" && (
          <section className="content form-content">
            <span className="eyebrow">STEP 01 · UNDERSTAND</span>
            <h1>What are you <span>thinking about?</span></h1>
            <p className="page-description">
              Describe the situation. Our AI will help uncover possible paths,
              including ones you may not have considered.
            </p>

            <form className="decision-form" onSubmit={generatePossibilities}>
              <label>Describe your situation <span className="required">*</span></label>
              <textarea required minLength={10} maxLength={2000}
                value={situation} onChange={(e) => setSituation(e.target.value)}
                placeholder="Explain the problem, opportunity or choice you're facing..." />
              <div className="char-count">{situation.length}/2000 characters</div>

              <label>Your existing options <span className="optional">OPTIONAL</span></label>
              <textarea className="small-textarea" value={options}
                onChange={(e) => setOptions(e.target.value)}
                placeholder={"Enter one option per line...\nExample: AI/ML Engineering\nFull Stack Development"} />

              <div className="two-columns">
                <div>
                  <label>What do you want to achieve?</label>
                  <textarea className="small-textarea" value={goals}
                    onChange={(e) => setGoals(e.target.value)}
                    placeholder="Your goals and priorities..." />
                </div>
                <div>
                  <label>Any limitations?</label>
                  <textarea className="small-textarea" value={constraints}
                    onChange={(e) => setConstraints(e.target.value)}
                    placeholder="Time, budget, skills or other constraints..." />
                </div>
              </div>

              {error && <div className="error-box">{error}</div>}

              <div className="form-footer">
                <span>✧ Suggestions are possibilities, not predictions.</span>
                <button className="primary-btn" type="submit"
                  disabled={loading || situation.trim().length < 10}>
                  {loading ? "Exploring possibilities..." : "Discover Possibilities ↗"}
                </button>
              </div>
              {loading && (
                <div className="generation-note">
                  <span className="generation-pulse" />
                  Understanding your situation and exploring possible paths...
                </div>
              )}
            </form>
          </section>
        )}

        {page === "explore" && (
          <section className="content">
            <span className="eyebrow">STEP 02 · DISCOVER</span>
            <h1>Your possible <span>paths.</span></h1>
            <p className="page-description">
              {safeText(aiData.understanding, "Explore the alternatives available to you.")}
            </p>

            {possibilities.length === 0 ? (
              <div className="empty-state">
                <h2>No possibilities generated yet</h2>
                <p>Describe a situation first to explore possible paths.</p>
                <button className="primary-btn" onClick={startNewDecision}>Start a decision</button>
              </div>
            ) : (
              <>
                <div className="result-banner">
                  ✧ AI-generated suggestions · Not guaranteed outcomes.
                </div>

                <div className="possibility-layout">
                  <div className="possibility-list">
                    {possibilities.map((option, index) => (
                      <button key={index}
                        className={`possibility-card ${selected === index ? "selected" : ""}`}
                        onClick={() => setSelected(index)}>
                        <div className="option-number">{String(index + 1).padStart(2, "0")}</div>
                        <div>
                          <h3>{safeText(option?.name, `Possibility ${index + 1}`)}</h3>
                          <p>{safeText(option?.description)}</p>
                          <span>View details ↗</span>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="option-detail">
                    {possibilities[selected]
                      ? <OptionDetails option={possibilities[selected]} />
                      : <div className="detail-placeholder"><div>◇</div><h3>Select an option</h3></div>}
                  </div>
                </div>

                <div className="insight-grid">
                  <InsightCard title="Additional thoughts" items={aiData.additional_thoughts} />
                  <InsightCard title="Questions to consider" items={aiData.questions_to_consider} />
                  <InsightCard title="Uncertainties" items={aiData.uncertainties} />
                </div>
                <DecisionFlowchart
  possibilities={possibilities}
  title="Explore Your Decision Paths"
/>

                <div className="save-row">
                  <p>Your final decision remains yours. Review and verify suggestions before acting on them.</p>
                  <button className="primary-btn" onClick={saveDecision} disabled={saving}>
                    {saving ? "Saving..." : "Save this decision ♡"}
                  </button>
                </div>
                {saveMessage && <div className="result-banner">{saveMessage}</div>}
              </>
            )}
          </section>
        )}

        {page === "history" && (
          <section className="content">
            <span className="eyebrow">YOUR WORKSPACE</span>
            <h1>Decision <span>history.</span></h1>
            <p className="page-description">All the decisions you've saved so far.</p>
            <DecisionList decisions={decisions} />
            <button className="primary-btn history-new" onClick={startNewDecision}>＋ New Decision</button>
          </section>
        )}
      </main>
    </div>
  );
}

function DecisionList({ decisions }) {
  const items = safeArray(decisions);

  if (!items.length) {
    return <div className="empty-state"><h3>No saved decisions yet</h3><p>Your saved decisions will appear here.</p></div>;
  }

  return (
    <div className="decision-list">
      {items.map((decision, index) => (
        <div className="decision-row" key={decision?.id ?? index}>
          <div className="decision-row-icon">◇</div>
          <div className="decision-row-info">
            <strong>{safeText(decision?.title, "Untitled decision")}</strong>
            <span>{safeText(decision?.decisionType, "Decision")} · {decision?.createdAt ? new Date(decision.createdAt).toLocaleDateString() : "Saved"}</span>
          </div>
          <span className="saved-label">Saved</span>
        </div>
      ))}
    </div>
  );
}

function OptionDetails({ option }) {
  if (!option || typeof option !== "object") return <p>Option details are unavailable.</p>;

  return (
    <div>
      <span className="eyebrow">OPTION DETAILS</span>
      <h2>{safeText(option.name, "Unnamed possibility")}</h2>
      <p className="detail-description">{safeText(option.description, "No description available.")}</p>
      <div className="reason-box">
        <strong>Why consider this?</strong>
        <p>{safeText(option.reason, "No reason provided.")}</p>
      </div>
      <DetailList title="Advantages" items={option.advantages} />
      <DetailList title="Disadvantages" items={option.disadvantages} />
      <DetailList title="Requirements" items={option.requirements} />
      <DetailList title="Risks" items={option.risks} />
    </div>
  );
}

function DetailList({ title, items }) {
  const values = safeArray(items);
  return (
    <div className="detail-list">
      <h4>{title}</h4>
      {values.length
        ? <ul>{values.map((item, index) => <li key={index}>{safeText(item, "Information unavailable")}</li>)}</ul>
        : <p>Not specified.</p>}
    </div>
  );
}

function InsightCard({ title, items }) {
  const values = safeArray(items);
  return (
    <div className="insight-card">
      <h3>{title}</h3>
      {values.length
        ? <ul>{values.map((item, index) => <li key={index}>{safeText(item, "Information unavailable")}</li>)}</ul>
        : <p>Nothing additional provided.</p>}
    </div>
  );
}
