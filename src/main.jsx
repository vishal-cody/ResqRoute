import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import CareNavigator from "./CareNavigator.jsx";

const playAudioAlert = (type) => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const now = ctx.currentTime;
    if (type === "dispatch") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.15);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      osc.start(now); osc.stop(now + 0.3);
    } else if (type === "reroute") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(440, now); osc.frequency.setValueAtTime(330, now + 0.1); osc.frequency.setValueAtTime(554.37, now + 0.2);
      gain.gain.setValueAtTime(0.2, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      osc.start(now); osc.stop(now + 0.35);
    } else if (type === "complete") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, now); osc.frequency.setValueAtTime(659.25, now + 0.12); osc.frequency.setValueAtTime(783.99, now + 0.24);
      gain.gain.setValueAtTime(0.15, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
      osc.start(now); osc.stop(now + 0.45);
    } else if (type === "click") {
      osc.type = "sine"; osc.frequency.setValueAtTime(800, now);
      gain.gain.setValueAtTime(0.05, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now); osc.stop(now + 0.05);
    }
  } catch (e) {}
};

const vehiclesData = [
  { id: "AMB-01", type: "Ambulance", cap: "BASIC", eta: "9 min", state: "Available", x: 17, y: 70, driver: "Rajesh Kumar", phone: "+91 98260 11201", speed: "42 km/h", fuel: "84%", vitals: "Basic Stretcher, O2 Cylinder" },
  { id: "AMB-07", type: "Ambulance", cap: "ICU", eta: "5 min", state: "En route", x: 30, y: 63, driver: "Vikram Sharma", phone: "+91 98260 44921", speed: "58 km/h", fuel: "92%", vitals: "Ventilator Active, Defibrillator Ready" },
  { id: "AMB-12", type: "Ambulance", cap: "ICU", eta: "8 min", state: "Available", x: 67, y: 24, driver: "Anita Roy", phone: "+91 98260 77319", speed: "0 km/h (Standby)", fuel: "78%", vitals: "Full ICU Suite, Cardiac Monitor" },
  { id: "AMB-16", type: "Ambulance", cap: "TRAUMA", eta: "11 min", state: "Available", x: 80, y: 71, driver: "Suresh Patel", phone: "+91 98260 33104", speed: "35 km/h", fuel: "65%", vitals: "Trauma Care Kit, Blood Transfusion Ready" },
  { id: "FIRE-03", type: "Fire Rescue", cap: "FIRE_RESCUE", eta: "4 min", state: "Available", x: 20, y: 73, driver: "Amit Singh", phone: "+91 98260 99820", speed: "62 km/h", fuel: "90%", vitals: "Heavy Cutter, Hydraulic Extrication" },
];

const SYMPTOMS = [
  { label: "Chest Pain", cap: "ICU", priority: "CRITICAL", reason: "Possible cardiac event - ICU monitoring required" },
  { label: "Difficulty Breathing", cap: "ICU", priority: "CRITICAL", reason: "Respiratory distress - ventilator standby required" },
  { label: "Unconscious / Unresponsive", cap: "ICU", priority: "CRITICAL", reason: "Altered consciousness - immediate ALS intervention" },
  { label: "Heavy Bleeding", cap: "TRAUMA", priority: "HIGH", reason: "Haemorrhage risk - trauma kit and transfusion ready" },
  { label: "Bone Fracture", cap: "BASIC", priority: "HIGH", reason: "Immobilisation needed - BLS stretcher sufficient" },
  { label: "Burns", cap: "TRAUMA", priority: "HIGH", reason: "Thermal injury - trauma dressing and fluid therapy" },
  { label: "Head Injury", cap: "ICU", priority: "CRITICAL", reason: "TBI risk - neuro monitoring, C-spine precautions" },
  { label: "Seizure / Fits", cap: "ICU", priority: "CRITICAL", reason: "Neurological emergency - airway management critical" },
  { label: "Smoke Inhalation", cap: "ICU", priority: "HIGH", reason: "Airway burns - high-flow O2 and ICU monitoring" },
  { label: "Mild Pain / Discomfort", cap: "BASIC", priority: "LOW", reason: "Non-critical - BLS transport appropriate" },
];

const hospitalNetwork = [
  { id: "HB", name: "Gwalior City Hospital B", type: "Level 1 Trauma & ICU", icu: 4, vent: 3, beds: 8, load: 52, distance: 7.3, specialization: "Cardiac ICU Trauma", score: 91 },
  { id: "HA", name: "Jay Arogya Hospital A", type: "Level 2 General", icu: 2, vent: 1, beds: 12, load: 78, distance: 9.1, specialization: "General Surgery Burns", score: 67 },
  { id: "HC", name: "Kamla Raja Hospital C", type: "Level 1 Pediatric Neuro", icu: 6, vent: 5, beds: 15, load: 34, distance: 12.5, specialization: "Pediatric Neuro Ortho", score: 58 },
];

const timeline = [
  ["01", "Emergency request received", "Medical - Critical - ICU required"],
  ["02", "Dispatch engine filters vehicles", "2 capable ICU ambulances found"],
  ["03", "A* route comparison completed", "AMB-07 wins: 5 min ETA"],
  ["04", "Hospital B selected automatically", "ICU bed confirmed - 12 min transfer"],
];

const MAP_NODES = { P: [48, 49], C: [63, 36], D: [78, 26], H: [80, 26], A: [48, 54], B: [64, 54] };
const TRAFFIC_MULTIPLIERS = { Clear: 1.0, Moderate: 1.6, Heavy: 3.0 };
const DEFAULT_TRAFFIC = { "P-C": "Clear", "C-D": "Moderate", "D-H": "Clear", "P-A": "Clear", "A-B": "Clear", "B-D": "Moderate" };
const CONGESTED_TRAFFIC = { "P-C": "Heavy", "C-D": "Heavy", "D-H": "Moderate", "P-A": "Clear", "A-B": "Clear", "B-D": "Moderate" };
const ROAD_EDGES = [
  { from: "P", to: "C", distance: 3.2, time: 4.4, edgeId: "P-C", roadId: "C-D", svgPath: "M48,49 L63,36" },
  { from: "C", to: "D", distance: 2.6, time: 3.8, edgeId: "C-D", roadId: "D-E", svgPath: "M63,36 L78,26" },
  { from: "D", to: "H", distance: 1.5, time: 1.8, edgeId: "D-H", roadId: "E-H", svgPath: "M78,26 L80,26" },
  { from: "P", to: "A", distance: 1.3, time: 1.9, edgeId: "P-A", roadId: "P-A", svgPath: "M48,49 L48,54" },
  { from: "A", to: "B", distance: 3.1, time: 4.5, edgeId: "A-B", roadId: "A-B", svgPath: "M48,54 L64,54" },
  { from: "B", to: "D", distance: 3.0, time: 5.6, edgeId: "B-D", roadId: "B-D", svgPath: "M64,54 L78,26" },
];

function calculateRoute(isBlocked, trafficState) {
  const traffic = trafficState || DEFAULT_TRAFFIC;
  const heuristic = (node) => Math.hypot(MAP_NODES.H[0] - MAP_NODES[node][0], MAP_NODES.H[1] - MAP_NODES[node][1]) * 0.05;
  const queue = [{ node: "P", cost: 0, priority: heuristic("P"), path: ["P"] }], best = { P: 0 };
  while (queue.length) {
    queue.sort((a, b) => a.priority - b.priority);
    const current = queue.shift();
    if (current.node === "H") {
      const used = current.path.slice(1).map((node, index) => ROAD_EDGES.find((edge) => (edge.from === current.path[index] && edge.to === node) || (edge.to === current.path[index] && edge.from === node)));
      const rawEta = used.reduce((sum, edge) => sum + edge.time, 0);
      const adjustedEta = used.reduce((sum, edge) => { const mult = TRAFFIC_MULTIPLIERS[traffic[edge.edgeId] || "Clear"]; return sum + edge.time * mult; }, 0);
      return { path: current.path.map((node) => MAP_NODES[node]), nodeNames: current.path, edges: used, distance: used.reduce((sum, edge) => sum + edge.distance, 0), eta: rawEta, adjustedEta, timeSaved: adjustedEta > rawEta ? Math.round(adjustedEta - rawEta) : 0, usesBypass: current.path.includes("A") };
    }
    for (const edge of ROAD_EDGES) {
      if (isBlocked && edge.roadId === "C-D") continue;
      let next = null;
      if (edge.from === current.node) next = edge.to;
      if (edge.to === current.node) next = edge.from;
      if (!next) continue;
      const trafficLevel = traffic[edge.edgeId] || "Clear";
      const multiplier = TRAFFIC_MULTIPLIERS[trafficLevel];
      const cost = current.cost + edge.time * multiplier;
      if (cost < (best[next] ?? Infinity)) { best[next] = cost; queue.push({ node: next, cost, priority: cost + heuristic(next), path: [...current.path, next] }); }
    }
  }
  return null;
}

function classifySymptoms(selectedList) {
  if (!selectedList.length) return null;
  const capRank = { ICU: 3, TRAUMA: 2, BASIC: 1 };
  const priRank = { CRITICAL: 3, HIGH: 2, LOW: 1 };
  let topCap = "BASIC", topPri = "LOW";
  const steps = [];
  selectedList.forEach((label) => {
    const s = SYMPTOMS.find((x) => x.label === label);
    if (!s) return;
    if (capRank[s.cap] > capRank[topCap]) topCap = s.cap;
    if (priRank[s.priority] > priRank[topPri]) topPri = s.priority;
    steps.push({ symptom: s.label, priority: s.priority, cap: s.cap, reason: s.reason });
  });
  const capToType = { ICU: "Medical Emergency", TRAUMA: "Accident", BASIC: "Medical Emergency" };
  return { cap: topCap, priority: topPri, emergencyType: capToType[topCap], steps };
}

function App() {
  const [stage, setStage] = useState(0);
  const [blocked, setBlocked] = useState(false);
  const [tab, setTab] = useState("command");
  const [priority, setPriority] = useState("CRITICAL");
  const [emergencyType, setEmergencyType] = useState("Medical Emergency");
  const [routeProgress, setRouteProgress] = useState(0);
  const [showScores, setShowScores] = useState(false);
  const [seconds, setSeconds] = useState(312);
  const [toast, setToast] = useState("System ready - all services connected");
  const [mapMode, setMapMode] = useState("standard");
  const [zoomLevel, setZoomLevel] = useState(1);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [inspectPin, setInspectPin] = useState(null);
  const [demoStep, setDemoStep] = useState(0);
  const [isDemoRunning, setIsDemoRunning] = useState(false);
  const [icuBedsCount, setIcuBedsCount] = useState(4);
  const [trafficState, setTrafficState] = useState(DEFAULT_TRAFFIC);
  const isTrafficCongested = trafficState === CONGESTED_TRAFFIC;
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [triageResult, setTriageResult] = useState(null);
  const [showTriagePanel, setShowTriagePanel] = useState(false);
  const [showHospitalNet, setShowHospitalNet] = useState(false);
  const [selectedHospital, setSelectedHospital] = useState(hospitalNetwork[0]);
  const [paymentDone, setPaymentDone] = useState(false);
  const [paymentRef] = useState("RZP" + Math.random().toString(36).slice(2, 10).toUpperCase());
  const [impactLives, setImpactLives] = useState(0);
  const [impactHosp, setImpactHosp] = useState(0);

  const isFire = emergencyType === "Fire Rescue";
  const triggerSound = (type) => { if (audioEnabled) playAudioAlert(type); };

  useEffect(() => {
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setImpactLives(Math.round((847 * step) / 60));
      setImpactHosp(Math.round((28 * step) / 60));
      if (step >= 60) clearInterval(timer);
    }, 25);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (stage === 1) {
      triggerSound("dispatch");
      const t = setTimeout(() => { setStage(2); setToast(isFire ? "FIRE-03 automatically selected: fastest available fire unit." : "AMB-07 automatically assigned using deterministic scoring"); }, 900);
      return () => clearTimeout(t);
    }
  }, [stage, isFire]);

  useEffect(() => {
    if (stage !== 3 && stage !== 4) return;
    const timer = setInterval(() => { setRouteProgress((p) => Math.min(p + 2, 100)); setSeconds((s) => Math.max(s - 2, 0)); }, 900);
    return () => clearInterval(timer);
  }, [stage]);

  useEffect(() => {
    if (!isDemoRunning) return;
    if (demoStep === 1) {
      setEmergencyType("Medical Emergency"); setPriority("CRITICAL"); setStage(1); setBlocked(false); setRouteProgress(0); setSeconds(312); setShowScores(true);
      setToast("AI DEMO [1/5]: Emergency received - A* engine scanning fleet..."); triggerSound("dispatch");
      const t1 = setTimeout(() => setDemoStep(2), 2500); return () => clearTimeout(t1);
    }
    if (demoStep === 2) {
      setStage(3); setToast("AI DEMO [2/5]: AMB-07 dispatched! Green Corridor activated."); triggerSound("click");
      const t2 = setTimeout(() => setDemoStep(3), 3500); return () => clearTimeout(t2);
    }
    if (demoStep === 3) {
      setTrafficState(CONGESTED_TRAFFIC); setSeconds(780); setToast("AI DEMO [3/5]: Heavy traffic! A* rerouting via bypass P-A-B-D!"); triggerSound("reroute");
      const t3 = setTimeout(() => setDemoStep(4), 4500); return () => clearTimeout(t3);
    }
    if (demoStep === 4) {
      setStage(4); setRouteProgress(15); setToast("AI DEMO [4/5]: Patient secured! A* routing to Hospital B."); triggerSound("click");
      const t4 = setTimeout(() => setDemoStep(5), 4000); return () => clearTimeout(t4);
    }
    if (demoStep === 5) {
      setStage(5); setRouteProgress(100); setSeconds(0); setIcuBedsCount(3);
      setToast("AI DEMO [5/5]: Patient admitted at Hospital B! Razorpay settlement ready."); triggerSound("complete"); setIsDemoRunning(false);
    }
  }, [isDemoRunning, demoStep]);

  const startAutoDemo = () => { setIsDemoRunning(true); setDemoStep(1); };
  const dispatchProfile = isFire ? { id: "FIRE-03", cap: "FIRE UNIT", eta: "04:08", score: "4.08", distance: "2.8 km" } : { id: "AMB-07", cap: "ICU", eta: "05:12", score: "5.24", distance: "3.1 km" };
  const activeTimeline = isFire
    ? [["01", "Fire incident request received", `Fire Rescue - ${priority}`], ["02", "Dispatch engine filters fire units", "Only FIRE_RESCUE units retained"], ["03", "A* ETA comparison completed", "FIRE-03 wins: 4 min ETA - 2.8 km"], ["04", "Fire unit assigned automatically", "Incident route sent to FIRE-03"]]
    : timeline;

  const request = () => {
    triggerSound("dispatch"); setStage(1); setBlocked(false); setRouteProgress(0); setPaymentDone(false);
    setSeconds(isFire ? 248 : 312);
    setToast(isFire ? "Dispatch engine comparing available fire units by ETA..." : "Dispatch engine evaluating available ICU vehicles...");
  };

  const reroute = () => {
    if (stage < 2) { setToast("Create an emergency assignment before changing the road network."); return; }
    const nextBlocked = !blocked; setBlocked(nextBlocked); triggerSound(nextBlocked ? "reroute" : "click");
    if (transporting) setSeconds(nextBlocked ? 780 : 600);
    setToast(nextBlocked ? (transporting ? "Road C-D blocked - A* excluded the edge and selected Collector Bypass." : "Road C-D blocked - the planned hospital leg has been rerouted.") : (transporting ? "Road C-D restored - A* recovered the direct arterial corridor." : "Road C-D restored - the planned hospital leg returned to direct corridor."));
  };

  const transporting = !isFire && stage >= 4;
  const scenePath = isFire ? [[20, 73], [48, 49]] : [[30, 63], [48, 49]];
  const activeRoute = calculateRoute(blocked, trafficState);
  const directRoute = calculateRoute(false, DEFAULT_TRAFFIC);
  const transportPath = activeRoute.path;

  const pointOnPath = (path, progress) => {
    const lengths = path.slice(1).map((point, index) => Math.hypot(point[0] - path[index][0], point[1] - path[index][1]));
    const total = lengths.reduce((sum, l) => sum + l, 0);
    let remaining = (total * progress) / 100;
    for (let i = 0; i < lengths.length; i++) {
      if (remaining <= lengths[i]) { const ratio = remaining / lengths[i]; return [path[i][0] + (path[i + 1][0] - path[i][0]) * ratio, path[i][1] + (path[i + 1][1] - path[i][1]) * ratio]; }
      remaining -= lengths[i];
    }
    return path.at(-1);
  };

  const currentPoint = pointOnPath(transporting ? transportPath : scenePath, routeProgress);
  const progressPosition = { left: `${currentPoint[0]}%`, top: `${currentPoint[1]}%` };
  const eta = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  const advanceTrip = () => {
    if (stage === 2) { setStage(3); triggerSound("click"); setToast(`${dispatchProfile.id} accepted assignment - live GPS tracking started`); }
    else if (stage === 3 && isFire) { setStage(5); setRouteProgress(100); setSeconds(0); triggerSound("complete"); setToast("Fire unit reached the incident - response marked completed."); }
    else if (stage === 3) { setStage(4); setRouteProgress(0); setSeconds(720); triggerSound("click"); setToast("AMB-07 has reached the patient. A* navigation routing to Hospital B."); }
    else if (stage === 4) { setStage(5); setRouteProgress(100); setSeconds(0); setIcuBedsCount(3); triggerSound("complete"); setToast("Patient admitted at Hospital B - Razorpay settlement ready."); }
  };

  const runTriage = () => {
    triggerSound("dispatch");
    const result = classifySymptoms(selectedSymptoms);
    setTriageResult(result);
    if (result) { setEmergencyType(result.emergencyType); setPriority(result.priority); setToast(`AI Triage: ${result.priority} ${result.emergencyType} - ${result.cap} vehicle required. Form auto-updated.`); }
  };

  return (
    <main className={`app-root ${mapMode === "dark" ? "theme-dark-root" : ""}`}>
      <nav>
        <div className="brand">
          <span className="mark">+</span>
          <span>ResQ<span>Route</span></span>
          <a className="care-return" href="#care">← Care assistant</a>
        </div>
        <div className="navlinks">
          <button className={tab === "command" ? "active" : ""} onClick={() => { triggerSound("click"); setTab("command"); }}>Command Center</button>
          <button className={tab === "driver" ? "active" : ""} onClick={() => { triggerSound("click"); setTab("driver"); }}>Driver Console</button>
          <button className={tab === "citizen" ? "active" : ""} onClick={() => { triggerSound("click"); setTab("citizen"); }}>Citizen Portal</button>
        </div>
        <div className="nav-actions">
          <div className="ai-engine-badge"><span className="ai-dot" />AI ENGINE LIVE</div>
          <button className={`demo-btn ${isDemoRunning ? "running" : ""}`} onClick={startAutoDemo}>
            {isDemoRunning ? `DEMO RUNNING (${demoStep}/5)` : "START AI PITCH DEMO"}
          </button>
          <div className="live"><i></i> LIVE DISPATCH</div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-left">
          <p className="eyebrow">OPEN TRACK - RAZORPAY AI BUILDATHON 2026</p>
          <h1>The infrastructure<br /><em>emergencies deserve.</em></h1>
          <p className="sub">No app in India connects hospitals, ambulances, and drivers in real time. ResQRoute is the AI dispatch layer that integrates all three - cutting response time from 22 minutes to under 7.</p>
          <div className="hero-proof-row">
            <span className="proof-chip">A* Routing Engine</span>
            <span className="proof-chip">AI Symptom Triage</span>
            <span className="proof-chip">Live Hospital Network</span>
            <span className="proof-chip">Razorpay Settlement</span>
          </div>
        </div>
        <div className="metrics">
          <div><b>04:12</b><span>AVG. RESPONSE TIME</span></div>
          <div><b>-3.8 min</b><span>AI TIME SAVED</span></div>
          <div><b>99.4%</b><span>ROUTE AVAILABILITY</span></div>
        </div>
      </section>

      <section className="impact-banner">
        <div className="impact-stat">
          <b className="impact-num">{impactLives}</b>
          <span className="impact-label">LIVES LOST DAILY IN INDIA<br />DUE TO DELAYED RESPONSE</span>
        </div>
        <div className="impact-divider" />
        <div className="impact-stat">
          <b className="impact-num">22 min</b>
          <span className="impact-label">AVG. AMBULANCE ETA IN INDIA<br />vs 8 min in developed nations</span>
        </div>
        <div className="impact-divider" />
        <div className="impact-stat impact-highlight">
          <b className="impact-num">&lt;7 min</b>
          <span className="impact-label">RESQROUTE TARGET<br />AI-DISPATCHED RESPONSE</span>
        </div>
        <div className="impact-divider" />
        <div className="impact-stat">
          <b className="impact-num">{impactHosp}+</b>
          <span className="impact-label">HOSPITALS NETWORKED<br />REAL-TIME BED VISIBILITY</span>
        </div>
      </section>

      <div className="statusbar">
        <span className="pulse"></span>
        <span className="toast-text">{toast}</span>
        <span className="api">A* ROUTING - AI TRIAGE - GREEN CORRIDOR ACTIVE</span>
      </div>

      {tab !== "command" && (
        <section className="rolebar">
          <div className="roleicon">{tab === "driver" ? "+" : "O"}</div>
          <div>
            <p>{tab === "driver" ? `DRIVER CONSOLE / ${dispatchProfile.id}` : "CITIZEN PORTAL / REQ-1024"}</p>
            <b>{tab === "driver" ? (stage < 2 ? "No active assignment" : stage === 3 ? "Navigation active - GPS transmitting" : "Assignment status: " + (stage === 5 ? "Completed" : "Action required")) : (stage < 2 ? "No emergency requested yet" : stage === 3 ? `${dispatchProfile.id} is on the way to your location` : "Your emergency request is being monitored")}</b>
          </div>
          <div className="roledata">
            <span>{tab === "driver" ? "GPS PRECISION" : "LIVE ETA"}</span>
            <strong>{tab === "driver" ? "3 metres" : eta}</strong>
          </div>
          <button onClick={() => setTab("command")}>OPEN COMMAND CENTER</button>
        </section>
      )}

      <section className="how-it-works">
        <div className="hiw-title">How ResQRoute works</div>
        {[
          { step: "01", icon: "🧠", title: "AI Triage", desc: "Symptom classifier sets priority and required vehicle capability in seconds with transparent reasoning." },
          { step: "02", icon: "🚑", title: "Smart Dispatch", desc: "A* engine scores all available units and assigns the optimal one with zero human delay." },
          { step: "03", icon: "🟢", title: "Green Corridor", desc: "Traffic signals override to GREEN along the ambulance route, saving critical minutes." },
          { step: "04", icon: "💳", title: "Hospital Settlement", desc: "Razorpay-powered automated billing settles transport charges instantly post-admission." },
        ].map((item) => (
          <div key={item.step} className="hiw-step">
            <div className="hiw-icon">{item.icon}</div>
            <div className="hiw-num">{item.step}</div>
            <b>{item.title}</b>
            <p>{item.desc}</p>
          </div>
        ))}
      </section>

      <section className="workspace">
        <aside className="panel request">
          <div className="panelhead">
            <div><p>01 / EMERGENCY INTAKE</p><h2>Request assistance</h2></div>
            <span className="secure">GPS ACTIVE</span>
          </div>
          <label>EMERGENCY TYPE
            <select value={emergencyType} onChange={(e) => { triggerSound("click"); setEmergencyType(e.target.value); setStage(0); setBlocked(false); setRouteProgress(0); setToast("Emergency type updated."); }}>
              <option>Medical Emergency</option><option>Accident</option><option>Fire Rescue</option>
            </select>
          </label>
          <label>PRIORITY TRIAGE
            <div className="chips">
              {["LOW", "HIGH", "CRITICAL"].map((level) => (<button key={level} className={priority === level ? "chosen" : ""} onClick={() => { triggerSound("click"); setPriority(level); }}>{level}</button>))}
            </div>
          </label>
          {isFire ? (
            <div className="fireprotocol"><span>fire</span><div><b>Fire-response protocol</b><small>Direct fire dispatch active. Fast-tracks nearest unit.</small></div></div>
          ) : (
            <label>REQUIRED CAPABILITY
              <select defaultValue="ICU"><option>ICU Support</option><option>Basic Life Support</option><option>Trauma Care</option></select>
            </label>
          )}
          <div className="location"><span>O</span><div><b>Live location detected</b><small>26.2183 N, 78.1828 E - Gwalior City Center</small></div></div>
          <div className="corridor-badge"><span className="corridor-dot"></span><div><b>GREEN CORRIDOR AUTOMATION</b><small>Signals override to GREEN along Maharaj Bada corridor</small></div></div>

          {!isFire && (
            <div className="triage-section">
              <button className="triage-toggle" onClick={() => { triggerSound("click"); setShowTriagePanel(!showTriagePanel); }}>
                🧠 {showTriagePanel ? "HIDE" : "USE"} AI SYMPTOM TRIAGE
              </button>
              {showTriagePanel && (
                <div className="triage-body">
                  <p className="triage-hint">Select all applicable symptoms:</p>
                  <div className="symptom-chips">
                    {SYMPTOMS.map((s) => (
                      <button key={s.label} className={`symptom-chip ${selectedSymptoms.includes(s.label) ? "selected" : ""}`}
                        onClick={() => { triggerSound("click"); setSelectedSymptoms((prev) => prev.includes(s.label) ? prev.filter((x) => x !== s.label) : [...prev, s.label]); setTriageResult(null); }}>
                        {s.label}
                      </button>
                    ))}
                  </div>
                  <button className="triage-classify-btn" disabled={!selectedSymptoms.length} onClick={runTriage}>RUN AI TRIAGE CLASSIFICATION</button>
                  {triageResult && (
                    <div className="triage-result">
                      <div className="triage-result-header">
                        <span className={`triage-badge pri-${triageResult.priority.toLowerCase()}`}>{triageResult.priority}</span>
                        <b>{triageResult.emergencyType}</b>
                        <span className="triage-cap">{triageResult.cap} VEHICLE</span>
                      </div>
                      <div className="triage-reasoning">
                        <p className="triage-reasoning-title">AI REASONING TRACE</p>
                        {triageResult.steps.map((step, i) => (
                          <div key={i} className="triage-step">
                            <span className="triage-step-sym">- {step.symptom}</span>
                            <span className="triage-step-reason">{step.reason}</span>
                          </div>
                        ))}
                      </div>
                      <p className="triage-applied">Priority and type auto-applied to dispatch form</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <button className="requestbtn" onClick={request}>
            {stage < 1 ? (isFire ? "REQUEST FIRE RESPONSE" : "REQUEST AMBULANCE") : "RESTART DISPATCH"} <span>{'→'}</span>
          </button>
          <p className="note">Deterministic dispatch engine - zero human delay.</p>
        </aside>

        <div className={`map panel mode-${mapMode}`}>
          <div className="maphead">
            <div><p>LIVE GEOSPATIAL COMMAND GRID</p><h2>Gwalior Response Grid</h2></div>
            <div className="legend">
              <span><i className="dot amb"></i> {isFire ? "Fire unit" : "Ambulance"}</span>
              <span><i className="dot emergency"></i> Emergency</span>
              <span><i className="dot hospital"></i> Hospital</span>
            </div>
          </div>
          <div className="map-tools">
            <div className="tool-group">
              <button className={mapMode === "standard" ? "active" : ""} onClick={() => { triggerSound("click"); setMapMode("standard"); }}>GRID</button>
              <button className={mapMode === "dark" ? "active" : ""} onClick={() => { triggerSound("click"); setMapMode("dark"); }}>TACTICAL</button>
              <button className={mapMode === "traffic" ? "active" : ""} onClick={() => { triggerSound("click"); setMapMode("traffic"); }}>TRAFFIC</button>
            </div>
            <div className="tool-group">
              <button onClick={() => { triggerSound("click"); setZoomLevel((z) => Math.min(z + 0.2, 1.6)); }}>+</button>
              <button onClick={() => { triggerSound("click"); setZoomLevel(1); }}>Reset</button>
              <button onClick={() => { triggerSound("click"); setZoomLevel((z) => Math.max(z - 0.2, 1)); }}>-</button>
            </div>
            <button className={`audio-btn ${audioEnabled ? "on" : ""}`} onClick={() => { setAudioEnabled(!audioEnabled); triggerSound("click"); }}>
              {audioEnabled ? "AUDIO ON" : "MUTED"}
            </button>
          </div>
          <div className="mapfield" style={{ transform: `scale(${zoomLevel})`, transformOrigin: "center center", transition: "transform 0.3s ease" }}>
            <svg className="citymap" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path className="water" d="M0 82 Q12 78, 25 83 Q38 88, 52 82 Q68 76, 82 80 Q92 83, 100 79 L100 100 L0 100Z" />
              <path className="water-shimmer" d="M5 86 Q18 82, 32 86 Q46 91, 60 85 Q74 80, 90 84" />
              <path className="water-shimmer delay" d="M8 90 Q22 86, 36 90 Q50 95, 64 89 Q78 84, 94 88" />
              <rect className="park" x="4" y="6" width="15" height="15" rx="2" />
              <circle className="park-tree" cx="8" cy="12" r="1.8" /><circle className="park-tree" cx="12" cy="10" r="2" />
              <circle className="park-tree" cx="15" cy="15" r="1.6" /><circle className="park-tree" cx="10" cy="17" r="1.4" />
              <rect className="park" x="83" y="58" width="12" height="15" rx="2" />
              <circle className="park-tree" cx="87" cy="63" r="1.5" /><circle className="park-tree" cx="91" cy="66" r="1.8" />
              <g className="blocks"><path d="M4 26h13v16H4zM22 5h21v16H22zM22 26h21v17H22zM52 5h21v16H52zM82 5h14v16H82zM52 26h7v7H52zM68 27h9v8H68zM82 27h14v12H82zM4 54h13v14H4zM22 54h21v14H22zM52 54h20v5H52zM82 45h14v20H82zM4 68h13v8H4zM22 68h21v8H22zM52 63h20v10H52z" /></g>
              <g className="buildings-detail">
                <rect x="6" y="28" width="4" height="6" rx="0.5" /><rect x="11" y="30" width="4" height="4" rx="0.5" />
                <rect x="24" y="7" width="6" height="5" rx="0.5" /><rect x="32" y="9" width="5" height="4" rx="0.5" />
                <rect x="54" y="7" width="5" height="5" rx="0.5" /><rect x="61" y="8" width="4" height="6" rx="0.5" />
                <rect x="84" y="7" width="5" height="4" rx="0.5" /><rect x="84" y="48" width="5" height="6" rx="0.5" />
                <rect x="90" y="50" width="4" height="4" rx="0.5" /><rect x="24" y="56" width="6" height="4" rx="0.5" />
                <rect x="34" y="57" width="4" height="5" rx="0.5" /><rect x="54" y="55" width="4" height="3" rx="0.5" />
                <rect x="6" y="56" width="4" height="5" rx="0.5" />
              </g>
              <circle className="roundabout" cx="48" cy="49" r="2.5" /><circle className="roundabout-inner" cx="48" cy="49" r="1.2" />
              <circle className="roundabout" cx="78" cy="26" r="2" /><circle className="roundabout-inner" cx="78" cy="26" r="0.9" />
              {mapMode === "traffic" && ROAD_EDGES.map((edge) => {
                const level = trafficState[edge.edgeId] || "Clear";
                const cls = level === "Heavy" ? "traffic-heavy" : level === "Moderate" ? "traffic-moderate" : "traffic-clear";
                return <path key={edge.edgeId} d={edge.svgPath.replace(/,/g, ' ')} className={cls} />;
              })}
              <g className="roadgrid"><path d="M0 26H100M0 49H100M0 54H100M0 63H100M0 73H100M20 0V100M30 0V100M48 0V100M63 0V100M78 0V100" /></g>
              <g className="avenues"><path d="M0 49H100M48 0V100M0 73H100M78 0V100" /><path d="M0 88L20 73 30 63 48 49 63 36 78 26 100 11" /></g>
              <g className="connectors"><path d="M30 49V58M30 58H48M48 49V54H64L78 26H80" /></g>
              {blocked && (<g className="closure"><line x1="58.5" y1="38.7" x2="61.5" y2="42.1" /><line x1="58.5" y1="42.1" x2="61.5" y2="38.7" /></g>)}
              {stage > 1 && transporting && activeRoute.usesBypass && (<polyline className="ghost-route" points={directRoute.path.map((p) => p.join(",")).join(" ")} />)}
              {stage > 1 && !transporting && (<><polyline className="routeoutline" points={scenePath.map((p) => p.join(",")).join(" ")} /><polyline className="activeroute" points={scenePath.map((p) => p.join(",")).join(" ")} /></>)}
              {stage > 1 && transporting && (<><polyline className="routeoutline" points={transportPath.map((p) => p.join(",")).join(" ")} /><polyline className="activeroute transport" points={transportPath.map((p) => p.join(",")).join(" ")} /></>)}
              {mapMode === "traffic" && Object.entries(MAP_NODES).map(([name, coords]) => (
                <g key={name}><circle cx={coords[0]} cy={coords[1]} r="1.3" fill="#fff" stroke="#334155" strokeWidth="0.4" /><text x={coords[0]} y={coords[1] - 2} textAnchor="middle" className="node-label">{name}</text></g>
              ))}
            </svg>
            <div className="neighborhood n1">LASHKAR</div>
            <div className="neighborhood n2">CITY CENTER</div>
            <div className="neighborhood n3">MORAR</div>
            <div className="landmark lm1">Fort</div>
            <div className="landmark lm2">Tomb</div>
            <div className="landmark lm3">Swarnarekha River</div>
            <div className="street s1">Maharaj Bada Rd</div>
            <div className="street s2">Hospital Avenue</div>
            <div className="street s3">Collector Bypass</div>
            {vehiclesData.filter((v) => v.id !== dispatchProfile.id || stage < 2).map((v) => (
              <div key={v.id} className="pin vehicle" style={{ left: v.x + "%", top: v.y + "%" }}
                onClick={() => { triggerSound("click"); setInspectPin({ title: `${v.id} (${v.cap})`, subtitle: `${v.type} - ${v.state}`, details: [{ label: "Driver", val: v.driver }, { label: "Phone", val: v.phone }, { label: "Speed", val: v.speed }, { label: "Fuel", val: v.fuel }, { label: "Equipment", val: v.vitals }] }); }}>
                <span>+</span><b>{v.id}</b>
              </div>
            ))}
            {stage > 1 && (
              <div className={`pin vehicle selected moving ${isFire ? "fireunit" : ""}`} style={progressPosition}
                onClick={() => { triggerSound("click"); setInspectPin({ title: `${dispatchProfile.id} (Dispatched)`, subtitle: `${dispatchProfile.cap} - Live GPS Active`, details: [{ label: "Assigned Driver", val: "Vikram Sharma" }, { label: "Target ETA", val: dispatchProfile.eta }, { label: "Route Distance", val: dispatchProfile.distance }, { label: "Vitals Telemetry", val: "Ventilator Active, Defibrillator Ready" }, { label: "Speed", val: "58 km/h" }] }); }}>
                <div className="siren-pulse"></div><span>+</span><b>{dispatchProfile.id}</b>
              </div>
            )}
            <div className="pin crisis" style={{ left: "48%", top: "49%" }}
              onClick={() => { triggerSound("click"); setInspectPin({ title: "Emergency REQ-1024", subtitle: `${emergencyType} - Priority: ${priority}`, details: [{ label: "Coordinates", val: "26.2183 N, 78.1828 E" }, { label: "Location", val: "City Center, Maharaj Bada" }, { label: "Triage Priority", val: priority }, { label: "Reported Condition", val: isFire ? "Structure Fire" : "Severe Respiratory Distress" }] }); }}>
              <div className="radar-ring"></div><span>!</span><b>REQ-1024</b>
            </div>
            {!isFire && (
              <div className="pin hosp" style={{ left: "80%", top: "26%" }}
                onClick={() => { triggerSound("click"); setInspectPin({ title: selectedHospital.name, subtitle: selectedHospital.type, details: [{ label: "ICU Beds", val: `${selectedHospital.id === "HB" ? icuBedsCount : selectedHospital.icu} Beds` }, { label: "Ventilators", val: `${selectedHospital.vent} Ready` }, { label: "Capacity", val: `${selectedHospital.load}%` }, { label: "Specialization", val: selectedHospital.specialization }, { label: "AI Score", val: `${selectedHospital.score}/100` }] }); }}>
                <span>+</span><b>HOSPITAL B</b>
              </div>
            )}
            {blocked && (<div className="block" style={{ left: "60%", top: "40%" }}>x<small>ROAD C-D<br />BLOCKED</small></div>)}
            {inspectPin && (
              <div className="telematics-popup">
                <div className="popup-head">
                  <div><h4>{inspectPin.title}</h4><p>{inspectPin.subtitle}</p></div>
                  <button onClick={() => { triggerSound("click"); setInspectPin(null); }}>x</button>
                </div>
                <div className="popup-body">
                  {inspectPin.details.map((d) => (<div key={d.label} className="popup-row"><span>{d.label}</span><b>{d.val}</b></div>))}
                </div>
              </div>
            )}
            <div className="maphud">
              <span>{isFire ? "FIRE RESPONSE ROUTE" : transporting ? "HOSPITAL ROUTE" : "EMERGENCY ROUTE"}</span>
              <b>{stage > 1 ? (stage === 5 ? "TRIP COMPLETED" : `${routeProgress}% ROUTE COMPLETE`) : "TRACKING READY"}</b>
            </div>
            {stage > 1 && (
              <div className="routecard">
                <b>{transporting ? (activeRoute.usesBypass ? "TRAFFIC-REROUTED: PATIENT - HOSPITAL B" : "OPTIMAL: PATIENT - HOSPITAL B") : isFire ? "FIRE-03 - INCIDENT" : "AMB-07 - PATIENT"}</b>
                <small>{transporting ? `${activeRoute.distance.toFixed(1)} km - ~${Math.round(activeRoute.adjustedEta)} min (traffic-adj)` : isFire ? "2.8 km - 4 min ETA - nearest fire unit" : "3.1 km - 5 min ETA - fastest A* path"}</small>
                {transporting && activeRoute.usesBypass && (<span className="routecard-saved">Avoided {activeRoute.timeSaved} min congestion delay</span>)}
              </div>
            )}
            <div className="scale">1 km</div>
          </div>
          <div className="mapfoot">
            <span><b>●</b> A* deterministic routing engine active</span>
            <span>{stage === 3 ? "GPS updated 2 sec ago" : "Updated just now"}</span>
          </div>
        </div>

        <aside className="panel dispatch">
          <div className="panelhead">
            <div><p>02 / AUTO-DISPATCH</p><h2>{stage < 2 ? "Awaiting request" : "Assignment active"}</h2></div>
            <span className={stage > 1 ? "tag success" : "tag"}>{stage > 1 ? "OPTIMIZED" : "STANDBY"}</span>
          </div>
          {stage < 2 ? (
            <div className="empty">
              <div>-</div>
              <b>Ready for dispatch</b>
              <p>{isFire ? "Fire protocol will compare nearby available fire units by ETA and distance." : "Submit an emergency to start deterministic vehicle and hospital selection."}</p>
            </div>
          ) : (
            <>
              <div className="assignment">
                <div className="ambulanceicon">+</div>
                <div>
                  <p>SELECTED VEHICLE</p>
                  <h3>{dispatchProfile.id} <span>{dispatchProfile.cap}</span></h3>
                  <small>{isFire ? (<>ETA-first score: <b>{dispatchProfile.score}</b> - Nearest fire unit</>) : (<>Route score: <b>{dispatchProfile.score}</b> - Best match</>)}</small>
                </div>
                <strong>{eta}<small>ETA</small></strong>
              </div>
              <button className="scoretoggle" onClick={() => { triggerSound("click"); setShowScores(!showScores); }}>
                {showScores ? "HIDE" : "VIEW"} CANDIDATE COMPARISON
              </button>
              {showScores && (
                <div className="scores">
                  {isFire ? (<><div><b>FIRE-03</b><span>4 min - 2.8 km</span><em>4.08</em></div><div><b>FIRE-11</b><span>7 min - 5.1 km</span><em>7.51</em></div><div className="rejected"><b>AMB-07</b><span>Medical unit - excluded</span><em>-</em></div></>) : (<><div><b>AMB-07</b><span>ICU - 5 min</span><em>5.24</em></div><div><b>AMB-12</b><span>ICU - 8 min</span><em>8.91</em></div><div className="rejected"><b>AMB-01</b><span>BASIC - rejected</span><em>-</em></div></>)}
                </div>
              )}
              {isFire ? (
                <div className="hospitalcard fireincident"><span>fire</span><div><p>FIRE RESPONSE DESTINATION</p><b>Emergency incident - REQ-1024</b><small>No hospital routing required for fire dispatch.</small></div></div>
              ) : (
                <div className="hospital-net-section">
                  <button className="triage-toggle" onClick={() => { triggerSound("click"); setShowHospitalNet(!showHospitalNet); }}>
                    {showHospitalNet ? "HIDE" : "VIEW"} HOSPITAL NETWORK ({hospitalNetwork.length} facilities)
                  </button>
                  {showHospitalNet && (
                    <div className="hospital-net">
                      {hospitalNetwork.map((h) => (
                        <div key={h.id} className={`hospital-net-card ${selectedHospital.id === h.id ? "hn-selected" : ""}`} onClick={() => { triggerSound("click"); setSelectedHospital(h); }}>
                          <div className="hn-top">
                            <div><b className="hn-name">{h.name}</b><span className="hn-type">{h.type}</span></div>
                            <span className={`hn-score ${h.score >= 80 ? "score-good" : h.score >= 60 ? "score-ok" : "score-low"}`}>{h.score}</span>
                          </div>
                          <div className="hn-stats">
                            <span>ICU: <b>{h.icu} beds</b></span><span>Vent: <b>{h.vent}</b></span><span>{h.distance} km</span>
                          </div>
                          <div className="hn-load-bar">
                            <div className="hn-load-fill" style={{ width: h.load + "%", background: h.load > 70 ? "#e85249" : h.load > 50 ? "#f59e0b" : "#10b981" }} />
                          </div>
                          <span className="hn-load-label">Capacity: {h.load}% - {h.specialization}</span>
                          {selectedHospital.id === h.id && <span className="hn-selected-badge">A* SELECTED</span>}
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="hospitalcard">
                    <span>+</span>
                    <div>
                      <p>DESTINATION HOSPITAL</p>
                      <b>{selectedHospital.name}</b>
                      <small>ICU: {selectedHospital.id === "HB" ? icuBedsCount : selectedHospital.icu} beds - Score: {selectedHospital.score}/100 - {selectedHospital.distance} km</small>
                    </div>
                  </div>
                </div>
              )}
              <div className="progress">
                <span className="done">ASSIGNED</span><i></i>
                <span className={stage > 2 ? "done" : ""}>EN ROUTE</span><i></i>
                <span className={stage > 3 || (isFire && stage === 5) ? "done" : ""}>{isFire ? "INCIDENT" : "AT SCENE"}</span>
                {!isFire && (<><i></i><span className={stage > 4 ? "done" : ""}>HOSPITAL</span></>)}
              </div>
              <button className="accept" onClick={advanceTrip} disabled={stage === 5}>
                {stage === 2 ? "DRIVER ACCEPT ASSIGNMENT" : stage === 3 ? (isFire ? "MARK INCIDENT RESOLVED" : "MARK ARRIVED AT SCENE") : stage === 4 ? "COMPLETE HOSPITAL TRANSFER" : "EMERGENCY COMPLETED"}
              </button>
            </>
          )}
        </aside>
      </section>

      <section className="lower">
        <div className="panel flow">
          <div className="flowhead">
            <div><p>DECISION TRACE</p><h2>Transparent by design</h2></div>
            <span>DETERMINISTIC ALGORITHM</span>
          </div>
          {activeTimeline.map((t, i) => (
            <div className={"flowitem " + (stage > 1 ? "show" : "")} key={t[0]} style={{ transitionDelay: i * 100 + "ms" }}>
              <b>{t[0]}</b>
              <div><strong>{t[1]}</strong><small>{t[2]}</small></div>
              <i>ok</i>
            </div>
          ))}
        </div>
        <div className="panel simulator">
          <p>{isFire ? "FIRE RESPONSE LOGIC" : "TRAFFIC-AWARE A* ROUTING"}</p>
          <h2>{isFire ? "Direct incident dispatch" : "Dynamic rerouting engine"}</h2>
          {!isFire && (
            <div className="road">
              <span>P</span>
              {(activeRoute.usesBypass ? ["A", "B", "D", "H"] : ["C", "D", "H"]).map((node, index) => (
                <React.Fragment key={node}><i className={activeRoute.usesBypass && index === 0 ? "bypass-edge" : ""}></i><span>{node}</span></React.Fragment>
              ))}
            </div>
          )}
          {!isFire && (
            <div className="traffic-table">
              <div className="traffic-table-head"><span>ROAD SEGMENT</span><span>TRAFFIC</span></div>
              {ROAD_EDGES.map((edge) => {
                const level = trafficState[edge.edgeId] || "Clear";
                return (<div key={edge.edgeId} className={`traffic-row traffic-${level.toLowerCase()}`}><span>{edge.from} to {edge.to}</span><span className="traffic-pill">{level.toUpperCase()}</span></div>);
              })}
            </div>
          )}
          <div className="routeaudit">
            <b>{activeRoute.usesBypass ? "TRAFFIC-AWARE BYPASS ACTIVE" : blocked ? "HARD BLOCK ACTIVE" : "PRIMARY CORRIDOR OPEN"}</b>
            <span>{isFire ? "Medical capability and hospital selection are bypassed for fire incidents." : activeRoute.usesBypass && !blocked ? "A* detected heavy congestion on P-C and C-D. Rerouted via P-A-B-D-H to avoid delays." : blocked ? "Road C-D is closed and removed from the A* graph." : "A* selects P - C - D - H (7.3 km) - all segments have acceptable traffic."}</span>
          </div>
          <p className="muted">{isFire ? "Eligible fire units are ranked by lowest ETA; route distance breaks ties." : stage < 2 ? "Create an assignment, then toggle traffic to see the A* engine adapt." : activeRoute.usesBypass && !blocked ? `Bypass saves ~${activeRoute.timeSaved} min vs congested direct route.` : "Simulate real-time congestion to watch the engine select a clearer corridor."}</p>
          {!isFire && (
            <div className="sim-buttons">
              <button className={stage < 2 ? "disabled" : isTrafficCongested ? "traffic-active" : ""}
                onClick={() => { if (stage < 2) { setToast("Create an emergency assignment before simulating traffic."); return; } const nextTraffic = isTrafficCongested ? DEFAULT_TRAFFIC : CONGESTED_TRAFFIC; setTrafficState(nextTraffic); triggerSound(nextTraffic === CONGESTED_TRAFFIC ? "reroute" : "click"); setToast(nextTraffic === CONGESTED_TRAFFIC ? "Heavy traffic on P-C and C-D - A* rerouting via Collector Bypass!" : "Traffic normalized - A* restored direct arterial corridor."); }}
                disabled={stage < 2}>
                {isTrafficCongested ? "CLEAR TRAFFIC" : "SIMULATE HEAVY TRAFFIC"}
              </button>
              <button className={stage < 2 ? "disabled" : ""} onClick={reroute} disabled={stage < 2}>
                {blocked ? "RESTORE ROAD C-D" : "BLOCK ROAD C-D"}
              </button>
            </div>
          )}
        </div>
      </section>

      {stage === 5 && (
        <section className="payment-section">
          <div className="payment-inner">
            <div className="payment-header">
              <div>
                <div className="payment-brand">
                  <span className="rzp-logo">💳</span>
                  <span className="rzp-label">RAZORPAY EMERGENCY SETTLEMENT</span>
                </div>
                <h2 className="payment-title">Transport Billing - REQ-1024</h2>
                <p className="payment-subtitle">{selectedHospital.name} - Admitted {new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</p>
              </div>
              {paymentDone ? (
                <div className="payment-success-badge"><span>✓</span>PAYMENT CONFIRMED</div>
              ) : (
                <button className="payment-btn" onClick={() => { triggerSound("complete"); setPaymentDone(true); setToast(`Razorpay settlement confirmed! Rs.1,240 charged. Ref: ${paymentRef}.`); }}>
                  PAY NOW - Rs.1,240
                </button>
              )}
            </div>
            <div className="payment-body">
              <div className="payment-breakdown">
                <div className="pb-row"><span>Ambulance Transport (7.3 km)</span><b>Rs.800</b></div>
                <div className="pb-row"><span>ICU Equipment Usage (45 min)</span><b>Rs.320</b></div>
                <div className="pb-row"><span>Green Corridor Infrastructure Fee</span><b>Rs.80</b></div>
                <div className="pb-row"><span>Platform Fee (ResQRoute)</span><b>Rs.40</b></div>
                <div className="pb-row pb-total"><span>TOTAL</span><b>Rs.1,240</b></div>
              </div>
              {paymentDone && (
                <div className="payment-receipt">
                  <div className="receipt-check">✓</div>
                  <div>
                    <b>Payment Successful</b>
                    <small>Razorpay Ref: {paymentRef} - Charged to HDFC Health Insurance - Receipt sent</small>
                  </div>
                </div>
              )}
              <div className="payment-note"><span>🔒</span><span>Secured by Razorpay - PCI-DSS Compliant - Insurance pre-authorisation enabled</span></div>
            </div>
          </div>
        </section>
      )}

      <footer>
        RESQROUTE <span>·</span> RAZORPAY AI BUILDATHON (OPEN TRACK) PROTOTYPE <span>·</span> AI-DRIVEN INTEGRATION OF HOSPITALS AND DRIVERS TO REDUCE CASUALTIES
      </footer>
    </main>
  );
}

const root = createRoot(document.getElementById("root"));
function showDemo() {
  const dispatch = window.location.hash === "#dispatch";
  document.title = dispatch ? "ResQRoute · Dispatch demo" : "ResQRoute · Care assistant";
  root.render(dispatch ? <App /> : <CareNavigator />);
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", showDemo);
showDemo();
