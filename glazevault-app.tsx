import { useState } from "react";

const theme = {
  clay: "#C4714A", ash: "#E8E0D5", smoke: "#6B6460",
  ember: "#8B3A2A", cream: "#F5EFE6", char: "#2A2420",
  sage: "#7A8C6E", glaze: "#4A7C8B", gold: "#C4914A",
};

const LEVELS = [
  { level: 1, name: "Clay", emoji: "🪨", color: "#A0856B", nextAt: 100, perks: "Basic single-color glazes" },
  { level: 2, name: "Bisque", emoji: "🌿", color: "#7A8C6E", nextAt: 300, perks: "Layered & mixed glazes" },
  { level: 3, name: "Stoneware", emoji: "🔥", color: "#C4714A", nextAt: 700, perks: "Advanced surfaces + AI Generator" },
  { level: 4, name: "Porcelain", emoji: "⚡", color: "#4A7C8B", nextAt: 1500, perks: "Japanese & Chinese heritage recipes" },
  { level: 5, name: "Master", emoji: "👑", color: "#C4914A", nextAt: 9999, perks: "All recipes + submission rights" },
];

const RECIPE_TIERS = [
  { level: 1, label: "🪨 Beginner", color: "#A0856B", recipes: [
    { id: 1, name: "Simple Celadon", cone: "10R", atmosphere: "Reduction", color: "#8FB3A8", ingredients: [{ name: "Custer Feldspar", amount: 40 }, { name: "Silica", amount: 30 }, { name: "Whiting", amount: 20 }, { name: "EPK Kaolin", amount: 10 }], notes: "Classic pale green. Perfect starting glaze.", origin: "Modern standard" },
    { id: 2, name: "Cobalt Blue", cone: "10", atmosphere: "Oxidation", color: "#3A6B9C", ingredients: [{ name: "Custer Feldspar", amount: 45 }, { name: "Silica", amount: 30 }, { name: "Whiting", amount: 15 }, { name: "Cobalt Carbonate", amount: 2 }], notes: "Reliable bright blue. Great for beginners.", origin: "Modern standard" },
  ]},
  { level: 2, label: "🌿 Intermediate", color: "#7A8C6E", recipes: [
    { id: 3, name: "Iron Red Tenmoku", cone: "10R", atmosphere: "Reduction", color: "#8B3A2A", ingredients: [{ name: "Custer Feldspar", amount: 45 }, { name: "Silica", amount: 25 }, { name: "Whiting", amount: 15 }, { name: "Red Iron Oxide", amount: 15 }], notes: "Rich dark red with oil spot effect.", origin: "East Asian tradition" },
    { id: 4, name: "Layered Ash Matte", cone: "10R", atmosphere: "Reduction", color: "#C8B89A", ingredients: [{ name: "Wood Ash", amount: 40 }, { name: "Feldspar", amount: 35 }, { name: "Silica", amount: 15 }, { name: "Ball Clay", amount: 10 }], notes: "Apply thick. Beautiful crawling and texture.", origin: "Korean onggi tradition" },
  ]},
  { level: 3, label: "🔥 Advanced", color: "#C4714A", recipes: [
    { id: 5, name: "Copper Red Jun", cone: "10R", atmosphere: "Heavy Reduction", color: "#9B3A3A", ingredients: [{ name: "Potash Feldspar", amount: 50 }, { name: "Silica", amount: 20 }, { name: "Whiting", amount: 15 }, { name: "Copper Carbonate", amount: 0.5 }, { name: "Tin Oxide", amount: 4.5 }], notes: "Breathtaking when successful.", origin: "Song Dynasty China, 960–1279 AD" },
  ]},
  { level: 4, label: "⚡ Porcelain", color: "#4A7C8B", recipes: [
    { id: 6, name: "Shino Momoyama", cone: "13R", atmosphere: "Reduction", color: "#E8C9A0", ingredients: [{ name: "Nepheline Syenite", amount: 75 }, { name: "OM-4 Ball Clay", amount: 25 }, { name: "Soda Ash", amount: 10 }], notes: "Original Momoyama period shino.", origin: "Mino Province, Japan · 1573–1615" },
  ]},
  { level: 5, label: "👑 Master", color: "#C4914A", recipes: [
    { id: 7, name: "Yaobian Jian Ware", cone: "13R", atmosphere: "Heavy Reduction", color: "#1A1A2E", ingredients: [{ name: "Local Fujian Clay", amount: 70 }, { name: "Iron-rich Slip", amount: 20 }, { name: "Natural Ash", amount: 10 }], notes: "Only a handful of potters alive can reproduce this.", origin: "Jian Kiln · Song Dynasty 960–1279 AD" },
  ]},
];

const sampleJournals = [
  { id: 1, date: "2024-03-10", title: "Spring Reduction — Best firing this year", kilnType: "Gas Kiln", cone: "10R", atmosphere: "Reduction", topTemp: "1305°C", duration: "8h 30m", pieces: 12, glazesUsed: ["Celadon Matte"], outcome: "success", isPublic: true, mood: "🔥", notes: "Started reduction at cone 08. Beautiful celadons came out.", nextTime: "Try heavier reduction on tenmoku.", rating: 5 },
  { id: 2, date: "2024-02-28", title: "Tenmoku test — crawling issue", kilnType: "Gas Kiln", cone: "10R", atmosphere: "Reduction", topTemp: "1300°C", duration: "9h 00m", pieces: 8, glazesUsed: ["Iron Red Tenmoku"], outcome: "issue", isPublic: false, mood: "😤", notes: "Heavy reduction too early. Some crawling.", nextTime: "Delay reduction to cone 08.", rating: 2 },
];

const currentUser = { name: "You", avatar: "👤", points: 245, level: 2, stats: { recipes: 8, firings: 5, posts: 6, tests: 4, verified: 3 }, recentActivity: [{ action: "Shared firing result", points: 20, time: "2h ago" }, { action: "Added recipe", points: 5, time: "1d ago" }] };

export default function GlazeVaultApp() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [journals, setJournals] = useState(sampleJournals);
  const [selectedJournal, setSelectedJournal] = useState(null);
  const [showNewJournal, setShowNewJournal] = useState(false);
  const [user] = useState(currentUser);

  const userLevel = LEVELS[user.level - 1];
  const nextLevel = LEVELS[user.level] || null;
  const prevPts = LEVELS[user.level - 2]?.nextAt || 0;
  const progress = nextLevel ? ((user.points - prevPts) / (nextLevel.nextAt - prevPts)) * 100 : 100;

  return (
    <div style={{ minHeight: "100vh", background: theme.cream, fontFamily: "'Georgia', serif", color: theme.char, maxWidth: 480, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ background: theme.char, padding: "18px 24px 14px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: "bold", color: theme.clay, letterSpacing: "0.08em" }}>🔒 GLAZEVAULT</div>
            <div style={{ fontSize: 10, color: theme.smoke, letterSpacing: "0.2em", marginTop: 1 }}>THE POTTER'S VAULT</div>
          </div>
          <div onClick={() => setActiveTab("profile")} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 12, color: userLevel.color, fontWeight: "bold" }}>{userLevel.emoji} {userLevel.name}</div>
              <div style={{ fontSize: 10, color: theme.smoke }}>{user.points} pts</div>
            </div>
            <div style={{ background: userLevel.color, borderRadius: "50%", width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>{user.avatar}</div>
          </div>
        </div>
        <div style={{ marginTop: 10, height: 3, background: "rgba(255,255,255,0.1)", borderRadius: 2 }}>
          <div style={{ height: "100%", width: `${Math.min(progress, 100)}%`, background: userLevel.color, borderRadius: 2 }} />
        </div>
      </div>

      <div style={{ paddingBottom: 80 }}>
        {activeTab === "dashboard" && <Dashboard user={user} userLevel={userLevel} nextLevel={nextLevel} progress={progress} journals={journals} onSelectJournal={setSelectedJournal} setActiveTab={setActiveTab} />}
        {activeTab === "recipes" && <RecipeTiers userLevel={user.level} onSelect={setSelectedRecipe} />}
        {activeTab === "generator" && <GlazeGenerator userLevel={user.level} />}
        {activeTab === "journal" && <FiringJournal journals={journals} onSelect={setSelectedJournal} onNew={() => setShowNewJournal(true)} showNew={showNewJournal} setShowNew={setShowNewJournal} onSave={(j) => { setJournals([j, ...journals]); setShowNewJournal(false); }} />}
        {activeTab === "profile" && <Profile user={user} userLevel={userLevel} nextLevel={nextLevel} progress={progress} />}
      </div>

      {selectedRecipe && <RecipeDetail recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />}
      {selectedJournal && <JournalDetail journal={selectedJournal} onClose={() => setSelectedJournal(null)} />}

      <nav style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 480, background: theme.char, display: "flex", borderTop: `2px solid ${theme.ember}` }}>
        {[
          { id: "dashboard", icon: "⊞", label: "Home" },
          { id: "recipes", icon: "◈", label: "Vault" },
          { id: "generator", icon: "✦", label: "AI Gen" },
          { id: "journal", icon: "📔", label: "Journal" },
          { id: "profile", icon: "👤", label: "Profile" },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ flex: 1, padding: "10px 2px 12px", background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, color: activeTab === tab.id ? theme.clay : theme.smoke, position: "relative" }}>
            {tab.id === "generator" && <div style={{ position: "absolute", top: 6, right: "50%", transform: "translateX(8px)", width: 6, height: 6, borderRadius: "50%", background: theme.clay }} />}
            <span style={{ fontSize: 18 }}>{tab.icon}</span>
            <span style={{ fontSize: 9, letterSpacing: "0.08em" }}>{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

// ─── AI GLAZE GENERATOR ────────────────────────────────────────────
function GlazeGenerator({ userLevel }) {
  const [form, setForm] = useState({ color: "", cone: "10", atmosphere: "Reduction", surface: "Matte", notes: "" });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const locked = userLevel < 3;

  const generate = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const prompt = `You are an expert pottery glaze chemist with decades of experience. Generate a detailed glaze recipe based on these requirements:
- Desired color/effect: ${form.color}
- Cone: ${form.cone}
- Atmosphere: ${form.atmosphere}
- Surface finish: ${form.surface}
- Additional notes: ${form.notes || "none"}

Respond ONLY with a JSON object (no markdown, no backticks) in this exact format:
{
  "name": "Recipe name",
  "description": "1-2 sentence description of the glaze effect",
  "ingredients": [
    {"name": "Material name", "amount": 40},
    {"name": "Material name", "amount": 30}
  ],
  "totalAmount": 100,
  "applicationTips": "How to apply this glaze",
  "firingNotes": "Specific firing advice",
  "expectedResult": "What to expect when fired",
  "difficulty": "Beginner / Intermediate / Advanced",
  "colorHex": "#8FB3A8"
}
Make sure ingredients add up to 100. Use real ceramic materials (feldspar, silica, whiting, kaolin, etc).`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }]
        })
      });
      const data = await response.json();
      const text = data.content.map(i => i.text || "").join("");
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setResult(parsed);
    } catch (err) {
      setError("Generation failed. Please try again.");
    }
    setLoading(false);
  };

  if (locked) {
    return (
      <div style={{ padding: 20 }}>
        <div style={{ fontSize: 20, fontWeight: "bold", marginBottom: 6 }}>✦ AI Glaze Generator</div>
        <div style={{ background: theme.char, borderRadius: 16, padding: 28, textAlign: "center", marginTop: 20 }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div>
          <div style={{ fontSize: 18, fontWeight: "bold", color: theme.clay, marginBottom: 10 }}>Stoneware Level Required</div>
          <div style={{ fontSize: 14, color: theme.smoke, lineHeight: 1.7, marginBottom: 20 }}>
            The AI Glaze Generator is unlocked at 🔥 Stoneware level (700 pts). Keep contributing to the community!
          </div>
          <div style={{ background: "rgba(196,113,74,0.15)", borderRadius: 12, padding: 16 }}>
            <div style={{ fontSize: 13, color: theme.ash, marginBottom: 8 }}>Your progress</div>
            <div style={{ fontSize: 22, fontWeight: "bold", color: theme.clay }}>245 / 700 pts</div>
            <div style={{ height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 4, marginTop: 10 }}>
              <div style={{ height: "100%", width: "35%", background: theme.clay, borderRadius: 4 }} />
            </div>
          </div>
          <div style={{ marginTop: 16, fontSize: 12, color: theme.smoke }}>
            💡 Log a firing (+10pts) · Share a test result (+20pts) · Post in community (+15pts)
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <div style={{ fontSize: 20, fontWeight: "bold", marginBottom: 4 }}>✦ AI Glaze Generator</div>
      <div style={{ fontSize: 13, color: theme.smoke, marginBottom: 20, fontStyle: "italic" }}>
        Describe what you want — AI suggests a recipe
      </div>

      {/* Form */}
      <div style={{ background: "white", borderRadius: 16, padding: 20, marginBottom: 16, border: `1px solid ${theme.ash}` }}>

        {/* Color/Effect */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 11, color: theme.smoke, marginBottom: 6, letterSpacing: "0.1em" }}>DESIRED COLOR / EFFECT</div>
          <input
            placeholder="e.g. pale celadon green, oil spot, copper red, matte white..."
            value={form.color}
            onChange={e => set("color", e.target.value)}
            style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: `1px solid ${theme.ash}`, fontSize: 14, fontFamily: "Georgia, serif", background: theme.cream, boxSizing: "border-box" }}
          />
        </div>

        {/* Cone + Atmosphere */}
        <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: theme.smoke, marginBottom: 6, letterSpacing: "0.1em" }}>CONE</div>
            <select value={form.cone} onChange={e => set("cone", e.target.value)} style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: `1px solid ${theme.ash}`, fontSize: 14, fontFamily: "Georgia, serif", background: theme.cream }}>
              {["06", "04", "02", "6", "8", "10", "10R", "12", "13"].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: theme.smoke, marginBottom: 6, letterSpacing: "0.1em" }}>ATMOSPHERE</div>
            <select value={form.atmosphere} onChange={e => set("atmosphere", e.target.value)} style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: `1px solid ${theme.ash}`, fontSize: 14, fontFamily: "Georgia, serif", background: theme.cream }}>
              {["Oxidation", "Reduction", "Heavy Reduction", "Neutral", "Soda", "Salt"].map(a => <option key={a}>{a}</option>)}
            </select>
          </div>
        </div>

        {/* Surface */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 11, color: theme.smoke, marginBottom: 8, letterSpacing: "0.1em" }}>SURFACE FINISH</div>
          <div style={{ display: "flex", gap: 8 }}>
            {["Matte", "Satin", "Glossy", "Textured"].map(s => (
              <button key={s} onClick={() => set("surface", s)} style={{ flex: 1, padding: "8px 4px", borderRadius: 8, border: `1px solid ${form.surface === s ? theme.clay : theme.ash}`, background: form.surface === s ? theme.clay : "none", color: form.surface === s ? "white" : theme.char, fontSize: 12, cursor: "pointer", fontFamily: "Georgia, serif" }}>{s}</button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: theme.smoke, marginBottom: 6, letterSpacing: "0.1em" }}>ADDITIONAL NOTES (optional)</div>
          <input
            placeholder="e.g. no toxic materials, specific clay body, special effects..."
            value={form.notes}
            onChange={e => set("notes", e.target.value)}
            style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: `1px solid ${theme.ash}`, fontSize: 14, fontFamily: "Georgia, serif", background: theme.cream, boxSizing: "border-box" }}
          />
        </div>

        <button
          onClick={generate}
          disabled={loading || !form.color}
          style={{ width: "100%", padding: "14px", borderRadius: 12, border: "none", background: form.color ? theme.clay : theme.ash, color: "white", fontSize: 15, cursor: form.color ? "pointer" : "not-allowed", fontFamily: "Georgia, serif", fontWeight: "bold", letterSpacing: "0.05em" }}
        >
          {loading ? "✦ Generating..." : "✦ Generate Recipe"}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div style={{ background: "#FFF0F0", borderRadius: 12, padding: 14, border: `1px solid ${theme.ember}`, fontSize: 13, color: theme.ember, marginBottom: 16 }}>
          ⚠️ {error}
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div style={{ background: theme.char, borderRadius: 16, padding: 28, textAlign: "center", marginBottom: 16 }}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>✦</div>
          <div style={{ fontSize: 14, color: theme.ash }}>AI is formulating your glaze...</div>
          <div style={{ fontSize: 12, color: theme.smoke, marginTop: 6 }}>Analyzing materials & chemistry</div>
        </div>
      )}

      {/* Result */}
      {result && (
        <div style={{ background: "white", borderRadius: 16, border: `2px solid ${theme.clay}`, overflow: "hidden", marginBottom: 16 }}>
          {/* Result header */}
          <div style={{ background: theme.char, padding: "18px 20px", display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 52, height: 52, borderRadius: 12, background: result.colorHex || theme.clay, flexShrink: 0, boxShadow: "inset 0 3px 6px rgba(0,0,0,0.3)" }} />
            <div>
              <div style={{ fontSize: 18, fontWeight: "bold", color: theme.ash }}>{result.name}</div>
              <div style={{ fontSize: 12, color: theme.smoke, marginTop: 2 }}>Cone {form.cone} · {form.atmosphere} · {result.difficulty}</div>
            </div>
          </div>

          <div style={{ padding: 20 }}>
            {/* Description */}
            <div style={{ fontSize: 14, lineHeight: 1.7, color: theme.smoke, marginBottom: 18, fontStyle: "italic" }}>
              {result.description}
            </div>

            {/* Ingredients */}
            <div style={{ fontSize: 12, color: theme.smoke, letterSpacing: "0.1em", marginBottom: 10 }}>INGREDIENTS</div>
            {result.ingredients?.map((ing, i) => (
              <div key={i} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 4 }}>
                  <span>{ing.name}</span>
                  <span style={{ fontWeight: "bold" }}>{ing.amount}%</span>
                </div>
                <div style={{ height: 6, background: theme.ash, borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${ing.amount}%`, background: theme.clay, borderRadius: 3 }} />
                </div>
              </div>
            ))}

            {/* Info boxes */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 18 }}>
              {[
                { icon: "🖌️", label: "APPLICATION", text: result.applicationTips },
                { icon: "🔥", label: "FIRING", text: result.firingNotes },
                { icon: "✨", label: "EXPECTED RESULT", text: result.expectedResult },
              ].map(box => (
                <div key={box.label} style={{ background: theme.cream, borderRadius: 10, padding: 14, border: `1px solid ${theme.ash}` }}>
                  <div style={{ fontSize: 10, color: theme.smoke, letterSpacing: "0.1em", marginBottom: 6 }}>{box.icon} {box.label}</div>
                  <div style={{ fontSize: 13, lineHeight: 1.6 }}>{box.text}</div>
                </div>
              ))}
            </div>

            {/* Save button */}
            <button style={{ width: "100%", marginTop: 18, padding: "13px", borderRadius: 12, border: "none", background: theme.clay, color: "white", fontSize: 14, cursor: "pointer", fontFamily: "Georgia, serif", fontWeight: "bold" }}>
              ◈ Save to My Vault (+5pts)
            </button>

            {/* Regenerate */}
            <button onClick={generate} style={{ width: "100%", marginTop: 10, padding: "11px", borderRadius: 12, border: `1px solid ${theme.ash}`, background: "none", color: theme.smoke, fontSize: 13, cursor: "pointer", fontFamily: "Georgia, serif" }}>
              ↻ Generate Another Variation
            </button>
          </div>
        </div>
      )}

      {/* Tips */}
      {!result && !loading && (
        <div style={{ background: theme.char, borderRadius: 14, padding: 16 }}>
          <div style={{ fontSize: 12, color: theme.smoke, letterSpacing: "0.1em", marginBottom: 10 }}>TRY THESE PROMPTS</div>
          {[
            "Pale celadon green, cone 10 reduction",
            "Matte white with texture, cone 6 oxidation",
            "Deep oil spot tenmoku, cone 10 heavy reduction",
            "Copper red, no toxic materials",
          ].map(tip => (
            <div key={tip} onClick={() => set("color", tip)} style={{ padding: "10px 12px", borderRadius: 8, marginBottom: 6, background: "rgba(255,255,255,0.05)", cursor: "pointer", fontSize: 13, color: theme.ash }}>
              ↗ {tip}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── DASHBOARD ─────────────────────────────────────────────────────
function Dashboard({ user, userLevel, nextLevel, progress, journals, onSelectJournal, setActiveTab }) {
  return (
    <div style={{ padding: 20 }}>
      {/* Level Card */}
      <div style={{ background: theme.char, borderRadius: 16, padding: 20, marginBottom: 20, border: `1px solid ${userLevel.color}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 26 }}>{userLevel.emoji}</div>
            <div style={{ fontSize: 20, fontWeight: "bold", color: userLevel.color, marginTop: 4 }}>{userLevel.name}</div>
            <div style={{ fontSize: 12, color: theme.smoke }}>Level {user.level} · {user.points} pts</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: theme.smoke, marginBottom: 4 }}>ACCESS</div>
            <div style={{ fontSize: 12, color: theme.ash, maxWidth: 160, lineHeight: 1.5 }}>{userLevel.perks}</div>
          </div>
        </div>
        {nextLevel && (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: theme.smoke, marginBottom: 6 }}>
              <span>→ {nextLevel.emoji} {nextLevel.name}</span>
              <span>{user.points} / {nextLevel.nextAt} pts</span>
            </div>
            <div style={{ height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 4 }}>
              <div style={{ height: "100%", width: `${Math.min(progress, 100)}%`, background: userLevel.color, borderRadius: 4 }} />
            </div>
            {nextLevel.level === 3 && (
              <div style={{ marginTop: 10, fontSize: 11, color: theme.clay }}>🔓 Unlock: ✦ AI Glaze Generator at Stoneware!</div>
            )}
          </>
        )}
      </div>

      {/* AI Generator promo */}
      {user.level >= 3 ? (
        <div onClick={() => setActiveTab("generator")} style={{ background: `linear-gradient(135deg, ${theme.char}, #3A2E2A)`, borderRadius: 14, padding: 18, marginBottom: 20, cursor: "pointer", border: `1px solid ${theme.clay}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: "bold", color: theme.clay }}>✦ AI Glaze Generator</div>
              <div style={{ fontSize: 12, color: theme.smoke, marginTop: 4 }}>Describe it — AI formulates the recipe</div>
            </div>
            <div style={{ fontSize: 28 }}>→</div>
          </div>
        </div>
      ) : (
        <div style={{ background: theme.char, borderRadius: 14, padding: 18, marginBottom: 20, border: `1px dashed ${theme.smoke}`, opacity: 0.7 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: "bold", color: theme.smoke }}>🔒 AI Glaze Generator</div>
              <div style={{ fontSize: 12, color: theme.smoke, marginTop: 4 }}>Unlocks at 🔥 Stoneware (700 pts)</div>
            </div>
            <div style={{ fontSize: 11, color: theme.clay }}>{700 - user.points} pts away</div>
          </div>
        </div>
      )}

      {/* Earn points */}
      <div style={{ background: "white", borderRadius: 14, padding: 16, marginBottom: 20, border: `1px solid ${theme.ash}` }}>
        <div style={{ fontSize: 12, fontWeight: "bold", letterSpacing: "0.1em", color: theme.smoke, marginBottom: 10 }}>EARN POINTS</div>
        {[
          { action: "Log a firing", pts: "+10", icon: "🔥" },
          { action: "Share test result", pts: "+20", icon: "📸" },
          { action: "Post in community", pts: "+15", icon: "◎" },
          { action: "Verify a recipe", pts: "+25", icon: "✅" },
        ].map(item => (
          <div key={item.action} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: 8, marginBottom: 8, borderBottom: `1px solid ${theme.ash}` }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <span>{item.icon}</span>
              <span style={{ fontSize: 13 }}>{item.action}</span>
            </div>
            <span style={{ fontWeight: "bold", color: theme.sage, fontSize: 13 }}>{item.pts}</span>
          </div>
        ))}
      </div>

      {journals[0] && (
        <>
          <SectionHeader title="Last Firing" onSeeAll={() => setActiveTab("journal")} />
          <JournalCard journal={journals[0]} onClick={() => onSelectJournal(journals[0])} />
        </>
      )}
    </div>
  );
}

function SectionHeader({ title, onSeeAll }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
      <div style={{ fontSize: 12, fontWeight: "bold", letterSpacing: "0.12em", color: theme.smoke }}>{title.toUpperCase()}</div>
      <button onClick={onSeeAll} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, color: theme.clay, fontFamily: "Georgia, serif" }}>See all →</button>
    </div>
  );
}

// ─── RECIPE TIERS ──────────────────────────────────────────────────
function RecipeTiers({ userLevel, onSelect }) {
  const [openTier, setOpenTier] = useState(1);
  return (
    <div style={{ padding: 20 }}>
      <div style={{ fontSize: 20, fontWeight: "bold", marginBottom: 4 }}>🔒 The Vault</div>
      <div style={{ fontSize: 13, color: theme.smoke, marginBottom: 20, fontStyle: "italic" }}>Level up to unlock rarer recipes</div>
      {RECIPE_TIERS.map(tier => {
        const locked = tier.level > userLevel;
        const isOpen = openTier === tier.level;
        return (
          <div key={tier.level} style={{ marginBottom: 12 }}>
            <div onClick={() => !locked && setOpenTier(isOpen ? null : tier.level)} style={{ background: locked ? "#E0D8D0" : theme.char, borderRadius: isOpen ? "12px 12px 0 0" : 12, padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: locked ? "not-allowed" : "pointer", border: `1px solid ${locked ? theme.ash : tier.color}`, borderBottom: isOpen ? "none" : undefined }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 20 }}>{locked ? "🔒" : tier.label.split(" ")[0]}</span>
                <div>
                  <div style={{ fontWeight: "bold", fontSize: 14, color: locked ? theme.smoke : tier.color }}>{tier.label}</div>
                  <div style={{ fontSize: 11, color: locked ? "#B0A098" : theme.smoke }}>{tier.recipes.length} recipes · Level {tier.level} required</div>
                </div>
              </div>
              {!locked && <span style={{ color: tier.color }}>{isOpen ? "▲" : "▼"}</span>}
              {locked && <div style={{ fontSize: 11, color: theme.smoke }}>{LEVELS[tier.level - 1].name} required</div>}
            </div>
            {isOpen && !locked && (
              <div style={{ border: `1px solid ${tier.color}`, borderTop: "none", borderRadius: "0 0 12px 12px", overflow: "hidden" }}>
                {tier.recipes.map((recipe, i) => (
                  <div key={recipe.id} onClick={() => onSelect(recipe)} style={{ background: "white", padding: 16, cursor: "pointer", borderTop: i > 0 ? `1px solid ${theme.ash}` : "none", display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 10, background: recipe.color, flexShrink: 0, boxShadow: "inset 0 2px 4px rgba(0,0,0,0.2)" }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: "bold", fontSize: 14, marginBottom: 2 }}>{recipe.name}</div>
                      <div style={{ fontSize: 11, color: theme.smoke }}>{recipe.cone} · {recipe.atmosphere}</div>
                      <div style={{ fontSize: 10, color: tier.color, marginTop: 2, fontStyle: "italic" }}>{recipe.origin}</div>
                    </div>
                    <span style={{ color: theme.ash }}>›</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── PROFILE ───────────────────────────────────────────────────────
function Profile({ user, userLevel, nextLevel, progress }) {
  return (
    <div style={{ padding: 20 }}>
      <div style={{ background: theme.char, borderRadius: 16, padding: 24, marginBottom: 20, textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: 8 }}>{user.avatar}</div>
        <div style={{ fontSize: 20, fontWeight: "bold", color: theme.ash }}>{user.name}</div>
        <div style={{ fontSize: 15, color: userLevel.color, marginTop: 4 }}>{userLevel.emoji} {userLevel.name} · Level {user.level}</div>
        <div style={{ fontSize: 24, fontWeight: "bold", color: theme.clay, marginTop: 12 }}>{user.points} <span style={{ fontSize: 14, color: theme.smoke }}>points</span></div>
        {nextLevel && (
          <div style={{ marginTop: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: theme.smoke, marginBottom: 6 }}>
              <span>→ {nextLevel.emoji} {nextLevel.name}</span>
              <span>{nextLevel.nextAt - user.points} pts to go</span>
            </div>
            <div style={{ height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 4 }}>
              <div style={{ height: "100%", width: `${Math.min(progress, 100)}%`, background: userLevel.color, borderRadius: 4 }} />
            </div>
          </div>
        )}
      </div>

      <div style={{ fontSize: 12, fontWeight: "bold", letterSpacing: "0.1em", color: theme.smoke, marginBottom: 12 }}>LEVEL ROADMAP</div>
      {LEVELS.map(lv => {
        const achieved = user.level >= lv.level;
        const current = user.level === lv.level;
        return (
          <div key={lv.level} style={{ background: current ? theme.char : achieved ? "white" : "#F0EBE5", borderRadius: 12, padding: 14, marginBottom: 8, border: `1px solid ${current ? lv.color : achieved ? theme.ash : "#E0D5CC"}`, display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ fontSize: 22, opacity: achieved ? 1 : 0.4 }}>{lv.emoji}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: "bold", fontSize: 14, color: current ? lv.color : achieved ? theme.char : theme.smoke }}>
                {lv.name} {current && "← YOU"}
              </div>
              <div style={{ fontSize: 11, color: theme.smoke, marginTop: 2 }}>{lv.perks}</div>
            </div>
            <div style={{ fontSize: 11, color: achieved ? theme.sage : theme.smoke, fontWeight: "bold" }}>
              {achieved ? "✓" : `${lv.nextAt}pts`}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── FIRING JOURNAL ────────────────────────────────────────────────
function FiringJournal({ journals, onSelect, onNew, showNew, setShowNew, onSave }) {
  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
        <div style={{ fontSize: 20, fontWeight: "bold" }}>Firing Journal</div>
        <button onClick={onNew} style={{ background: theme.clay, color: "white", border: "none", borderRadius: 8, padding: "8px 14px", fontSize: 13, cursor: "pointer", fontFamily: "Georgia, serif" }}>+ New Entry</button>
      </div>
      <div style={{ fontSize: 13, color: theme.smoke, marginBottom: 20, fontStyle: "italic" }}>Your private firing diary</div>
      {showNew && <NewJournalForm onClose={() => setShowNew(false)} onSave={onSave} />}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {journals.map(j => <JournalCard key={j.id} journal={j} onClick={() => onSelect(j)} />)}
      </div>
    </div>
  );
}

function JournalCard({ journal, onClick }) {
  const stars = "★".repeat(journal.rating) + "☆".repeat(5 - journal.rating);
  return (
    <div onClick={onClick} style={{ background: "white", borderRadius: 14, padding: 18, cursor: "pointer", boxShadow: "0 1px 8px rgba(0,0,0,0.06)", border: `1px solid ${theme.ash}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
        <div style={{ flex: 1, marginRight: 10 }}>
          <div style={{ fontWeight: "bold", fontSize: 15, marginBottom: 3 }}>{journal.mood} {journal.title}</div>
          <div style={{ fontSize: 11, color: theme.smoke }}>{journal.date}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
          <span style={{ background: journal.outcome === "success" ? theme.sage : theme.ember, color: "white", borderRadius: 6, padding: "3px 8px", fontSize: 10, fontWeight: "bold" }}>{journal.outcome === "success" ? "SUCCESS" : "ISSUE"}</span>
          <span style={{ fontSize: 10, color: journal.isPublic ? theme.glaze : theme.smoke }}>{journal.isPublic ? "🌐" : "🔒"}</span>
        </div>
      </div>
      <div style={{ fontSize: 13, color: theme.smoke, lineHeight: 1.5, marginBottom: 8 }}>{journal.notes.slice(0, 80)}...</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 11, color: theme.smoke }}>{journal.cone} · {journal.topTemp} · {journal.pieces} pieces</div>
        <div style={{ fontSize: 12, color: "#C4914A" }}>{stars}</div>
      </div>
    </div>
  );
}

function JournalDetail({ journal, onClose }) {
  const stars = "★".repeat(journal.rating) + "☆".repeat(5 - journal.rating);
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(42,36,32,0.8)", zIndex: 200, display: "flex", alignItems: "flex-end" }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: theme.cream, borderRadius: "20px 20px 0 0", padding: 24, width: "100%", maxHeight: "90vh", overflowY: "auto", boxSizing: "border-box" }}>
        <div style={{ fontSize: 20, fontWeight: "bold", marginBottom: 4 }}>{journal.mood} {journal.title}</div>
        <div style={{ fontSize: 12, color: theme.smoke, marginBottom: 16 }}>{journal.date} · {journal.kilnType}</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 16 }}>
          {[{ label: "CONE", value: journal.cone }, { label: "TEMP", value: journal.topTemp }, { label: "DURATION", value: journal.duration }, { label: "PIECES", value: journal.pieces }, { label: "ATMOSPHERE", value: journal.atmosphere }, { label: "RATING", value: stars }].map(item => (
            <div key={item.label} style={{ background: "white", borderRadius: 10, padding: "10px 12px", border: `1px solid ${theme.ash}` }}>
              <div style={{ fontSize: 9, color: theme.smoke, letterSpacing: "0.1em", marginBottom: 4 }}>{item.label}</div>
              <div style={{ fontSize: 13, fontWeight: "bold" }}>{item.value}</div>
            </div>
          ))}
        </div>
        <div style={{ background: "white", borderRadius: 12, padding: 14, fontSize: 14, lineHeight: 1.7, marginBottom: 12, border: `1px solid ${theme.ash}` }}>{journal.notes}</div>
        <div style={{ background: "#FFF8E7", borderRadius: 12, padding: 14, fontSize: 14, lineHeight: 1.7, marginBottom: 20, border: `1px solid #E8D87A` }}>💡 {journal.nextTime}</div>
        <button onClick={onClose} style={{ width: "100%", padding: 13, borderRadius: 10, border: `1px solid ${theme.ash}`, background: "none", fontSize: 14, cursor: "pointer", fontFamily: "Georgia, serif" }}>Close</button>
      </div>
    </div>
  );
}

function NewJournalForm({ onClose, onSave }) {
  const [form, setForm] = useState({ title: "", date: "", cone: "", atmosphere: "Reduction", topTemp: "", duration: "", pieces: "", notes: "", nextTime: "", outcome: "success", isPublic: false, mood: "🔥", rating: 4, glazesUsed: [], kilnType: "Gas Kiln" });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  return (
    <div style={{ background: "white", borderRadius: 14, padding: 20, marginBottom: 20, border: `2px solid ${theme.clay}` }}>
      <div style={{ fontWeight: "bold", fontSize: 16, marginBottom: 16 }}>📔 New Firing Entry</div>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {["🔥", "😊", "😤", "🤔", "✨"].map(m => <button key={m} onClick={() => set("mood", m)} style={{ fontSize: 22, background: form.mood === m ? theme.ash : "none", border: "none", borderRadius: 8, padding: "4px 8px", cursor: "pointer" }}>{m}</button>)}
      </div>
      {[{ k: "title", label: "Title", ph: "e.g. Spring reduction" }, { k: "date", label: "Date", ph: "2024-03-15" }, { k: "cone", label: "Cone", ph: "10R" }, { k: "topTemp", label: "Top Temp", ph: "1305°C" }, { k: "duration", label: "Duration", ph: "8h 30m" }, { k: "pieces", label: "Pieces", ph: "12" }].map(f => (
        <div key={f.k} style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 11, color: theme.smoke, marginBottom: 5, letterSpacing: "0.1em" }}>{f.label.toUpperCase()}</div>
          <input placeholder={f.ph} value={form[f.k]} onChange={e => set(f.k, e.target.value)} style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: `1px solid ${theme.ash}`, fontSize: 14, fontFamily: "Georgia, serif", background: theme.cream, boxSizing: "border-box" }} />
        </div>
      ))}
      <div style={{ fontSize: 11, color: theme.smoke, marginBottom: 6, letterSpacing: "0.1em" }}>OUTCOME</div>
      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        {[{ v: "success", label: "✅ Success" }, { v: "issue", label: "⚠️ Issue" }].map(o => <button key={o.v} onClick={() => set("outcome", o.v)} style={{ flex: 1, padding: "8px", borderRadius: 8, border: `1px solid ${form.outcome === o.v ? theme.clay : theme.ash}`, background: form.outcome === o.v ? theme.clay : "none", color: form.outcome === o.v ? "white" : theme.char, fontSize: 13, cursor: "pointer", fontFamily: "Georgia, serif" }}>{o.label}</button>)}
      </div>
      <div style={{ fontSize: 11, color: theme.smoke, marginBottom: 6, letterSpacing: "0.1em" }}>RATING</div>
      <div style={{ display: "flex", gap: 4, marginBottom: 14 }}>
        {[1,2,3,4,5].map(n => <button key={n} onClick={() => set("rating", n)} style={{ fontSize: 24, background: "none", border: "none", cursor: "pointer", color: n <= form.rating ? "#C4914A" : theme.ash }}>{n <= form.rating ? "★" : "☆"}</button>)}
      </div>
      <textarea placeholder="Firing notes..." value={form.notes} onChange={e => set("notes", e.target.value)} style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: `1px solid ${theme.ash}`, fontSize: 13, fontFamily: "Georgia, serif", background: theme.cream, boxSizing: "border-box", minHeight: 80, resize: "vertical", marginBottom: 10 }} />
      <textarea placeholder="Next time I'll..." value={form.nextTime} onChange={e => set("nextTime", e.target.value)} style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: `1px solid #E8D87A`, fontSize: 13, fontFamily: "Georgia, serif", background: "#FFF8E7", boxSizing: "border-box", minHeight: 60, resize: "vertical", marginBottom: 16 }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, padding: "12px 14px", background: theme.cream, borderRadius: 10, border: `1px solid ${theme.ash}` }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: "bold" }}>{form.isPublic ? "🌐 Public" : "🔒 Private"}</div>
          <div style={{ fontSize: 11, color: theme.smoke }}>{form.isPublic ? "Visible to community" : "Only you can see this"}</div>
        </div>
        <div onClick={() => set("isPublic", !form.isPublic)} style={{ width: 44, height: 24, borderRadius: 12, background: form.isPublic ? theme.glaze : theme.ash, cursor: "pointer", position: "relative" }}>
          <div style={{ position: "absolute", top: 2, left: form.isPublic ? 22 : 2, width: 20, height: 20, borderRadius: "50%", background: "white", transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.3)" }} />
        </div>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={onClose} style={{ flex: 1, padding: "11px", borderRadius: 8, border: `1px solid ${theme.ash}`, background: "none", fontSize: 14, cursor: "pointer", fontFamily: "Georgia, serif" }}>Cancel</button>
        <button onClick={() => onSave({ ...form, id: Date.now(), glazesUsed: ["—"] })} style={{ flex: 2, padding: "11px", borderRadius: 8, border: "none", background: theme.clay, color: "white", fontSize: 14, cursor: "pointer", fontFamily: "Georgia, serif", fontWeight: "bold" }}>Save Entry</button>
      </div>
    </div>
  );
}

function RecipeDetail({ recipe, onClose }) {
  const total = recipe.ingredients.reduce((s, i) => s + i.amount, 0);
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(42,36,32,0.8)", zIndex: 200, display: "flex", alignItems: "flex-end" }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: theme.cream, borderRadius: "20px 20px 0 0", padding: 24, width: "100%", maxHeight: "85vh", overflowY: "auto", boxSizing: "border-box" }}>
        <div style={{ display: "flex", gap: 16, marginBottom: 8, alignItems: "center" }}>
          <div style={{ width: 60, height: 60, borderRadius: 14, background: recipe.color, boxShadow: "inset 0 3px 6px rgba(0,0,0,0.2)", flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 20, fontWeight: "bold" }}>{recipe.name}</div>
            <div style={{ fontSize: 13, color: theme.smoke }}>{recipe.cone} · {recipe.atmosphere}</div>
            <div style={{ fontSize: 11, color: theme.clay, fontStyle: "italic", marginTop: 2 }}>{recipe.origin}</div>
          </div>
        </div>
        <div style={{ fontSize: 12, color: theme.smoke, letterSpacing: "0.1em", margin: "16px 0 10px" }}>INGREDIENTS</div>
        {recipe.ingredients.map((ing, i) => (
          <div key={i} style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 4 }}>
              <span>{ing.name}</span><span style={{ fontWeight: "bold" }}>{ing.amount}%</span>
            </div>
            <div style={{ height: 6, background: theme.ash, borderRadius: 3 }}>
              <div style={{ height: "100%", width: `${(ing.amount / total) * 100}%`, background: theme.clay, borderRadius: 3 }} />
            </div>
          </div>
        ))}
        <div style={{ background: "white", borderRadius: 10, padding: 14, marginTop: 16, fontSize: 13, color: theme.smoke, lineHeight: 1.6, border: `1px solid ${theme.ash}` }}>📝 {recipe.notes}</div>
        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <button onClick={onClose} style={{ flex: 1, padding: 13, borderRadius: 10, border: `1px solid ${theme.ash}`, background: "none", fontSize: 14, cursor: "pointer", fontFamily: "Georgia, serif" }}>Close</button>
          <button style={{ flex: 1, padding: 13, borderRadius: 10, border: "none", background: theme.clay, color: "white", fontSize: 14, cursor: "pointer", fontFamily: "Georgia, serif" }}>Save +5pts</button>
        </div>
      </div>
    </div>
  );
}
