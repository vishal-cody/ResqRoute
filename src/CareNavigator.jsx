import { useEffect, useRef, useState } from "react";
import "./care.css";

const icons = {
  wave: "M2 10v4m4-8v12m4-15v18m4-14v10m4-12v14m4-9v4",
  visit: "M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3ZM7 3v4m10-4v4M3 10h18m-12 5h6m-3-3v6",
  calendar: "M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3ZM7 3v4m10-4v4M3 10h18",
  history: "M3 11a9 9 0 1 1 2.5 7.3M3 5v6h6m3-4v5l3 2",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2q-8 10 0 20 8-10 0-20Z",
  down: "m6 9 6 6 6-6", right: "m9 6 6 6-6 6",
  mic: "M8 6a4 4 0 0 1 8 0v6a4 4 0 0 1-8 0ZM5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-3 0h6",
  send: "m4 12 16-8-6 16-3-7-7-1Zm7 1 9-9",
  pin: "M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4",
  bell: "M5 10a7 7 0 0 1 14 0q0 5 2 7H3q2-2 2-7ZM10 20q2 3 4 0M12 3V2",
  info: "M8 4H6q-2 0-2 2v13q0 2 2 2h12q2 0 2-2V6q0-2-2-2h-2M8 3h8v4H8ZM8 12h8m-8 4h5",
  shield: "m12 2 8 3v6q0 7-8 11-8-4-8-11V5Zm-4 10 3 3 5-6",
  staff: "M3 15v-3a9 9 0 1 1 18 0v5q0 4-6 4h-3M3 12h4v6H5q-2 0-2-2Zm18 0h-4v6h3",
  check: "m4 12 5 5L20 6", close: "M5 5l14 14M5 19 19 5",
  audio: "M3 9h4l5-5v16l-5-5H3Zm13-1q4 4 0 8m3-11q7 7 0 14",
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

// Decorative clinic illustration, drawn locally without an external image service.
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

const clinics = ["Eye clinic", "Dental clinic", "General OPD"];
const actions = [["visit", "Plan a visit", "book"], ["pin", "Find a clinic", "directory"],
  ["bell", "Reminders", "reminder"], ["info", "Visit checklist", "info"]];
const tabs = [["wave", "Care assistant", "home"], ["calendar", "My visits", "visits"], ["history", "Activity", "history"]];
const voice = window.SpeechRecognition || window.webkitSpeechRecognition;
const soundWave = <Waveform />;

function today() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

const startTime = visit => new Date(visit.date + "T" + visit.time);
const when = (visit, locale = "en-IN") => startTime(visit).toLocaleString(locale, {
  weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit"
});

function VisitDetails({ visit }) {
  return <>
    <h3>{clinics[visit.clinic]}</h3>
    <p className="cr-row cr-when"><Icon name="calendar" size={17}/>{when(visit)}</p>
  </>;
}

// Only an explicit download puts an event outside this tab. Omit the transcript and clinic.
function exportVisit(visit) {
  const utc = date => date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ResQRoute//Visit planner//EN",
    "BEGIN:VEVENT", "UID:" + visit.id + "@resqroute", "SEQUENCE:" + visit.revision,
    "DTSTAMP:" + utc(new Date()), "DTSTART:" + utc(startTime(visit)),
    "SUMMARY:Appointment", "CLASS:PRIVATE",
  ];
  if (visit.reminder) lines.push("BEGIN:VALARM", "ACTION:DISPLAY",
    "DESCRIPTION:Upcoming appointment", "TRIGGER:-P1D", "END:VALARM");
  lines.push("END:VEVENT", "END:VCALENDAR", "");
  const url = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "appointment.ics";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 30000);
}

export default function CareNavigator() {
  const [screen, setScreen] = useState("home");
  const [visits, setVisits] = useState([]);
  const [activity, setActivity] = useState([]);
  const [draft, setDraft] = useState(null);
  const [intent, setIntent] = useState("");
  const [text, setText] = useState("");
  const [lang, setLang] = useState("en-IN");
  const [status, setStatus] = useState("");
  const [listening, setListening] = useState(false);
  const recognition = useRef(null);
  const panel = useRef(null);
  const hindi = lang === "hi-IN";
  const mixed = lang === "mix";
  const visit = visits.find(v => v.id === draft?.id);
  const next = visits.find(v => startTime(v) > new Date());
  const current = screen === "history" || screen === "visits" ? screen : "home";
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

  function edit(task, selected, reminder = false) {
    setIntent(task);
    setDraft({ ...selected, reminder: reminder || selected.reminder });
    go(task === "reminder" ? "review" : "slots");
  }

  function start(task, clinic = -1, wantsReminder = false) {
    setIntent(task);
    setDraft({ clinic, date: "", time: "", reminder: wantsReminder });
    if (task === "move" || task === "reminder") {
      const matches = visits.filter(v => clinic < 0 || v.clinic === clinic);
      if (matches.length === 1) return edit(task, matches[0], wantsReminder);
      return go("pick");
    }
    go(task === "book" && clinic >= 0 ? "slots" : task);
  }

  // Match administrative tasks only. Patients choose dates and times explicitly.
  function interpret(request) {
    const q = request.trim().toLowerCase();
    if (!q) return;
    if (/pain|hurt|emergency|urgent|symptom|prescri|medic|treat|dose|diagnos|fever|bleed|breath|dard|dawai|दर्द|दवा|इलाज|बुखार|इमरजेंसी|staff|human|doctor advice|cancel|delete|remove|रद्द/.test(q)) return go("staff");
    const reminder = /remind|sms|yaad|याद|रिमाइंड/.test(q);
    const clinic = [/eye|aankh|आंख|आँख|आई क्लिनिक/, /dent|teeth|दांत|दाँत/, /general|opd|ओपीडी/].findIndex(re => re.test(q));
    if (/shift|reschedul|move|change|badal|बदल|शिफ्ट/.test(q)) return start("move", clinic, reminder);
    if (/checklist|instruct|prepare|bring|kya la|तैयारी|निर्देश/.test(q)) return start("info");
    if (/find|near|where|locat|kahan|कहाँ|खोज/.test(q)) return start("directory");
    if (/book|plan|add|बुक|schedule/.test(q)) return start("book", clinic, reminder);
    if (reminder) return start("reminder", clinic);
    if (/my visits|appointment|अपॉइंटमेंट/.test(q)) return go("visits");
    go("staff");
  }

  function listen() {
    if (listening) return recognition.current?.stop();
    if (!voice) return setStatus("Voice input is unavailable here. Type your request below.");
    if (!window.confirm("Use your microphone? Your browser may send audio to its speech service. Leave out private medical details.")) return;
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
      if (recognition.current === session) setStatus("Couldn’t hear you. Type your request below.");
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
    const summary = hindi || mixed
      ? clinics[draft.clinic] + " के लिए आपकी योजना, " + when(draft, speechLanguage) + (draft.reminder ? "। एक दिन पहले रिमाइंडर।" : "।")
      : clinics[draft.clinic] + " planned for " + when(draft) + (draft.reminder ? ". Calendar reminder one day before." : ".");
    window.speechSynthesis.cancel();
    const message = new SpeechSynthesisUtterance(summary);
    message.lang = speechLanguage;
    message.onerror = e => {
      if (!["canceled","interrupted"].includes(e.error)) setStatus("Read aloud unavailable. Check the details above.");
    };
    window.speechSynthesis.speak(message);
  }

  function checkTime() {
    const time = startTime(draft);
    if (!(time > new Date())) {
      setStatus("Choose a future date and time.");
      return false;
    }
    if (visits.some(v => v.id !== draft.id && +startTime(v) === +time)) {
      setStatus("Another visit is planned at that time. Choose a different time.");
      return false;
    }
    return true;
  }

  function save() {
    if (!checkTime()) return;
    if (draft.reminder && startTime(draft) - Date.now() <= 86400000) {
      setStatus("Uncheck the one-day alert to save this visit, or choose a later date.");
      return;
    }
    const saved = { ...draft, id: draft.id || crypto.randomUUID(), revision: (draft.revision ?? -1) + 1 };
    const others = visits.filter(v => v.id !== saved.id);
    setVisits([...others, saved].sort((a, b) => startTime(a) - startTime(b)));
    setDraft(saved);
    const label = !visit ? "Visit added" : intent === "reminder" ? "Reminder updated" : "Visit updated";
    log(label + " · " + clinics[saved.clinic] + " · " + when(saved));
    go("done");
  }

  const buttons = v => <div className="cr-controls">
    <button className="cr-outline" onClick={() => edit("move", v)}><Icon name="calendar" size={17}/>Change time</button>
    <button className="cr-square" aria-label="Edit reminder" title="Edit reminder" onClick={() => edit("reminder", v)}><Icon name="bell"/></button>
    <button className="cr-square" aria-label="Download calendar file" title="Download calendar file" onClick={() => exportVisit(v)}><Icon name="download"/></button>
  </div>;

  function content() {
    switch (screen) {
      case "visits":
      case "pick": {
        const picking = screen === "pick";
        const items = visits.filter(v => !picking || draft.clinic < 0 || draft.clinic === v.clinic);
        return <>
          <h2>{picking ? "Choose a visit" : "My visits"}</h2>
          {!items.length && <>
            <p>{picking ? "Add a visit before changing its time or reminder." : "You have no visits in this session."}</p>
            <button className="cr-primary" onClick={() => start("book", picking ? draft.clinic : -1, picking && (intent === "reminder" || draft.reminder))}>Add a visit</button>
          </>}
          {items.map(v => <div className="cr-item" key={v.id}>
            <VisitDetails visit={v}/>
            {picking ? <button className="cr-outline cr-spaced" onClick={() => edit(intent, v, draft.reminder)}>Select visit</button> : <>
              <p>{v.reminder ? "Calendar alert · 1 day before" : "No calendar alert selected"}</p>
              {buttons(v)}
            </>}
          </div>)}
          {items.length > 0 && !picking && <p>Import the calendar file to keep a visit after closing this tab. Update any previous calendar entry separately.</p>}
        </>;
      }
      case "history":
        return <><h2>Activity</h2><p>Changes in this session</p>
          {activity.length ? activity.map((entry, i) => <div className="cr-item cr-row" key={i}><Icon name="check"/>{entry}</div>) :
            <div className="cr-item">Your visit changes will appear here.</div>}</>;
      case "book":
      case "directory": {
        const search = screen === "directory";
        return <>
          <h2>{search ? "Find a clinic" : "Plan a visit"}</h2>
          <p>{search ? "Select a service to search Google Maps in a new tab. Only the service name is included in the search." : "Choose a service. Confirm availability directly with the clinic."}</p>
          {clinics.map((name, i) => search ?
            <a className="cr-choice" key={name} href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(name)}
              target="_blank" rel="noreferrer"><Icon name="pin"/><span>{name}</span>Maps ↗</a> :
            <button className="cr-choice" key={name} onClick={() => edit("book", { ...draft, clinic: i })}>
              <Icon name="visit"/><span>{name}</span><Icon name="right" size={16}/>
            </button>)}
        </>;
      }
      case "slots":
        return <>
          <h2>{visit ? "Change your visit time" : "Choose a date and time"}</h2>
          <p>{clinics[draft.clinic]} · {Intl.DateTimeFormat().resolvedOptions().timeZone.replaceAll("_"," ")}</p>
          {visit && <div className="cr-item">Current plan · {when(visit)}</div>}
          <form className="cr-date" onSubmit={event => { event.preventDefault(); if (checkTime()) go("review"); }}>
            <label>Visit date<input type="date" min={today()} required value={draft.date} onChange={e => { setStatus(""); setDraft({ ...draft, date: e.target.value }); }}/></label>
            <label>Time<input type="time" required value={draft.time} onChange={e => { setStatus(""); setDraft({ ...draft, time: e.target.value }); }}/></label>
            <button className="cr-primary">Review visit</button>
          </form>
          <p role="status">{status || "This updates your personal plan only. Confirm the time with your clinic."}</p>
        </>;
      case "review":
        return <>
          <h2>{intent === "reminder" ? "Calendar reminder" : "Review your visit"}</h2>
          {window.speechSynthesis && <button className="cr-link cr-spaced" onClick={readBack}><Icon name="audio" size={16}/>Read aloud</button>}
          <div className="cr-item"><VisitDetails visit={draft}/></div>
          <label className="cr-consent"><input type="checkbox" checked={draft.reminder} onChange={e => { setStatus(""); setDraft({ ...draft, reminder: e.target.checked }); }}/>
            Include a calendar alert one day before</label>
          <p>{draft.reminder && startTime(draft) - Date.now() <= 86400000 ? "This visit is within 24 hours. You can add a shorter alert in your calendar after importing." : "Import the file into your calendar for alerts. No SMS is sent."}</p>
          <p>This saves a personal plan in this tab. Your clinic receives no booking or changes.</p>
          {status && <p role="status">{status}</p>}
          <div className="cr-controls">
            <button className="cr-outline" onClick={() => { setIntent(visit ? "move" : "book"); go("slots"); }}>Change time</button>
            <button className="cr-primary" onClick={save}>{visit ? "Save changes" : "Save visit"}</button>
          </div>
        </>;
      case "done":
        return <>
          <h2>Visit saved in this tab</h2>
          <div className="cr-item"><VisitDetails visit={visit}/></div>
          <p>Confirm your appointment with the clinic. Import the file into your calendar to keep the visit{visit.reminder ? " and its one-day alert" : ""}.</p>
          {visit.revision > 0 && <p>If you already imported this visit, update that entry in your calendar.</p>}
          <div className="cr-controls">
            <button className="cr-primary" onClick={() => exportVisit(visit)}>Download calendar file</button>
            <button className="cr-outline" onClick={() => go("visits")}>View my visits</button>
          </div>
        </>;
      case "info":
        return <>
          <h2>Visit checklist</h2>
          <p>Check these details with the clinic before you travel.</p>
          <div className="cr-item">Confirm your appointment, reception desk and check-in deadline.</div>
          <div className="cr-item">Ask which documents or booking references you need.</div>
          <div className="cr-item">Check access and transport arrangements. Ask clinic staff for any medical preparation instructions.</div>
        </>;
      case "staff":
        return <>
          <h2>Contact your clinic</h2>
          <p>Contact the clinic directly for bookings, cancellations or changes to an existing appointment. This planner cannot reach staff on your behalf.</p>
          <div className="cr-item">For medical questions, speak with a qualified healthcare professional. For an emergency, contact local emergency services directly.</div>
          <button className="cr-outline" onClick={() => start("directory")}>Find a clinic</button>
        </>;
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
      </div>
    </div></div>
    <div className="cr-wrap cr-body" role="main">
      <div className="cr-intro">
        <h1>Plan your care<span>.</span></h1>
        <button className="cr-link" onClick={() => go("staff")}><Icon name="staff" size={18}/>Clinic help</button>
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
            <div className="cr-head"><h2>Next visit</h2>{next && <span>Planned</span>}</div>
            <ClinicArt/>
            <div className="cr-details">
              {next ? <><VisitDetails visit={next}/>{buttons(next)}</> : <>
                <h3>No upcoming visits</h3>
                <p>Choose a service and add a date to your personal plan.</p>
                <div className="cr-controls"><button className="cr-outline" onClick={() => start("book")}><Icon name="calendar" size={17}/>Add a visit</button></div>
              </>}
            </div>
          </section>
          <section className="cr-card cr-note">
            <h2><Icon name="bell"/>Calendar reminders</h2>
            <p>Choose an alert when saving a visit, then import the file into your calendar.</p>
          </section>
        </aside>
      </div>
      <div className="cr-footer">
        <span><Icon name="shield" size={17}/>Visits stay in this tab until you refresh or close it. Confirm bookings directly with your clinic.</span>
      </div>
    </div>
  </div>;
}
