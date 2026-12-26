import { useEffect, useRef, useState } from "react";
import "./care.css";

const icons = {
  wave: "M2 10v4m4-8v12m4-15v18m4-14v10m4-12v14m4-9v4",
  visit: "M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3ZM7 3v4m10-4v4M3 10h18m-12 5h6m-3-3v6",
  calendar: "M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3ZM7 3v4m10-4v4M3 10h18",
  history: "M3 11a9 9 0 1 1 2.5 7.3M3 5v6h6m3-4v5l3 2",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2q-8 10 0 20 8-10 0-20Z",
  down: "m6 9 6 6 6-6", right: "m9 6 6 6-6 6", arrow: "M4 12h16m-7-7 7 7-7 7",
  mic: "M8 6a4 4 0 0 1 8 0v6a4 4 0 0 1-8 0ZM5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-3 0h6",
  send: "m4 12 16-8-6 16-3-7-7-1Zm7 1 9-9",
  pin: "M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-10-6v6l4 2",
  bell: "M5 10a7 7 0 0 1 14 0q0 5 2 7H3q2-2 2-7ZM10 20q2 3 4 0M12 3V2",
  info: "M8 4H6q-2 0-2 2v13q0 2 2 2h12q2 0 2-2V6q0-2-2-2h-2M8 3h8v4H8ZM8 12h8m-8 4h5",
  shield: "m12 2 8 3v6q0 7-8 11-8-4-8-11V5Zm-4 10 3 3 5-6",
  staff: "M3 15v-3a9 9 0 1 1 18 0v5q0 4-6 4h-3M3 12h4v6H5q-2 0-2-2Zm18 0h-4v6h3",
  check: "m4 12 5 5L20 6", close: "M5 5l14 14M5 19 19 5",
  audio: "M3 9h4l5-5v16l-5-5H3Zm13-1q4 4 0 8m3-11q7 7 0 14",
  reset: "M3 4v6h6m-6 0a9 9 0 1 1 2 8",
};
function Icon({ name, size = 19 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]} /></svg>;
}

function Waveform() {
  // Mirrored sound waves taper into the microphone and both edges.
  return <svg className="cr-waves" viewBox="0 0 720 172" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="voice-ink">
        <stop stopColor="#39cabf" stopOpacity="0.12" />
        <stop offset=".27" stopColor="#03bdab" /><stop offset=".5" stopColor="#128b96" />
        <stop offset=".76" stopColor="#239fd3" /><stop offset="1" stopColor="#41c7d9" stopOpacity=".15" />
      </linearGradient>
    </defs>
    {Array.from({ length: 26 }, (_, i) => {
      const t = i / 25;
      const line = Array.from({ length: 241 }, (_, j) => {
        const x = j * 3, d = (x - 360) / 360;
        const envelope = Math.sin(Math.PI * Math.abs(d)) ** 1.4;
        const y = (Math.sin(d * 11 + 4 * t) * 45 + Math.sin(d * 19 - 3 * t) * 19) * envelope;
        return (j ? "L" : "M") + x + " " + (86 + y).toFixed(1);
      }).join("");
      return <path key={i} d={line} fill="none" stroke="url(#voice-ink)" strokeWidth=".95" opacity=".47" />;
    })}
  </svg>;
}

// Decorative clinic illustration, drawn locally so the demo needs no image service.
function ClinicArt() {
  return <svg viewBox="0 0 400 144" className="cr-clinic" aria-hidden="true" preserveAspectRatio="xMidYMax slice">
    <defs>
      <linearGradient id="clinic-sky" x2="0" y2="1">
        <stop stopColor="#d6f2f3"/><stop offset="1" stopColor="#f0f9ed"/>
      </linearGradient>
      <pattern id="windows" width="16" height="18" patternUnits="userSpaceOnUse">
        <rect width="10" height="12" fill="#67bfca" rx="1"/><path d="M0 0h10L0 9" fill="#9ad7d8"/>
      </pattern>
      <g id="tree">
        <ellipse cy="-19" rx="11" ry="21" fill="currentColor"/>
        <path d="M0 6v-33m0 17-6-8m6 3 5-7" fill="none" stroke="#167668" strokeWidth="1.5"/>
      </g>
    </defs>
    <path fill="url(#clinic-sky)" d="M0 0h400v144H0z"/>
    <circle cx="317" cy="43" r="22" fill="#ffd194"/>
    <path fill="#fff" opacity=".88" d="M28 45q2-8 15-7 8-21 28-9 6 3 7 10 12-2 15 6ZM245 25q2-6 12-5 9-16 20 0 9-2 12 5ZM319 64q3-9 14-7 13-21 28 0 8-3 13 7Z"/>
    <path fill="#bae4df" d="M0 90h19V74h17v24h12V64h24v23h16v-9h32v48H0zm270 34V70h24v20h17V74h13v31h24V86h20v-9h16v20h16v27Z"/>
    <path fill="#95d6be" d="M0 104q20-15 34 0 24-23 42-8 24-15 38 8h166q18-22 42-6 25-12 39 4 20-17 39-8v50H0Z"/>
    <path fill="#79cbb1" d="M0 120q180-9 400-1v25H0z"/>
    <path fill="#91cfd0" d="M88 66h225v62H88z"/>
    <path fill="#effefc" d="M92 69h209v59H92z"/>
    <path fill="url(#windows)" d="M96 72h200v49H96z"/>
    <path fill="#309eaa" d="M86 62h228v6H86zM88 110h215v4H88z"/>
    <path fill="#a4dbdb" d="M149 34h103v94H149z"/>
    <path fill="#fff" d="M153 34h88v94h-88z"/>
    <path fill="#278d9b" d="M147 30h107v6H147z"/>
    <path fill="#fb6d5d" d="M193 41h8v7h7v8h-7v7h-8v-7h-7v-8h7z"/>
    <path fill="url(#windows)" d="M160 72h74v29h-74z"/>
    <path fill="#267583" d="M171 104h52v24h-52z"/>
    <path fill="#80ced0" d="M175 105h20v23h-20zm23 0h21v23h-21z"/>
    <path fill="#0b818b" d="M160 100h74v6h-74z"/>
    <path fill="#edf9f5" d="M83 127h227v4H83z"/>
    <path fill="#dae9e4" d="M171 131h52l27 13H144z"/>
    <use href="#tree" x="56" y="124" color="#329f87"/><use href="#tree" x="75" y="127" color="#5ec2a1"/>
    <use href="#tree" x="306" y="126" color="#45b699"/><use href="#tree" x="339" y="122" color="#248e80"/>
    <path fill="#238e80" d="M0 131q10-20 28-8 17-5 26 9 13-8 22 4H0zm268 3q8-16 25-6 17-15 39 0 16-17 34-11 18-16 34-5v22z"/>
    <path d="M104 30q5 0 7 4 2-4 7-4m4-10q4 0 6 3 2-3 6-3" fill="none" stroke="#44808a" strokeLinecap="round" strokeWidth="1.5"/>
  </svg>;
}

const clinics = [
  { name: "Eye clinic", site: "CityCare Hospital, Gwalior", desk: "Reception A · Ground floor" },
  { name: "Dental clinic", site: "Lakeview Clinic, Gwalior", desk: "Dental desk · First floor" },
  { name: "General OPD", site: "Central Hospital, Gwalior", desk: "OPD desk · Ground floor" },
];
const initialVisit = { clinic: 0, date: "Fri, 8 Jan 2027", time: "10:00 AM", reminder: false };
const monday = "Mon, 11 Jan 2027";
const moveSample = "Meri Friday wali eye clinic appointment Monday subah 10 baje shift kar do. Ek din pehle SMS bhi bhej dena.";
const actions = [["visit", "Book a visit", "book"], ["pin", "Find a clinic", "directory"],
  ["bell", "Reminders", "reminder"], ["info", "Visit instructions", "info"]];
const tabs = [["wave", "Care assistant", "home"], ["calendar", "My visits", "visits"], ["history", "Activity", "history"]];
const voice = window.SpeechRecognition || window.webkitSpeechRecognition;
const soundWave = <Waveform />;

function VisitDetails({ visit }) {
  const clinic = clinics[visit.clinic];
  return <>
    <h3>{clinic.name}</h3>
    <p className="cr-row"><Icon name="pin" size={17}/>{clinic.site}</p>
    <div className="cr-row cr-when"><Icon name="calendar" size={17}/>{visit.date}<span/><Icon name="clock" size={17}/>{visit.time}</div>
  </>;
}

export default function CareNavigator() {
  const [screen, setScreen] = useState("home");
  const [visits, setVisits] = useState([initialVisit]);
  const [activity, setActivity] = useState([]);
  const [draft, setDraft] = useState(initialVisit);
  const [intent, setIntent] = useState("");
  const [text, setText] = useState("");
  const [lang, setLang] = useState("en-IN");
  const [status, setStatus] = useState("");
  const [listening, setListening] = useState(false);
  const [simulateDelay, setSimulateDelay] = useState(false);
  const recognition = useRef(null);
  const panel = useRef(null);
  const hindi = lang === "hi-IN";
  const mixed = lang === "mix";
  const visit = visits.find(v => v.clinic === draft.clinic);
  const next = visits[0];
  const sample = visits.find(v => v.clinic === 0).date === monday
    ? "Meri eye clinic visit ke liye kya laana hai?" : moveSample;
  const current = screen === "history" || screen === "visits" ? screen : "home";
  const verified = visit && visit.time === draft.time && visit.date === draft.date;
  const reminderDay = draft.date === monday ? "Sun, 10 Jan" : "Thu, 7 Jan";

  const speechLanguage = mixed ? "hi-IN" : lang;

  function stopVoice() {
    recognition.current?.abort();
    recognition.current = null;
    window.speechSynthesis?.cancel();
  }
  useEffect(() => () => stopVoice(), []);
  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
    if (panel.current?.getBoundingClientRect().top < 0) panel.current.scrollIntoView({ block: "start" });
  }, [screen]);

  function go(page) {
    stopVoice();
    setListening(false);
    setStatus("");
    setText("");
    setScreen(page);
  }
  function log(message) { setActivity(prev => [message, ...prev]); }

  function start(task, selected, withSMS = false) {
    setIntent(task);
    setSimulateDelay(withSMS);
    if (!selected && ["move", "reminder", "info"].includes(task)) {
      if (visits.length > 1) return go("pick");
      selected = next;
    }
    if (selected) setDraft({ ...selected, reminder: withSMS || selected.reminder });
    if (task === "move") go("slots");
    else if (task === "reminder") go("review");
    else go(task);
  }

  // A small, allow-listed admin demo. Unknown and clinical requests stay out of scheduling.
  function interpret(request) {
    const q = request.trim().toLowerCase();
    if (!q) return;
    if (/pain|hurt|emergency|urgent|symptom|prescri|medic|treat|dose|diagnos|fever|bleed|breath|dard|dawai|दर्द|दवा|इलाज|बुखार|इमरजेंसी|staff|human|doctor advice/.test(q)) return go("staff");
    const wantsInstructions = /instruct|prepare|bring|kya la|तैयारी|निर्देश/.test(q);
    const sms = /remind|sms|yaad|याद|रिमाइंड/.test(q);
    const clinic = clinics.findIndex((_, i) => [/eye|aankh|आंख|आँख|आई क्लिनिक/, /dent|teeth|दांत|दाँत/, /general|opd|ओपीडी/][i].test(q));
    const selected = visits.find(v => v.clinic === clinic);
    if (/cancel|delete|remove|रद्द/.test(q)) return go("staff");
    if (/shift|reschedul|move|change|badal|बदल|शिफ्ट/.test(q)) {
      if (clinic >= 0 && !selected) return go("visits");
      return start("move", selected, sms);
    }
    if (clinic >= 0 && !selected && (sms || wantsInstructions)) return go("visits");
    if (wantsInstructions) return start("info", selected);
    if (/find|near|where|locat|kahan|कहाँ|खोज/.test(q)) return start("directory");
    if (/book|बुक|schedule/.test(q)) return start("book");
    if (sms) return start("reminder", selected);
    if (/my visits|appointment|अपॉइंटमेंट/.test(q)) return go("visits");
    go("staff");
  }

  function listen() {
    if (listening) return recognition.current?.stop();
    if (!voice) return setStatus("Voice input is unavailable here. Type below or try the sample.");
    if (!window.confirm("Use your microphone for this demo? Your browser may send audio to its speech service. Use sample details only.")) return;
    const session = new voice();
    session.lang = speechLanguage;
    recognition.current = session;
    setListening(true);
    setStatus("Listening…");
    session.onresult = event => {
      if (recognition.current !== session) return;
      setText(event.results[0][0].transcript);
      setStatus("Review your words below, then press send.");
    };
    session.onerror = () => {
      if (recognition.current === session) setStatus("Couldn’t hear you. Type below or use the sample.");
    };
    session.onend = () => {
      if (recognition.current !== session) return;
      recognition.current = null;
      setListening(false);
      setStatus(s => s === "Listening…" ? "Try again or type below." : s);
    };
    try { session.start(); } catch { session.onerror(); session.onend(); }
  }

  function readBack() {
    const when = draft.date === monday ? "11 January" : "8 January";
    const summary = hindi || mixed
      ? "आन्या शर्मा, " + clinics[draft.clinic].name + " में आपकी अपॉइंटमेंट " + when + " को " + draft.time + " पर है। " + (draft.reminder ? "एक दिन पहले एसएमएस रिमाइंडर।" : "कोई रिमाइंडर नहीं।")
      : "Aanya Sharma. " + clinics[draft.clinic].name + ", " + clinics[draft.clinic].site + ", " + when + " at " + draft.time + (draft.reminder ? ". SMS one day before." : ". Reminder off.");
    window.speechSynthesis.cancel();
    const message = new SpeechSynthesisUtterance(summary);
    message.lang = speechLanguage;
    message.onerror = e => {
      if (!["canceled","interrupted"].includes(e.error)) setStatus("Read aloud unavailable. Check the details above.");
    };
    window.speechSynthesis.speak(message);
  }

  function chooseClinic(clinic) {
    const existing = visits.find(v => v.clinic === clinic);
    if (existing) return start("move", existing);
    setDraft({ clinic, date: monday, time: "", reminder: false });
    setIntent("book");
    go("slots");
  }

  function confirm() {
    const saved = { ...draft, pending: draft.reminder && simulateDelay };
    const other = visits.filter(v => v.clinic !== saved.clinic);
    setVisits([...other, saved].sort((a,b) => Number(a.date === monday) - Number(b.date === monday) || a.time.localeCompare(b.time)));
    const label = intent === "reminder" ? "Reminder updated" : intent === "book" ? "Booked" : "Rescheduled";
    log(label + " · " + clinics[saved.clinic].name + " · " + saved.date + " · " + saved.time);
    go("done");
  }
  function retryReminder(target) {
    // Reconcile this visit only. Never replay the appointment change.
    setVisits(visits.map(v => v.clinic === target.clinic ? { ...v, pending: false } : v));
    log("SMS reminder verified · " + clinics[target.clinic].name + " · " + target.time);
    setSimulateDelay(false);
  }

  const buttons = (v) => <>
    <button className="cr-outline" onClick={() => start("move", v)}><Icon name="calendar" size={17}/>Reschedule</button>
    <button className="cr-square" title="Visit instructions" aria-label="Visit instructions" onClick={() => start("info", v)}><Icon name="info"/></button>
  </>;

  function content() {
    switch (screen) {
      case "visits":
      case "pick":
        return <>
          <h2>{screen === "pick" ? "Choose a visit" : "My visits"}</h2>
          {visits.map(v => <div className="cr-item" key={v.clinic}>
            <VisitDetails visit={v}/>
            {screen === "visits" && (v.pending ?
              <button className="cr-link cr-pending" onClick={() => retryReminder(v)}>Check pending reminder</button> :
              <p>{v.reminder ? "SMS scheduled one day before" : "SMS reminder off"}</p>)}
            <div className="cr-controls">{screen === "pick" ?
              <button className="cr-primary" onClick={() => start(intent, v, simulateDelay)}>Select visit</button> :
              <>{buttons(v)}<button className="cr-square" aria-label="Edit reminder" onClick={() => start("reminder", v)}><Icon name="bell"/></button></>}
            </div>
          </div>)}
        </>;
      case "history":
        return <><h2>Activity</h2><p>Changes in this demo session</p>
          {activity.length ? activity.map((entry, i) => <div className="cr-item cr-row" key={i}><Icon name="check"/>{entry}</div>) :
            <div className="cr-item">No changes yet. Try rescheduling the eye clinic visit.</div>}</>;
      case "book":
      case "directory":
        return <><h2>{screen === "book" ? "Book a visit" : "Find a clinic"}</h2>
          <p>Sample clinics in Gwalior · Select a service to view times.</p>
          {clinics.map((c, i) => <button className="cr-choice" key={c.name} onClick={() => chooseClinic(i)}>
            <Icon name="pin"/><span><b>{c.name}</b><small>{c.site}</small></span>
            {visits.some(v => v.clinic === i) ? "Reschedule" : "Book"}<Icon name="right" size={16}/>
          </button>)}</>;
      case "slots":
        return <><h2>{intent === "move" ? "Reschedule your visit" : "Choose a time"}</h2>
          <p>{clinics[draft.clinic].name} · {clinics[draft.clinic].site}</p>
          {intent === "move" && <div className="cr-item">Current visit · {visit.date} at {visit.time}</div>}
          <h3>Monday, 11 January 2027</h3>
          <p>{hindi ? "सुबह 10 बजे का समय उपलब्ध नहीं है। दूसरा समय चुनें।" : mixed ? "10 baje ka slot full hai. Doosra time chunein." : "10:00 AM is full. Choose another time (IST)."}</p>
          <div className="cr-slots">{["10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM"].map((time, i) =>
            <button key={time} className="cr-outline" disabled={!i || visits.some(v => v.date === monday && v.time === time)}
              onClick={() => { setDraft({ ...draft, date: monday, time }); go("review"); }}>{time}</button>)}</div>
          <p>Your appointment stays unchanged until you confirm.</p></>;
      case "review":
        return <><h2>{intent === "reminder" ? "Manage reminder" : "Review your visit"}</h2>
          <p>Demo patient · Aanya Sharma</p>
          {window.speechSynthesis && <button className="cr-link cr-pending" onClick={readBack}><Icon name="audio" size={16}/>Read aloud</button>}
          {status && <p role="status">{status}</p>}
          <div className="cr-item"><VisitDetails visit={draft}/></div>
          <label className="cr-consent"><input type="checkbox" checked={draft.reminder} onChange={e => setDraft({ ...draft, reminder: e.target.checked })}/>
            SMS one day before · {reminderDay} at {draft.time} IST</label>
          <p>Demo only. No real booking or SMS will be sent.</p>
          <div className="cr-controls">{intent !== "reminder" && <button className="cr-outline" onClick={() => go("slots")}>Change time</button>}
            <button className="cr-primary" onClick={confirm}>{intent === "reminder" ? "Save reminder" : intent === "move" ? "Confirm change" : "Confirm booking"}</button></div></>;
      case "done":
        return <><h2>{verified ? (intent === "reminder" ? "Reminder updated" : "Visit confirmed") : "Check with staff"}</h2>
          <p>Demo calendar · Aanya Sharma</p>
          {verified && <div className="cr-item"><VisitDetails visit={visit}/></div>}
          <p role="status">{!verified ? "We couldn’t verify the calendar." : visit.pending ?
            "The SMS check timed out. Check again without rebooking." : visit.reminder ?
            "SMS reminder scheduled · " + reminderDay + " at " + visit.time + " IST" : "SMS reminder off."}</p>
          {verified && visit.pending ?
            <button className="cr-primary" onClick={() => retryReminder(visit)}>Check reminder again</button> :
            <button className="cr-primary" onClick={() => go("visits")}>View my visits</button>}</>;
      case "info":
        return <><h2>Visit instructions</h2><VisitDetails visit={draft}/>
          <div className="cr-item"><b>{clinics[draft.clinic].desk}</b>
            <p>Check in 15 minutes early. Bring your appointment reference and photo ID.</p></div>
          <p>Source · {clinics[draft.clinic].site} sample check-in guide. Ask clinic staff about medical preparation.</p></>;
      case "staff":
        return <><h2>Staff assistance</h2><p>This demo handles appointments, clinic details and reminders. A qualified professional must handle medical questions.</p>
          <div className="cr-item">No staff are connected. For an emergency, contact local emergency services directly. Do not wait for a reply here.</div>
          <button className="cr-outline" onClick={() => { log("Staff review requested · Simulation only"); go("handoff"); }}>Simulate staff handoff</button></>;
      case "handoff":
        return <><h2>Sample handoff recorded</h2><p>No message or personal details were sent. Your visits are unchanged.</p></>;
    }
  }

  return <div className="care">
    <div className="cr-top"><div className="cr-wrap cr-bar">
      <div className="brand"><span className="mark">+</span><span>ResQ<span>Route</span></span></div>
      <div className="cr-tabs" role="navigation" aria-label="Patient area">
        {tabs.map(([icon,label,id]) => <button key={id} aria-current={current === id ? "page" : undefined}
          onClick={() => go(id)}><Icon name={icon} size={18}/>{label}</button>)}
      </div>
      <div className="cr-user">
        <div className="cr-lang"><Icon name="globe" size={17}/>{hindi ? "हिन्दी" : mixed ? "Hinglish" : "English"}<Icon name="down" size={14}/>
          <select aria-label="Voice language" value={lang} onChange={e => { setLang(e.target.value); stopVoice(); setListening(false); setStatus(""); }}>
            <option value="en-IN">English</option><option value="hi-IN">हिन्दी</option><option value="mix">Hinglish</option>
          </select>
        </div>
        <span className="cr-avatar" title="Aanya Sharma · Demo patient">AS</span>
      </div>
    </div></div>
    <div className="cr-wrap cr-body" role="main">
      <div className="cr-intro">
        <h1>Hello, Aanya<span>.</span></h1>
        <span className="cr-demo">CareNavigator demo</span>
        <button className="cr-link" onClick={() => go("staff")}><Icon name="staff" size={18}/>Staff assistance</button>
      </div>
      <div className="cr-layout">
        <div>
          <section className={"cr-card " + (screen === "home" ? "cr-assistant" : "cr-flow")} tabIndex={-1} ref={panel} aria-label="Care assistant">
            {screen === "home" ? <>
              <h2>{hindi ? "मैं आपकी कैसे मदद कर सकती हूँ?" : mixed ? "Main aapki kaise help kar sakti hoon?" : "How can I help you today?"}</h2>
              <p>{hindi ? "हिन्दी, अंग्रेज़ी या हिंग्लिश में बोलें" : "Speak in English, Hindi or Hinglish"}</p>
              <div className="cr-sound">
                {soundWave}
                <button className="cr-mic" aria-label={listening ? "Stop listening" : "Start voice input"} aria-pressed={listening} onClick={listen}>
                  {listening ? <span/> : <Icon name="mic" size={38}/>}
                </button>
              </div>
              <div className="cr-hint" role="status">{status || (hindi ? "बोलने के लिए टैप करें" : mixed ? "Bolne ke liye tap karein" : "Tap to speak")}</div>
              <form className="cr-input" onSubmit={e => { e.preventDefault(); interpret(text); }}>
                <input aria-label="Type a request" value={text} maxLength={320} autoComplete="off" onChange={e => setText(e.target.value)}
                  placeholder={hindi ? "या अपना अनुरोध लिखें…" : "Or type your request here…"}/>
                <button aria-label="Send request" disabled={!text.trim() || listening}><Icon name="send" size={20}/></button>
              </form>
            </> : <>
              <button className="cr-close" aria-label="Back to care assistant" onClick={() => go("home")}><Icon name="close"/></button>
              {content()}
            </>}
          </section>
          <h2 className="cr-section">Quick actions</h2>
          <div className="cr-actions">{actions.map(([icon,label,id]) => <button className="cr-card" key={id} onClick={() => start(id)}>
            <span><Icon name={icon} size={23}/></span>{label}</button>)}</div>
        </div>
        <aside>
          <section className="cr-card cr-next">
            <div className="cr-head"><h2>Next appointment</h2><span>Confirmed</span></div>
            <ClinicArt/>
            <div className="cr-details">
              <VisitDetails visit={next}/>
              <div className="cr-controls">{buttons(next)}</div>
            </div>
          </section>
          <button className="cr-card cr-try" onClick={() => { setLang("mix"); interpret(sample); }}>
            <span><Icon name="wave" size={20}/>Try a Hinglish request<Icon name="arrow" size={18}/></span>
            <q>{sample}</q>
          </button>
        </aside>
      </div>
      <div className="cr-footer">
        <span><Icon name="shield" size={17}/>Sample data only. No real bookings or messages.</span>
        <button className="cr-link" onClick={() => { go("home"); setVisits([initialVisit]); setActivity([]); setLang("en-IN"); }}><Icon name="reset" size={16}/>Reset demo</button>
        <a href="#dispatch" target="_blank" rel="noreferrer">Dispatch demo <span aria-hidden="true">↗︎</span></a>
      </div>
    </div>
  </div>;
}
