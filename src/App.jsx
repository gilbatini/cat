import { useState, useEffect } from "react";

const SCHOOL = { name: "Kampala Junior Academy", term: "Term 2, 2025", location: "Ntinda, Kampala", motto: "Knowledge. Character. Excellence." };
const CHILDREN = [
  { id: 1, name: "Tendo Ssekandi", age: 7, class: "Primary 2A", teacher: "Mrs. Grace Nakato", avatar: "TS", attendance: 92, grade: "A", fees: { due: 450000, paid: 250000, dueDate: "March 30" } },
  { id: 2, name: "Aisha Ssekandi", age: 5, class: "Nursery B", teacher: "Mr. Brian Mugisha", avatar: "AS", attendance: 88, grade: "B+", fees: { due: 380000, paid: 380000, dueDate: null } },
];
const MESSAGES = [
  { id: 1, from: "Mrs. Grace Nakato", fromRole: "teacher", child: "Tendo Ssekandi", text: "Tendo has shown great improvement in reading this week! Well done to you both 🌟", time: "9:41 AM", read: false, channel: "in-app" },
  { id: 2, from: "Parent", fromRole: "parent", child: "Tendo Ssekandi", text: "Thank you Mrs. Nakato! We have been practicing every evening.", time: "9:55 AM", read: true, channel: "in-app" },
  { id: 3, from: "Mrs. Grace Nakato", fromRole: "teacher", child: "Tendo Ssekandi", text: "Please remember to bring art supplies for Friday's project 🎨", time: "Yesterday", read: true, channel: "whatsapp" },
  { id: 4, from: "Parent", fromRole: "parent", child: "Tendo Ssekandi", text: "Noted! We will get them from Owino market today.", time: "Yesterday", read: true, channel: "in-app" },
  { id: 5, from: "Mrs. Grace Nakato", fromRole: "teacher", child: "Tendo Ssekandi", text: "Wonderful! Also, Tendo's composition was selected as the best in class this month 🏆", time: "Mon", read: true, channel: "in-app" },
];
const GROUP_MESSAGES = [
  { id: 1, from: "Mrs. Grace Nakato", role: "teacher", text: "Good morning Primary 2A families! Reminder: Sports Day is this Friday at KJA grounds. Pack extra water and a snack.", time: "Mon 7:55 AM" },
  { id: 2, from: "Nalwoga's Parent", role: "parent", text: "Thank you Mrs. Nakato! What time does it start?", time: "Mon 8:12 AM" },
  { id: 3, from: "Mrs. Grace Nakato", role: "teacher", text: "It starts at 9AM sharp. Gates open at 8:30 for parents! There will be a parents' race too.", time: "Mon 8:15 AM" },
  { id: 4, from: "Tendo's Parent", role: "parent", text: "Will there be seating for parents?", time: "Mon 8:20 AM" },
  { id: 5, from: "Mrs. Grace Nakato", role: "teacher", text: "Yes! Chairs under the mango trees. Arrive early for good spots.", time: "Mon 8:22 AM" },
  { id: 6, from: "Okello's Parent", role: "parent", text: "Can we bring food to share? We would like to contribute.", time: "Mon 9:01 AM" },
  { id: 7, from: "Mrs. Grace Nakato", role: "teacher", text: "Very kind! Please coordinate with Mama Josephine at the school canteen on +256 77 123 4567.", time: "Mon 9:10 AM" },
  { id: 8, from: "Tendo's Parent", role: "parent", text: "We will bring rolex and samosas for the children!", time: "Today 7:45 AM" },
];
const ANNOUNCEMENTS = [
  { id: 1, title: "Sports Day — Friday March 28", body: "All students in house colours. Gates open 8:30AM. Parents race at 11AM. Refreshments at the canteen.", date: "Today", priority: "high", icon: "🏃" },
  { id: 2, title: "Term 2 Report Cards Available", body: "Report cards are now on CAT. Please review, sign and return the acknowledgement slip by April 1.", date: "Yesterday", priority: "medium", icon: "📋" },
  { id: 3, title: "School Fees — Final Reminder", body: "Term 2 fees due by March 30. Pay via MTN Mobile Money (0772 000 123) or at the school bursar's office.", date: "Mar 18", priority: "high", icon: "💰" },
  { id: 4, title: "Easter Holiday Notice", body: "School closes Friday April 4 and resumes Tuesday April 22. Wishing all families a blessed Easter!", date: "Mar 15", priority: "low", icon: "🐣" },
  { id: 5, title: "New School Uniform Policy", body: "From Term 3, all P.1-P.3 pupils must wear the new green and white uniform. Order forms at the school office.", date: "Mar 10", priority: "medium", icon: "👕" },
  { id: 6, title: "Rotary Club Reading Drive", body: "Rotary Club Kampala North will donate 200 books to our library on April 25. Parents welcome to attend.", date: "Mar 8", priority: "low", icon: "📚" },
];
const EVENTS = [
  { id: 1, title: "Sports Day", date: "Mar 28", color: "#e05a1a" },
  { id: 2, title: "Easter Holiday", date: "Apr 4", color: "#c49a00" },
  { id: 3, title: "Term 3 Begins", date: "Apr 22", color: "#1a7a4a" },
  { id: 4, title: "Parent-Teacher Day", date: "May 10", color: "#4a35b0" },
  { id: 5, title: "Makerere University Visit", date: "May 22", color: "#e05a1a" },
  { id: 6, title: "End of Year Concert", date: "Nov 28", color: "#c49a00" },
];
const WA_NOTIFICATIONS = [
  { id: 1, message: "Kampala Junior Academy: Tendo Ssekandi was marked absent today (Mon Mar 22). Reply OK to acknowledge or REASON to explain.", time: "8:35 AM", replied: true, reply: "REASON - He had a fever but is better now, will return tomorrow." },
  { id: 2, message: "Mrs. Grace Nakato sent a message about Tendo: Tendo has shown great improvement in reading! Reply to respond or open CAT.", time: "9:41 AM", replied: true, reply: "Thank you! We are very proud of him." },
  { id: 3, message: "Kampala Junior Academy: Term 2 fees balance of UGX 200,000 due for Tendo Ssekandi by March 30. Pay via MTN MoMo 0772 000 123. Reply PAID once done.", time: "Mar 18", replied: false },
  { id: 4, message: "New report card for Tendo Ssekandi available on CAT. Overall grade: A. Term 2, 2025.", time: "Mar 15", replied: false },
];
const GRADES = [
  { subject: "English Language", score: 88, grade: "A", teacher: "Mrs. Grace Nakato" },
  { subject: "Mathematics", score: 75, grade: "B+", teacher: "Mr. Patrick Obua" },
  { subject: "Science & Technology", score: 92, grade: "A+", teacher: "Ms. Immaculate Amoding" },
  { subject: "Social Studies", score: 70, grade: "B", teacher: "Mr. Denis Waiswa" },
  { subject: "Creative Arts", score: 95, grade: "A+", teacher: "Mrs. Florence Auma" },
  { subject: "Religious Education", score: 82, grade: "A-", teacher: "Mr. Samuel Okwir" },
  { subject: "Physical Education", score: 90, grade: "A", teacher: "Coach David Byaruhanga" },
];
const STUDENTS_ADMIN = [
  { id: 1, name: "Tendo Ssekandi", class: "Primary 2A", parent: "Mr. Robert Ssekandi", phone: "+256 772 345 678" },
  { id: 2, name: "Aisha Ssekandi", class: "Nursery B", parent: "Mr. Robert Ssekandi", phone: "+256 772 345 678" },
  { id: 3, name: "Nalwoga Kibirige", class: "Primary 2A", parent: "Mrs. Harriet Kibirige", phone: "+256 752 234 567" },
  { id: 4, name: "Okello Ogenga", class: "Primary 1B", parent: "Mr. George Ogenga", phone: "+256 782 456 789" },
  { id: 5, name: "Amina Namukasa", class: "Primary 3B", parent: "Mr. Hassan Namukasa", phone: "+256 703 567 890" },
  { id: 6, name: "Ivan Byaruhanga", class: "Primary 2A", parent: "Mrs. Susan Byaruhanga", phone: "+256 756 678 901" },
  { id: 7, name: "Precious Atim", class: "Nursery A", parent: "Mr. Charles Atim", phone: "+256 772 789 012" },
  { id: 8, name: "Joel Mutebe", class: "Primary 1A", parent: "Mrs. Joyce Mutebe", phone: "+256 782 890 123" },
];
const TEACHERS_LIST = [
  { id: 1, name: "Mrs. Grace Nakato", class: "Primary 2A", subject: "Class Teacher / English", avatar: "GN", students: 28 },
  { id: 2, name: "Mr. Brian Mugisha", class: "Nursery B", subject: "Class Teacher", avatar: "BM", students: 22 },
  { id: 3, name: "Mr. Patrick Obua", class: "P.1 - P.4", subject: "Mathematics", avatar: "PO", students: 112 },
  { id: 4, name: "Ms. Immaculate Amoding", class: "P.1 - P.3", subject: "Science & Tech", avatar: "IA", students: 84 },
  { id: 5, name: "Coach David Byaruhanga", class: "All Classes", subject: "Physical Education", avatar: "DB", students: 186 },
];
const HOMEWORK = [
  { subject: "English Language", task: "Write a short composition about your favourite Ugandan animal (min. 5 sentences)", due: "Tomorrow", done: false },
  { subject: "Mathematics", task: "Complete Exercise 14B - Multiplication tables up to 12x12", due: "Tomorrow", done: true },
  { subject: "Science & Technology", task: "Draw and label the parts of a maize plant", due: "Friday", done: false },
  { subject: "Social Studies", task: "Name the 4 regions of Uganda and one district in each", due: "Friday", done: true },
  { subject: "Creative Arts", task: "Bring a dry banana leaf for weaving practice on Thursday", due: "Thursday", done: false },
];

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = {
  surface: "#f8f9fa", surfaceLow: "#edeeef", surfaceLowest: "#ffffff",
  surfaceHigh: "#e2e3e4", surfaceHighest: "#d6d7d8",
  primary: "#00113a", primaryCont: "#002366", primaryFixed: "#b3c5ff", onPrimary: "#ffffff",
  secondary: "#745c00", secondaryCont: "#fed65b", secondaryFixed: "#ffe088", onSecCont: "#745c00",
  onSurface: "#191c1d", onSurfaceVar: "#6b7280", outline: "rgba(25,28,29,0.12)",
  green: "#1a7a4a", greenCont: "#d4f5e2", red: "#c0392b", redCont: "#fde8e6",
  waGreen: "#25D366", waDark: "#075E54",
};
const F = { d: "'Manrope',sans-serif", b: "'Manrope',sans-serif", l: "'Plus Jakarta Sans',sans-serif" };

// ─── HOOKS ────────────────────────────────────────────────────────────────────
const useWide = () => {
  const [wide, setWide] = useState(() => window.innerWidth >= 768);
  useEffect(() => {
    const h = () => setWide(window.innerWidth >= 768);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return wide;
};

// ─── SHARED ───────────────────────────────────────────────────────────────────
const Av = ({ t, size = 40, bg = C.primaryCont, col = "#fff" }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", background: bg, color: col, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: size * 0.33, flexShrink: 0, fontFamily: F.l }}>{t}</div>
);
const Chip = ({ text, col = C.secondary, bg = C.secondaryFixed }) => (
  <span style={{ background: bg, color: col, borderRadius: 4, padding: "2px 10px", fontSize: 11, fontWeight: 700, fontFamily: F.l }}>{text}</span>
);
const Sec = ({ children, style = {} }) => (
  <div style={{ fontFamily: F.l, fontSize: 11, fontWeight: 700, color: C.onSurfaceVar, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 12, ...style }}>{children}</div>
);
const PBtn = ({ children, onClick, style = {} }) => (
  <button onClick={onClick} style={{ background: `linear-gradient(135deg,${C.primary},${C.primaryCont})`, color: "#fff", border: "none", borderRadius: 8, padding: "12px 22px", fontFamily: F.l, fontWeight: 700, fontSize: 13, cursor: "pointer", ...style }}>{children}</button>
);
const GBtn = ({ children, onClick, style = {} }) => (
  <button onClick={onClick} style={{ background: C.secondaryCont, color: C.onSecCont, border: "none", borderRadius: 8, padding: "12px 22px", fontFamily: F.l, fontWeight: 700, fontSize: 13, cursor: "pointer", ...style }}>{children}</button>
);

const NavBar = ({ items, active, onSelect }) => {
  const wide = useWide();
  if (wide) return null;
  return (
    <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: "rgba(248,249,250,0.95)", backdropFilter: "blur(12px)", borderTop: `1px solid ${C.outline}`, display: "flex", justifyContent: "space-around", padding: "10px 0 20px", zIndex: 100 }}>
      {items.map(it => (
        <button key={it.id} onClick={() => onSelect(it.id)} style={{ background: "none", border: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, cursor: "pointer", padding: "4px 14px" }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: active === it.id ? C.primary : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, transition: "all 0.15s" }}>
            <span style={{ filter: active === it.id ? "brightness(10)" : "none" }}>{it.icon}</span>
          </div>
          <span style={{ fontFamily: F.l, fontSize: 10, fontWeight: 700, color: active === it.id ? C.primary : C.onSurfaceVar }}>{it.label}</span>
        </button>
      ))}
    </div>
  );
};

const Hero = ({ wide, children }) => (
  <div style={{ padding: wide ? "32px 36px 28px" : "52px 24px 28px", background: `linear-gradient(150deg,${C.primary} 0%,${C.primaryCont} 100%)`, position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", width: 240, height: 240, borderRadius: "50%", border: "48px solid rgba(255,255,255,0.05)", top: -80, right: -60 }} />
    <div style={{ position: "relative" }}>{children}</div>
  </div>
);

const Row = ({ label, children, onAction, actionLabel }) => (
  <div style={{ padding: wide ? "28px 36px 0" : "20px 24px 0" }}>
    {label && (
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <Sec style={{ marginBottom: 0 }}>{label}</Sec>
        {onAction && <button onClick={onAction} style={{ background: "none", border: "none", color: C.primary, fontFamily: F.l, fontWeight: 700, fontSize: 12, cursor: "pointer" }}>{actionLabel}</button>}
      </div>
    )}
    {children}
  </div>
);

let wide = false; // module-level for Hero/Row helpers — gets set per render

// ─── WA PANEL ─────────────────────────────────────────────────────────────────
const WA = ({ onClose }) => {
  const [msgs, setMsgs] = useState(WA_NOTIFICATIONS);
  const [inp, setInp] = useState("");
  const [fired, setFired] = useState(false);
  const fire = () => {
    setMsgs(p => [...p, { id: Date.now(), message: "Kampala Junior Academy: Sports Day this Friday March 28 at 9AM. Gates open 8:30. Come support your child!", time: "Now", replied: false }]);
    setFired(true); setTimeout(() => setFired(false), 2000);
  };
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 300, display: "flex", alignItems: "flex-end", background: "rgba(0,17,58,0.45)", backdropFilter: "blur(4px)" }}>
      <div style={{ width: "100%", maxWidth: 480, margin: "0 auto", background: "#ECE5DD", borderRadius: "20px 20px 0 0", maxHeight: "88vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ background: C.waDark, padding: "14px 18px", display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#fff", fontSize: 18, cursor: "pointer" }}>←</button>
          <div style={{ width: 38, height: 38, borderRadius: "50%", background: C.waGreen, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🐱</div>
          <div style={{ flex: 1 }}>
            <div style={{ color: "#fff", fontFamily: F.d, fontWeight: 800, fontSize: 14 }}>CAT School Bot</div>
            <div style={{ color: "rgba(255,255,255,0.6)", fontFamily: F.l, fontSize: 10 }}>Kampala Junior Academy • Online</div>
          </div>
          <button onClick={fire} style={{ background: fired ? C.waGreen : "#128C7E", border: "none", color: "#fff", borderRadius: 7, padding: "6px 12px", fontFamily: F.l, fontSize: 11, fontWeight: 700, cursor: "pointer" }}>{fired ? "✓ Sent!" : "🔔 Fire Alert"}</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "14px 14px 8px", display: "flex", flexDirection: "column", gap: 10 }}>
          {msgs.map(m => (
            <div key={m.id} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ background: "#fff", borderRadius: "0 12px 12px 12px", padding: "9px 13px", maxWidth: "88%" }}>
                <div style={{ fontFamily: F.b, fontSize: 12, color: C.onSurface, lineHeight: 1.5 }}>{m.message}</div>
                <div style={{ fontFamily: F.l, fontSize: 9, color: C.onSurfaceVar, textAlign: "right", marginTop: 3 }}>{m.time}</div>
              </div>
              {m.replied && (
                <div style={{ alignSelf: "flex-end", background: "#DCF8C6", borderRadius: "12px 0 12px 12px", padding: "9px 13px", maxWidth: "72%" }}>
                  <div style={{ fontFamily: F.b, fontSize: 12 }}>{m.reply}</div>
                  <div style={{ fontFamily: F.l, fontSize: 9, color: C.onSurfaceVar, textAlign: "right", marginTop: 3 }}>✓✓ {m.time}</div>
                </div>
              )}
            </div>
          ))}
        </div>
        <div style={{ background: "#F0F0F0", padding: "10px 14px", display: "flex", gap: 10, alignItems: "center" }}>
          <input value={inp} onChange={e => setInp(e.target.value)} placeholder="Type a message..." style={{ flex: 1, background: "#fff", border: "none", borderRadius: 22, padding: "9px 14px", fontFamily: F.b, fontSize: 13, outline: "none" }} />
          <button onClick={() => { if (!inp.trim()) return; setMsgs(p => [...p, { id: Date.now(), message: inp, time: "Now", replied: false }]); setInp(""); }} style={{ width: 42, height: 42, borderRadius: "50%", background: "#128C7E", border: "none", cursor: "pointer", color: "#fff", fontSize: 17 }}>➤</button>
        </div>
      </div>
    </div>
  );
};

// ─── LOGIN ────────────────────────────────────────────────────────────────────
const Login = ({ onLogin }) => {
  const [sel, setSel] = useState(null);
  const roles = [
    { id: "parent", label: "Parent", icon: "👨‍👩‍👧", desc: "Track your child's progress" },
    { id: "teacher", label: "Teacher", icon: "👩‍🏫", desc: "Manage your class" },
    { id: "admin", label: "Admin", icon: "🏫", desc: "School management" },
    { id: "student", label: "Student", icon: "🎒", desc: "Your school life" },
  ];
  return (
    <div style={{ minHeight: "100vh", background: C.surface, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.b, padding: 24 }}>
      <div style={{ width: "100%", maxWidth: 380 }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ width: 70, height: 70, borderRadius: 20, background: `linear-gradient(135deg,${C.primary},${C.primaryCont})`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", fontSize: 34 }}>🐱</div>
          <div style={{ fontFamily: F.d, fontSize: 34, fontWeight: 900, color: C.primary, letterSpacing: -1.5 }}>CAT</div>
          <div style={{ fontFamily: F.l, fontSize: 11, color: C.onSurfaceVar, letterSpacing: 2, textTransform: "uppercase", marginTop: 4 }}>Community Academic Tool</div>
          <div style={{ marginTop: 10, display: "inline-block", background: C.secondaryFixed, color: C.onSecCont, borderRadius: 6, padding: "4px 16px", fontFamily: F.l, fontSize: 12, fontWeight: 700 }}>{SCHOOL.name}</div>
        </div>
        <div style={{ fontFamily: F.l, fontSize: 11, color: C.onSurfaceVar, textAlign: "center", letterSpacing: 1, textTransform: "uppercase", marginBottom: 14 }}>Select your role</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {roles.map(r => (
            <div key={r.id} onClick={() => setSel(r.id)} style={{ background: sel === r.id ? C.primary : C.surfaceLowest, borderRadius: 14, padding: "18px 14px", cursor: "pointer", transition: "all 0.15s", boxShadow: sel === r.id ? `0 8px 28px rgba(0,17,58,0.2)` : "0 2px 10px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 26, marginBottom: 9 }}>{r.icon}</div>
              <div style={{ fontFamily: F.d, fontWeight: 800, color: sel === r.id ? "#fff" : C.onSurface, fontSize: 15 }}>{r.label}</div>
              <div style={{ fontFamily: F.b, color: sel === r.id ? "rgba(255,255,255,0.6)" : C.onSurfaceVar, fontSize: 11, marginTop: 3 }}>{r.desc}</div>
            </div>
          ))}
        </div>
        <PBtn onClick={() => sel && onLogin(sel)} style={{ width: "100%", marginTop: 18, padding: 15, opacity: sel ? 1 : 0.45, fontSize: 14 }}>Continue →</PBtn>
        <div style={{ textAlign: "center", marginTop: 10, fontFamily: F.l, color: C.onSurfaceVar, fontSize: 11 }}>Prototype — no password required</div>
      </div>
    </div>
  );
};

// ─── PARENT ───────────────────────────────────────────────────────────────────
const Parent = ({ onLogout, extTab, setExtTab }) => {
  const wide = useWide();
  const [tab, setTabL] = useState("home");
  const activeTab = extTab || tab;
  const setTab = t => { setTabL(t); setExtTab && setExtTab(t); };
  const [child, setChild] = useState(CHILDREN[0]);
  const [showWA, setShowWA] = useState(false);
  const [msgs, setMsgs] = useState(MESSAGES);
  const [inp, setInp] = useState("");
  const [grpMsgs, setGrpMsgs] = useState(GROUP_MESSAGES);
  const [grpInp, setGrpInp] = useState("");
  const [msgTab, setMsgTab] = useState("private");
  const nav = [{ id: "home", icon: "🏠", label: "Home" }, { id: "messages", icon: "💬", label: "Messages" }, { id: "grades", icon: "📊", label: "Grades" }, { id: "more", icon: "⊞", label: "More" }];
  const p = wide ? "28px 36px 0" : "20px 24px 0";
  const send = () => { if (!inp.trim()) return; setMsgs(m => [...m, { id: Date.now(), from: "Parent", fromRole: "parent", child: child.name, text: inp, time: "Now", read: true, channel: "in-app" }]); setInp(""); };
  const sendG = () => { if (!grpInp.trim()) return; setGrpMsgs(m => [...m, { id: Date.now(), from: "Tendo's Parent", role: "parent", text: grpInp, time: "Now" }]); setGrpInp(""); };
  return (
    <div style={{ maxWidth: "100%", minHeight: "100vh", background: C.surface, fontFamily: F.b, paddingBottom: wide ? 0 : 90 }}>
      {showWA && <WA onClose={() => setShowWA(false)} />}
      {activeTab === "home" && <>
        <Hero wide={wide}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontFamily: F.l, fontSize: 11, color: C.primaryFixed, letterSpacing: 1.5, textTransform: "uppercase" }}>Good Morning</div>
              <div style={{ fontFamily: F.d, fontSize: 26, fontWeight: 900, color: "#fff", letterSpacing: -0.5, marginTop: 3 }}>Mr. Ssekandi</div>
              <div style={{ marginTop: 7, display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.1)", borderRadius: 6, padding: "3px 11px" }}>
                <span style={{ fontFamily: F.l, fontSize: 11, color: C.secondaryCont, fontWeight: 700 }}>{SCHOOL.name}</span>
                <span style={{ color: "rgba(255,255,255,0.35)" }}>·</span>
                <span style={{ fontFamily: F.l, fontSize: 11, color: "rgba(255,255,255,0.55)" }}>{SCHOOL.term}</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => setShowWA(true)} style={{ width: 40, height: 40, borderRadius: 12, background: "#25D366", border: "none", cursor: "pointer", fontSize: 17 }}>📲</button>
              <button onClick={onLogout} style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(255,255,255,0.1)", border: "none", cursor: "pointer", color: "#fff", fontSize: 15 }}>✕</button>
            </div>
          </div>
          <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 1, background: "rgba(255,255,255,0.08)", borderRadius: 11, overflow: "hidden" }}>
            {[{ v: "2", l: "CHILDREN" }, { v: "92%", l: "ATTENDANCE" }, { v: "A", l: "AVG GRADE" }].map(s => (
              <div key={s.l} style={{ padding: "12px 8px", textAlign: "center", background: "rgba(0,0,0,0.1)" }}>
                <div style={{ fontFamily: F.d, fontSize: 20, fontWeight: 900, color: C.secondaryCont }}>{s.v}</div>
                <div style={{ fontFamily: F.l, fontSize: 8, color: "rgba(255,255,255,0.5)", fontWeight: 700, letterSpacing: 0.8, marginTop: 2 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </Hero>
        <div style={{ padding: p }}>
          <Sec>Your Children</Sec>
          <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 4 }}>
            {CHILDREN.map(c => (
              <div key={c.id} onClick={() => setChild(c)} style={{ minWidth: 185, background: child.id === c.id ? C.primary : C.surfaceLowest, borderRadius: 16, padding: 17, cursor: "pointer", flexShrink: 0, boxShadow: child.id === c.id ? `0 8px 24px rgba(0,17,58,0.2)` : "0 2px 10px rgba(0,0,0,0.04)", transition: "all 0.15s" }}>
                <Av t={c.avatar} bg={child.id === c.id ? "rgba(255,255,255,0.15)" : C.surfaceLow} col={child.id === c.id ? "#fff" : C.primary} size={44} />
                <div style={{ marginTop: 11, fontFamily: F.d, fontWeight: 800, fontSize: 14, color: child.id === c.id ? "#fff" : C.onSurface }}>{c.name}</div>
                <div style={{ fontFamily: F.l, fontSize: 11, color: child.id === c.id ? "rgba(255,255,255,0.55)" : C.onSurfaceVar, marginTop: 2 }}>{c.class}</div>
                <div style={{ display: "flex", gap: 7, marginTop: 11 }}>
                  <span style={{ background: child.id === c.id ? "rgba(255,255,255,0.14)" : C.secondaryFixed, color: child.id === c.id ? "#fff" : C.onSecCont, borderRadius: 5, padding: "2px 9px", fontFamily: F.l, fontSize: 10, fontWeight: 700 }}>{c.grade}</span>
                  <span style={{ background: child.id === c.id ? "rgba(255,255,255,0.14)" : C.greenCont, color: child.id === c.id ? "#fff" : C.green, borderRadius: 5, padding: "2px 9px", fontFamily: F.l, fontSize: 10, fontWeight: 700 }}>{c.attendance}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ padding: p }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }}>
            {[{ i: "💬", l: "Message", a: () => setTab("messages") }, { i: "📊", l: "Grades", a: () => setTab("grades") }, { i: "📅", l: "Events", a: () => setTab("more") }, { i: "📲", l: "WhatsApp", a: () => setShowWA(true) }].map(q => (
              <button key={q.l} onClick={q.a} style={{ background: C.surfaceLowest, border: "none", borderRadius: 14, padding: "13px 6px", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 5, boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
                <span style={{ fontSize: 21 }}>{q.i}</span>
                <span style={{ fontFamily: F.l, fontSize: 10, fontWeight: 700, color: C.onSurface }}>{q.l}</span>
              </button>
            ))}
          </div>
        </div>
        {child.fees.due > child.fees.paid && (
          <div style={{ padding: p }}>
            <div style={{ background: `linear-gradient(135deg,${C.primary},${C.primaryCont})`, borderRadius: 16, padding: 20, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", width: 150, height: 150, borderRadius: "50%", background: C.secondaryCont, opacity: 0.07, top: -40, right: -40 }} />
              <div style={{ position: "relative" }}>
                <Chip text="FEES DUE" col={C.onSecCont} bg={C.secondaryCont} />
                <div style={{ fontFamily: F.d, fontSize: 28, fontWeight: 900, color: "#fff", marginTop: 7, letterSpacing: -0.5 }}>UGX {(child.fees.due - child.fees.paid).toLocaleString()}</div>
                <div style={{ fontFamily: F.b, color: "rgba(255,255,255,0.6)", fontSize: 12, marginTop: 3 }}>Due {child.fees.dueDate} · {child.name}</div>
                <GBtn onClick={() => {}} style={{ marginTop: 12, padding: "7px 18px", fontSize: 12 }}>View Details</GBtn>
              </div>
            </div>
          </div>
        )}
        <div style={{ padding: p }}>
          <Sec>Announcements</Sec>
          <div style={{ background: C.surfaceLow, borderRadius: 16, overflow: "hidden" }}>
            {ANNOUNCEMENTS.slice(0, 4).map((a, i) => (
              <div key={a.id} style={{ padding: "14px 18px", borderBottom: i < 3 ? `1px solid ${C.outline}` : "none", display: "flex", gap: 13, alignItems: "flex-start" }}>
                <div style={{ width: 40, height: 40, borderRadius: 11, background: C.surfaceHighest, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 19, flexShrink: 0 }}>{a.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                    <div style={{ fontFamily: F.d, fontWeight: 700, color: C.onSurface, fontSize: 13 }}>{a.title}</div>
                    {a.priority === "high" && <Chip text="Urgent" />}
                  </div>
                  <div style={{ fontFamily: F.b, color: C.onSurfaceVar, fontSize: 12, marginTop: 2, lineHeight: 1.5 }}>{a.body}</div>
                  <div style={{ fontFamily: F.l, color: C.onSurfaceVar, fontSize: 10, marginTop: 5 }}>{a.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </>}
      {activeTab === "messages" && <>
        <Hero wide={wide}>
          <div style={{ fontFamily: F.d, fontSize: 24, fontWeight: 900, color: "#fff", letterSpacing: -0.5 }}>Messages</div>
          <div style={{ fontFamily: F.l, fontSize: 11, color: C.primaryFixed, marginTop: 4 }}>Talk to your child's teacher</div>
        </Hero>
        <div style={{ padding: "14px 24px", display: "flex", gap: 8 }}>
          {["private", "group", "whatsapp"].map(t => (
            <button key={t} onClick={() => t === "whatsapp" ? setShowWA(true) : setMsgTab(t)} style={{ background: msgTab === t ? C.primary : C.surfaceLowest, color: msgTab === t ? "#fff" : C.onSurfaceVar, border: "none", borderRadius: 8, padding: "7px 14px", fontFamily: F.l, fontWeight: 700, fontSize: 12, cursor: "pointer" }}>
              {t === "private" ? "Private" : t === "group" ? "Class Group" : "📲 WhatsApp"}
            </button>
          ))}
        </div>
        {msgTab === "private" && <div style={{ padding: "0 24px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 9, maxHeight: 400, overflowY: "auto", padding: "4px 0" }}>
            {msgs.map(m => (
              <div key={m.id} style={{ display: "flex", flexDirection: "column", alignItems: m.fromRole === "parent" ? "flex-end" : "flex-start", gap: 2 }}>
                {m.channel === "whatsapp" && <div style={{ fontFamily: F.l, fontSize: 9, color: "#25D366", fontWeight: 700 }}>📲 via WhatsApp</div>}
                <div style={{ maxWidth: "80%", background: m.fromRole === "parent" ? C.primary : C.surfaceLowest, color: m.fromRole === "parent" ? "#fff" : C.onSurface, borderRadius: m.fromRole === "parent" ? "16px 16px 4px 16px" : "16px 16px 16px 4px", padding: "11px 15px", fontFamily: F.b, fontSize: 13, lineHeight: 1.5 }}>{m.text}</div>
                <div style={{ fontFamily: F.l, fontSize: 9, color: C.onSurfaceVar }}>{m.time}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 14, paddingBottom: 16 }}>
            <input value={inp} onChange={e => setInp(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder={`Message ${child.teacher}...`} style={{ flex: 1, background: C.surfaceLowest, border: "none", borderBottom: `2px solid ${C.primary}`, borderRadius: "8px 8px 0 0", padding: "11px 15px", fontFamily: F.b, fontSize: 13, outline: "none" }} />
            <PBtn onClick={send} style={{ padding: "11px 15px", borderRadius: 10, fontSize: 15 }}>➤</PBtn>
          </div>
        </div>}
        {msgTab === "group" && <div style={{ padding: "0 24px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 9, maxHeight: 420, overflowY: "auto", padding: "4px 0" }}>
            {grpMsgs.map(m => (
              <div key={m.id} style={{ display: "flex", gap: 9, flexDirection: m.from === "Tendo's Parent" ? "row-reverse" : "row", alignItems: "flex-end" }}>
                <Av t={m.from.charAt(0)} size={28} bg={m.role === "teacher" ? C.primary : C.secondaryFixed} col={m.role === "teacher" ? "#fff" : C.onSecCont} />
                <div style={{ maxWidth: "75%" }}>
                  {m.role === "teacher" && <div style={{ fontFamily: F.l, fontSize: 9, fontWeight: 700, color: C.primary, marginBottom: 2 }}>{m.from}</div>}
                  <div style={{ background: m.from === "Tendo's Parent" ? C.primary : C.surfaceLowest, color: m.from === "Tendo's Parent" ? "#fff" : C.onSurface, borderRadius: 12, padding: "9px 13px", fontFamily: F.b, fontSize: 13, lineHeight: 1.4 }}>{m.text}</div>
                  <div style={{ fontFamily: F.l, fontSize: 9, color: C.onSurfaceVar, marginTop: 2 }}>{m.time}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 14, paddingBottom: 16 }}>
            <input value={grpInp} onChange={e => setGrpInp(e.target.value)} onKeyDown={e => e.key === "Enter" && sendG()} placeholder="Message class group..." style={{ flex: 1, background: C.surfaceLowest, border: "none", borderBottom: `2px solid ${C.primary}`, borderRadius: "8px 8px 0 0", padding: "11px 15px", fontFamily: F.b, fontSize: 13, outline: "none" }} />
            <PBtn onClick={sendG} style={{ padding: "11px 15px", borderRadius: 10, fontSize: 15 }}>➤</PBtn>
          </div>
        </div>}
      </>}
      {activeTab === "grades" && <div style={{ padding: wide ? "32px 36px 20px" : "52px 24px 20px" }}>
        <div style={{ fontFamily: F.d, fontSize: 24, fontWeight: 900, color: C.onSurface, letterSpacing: -0.5 }}>Report Card</div>
        <div style={{ fontFamily: F.l, fontSize: 12, color: C.onSurfaceVar, marginTop: 2 }}>{child.name} · {SCHOOL.term}</div>
        <div style={{ marginTop: 18, background: `linear-gradient(135deg,${C.primary},${C.primaryCont})`, borderRadius: 18, padding: 22, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", width: 170, height: 170, borderRadius: "50%", border: "36px solid rgba(255,255,255,0.05)", top: -55, right: -55 }} />
          <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <Chip text="OVERALL GRADE" col={C.onSecCont} bg={C.secondaryFixed} />
              <div style={{ fontFamily: F.d, fontSize: 68, fontWeight: 900, color: C.secondaryCont, lineHeight: 1, marginTop: 6, letterSpacing: -2 }}>{child.grade}</div>
              <div style={{ fontFamily: F.l, color: "rgba(255,255,255,0.55)", fontSize: 11, marginTop: 3 }}>Class Avg: B+ · Rank: 3rd of 28</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: F.d, fontSize: 30, fontWeight: 900, color: "#fff" }}>{child.attendance}%</div>
              <div style={{ fontFamily: F.l, fontSize: 9, color: C.primaryFixed, fontWeight: 700, letterSpacing: 1 }}>ATTENDANCE</div>
            </div>
          </div>
        </div>
        <div style={{ background: C.surfaceLow, borderRadius: 16, overflow: "hidden", marginTop: 18 }}>
          {GRADES.map((g, i) => (
            <div key={g.subject} style={{ padding: "13px 18px", borderBottom: i < GRADES.length - 1 ? `1px solid ${C.outline}` : "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontFamily: F.d, fontWeight: 700, color: C.onSurface, fontSize: 13 }}>{g.subject}</div>
                  <div style={{ fontFamily: F.l, fontSize: 10, color: C.onSurfaceVar, marginTop: 1 }}>{g.score}/100 · {g.teacher}</div>
                </div>
                <div style={{ fontFamily: F.d, fontSize: 22, fontWeight: 900, color: g.score >= 90 ? C.green : g.score >= 75 ? C.primary : C.secondary }}>{g.grade}</div>
              </div>
              <div style={{ marginTop: 7, background: C.surfaceHighest, borderRadius: 99, height: 4, overflow: "hidden" }}>
                <div style={{ width: `${g.score}%`, height: "100%", background: g.score >= 90 ? C.green : g.score >= 75 ? C.primary : C.secondaryCont, borderRadius: 99 }} />
              </div>
            </div>
          ))}
        </div>
      </div>}
      {activeTab === "more" && <div style={{ padding: wide ? "32px 36px 20px" : "52px 24px 20px" }}>
        <div style={{ fontFamily: F.d, fontSize: 24, fontWeight: 900, color: C.onSurface, letterSpacing: -0.5 }}>More</div>
        <div style={{ marginTop: 18, background: `linear-gradient(135deg,${C.primary},${C.primaryCont})`, borderRadius: 18, padding: 20, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", right: -25, bottom: -25, width: 120, height: 120, borderRadius: "50%", background: C.secondaryCont, opacity: 0.08 }} />
          <div style={{ display: "flex", gap: 15, alignItems: "center", position: "relative" }}>
            <Av t={child.avatar} bg="rgba(255,255,255,0.15)" col="#fff" size={54} />
            <div>
              <div style={{ fontFamily: F.d, fontWeight: 900, color: "#fff", fontSize: 17 }}>{child.name}</div>
              <div style={{ fontFamily: F.l, color: "rgba(255,255,255,0.55)", fontSize: 11, marginTop: 2 }}>{child.class}</div>
              <div style={{ fontFamily: F.l, color: C.primaryFixed, fontSize: 10, marginTop: 2 }}>Teacher: {child.teacher}</div>
            </div>
          </div>
        </div>
        <Sec style={{ marginTop: 22 }}>Upcoming Events</Sec>
        <div style={{ background: C.surfaceLow, borderRadius: 16, overflow: "hidden" }}>
          {EVENTS.map((ev, i) => (
            <div key={ev.id} style={{ padding: "13px 18px", display: "flex", gap: 13, alignItems: "center", borderBottom: i < EVENTS.length - 1 ? `1px solid ${C.outline}` : "none" }}>
              <div style={{ width: 44, height: 44, borderRadius: 11, background: ev.color + "18", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <div style={{ fontFamily: F.l, fontSize: 8, fontWeight: 800, color: ev.color, textTransform: "uppercase" }}>{ev.date.split(" ")[0]}</div>
                <div style={{ fontFamily: F.d, fontSize: 15, fontWeight: 900, color: ev.color, lineHeight: 1.1 }}>{ev.date.split(" ")[1]}</div>
              </div>
              <div style={{ fontFamily: F.d, fontWeight: 700, color: C.onSurface, fontSize: 13 }}>{ev.title}</div>
            </div>
          ))}
        </div>
        <Sec style={{ marginTop: 22 }}>WhatsApp Notifications</Sec>
        <div style={{ background: C.surfaceLow, borderRadius: 16, overflow: "hidden" }}>
          {WA_NOTIFICATIONS.map((n, i) => (
            <div key={n.id} style={{ padding: "13px 18px", borderBottom: i < WA_NOTIFICATIONS.length - 1 ? `1px solid ${C.outline}` : "none" }}>
              <div style={{ display: "flex", gap: 11, alignItems: "flex-start" }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: "#e8f9f0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>📲</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: F.b, fontSize: 12, color: C.onSurface, lineHeight: 1.4 }}>{n.message}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 5 }}>
                    <span style={{ fontFamily: F.l, fontSize: 10, color: C.onSurfaceVar }}>{n.time}</span>
                    {n.replied && <Chip text="Replied ✓" col={C.green} bg={C.greenCont} />}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>}
      <NavBar items={nav} active={activeTab} onSelect={setTab} />
    </div>
  );
};

// ─── TEACHER ──────────────────────────────────────────────────────────────────
const Teacher = ({ onLogout, extTab, setExtTab }) => {
  const wide = useWide();
  const [tab, setTabL] = useState("home");
  const activeTab = extTab || tab;
  const setTab = t => { setTabL(t); setExtTab && setExtTab(t); };
  const [inbox, setInbox] = useState(MESSAGES);
  const [inp, setInp] = useState("");
  const [ai, setAi] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [grpMsgs, setGrpMsgs] = useState(GROUP_MESSAGES);
  const [grpInp, setGrpInp] = useState("");
  const [att, setAtt] = useState({ 1: "present", 2: "absent", 3: "present", 4: "present", 5: "present", 6: "absent", 7: "present", 8: "present" });
  const nav = [{ id: "home", icon: "🏠", label: "Home" }, { id: "inbox", icon: "💬", label: "Inbox" }, { id: "class", icon: "👥", label: "Class" }, { id: "attend", icon: "✅", label: "Attendance" }];
  const getAI = async () => {
    setAiLoading(true); setAi("");
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, messages: [{ role: "user", content: "You are a helpful assistant for a primary school teacher in Uganda. Write ONE warm, professional short message a teacher might send to a parent about their child's good progress. Under 2 sentences. Return ONLY the message text." }] }) });
      const d = await r.json(); setAi(d.content?.[0]?.text || "Your child has been doing wonderfully — keep up the great support at home!");
    } catch { setAi("Your child has been doing wonderfully — keep up the great support at home!"); }
    setAiLoading(false);
  };
  const send = () => { if (!inp.trim()) return; setInbox(m => [...m, { id: Date.now(), from: "Mrs. Grace Nakato", fromRole: "teacher", child: "Tendo Ssekandi", text: inp, time: "Now", read: true, channel: "in-app" }]); setInp(""); setAi(""); };
  return (
    <div style={{ maxWidth: "100%", minHeight: "100vh", background: C.surface, fontFamily: F.b, paddingBottom: wide ? 0 : 90 }}>
      {activeTab === "home" && <>
        <Hero wide={wide}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontFamily: F.l, fontSize: 11, color: C.primaryFixed, letterSpacing: 1.5, textTransform: "uppercase" }}>Welcome back</div>
              <div style={{ fontFamily: F.d, fontSize: 22, fontWeight: 900, color: "#fff", letterSpacing: -0.5, marginTop: 3 }}>Mrs. Grace Nakato</div>
              <Chip text="Primary 2A · Class Teacher" col={C.onSecCont} bg={C.secondaryFixed} />
            </div>
            <button onClick={onLogout} style={{ width: 38, height: 38, borderRadius: 11, background: "rgba(255,255,255,0.1)", border: "none", cursor: "pointer", color: "#fff" }}>✕</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 1, marginTop: 20, background: "rgba(255,255,255,0.08)", borderRadius: 10, overflow: "hidden" }}>
            {[{ v: "28", l: "STUDENTS" }, { v: "26", l: "PRESENT" }, { v: "3", l: "UNREAD" }].map(s => (
              <div key={s.l} style={{ padding: "12px 8px", textAlign: "center", background: "rgba(0,0,0,0.1)" }}>
                <div style={{ fontFamily: F.d, fontSize: 20, fontWeight: 900, color: C.secondaryCont }}>{s.v}</div>
                <div style={{ fontFamily: F.l, fontSize: 8, color: "rgba(255,255,255,0.5)", fontWeight: 700, letterSpacing: 0.8, marginTop: 2 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </Hero>
        <div style={{ padding: wide ? "28px 36px 0" : "20px 24px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <Sec style={{ marginBottom: 0 }}>Recent Messages</Sec>
            <button onClick={() => setTab("inbox")} style={{ background: "none", border: "none", color: C.primary, fontFamily: F.l, fontWeight: 700, fontSize: 12, cursor: "pointer" }}>See all</button>
          </div>
          <div style={{ background: C.surfaceLow, borderRadius: 16, overflow: "hidden" }}>
            {MESSAGES.slice(0, 4).map((m, i) => (
              <div key={m.id} onClick={() => setTab("inbox")} style={{ padding: "13px 18px", display: "flex", gap: 11, alignItems: "center", borderBottom: i < 3 ? `1px solid ${C.outline}` : "none", cursor: "pointer" }}>
                <Av t={m.child.split(" ").map(w => w[0]).join("")} bg={m.fromRole === "parent" ? C.secondaryFixed : C.primaryCont} col={m.fromRole === "parent" ? C.onSecCont : "#fff"} size={38} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <div style={{ fontFamily: F.d, fontWeight: 700, color: C.onSurface, fontSize: 13 }}>{m.child}</div>
                    <div style={{ fontFamily: F.l, fontSize: 9, color: C.onSurfaceVar }}>{m.time}</div>
                  </div>
                  <div style={{ fontFamily: F.b, color: C.onSurfaceVar, fontSize: 12, marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.text}</div>
                </div>
                {!m.read && <div style={{ width: 7, height: 7, borderRadius: "50%", background: C.primary, flexShrink: 0 }} />}
                {m.channel === "whatsapp" && <span style={{ fontSize: 12 }}>📲</span>}
              </div>
            ))}
          </div>
        </div>
      </>}
      {activeTab === "inbox" && <div style={{ padding: wide ? "32px 36px 20px" : "52px 24px 20px" }}>
        <div style={{ fontFamily: F.d, fontSize: 24, fontWeight: 900, color: C.onSurface, letterSpacing: -0.5 }}>Inbox</div>
        <div style={{ fontFamily: F.l, fontSize: 12, color: C.onSurfaceVar, marginTop: 2 }}>Tendo Ssekandi — Parent Thread</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 9, marginTop: 18, maxHeight: 340, overflowY: "auto" }}>
          {inbox.map(m => (
            <div key={m.id} style={{ display: "flex", flexDirection: "column", alignItems: m.fromRole === "teacher" ? "flex-end" : "flex-start", gap: 2 }}>
              {m.channel === "whatsapp" && <div style={{ fontFamily: F.l, fontSize: 9, color: "#25D366", fontWeight: 700 }}>📲 via WhatsApp</div>}
              <div style={{ maxWidth: "80%", background: m.fromRole === "teacher" ? C.primary : C.surfaceLowest, color: m.fromRole === "teacher" ? "#fff" : C.onSurface, borderRadius: m.fromRole === "teacher" ? "16px 16px 4px 16px" : "16px 16px 16px 4px", padding: "11px 15px", fontFamily: F.b, fontSize: 13, lineHeight: 1.5 }}>{m.text}</div>
              <div style={{ fontFamily: F.l, fontSize: 9, color: C.onSurfaceVar }}>{m.time}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 14, background: C.surfaceLow, borderRadius: 13, padding: 13 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
            <div style={{ fontFamily: F.l, fontSize: 10, fontWeight: 700, color: C.primary, letterSpacing: 1 }}>✨ AI SMART REPLY</div>
            <GBtn onClick={getAI} style={{ padding: "4px 12px", fontSize: 11, borderRadius: 6 }}>{aiLoading ? "Generating…" : "Suggest"}</GBtn>
          </div>
          {ai && <div onClick={() => setInp(ai)} style={{ background: C.surfaceLowest, borderRadius: 9, padding: 11, fontFamily: F.b, fontSize: 12, color: C.onSurface, lineHeight: 1.5, cursor: "pointer", borderLeft: `3px solid ${C.primary}` }}>
            {ai}<div style={{ fontFamily: F.l, fontSize: 9, color: C.primary, fontWeight: 700, marginTop: 5 }}>Tap to use →</div>
          </div>}
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 11 }}>
          <input value={inp} onChange={e => setInp(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Reply to parent..." style={{ flex: 1, background: C.surfaceLowest, border: "none", borderBottom: `2px solid ${C.primary}`, borderRadius: "8px 8px 0 0", padding: "11px 15px", fontFamily: F.b, fontSize: 13, outline: "none" }} />
          <PBtn onClick={send} style={{ padding: "11px 15px", borderRadius: 10, fontSize: 15 }}>➤</PBtn>
        </div>
      </div>}
      {activeTab === "class" && <div style={{ padding: wide ? "32px 36px 20px" : "52px 24px 20px" }}>
        <div style={{ fontFamily: F.d, fontSize: 24, fontWeight: 900, color: C.onSurface, letterSpacing: -0.5 }}>Class Group</div>
        <div style={{ fontFamily: F.l, fontSize: 12, color: C.onSurfaceVar, marginTop: 2 }}>Primary 2A · 28 families</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 9, marginTop: 18, maxHeight: 400, overflowY: "auto" }}>
          {grpMsgs.map(m => (
            <div key={m.id} style={{ display: "flex", gap: 9, flexDirection: m.role === "teacher" ? "row-reverse" : "row", alignItems: "flex-end" }}>
              <Av t={m.from.charAt(0)} size={28} bg={m.role === "teacher" ? C.primary : C.secondaryFixed} col={m.role === "teacher" ? "#fff" : C.onSecCont} />
              <div style={{ maxWidth: "75%" }}>
                {m.role !== "teacher" && <div style={{ fontFamily: F.l, fontSize: 9, fontWeight: 700, color: C.onSurfaceVar, marginBottom: 2 }}>{m.from}</div>}
                <div style={{ background: m.role === "teacher" ? C.primary : C.surfaceLowest, color: m.role === "teacher" ? "#fff" : C.onSurface, borderRadius: 12, padding: "9px 13px", fontFamily: F.b, fontSize: 13, lineHeight: 1.4 }}>{m.text}</div>
                <div style={{ fontFamily: F.l, fontSize: 9, color: C.onSurfaceVar, marginTop: 2 }}>{m.time}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
          <input value={grpInp} onChange={e => setGrpInp(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && grpInp.trim()) { setGrpMsgs(p => [...p, { id: Date.now(), from: "Mrs. Grace Nakato", role: "teacher", text: grpInp, time: "Now" }]); setGrpInp(""); } }} placeholder="Broadcast to all parents..." style={{ flex: 1, background: C.surfaceLowest, border: "none", borderBottom: `2px solid ${C.primary}`, borderRadius: "8px 8px 0 0", padding: "11px 15px", fontFamily: F.b, fontSize: 13, outline: "none" }} />
          <PBtn onClick={() => { if (!grpInp.trim()) return; setGrpMsgs(p => [...p, { id: Date.now(), from: "Mrs. Grace Nakato", role: "teacher", text: grpInp, time: "Now" }]); setGrpInp(""); }} style={{ padding: "11px 15px", borderRadius: 10, fontSize: 15 }}>➤</PBtn>
        </div>
      </div>}
      {activeTab === "attend" && <div style={{ padding: wide ? "32px 36px 20px" : "52px 24px 20px" }}>
        <div style={{ fontFamily: F.d, fontSize: 24, fontWeight: 900, color: C.onSurface, letterSpacing: -0.5 }}>Attendance</div>
        <div style={{ fontFamily: F.l, fontSize: 12, color: C.onSurfaceVar, marginTop: 2 }}>Monday, March 23 · Primary 2A</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 15 }}>
          <div style={{ background: C.greenCont, borderRadius: 13, padding: "14px 18px" }}>
            <div style={{ fontFamily: F.d, fontSize: 30, fontWeight: 900, color: C.green }}>{Object.values(att).filter(v => v === "present").length}</div>
            <div style={{ fontFamily: F.l, fontSize: 10, color: C.green, fontWeight: 700 }}>PRESENT</div>
          </div>
          <div style={{ background: C.redCont, borderRadius: 13, padding: "14px 18px" }}>
            <div style={{ fontFamily: F.d, fontSize: 30, fontWeight: 900, color: C.red }}>{Object.values(att).filter(v => v === "absent").length}</div>
            <div style={{ fontFamily: F.l, fontSize: 10, color: C.red, fontWeight: 700 }}>ABSENT</div>
          </div>
        </div>
        <div style={{ background: C.surfaceLow, borderRadius: 16, overflow: "hidden", marginTop: 14 }}>
          {STUDENTS_ADMIN.map((s, i) => (
            <div key={s.id} style={{ padding: "11px 18px", display: "flex", gap: 11, alignItems: "center", borderBottom: i < STUDENTS_ADMIN.length - 1 ? `1px solid ${C.outline}` : "none" }}>
              <Av t={s.name.split(" ").map(w => w[0]).join("")} bg={C.surface} col={C.primary} size={36} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: F.d, fontWeight: 700, color: C.onSurface, fontSize: 13 }}>{s.name}</div>
                <div style={{ fontFamily: F.l, fontSize: 10, color: C.onSurfaceVar }}>{s.class}</div>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <button onClick={() => setAtt(a => ({ ...a, [s.id]: "present" }))} style={{ background: att[s.id] === "present" ? C.green : C.surface, color: att[s.id] === "present" ? "#fff" : C.onSurfaceVar, border: "none", borderRadius: 7, padding: "5px 13px", fontFamily: F.l, fontWeight: 700, fontSize: 12, cursor: "pointer" }}>✓</button>
                <button onClick={() => setAtt(a => ({ ...a, [s.id]: "absent" }))} style={{ background: att[s.id] === "absent" ? C.red : C.surface, color: att[s.id] === "absent" ? "#fff" : C.onSurfaceVar, border: "none", borderRadius: 7, padding: "5px 13px", fontFamily: F.l, fontWeight: 700, fontSize: 12, cursor: "pointer" }}>✗</button>
              </div>
            </div>
          ))}
        </div>
        <PBtn onClick={() => {}} style={{ width: "100%", marginTop: 18, padding: 15, fontSize: 13 }}>📲 Submit & Notify Absent Parents via WhatsApp</PBtn>
      </div>}
      <NavBar items={nav} active={activeTab} onSelect={setTab} />
    </div>
  );
};

// ─── ADMIN ────────────────────────────────────────────────────────────────────
const Admin = ({ onLogout, extTab, setExtTab }) => {
  const wide = useWide();
  const [tab, setTabL] = useState("dashboard");
  const activeTab = extTab || tab;
  const setTab = t => { setTabL(t); setExtTab && setExtTab(t); };
  const [showWA, setShowWA] = useState(false);
  const [uTab, setUTab] = useState("Students");
  const nav = [{ id: "dashboard", icon: "📊", label: "Dashboard" }, { id: "announce", icon: "📢", label: "Announce" }, { id: "users", icon: "👥", label: "Users" }, { id: "settings", icon: "⚙️", label: "Settings" }];
  return (
    <div style={{ maxWidth: "100%", minHeight: "100vh", background: C.surface, fontFamily: F.b, paddingBottom: wide ? 0 : 90 }}>
      {showWA && <WA onClose={() => setShowWA(false)} />}
      {activeTab === "dashboard" && <>
        <Hero wide={wide}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontFamily: F.l, fontSize: 11, color: C.primaryFixed, letterSpacing: 1.5, textTransform: "uppercase" }}>Admin Panel</div>
              <div style={{ fontFamily: F.d, fontSize: 22, fontWeight: 900, color: "#fff", letterSpacing: -0.5, marginTop: 3 }}>{SCHOOL.name}</div>
              <Chip text={SCHOOL.term} col={C.onSecCont} bg={C.secondaryFixed} />
            </div>
            <button onClick={onLogout} style={{ width: 38, height: 38, borderRadius: 11, background: "rgba(255,255,255,0.1)", border: "none", cursor: "pointer", color: "#fff" }}>✕</button>
          </div>
        </Hero>
        <div style={{ padding: wide ? "28px 36px 0" : "20px 24px 0" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[{ l: "Students", v: "186", i: "🎒", c: C.primary }, { l: "Teachers", v: "12", i: "👩‍🏫", c: C.secondary }, { l: "Classes", v: "8", i: "🏫", c: C.green }, { l: "Parents on CAT", v: "143", i: "👨‍👩‍👧", c: C.primaryCont }].map(s => (
              <div key={s.l} style={{ background: C.surfaceLowest, borderRadius: 16, padding: 18, boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
                <div style={{ fontSize: 24 }}>{s.i}</div>
                <div style={{ fontFamily: F.d, fontSize: 30, fontWeight: 900, color: s.c, marginTop: 7, letterSpacing: -1 }}>{s.v}</div>
                <div style={{ fontFamily: F.l, fontSize: 11, color: C.onSurfaceVar, fontWeight: 600, marginTop: 2 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ padding: wide ? "20px 36px 0" : "16px 24px 0" }}>
          <div style={{ background: "#075E54", borderRadius: 17, padding: 20, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", width: 120, height: 120, borderRadius: "50%", background: "#25D366", opacity: 0.13, top: -28, right: -28 }} />
            <div style={{ position: "relative" }}>
              <Chip text="WHATSAPP BOT" col="#fff" bg="rgba(255,255,255,0.15)" />
              <div style={{ fontFamily: F.d, fontSize: 17, fontWeight: 900, color: "#fff", marginTop: 7 }}>Broadcast to all parents</div>
              <div style={{ fontFamily: F.b, color: "rgba(255,255,255,0.55)", fontSize: 12, marginTop: 3 }}>143 parents connected via WhatsApp</div>
              <button onClick={() => setShowWA(true)} style={{ marginTop: 12, background: "#25D366", color: "#fff", border: "none", borderRadius: 8, padding: "9px 20px", fontFamily: F.l, fontWeight: 700, fontSize: 12, cursor: "pointer" }}>📲 Open WhatsApp Bot</button>
            </div>
          </div>
        </div>
        <div style={{ padding: wide ? "24px 36px 0" : "20px 24px 0" }}>
          <Sec>Recent Activity</Sec>
          <div style={{ background: C.surfaceLow, borderRadius: 16, overflow: "hidden" }}>
            {[{ t: "Mrs. Grace Nakato marked attendance for Primary 2A", time: "8:35 AM", i: "✅" }, { t: "3 parents sent messages to teachers this morning", time: "9:12 AM", i: "💬" }, { t: "Term 2 report cards published to CAT", time: "Yesterday", i: "📋" }, { t: "Sports Day announcement sent via WhatsApp", time: "Yesterday", i: "📲" }].map((a, i) => (
              <div key={i} style={{ padding: "13px 18px", display: "flex", gap: 11, alignItems: "center", borderBottom: i < 3 ? `1px solid ${C.outline}` : "none" }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: C.surface, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>{a.i}</div>
                <div>
                  <div style={{ fontFamily: F.b, fontSize: 13, color: C.onSurface }}>{a.t}</div>
                  <div style={{ fontFamily: F.l, fontSize: 10, color: C.onSurfaceVar, marginTop: 2 }}>{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </>}
      {activeTab === "announce" && <div style={{ padding: wide ? "32px 36px 20px" : "52px 24px 20px" }}>
        <div style={{ fontFamily: F.d, fontSize: 24, fontWeight: 900, color: C.onSurface, letterSpacing: -0.5 }}>Announcements</div>
        <div style={{ marginTop: 18, background: C.surfaceLow, borderRadius: 16, padding: 17 }}>
          <div style={{ fontFamily: F.d, fontWeight: 700, color: C.onSurface, marginBottom: 11 }}>✏️ New Announcement</div>
          <input placeholder="Title..." style={{ width: "100%", background: C.surfaceLowest, border: "none", borderBottom: `2px solid ${C.primary}`, borderRadius: "8px 8px 0 0", padding: "10px 13px", fontFamily: F.b, fontSize: 13, outline: "none", marginBottom: 9, boxSizing: "border-box" }} />
          <textarea placeholder="Message body..." rows={3} style={{ width: "100%", background: C.surfaceLowest, border: "none", borderBottom: `2px solid ${C.outline}`, borderRadius: "8px 8px 0 0", padding: "10px 13px", fontFamily: F.b, fontSize: 13, outline: "none", resize: "none", boxSizing: "border-box" }} />
          <div style={{ display: "flex", gap: 10, marginTop: 11 }}>
            <PBtn onClick={() => {}} style={{ flex: 1, textAlign: "center" }}>📢 Post to CAT</PBtn>
            <button onClick={() => setShowWA(true)} style={{ flex: 1, background: "#25D366", color: "#fff", border: "none", borderRadius: 8, padding: "12px", fontFamily: F.l, fontWeight: 700, fontSize: 13, cursor: "pointer" }}>📲 + WhatsApp</button>
          </div>
        </div>
        <div style={{ background: C.surfaceLow, borderRadius: 16, overflow: "hidden", marginTop: 18 }}>
          {ANNOUNCEMENTS.map((a, i) => (
            <div key={a.id} style={{ padding: "14px 18px", display: "flex", gap: 13, alignItems: "flex-start", borderBottom: i < ANNOUNCEMENTS.length - 1 ? `1px solid ${C.outline}` : "none" }}>
              <div style={{ width: 40, height: 40, borderRadius: 11, background: C.surface, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 19, flexShrink: 0 }}>{a.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div style={{ fontFamily: F.d, fontWeight: 700, color: C.onSurface, fontSize: 13 }}>{a.title}</div>
                  <div style={{ fontFamily: F.l, fontSize: 10, color: C.onSurfaceVar }}>{a.date}</div>
                </div>
                <div style={{ fontFamily: F.b, color: C.onSurfaceVar, fontSize: 12, marginTop: 2, lineHeight: 1.5 }}>{a.body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>}
      {activeTab === "users" && <div style={{ padding: wide ? "32px 36px 20px" : "52px 24px 20px" }}>
        <div style={{ fontFamily: F.d, fontSize: 24, fontWeight: 900, color: C.onSurface, letterSpacing: -0.5 }}>Users</div>
        <div style={{ display: "flex", gap: 8, marginTop: 15, marginBottom: 15 }}>
          {["Students", "Teachers", "Parents"].map(t => (
            <button key={t} onClick={() => setUTab(t)} style={{ background: uTab === t ? C.primary : C.surfaceLowest, color: uTab === t ? "#fff" : C.onSurfaceVar, border: "none", borderRadius: 8, padding: "7px 16px", fontFamily: F.l, fontWeight: 700, fontSize: 12, cursor: "pointer" }}>{t}</button>
          ))}
        </div>
        <div style={{ background: C.surfaceLow, borderRadius: 16, overflow: "hidden" }}>
          {uTab === "Students" && STUDENTS_ADMIN.map((s, i) => (
            <div key={s.id} style={{ padding: "11px 18px", display: "flex", gap: 11, alignItems: "center", borderBottom: i < STUDENTS_ADMIN.length - 1 ? `1px solid ${C.outline}` : "none" }}>
              <Av t={s.name.split(" ").map(w => w[0]).join("")} bg={C.surface} col={C.primary} size={38} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: F.d, fontWeight: 700, color: C.onSurface, fontSize: 13 }}>{s.name}</div>
                <div style={{ fontFamily: F.l, fontSize: 10, color: C.onSurfaceVar }}>{s.class} · {s.parent}</div>
                <div style={{ fontFamily: F.l, fontSize: 10, color: C.onSurfaceVar }}>{s.phone}</div>
              </div>
              <Chip text="Active" col={C.green} bg={C.greenCont} />
            </div>
          ))}
          {uTab === "Teachers" && TEACHERS_LIST.map((t, i) => (
            <div key={t.id} style={{ padding: "11px 18px", display: "flex", gap: 11, alignItems: "center", borderBottom: i < TEACHERS_LIST.length - 1 ? `1px solid ${C.outline}` : "none" }}>
              <Av t={t.avatar} bg={C.primaryCont} col="#fff" size={38} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: F.d, fontWeight: 700, color: C.onSurface, fontSize: 13 }}>{t.name}</div>
                <div style={{ fontFamily: F.l, fontSize: 10, color: C.onSurfaceVar }}>{t.subject} · {t.class} · {t.students} students</div>
              </div>
              <Chip text="Active" col={C.green} bg={C.greenCont} />
            </div>
          ))}
          {uTab === "Parents" && STUDENTS_ADMIN.filter((s, i, a) => a.findIndex(x => x.parent === s.parent) === i).map((s, i, arr) => (
            <div key={s.id} style={{ padding: "11px 18px", display: "flex", gap: 11, alignItems: "center", borderBottom: i < arr.length - 1 ? `1px solid ${C.outline}` : "none" }}>
              <Av t={s.parent.split(" ").slice(-2).map(w => w[0]).join("")} bg={C.secondaryFixed} col={C.onSecCont} size={38} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: F.d, fontWeight: 700, color: C.onSurface, fontSize: 13 }}>{s.parent}</div>
                <div style={{ fontFamily: F.l, fontSize: 10, color: C.onSurfaceVar }}>{s.phone}</div>
              </div>
              <Chip text="Active" col={C.green} bg={C.greenCont} />
            </div>
          ))}
        </div>
      </div>}
      {activeTab === "settings" && <div style={{ padding: wide ? "32px 36px 20px" : "52px 24px 20px" }}>
        <div style={{ fontFamily: F.d, fontSize: 24, fontWeight: 900, color: C.onSurface, letterSpacing: -0.5 }}>Settings</div>
        <div style={{ background: C.surfaceLow, borderRadius: 16, overflow: "hidden", marginTop: 18 }}>
          {["School Profile", "Academic Calendar", "Fee Structure", "WhatsApp Bot Config", "User Roles & Permissions", "Notification Settings", "Data & Privacy"].map((s, i, arr) => (
            <div key={s} style={{ padding: "15px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: i < arr.length - 1 ? `1px solid ${C.outline}` : "none" }}>
              <div style={{ fontFamily: F.d, fontWeight: 700, color: C.onSurface, fontSize: 14 }}>{s}</div>
              <span style={{ color: C.onSurfaceVar, fontSize: 17 }}>›</span>
            </div>
          ))}
        </div>
      </div>}
      <NavBar items={nav} active={activeTab} onSelect={setTab} />
    </div>
  );
};

// ─── STUDENT ──────────────────────────────────────────────────────────────────
const Student = ({ onLogout, extTab, setExtTab }) => {
  const wide = useWide();
  const [tab, setTabL] = useState("home");
  const activeTab = extTab || tab;
  const setTab = t => { setTabL(t); setExtTab && setExtTab(t); };
  const nav = [{ id: "home", icon: "🏠", label: "Home" }, { id: "homework", icon: "📝", label: "Homework" }, { id: "timetable", icon: "📅", label: "Timetable" }];
  const tt = [
    { day: "Mon", slots: ["English", "Maths", "Science", "Break", "Social", "Arts"] },
    { day: "Tue", slots: ["Maths", "English", "Music", "Break", "Science", "P.E."] },
    { day: "Wed", slots: ["Science", "Social", "English", "Break", "Maths", "Arts"] },
    { day: "Thu", slots: ["Arts", "Maths", "English", "Break", "Music", "Social"] },
    { day: "Fri", slots: ["P.E.", "Science", "English", "Break", "Maths", "Assembly"] },
  ];
  return (
    <div style={{ maxWidth: "100%", minHeight: "100vh", background: C.surface, fontFamily: F.b, paddingBottom: wide ? 0 : 90 }}>
      {activeTab === "home" && <>
        <Hero wide={wide}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontFamily: F.l, fontSize: 11, color: C.primaryFixed, letterSpacing: 1.5, textTransform: "uppercase" }}>Welcome back</div>
              <div style={{ fontFamily: F.d, fontSize: 24, fontWeight: 900, color: "#fff", letterSpacing: -0.5, marginTop: 3 }}>Tendo Ssekandi</div>
              <Chip text="Primary 2A · Term 2" col={C.onSecCont} bg={C.secondaryFixed} />
            </div>
            <button onClick={onLogout} style={{ width: 38, height: 38, borderRadius: 11, background: "rgba(255,255,255,0.1)", border: "none", cursor: "pointer", color: "#fff" }}>✕</button>
          </div>
        </Hero>
        <div style={{ padding: wide ? "28px 36px 0" : "20px 24px 0" }}>
          <Sec>School Notices</Sec>
          <div style={{ background: C.surfaceLow, borderRadius: 16, overflow: "hidden" }}>
            {ANNOUNCEMENTS.map((a, i) => (
              <div key={a.id} style={{ padding: "13px 18px", display: "flex", gap: 13, alignItems: "flex-start", borderBottom: i < ANNOUNCEMENTS.length - 1 ? `1px solid ${C.outline}` : "none" }}>
                <div style={{ fontSize: 24 }}>{a.icon}</div>
                <div>
                  <div style={{ fontFamily: F.d, fontWeight: 700, color: C.onSurface, fontSize: 13 }}>{a.title}</div>
                  <div style={{ fontFamily: F.b, color: C.onSurfaceVar, fontSize: 12, marginTop: 2, lineHeight: 1.4 }}>{a.body}</div>
                  <div style={{ fontFamily: F.l, fontSize: 10, color: C.onSurfaceVar, marginTop: 5 }}>{a.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </>}
      {activeTab === "homework" && <div style={{ padding: wide ? "32px 36px 20px" : "52px 24px 20px" }}>
        <div style={{ fontFamily: F.d, fontSize: 24, fontWeight: 900, color: C.onSurface, letterSpacing: -0.5 }}>Homework</div>
        <div style={{ fontFamily: F.l, fontSize: 12, color: C.onSurfaceVar, marginTop: 2 }}>Due this week</div>
        <div style={{ background: C.surfaceLow, borderRadius: 16, overflow: "hidden", marginTop: 18 }}>
          {HOMEWORK.map((h, i) => (
            <div key={i} style={{ padding: "15px 18px", display: "flex", gap: 13, alignItems: "flex-start", borderBottom: i < HOMEWORK.length - 1 ? `1px solid ${C.outline}` : "none", opacity: h.done ? 0.5 : 1 }}>
              <div style={{ width: 22, height: 22, borderRadius: 6, border: `2px solid ${h.done ? C.green : C.outline}`, background: h.done ? C.green : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                {h.done && <span style={{ color: "#fff", fontSize: 12 }}>✓</span>}
              </div>
              <div>
                <div style={{ fontFamily: F.l, fontSize: 10, fontWeight: 700, color: C.primary, textTransform: "uppercase", letterSpacing: 0.5 }}>{h.subject}</div>
                <div style={{ fontFamily: F.d, fontWeight: 700, color: C.onSurface, fontSize: 13, marginTop: 2, lineHeight: 1.3, textDecoration: h.done ? "line-through" : "none" }}>{h.task}</div>
                <div style={{ fontFamily: F.l, fontSize: 10, color: C.onSurfaceVar, marginTop: 5 }}>Due: {h.due}</div>
              </div>
            </div>
          ))}
        </div>
      </div>}
      {activeTab === "timetable" && <div style={{ padding: wide ? "32px 36px 20px" : "52px 24px 20px" }}>
        <div style={{ fontFamily: F.d, fontSize: 24, fontWeight: 900, color: C.onSurface, letterSpacing: -0.5 }}>Timetable</div>
        <div style={{ overflowX: "auto", marginTop: 18 }}>
          <table style={{ borderCollapse: "separate", borderSpacing: "0 5px", width: "100%", minWidth: 320 }}>
            <thead><tr>
              <th style={{ fontFamily: F.l, fontSize: 9, color: C.onSurfaceVar, fontWeight: 700, padding: "0 7px 3px 0", textAlign: "left" }}></th>
              {["8AM", "9AM", "10AM", "Break", "12PM", "1PM"].map(t => <th key={t} style={{ fontFamily: F.l, fontSize: 8, color: C.onSurfaceVar, fontWeight: 700, padding: "0 2px 3px", textAlign: "center" }}>{t}</th>)}
            </tr></thead>
            <tbody>{tt.map(row => (
              <tr key={row.day}>
                <td style={{ fontFamily: F.d, fontWeight: 800, color: C.onSurface, fontSize: 12, paddingRight: 8 }}>{row.day}</td>
                {row.slots.map((s, i) => <td key={i} style={{ padding: "0 2px" }}>
                  <div style={{ background: s === "Break" ? C.secondaryFixed : s === "P.E." || s === "Music" ? C.greenCont : C.primaryFixed + "38", borderRadius: 7, padding: "6px 2px", fontFamily: F.l, fontSize: 8, fontWeight: 700, color: s === "Break" ? C.onSecCont : C.onSurface, textAlign: "center" }}>{s.slice(0, 5)}</div>
                </td>)}
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>}
      <NavBar items={nav} active={activeTab} onSelect={setTab} />
    </div>
  );
};

// ─── DOCS PAGE ────────────────────────────────────────────────────────────────
const Docs = ({ onBack }) => {
  const wide = useWide();
  const [sec, setSec] = useState("overview");
  const sections = [{ id: "overview", label: "Overview" }, { id: "endpoints", label: "API Endpoints" }, { id: "templates", label: "Templates" }, { id: "webhook", label: "Webhook" }, { id: "setup", label: "Setup Guide" }];
  const content = {
    overview: { title: "WhatsApp Bot Overview", items: [
      { t: "p", v: "The CAT WhatsApp Bot bridges the school's internal management system with parents' mobile devices. Supports one-way notifications and two-way messaging." },
      { t: "h", v: "Infrastructure" },
      { t: "kv", v: [["Provider", "Twilio WhatsApp API or Meta WhatsApp Cloud API"], ["Webhook URL", "https://api.school-domain.edu/v1/webhooks/whatsapp"], ["Auth", "HMAC signature validation"]] },
    ]},
    endpoints: { title: "API Endpoints", items: [
      { t: "h", v: "POST /v1/notifications/send" },
      { t: "p", v: "Send a templated WhatsApp message to a parent's phone number." },
      { t: "code", v: '{\n  "to": "+256XXXXXXX",\n  "type": "template",\n  "template_name": "attendance_alert",\n  "placeholders": { "student_name": "Tendo", "status": "absent" }\n}' },
      { t: "h", v: "POST /v1/notifications/broadcast" },
      { t: "p", v: "Broadcast to all parents in a class or school-wide." },
      { t: "code", v: '{\n  "scope": "school",\n  "message": "Sports Day is this Friday at 9AM!"\n}' },
    ]},
    templates: { title: "Message Templates", items: [
      { t: "p", v: "All outbound messages use pre-approved Meta templates:" },
      { t: "table", headers: ["Template", "Content", "2-Way?"], rows: [
        ["attendance_alert", "{{student}} was marked {{status}} today. Reply OK.", "Yes"],
        ["new_message", "{{teacher}} sent a message about {{student}}.", "Yes"],
        ["grade_alert", "{{student}}'s grade is now available on CAT.", "No"],
        ["fee_reminder", "UGX {{amount}} due by {{date}}. Reply PAID.", "Yes"],
        ["announcement", "{{school}}: {{message}}", "No"],
      ]},
    ]},
    webhook: { title: "Webhook Logic", items: [
      { t: "p", v: "When a parent replies, the webhook routes it as follows:" },
      { t: "table", headers: ["Reply", "Logic", "Destination"], rows: [
        ["Any text", "Lookup parent → find teacher", "Teacher Inbox"],
        ["OK / YES", "Update attendance_log", "Admin Dashboard"],
        ["REASON…", "Log reason against record", "Teacher Inbox"],
        ["PAID", "Flag for bursar review", "Admin Finance"],
      ]},
      { t: "h", v: "Incoming Payload" },
      { t: "code", v: 'POST /v1/webhooks/whatsapp\n\n{\n  "from": "+256772345678",\n  "message": "OK",\n  "context": { "template": "attendance_alert" }\n}' },
    ]},
    setup: { title: "Setup Guide", items: [
      { t: "h", v: "Step 1 — Register WhatsApp Business Account" },
      { t: "p", v: "Create a Meta Business account and register a WhatsApp Business number for Kampala Junior Academy." },
      { t: "h", v: "Step 2 — Submit Message Templates" },
      { t: "p", v: "Submit all templates to Meta for approval (24–48 hours)." },
      { t: "h", v: "Step 3 — Configure Webhook" },
      { t: "p", v: "Point your webhook URL to the CAT backend. Must respond with 200 OK within 5 seconds." },
      { t: "h", v: "Step 4 — Link Parent Phone Numbers" },
      { t: "p", v: "Collect parent numbers in E.164 format (+256…) during school registration." },
      { t: "h", v: "Step 5 — Test with Twilio Sandbox" },
      { t: "p", v: "Use the Twilio WhatsApp Sandbox for end-to-end testing before going live." },
    ]},
  };
  const renderItems = items => items.map((item, i) => {
    if (item.t === "p") return <p key={i} style={{ fontFamily: F.b, fontSize: 14, color: C.onSurface, lineHeight: 1.7, marginBottom: 14 }}>{item.v}</p>;
    if (item.t === "h") return <div key={i} style={{ fontFamily: F.d, fontWeight: 800, color: C.primary, fontSize: 14, marginTop: 22, marginBottom: 7 }}>{item.v}</div>;
    if (item.t === "code") return <div key={i} style={{ background: C.primary, borderRadius: 11, padding: 15, marginBottom: 14, overflowX: "auto" }}><pre style={{ fontFamily: "monospace", fontSize: 12, color: C.primaryFixed, lineHeight: 1.6, margin: 0, whiteSpace: "pre-wrap" }}>{item.v}</pre></div>;
    if (item.t === "kv") return <div key={i} style={{ background: C.surfaceLow, borderRadius: 11, overflow: "hidden", marginBottom: 14 }}>{item.v.map(([k, v], j) => <div key={j} style={{ padding: "11px 15px", display: "flex", gap: 11, borderBottom: j < item.v.length - 1 ? `1px solid ${C.outline}` : "none" }}><div style={{ fontFamily: F.l, fontSize: 11, fontWeight: 700, color: C.onSurfaceVar, minWidth: 100 }}>{k}</div><div style={{ fontFamily: F.b, fontSize: 13, color: C.onSurface }}>{v}</div></div>)}</div>;
    if (item.t === "table") return <div key={i} style={{ overflowX: "auto", marginBottom: 14 }}><table style={{ width: "100%", borderCollapse: "collapse" }}><thead><tr style={{ background: C.primary }}>{item.headers.map(h => <th key={h} style={{ padding: "9px 13px", fontFamily: F.l, fontSize: 11, fontWeight: 700, color: "#fff", textAlign: "left" }}>{h}</th>)}</tr></thead><tbody>{item.rows.map((row, ri) => <tr key={ri} style={{ background: ri % 2 === 0 ? C.surfaceLowest : C.surfaceLow }}>{row.map((cell, ci) => <td key={ci} style={{ padding: "9px 13px", fontFamily: F.b, fontSize: 12, color: C.onSurface, borderBottom: `1px solid ${C.outline}` }}>{cell}</td>)}</tr>)}</tbody></table></div>;
    return null;
  });
  return (
    <div style={{ maxWidth: "100%", minHeight: "100vh", background: C.surface, fontFamily: F.b }}>
      <Hero wide={wide}>
        <button onClick={onBack} style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", borderRadius: 7, padding: "5px 13px", fontFamily: F.l, fontSize: 12, fontWeight: 700, cursor: "pointer", marginBottom: 13 }}>← Back</button>
        <div style={{ fontFamily: F.d, fontSize: 21, fontWeight: 900, color: "#fff", letterSpacing: -0.5 }}>API Documentation</div>
        <Chip text="WhatsApp Bot · CAT v1.0" col={C.onSecCont} bg={C.secondaryFixed} />
      </Hero>
      <div style={{ padding: "13px 24px", display: "flex", gap: 7, overflowX: "auto" }}>
        {sections.map(s => <button key={s.id} onClick={() => setSec(s.id)} style={{ background: sec === s.id ? C.primary : C.surfaceLowest, color: sec === s.id ? "#fff" : C.onSurfaceVar, border: "none", borderRadius: 8, padding: "7px 13px", fontFamily: F.l, fontWeight: 700, fontSize: 11, cursor: "pointer", whiteSpace: "nowrap" }}>{s.label}</button>)}
      </div>
      <div style={{ padding: "6px 24px 40px" }}>
        <div style={{ fontFamily: F.d, fontSize: 19, fontWeight: 900, color: C.onSurface, letterSpacing: -0.5, marginBottom: 14 }}>{content[sec].title}</div>
        {renderItems(content[sec].items)}
      </div>
    </div>
  );
};

// ─── DESKTOP SIDEBAR ──────────────────────────────────────────────────────────
const SIDEBAR = {
  parent:  [{ id: "home", icon: "🏠", label: "Home" }, { id: "messages", icon: "💬", label: "Messages" }, { id: "grades", icon: "📊", label: "Grades" }, { id: "more", icon: "⊞", label: "More" }],
  teacher: [{ id: "home", icon: "🏠", label: "Home" }, { id: "inbox", icon: "💬", label: "Inbox" }, { id: "class", icon: "👥", label: "Class" }, { id: "attend", icon: "✅", label: "Attendance" }],
  admin:   [{ id: "dashboard", icon: "📊", label: "Dashboard" }, { id: "announce", icon: "📢", label: "Announce" }, { id: "users", icon: "👥", label: "Users" }, { id: "settings", icon: "⚙️", label: "Settings" }],
  student: [{ id: "home", icon: "🏠", label: "Home" }, { id: "homework", icon: "📝", label: "Homework" }, { id: "timetable", icon: "📅", label: "Timetable" }],
};

const Shell = ({ role, activeTab, setTab, onLogout, onDocs, children }) => {
  const items = SIDEBAR[role] || [];
  const labels = { parent: "Parent Portal", teacher: "Teacher Portal", admin: "Admin Panel", student: "Student Portal" };
  const avatars = { parent: "👨‍👩‍👧", teacher: "👩‍🏫", admin: "🏫", student: "🎒" };
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: C.surface }}>
      <div style={{ width: 256, background: `linear-gradient(180deg,${C.primary} 0%,${C.primaryCont} 100%)`, display: "flex", flexDirection: "column", position: "fixed", top: 0, left: 0, bottom: 0, zIndex: 50 }}>
        <div style={{ padding: "26px 22px 18px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
            <div style={{ width: 44, height: 44, borderRadius: 13, background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🐱</div>
            <div>
              <div style={{ fontFamily: F.d, color: "#fff", fontWeight: 900, fontSize: 21, letterSpacing: -1 }}>CAT</div>
              <div style={{ fontFamily: F.l, color: C.primaryFixed, fontSize: 9, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>Academic Tool</div>
            </div>
          </div>
          <div style={{ marginTop: 14, background: "rgba(255,255,255,0.08)", borderRadius: 9, padding: "9px 13px", display: "flex", alignItems: "center", gap: 9 }}>
            <span style={{ fontSize: 19 }}>{avatars[role]}</span>
            <div>
              <div style={{ fontFamily: F.d, color: "#fff", fontWeight: 700, fontSize: 12 }}>{labels[role]}</div>
              <div style={{ fontFamily: F.l, color: "rgba(255,255,255,0.4)", fontSize: 10 }}>{SCHOOL.name}</div>
            </div>
          </div>
        </div>
        <nav style={{ padding: "14px 10px", flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
          {items.map(it => (
            <button key={it.id} onClick={() => setTab(it.id)} style={{ display: "flex", alignItems: "center", gap: 11, padding: "11px 14px", borderRadius: 11, border: "none", background: activeTab === it.id ? "rgba(255,255,255,0.15)" : "transparent", color: activeTab === it.id ? "#fff" : "rgba(255,255,255,0.48)", cursor: "pointer", fontFamily: F.d, fontWeight: 700, fontSize: 14, textAlign: "left", width: "100%", transition: "all 0.12s" }}>
              <span style={{ fontSize: 19, width: 24, textAlign: "center" }}>{it.icon}</span>
              {it.label}
              {activeTab === it.id && <div style={{ marginLeft: "auto", width: 5, height: 5, borderRadius: "50%", background: C.secondaryCont }} />}
            </button>
          ))}
          <button onClick={onDocs} style={{ display: "flex", alignItems: "center", gap: 11, padding: "11px 14px", borderRadius: 11, border: "none", background: "transparent", color: "rgba(255,255,255,0.35)", cursor: "pointer", fontFamily: F.d, fontWeight: 700, fontSize: 14, textAlign: "left", width: "100%", marginTop: 6 }}>
            <span style={{ fontSize: 19, width: 24, textAlign: "center" }}>📖</span>
            API Docs
          </button>
        </nav>
        <div style={{ padding: "14px 14px 22px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 9, padding: "11px 13px", marginBottom: 11 }}>
            <div style={{ fontFamily: F.l, color: "rgba(255,255,255,0.3)", fontSize: 9, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 7 }}>School Info</div>
            <div style={{ fontFamily: F.b, color: "rgba(255,255,255,0.55)", fontSize: 12, lineHeight: 1.9 }}>
              <div>📍 {SCHOOL.location}</div>
              <div>📅 {SCHOOL.term}</div>
              <div>🎓 186 Students · 12 Teachers</div>
            </div>
          </div>
          <button onClick={onLogout} style={{ width: "100%", padding: "9px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 9, fontFamily: F.l, color: "rgba(255,255,255,0.5)", cursor: "pointer", fontWeight: 700, fontSize: 12 }}>✕ Sign Out</button>
        </div>
      </div>
      <div style={{ marginLeft: 256, flex: 1, display: "flex", justifyContent: "center" }}>
        <div style={{ width: "100%", maxWidth: 860 }}>{children}</div>
      </div>
    </div>
  );
};

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function CATApp() {
  const [role, setRole] = useState(null);
  const [dTab, setDTab] = useState(null);
  const [showDocs, setShowDocs] = useState(false);
  const wide = useWide();

  useEffect(() => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap";
    document.head.appendChild(l);
  }, []);

  const defTabs = { parent: "home", teacher: "home", admin: "dashboard", student: "home" };
  const login = r => { setRole(r); setDTab(defTabs[r]); };
  const logout = () => { setRole(null); setDTab(null); setShowDocs(false); };

  if (!role) return <Login onLogin={login} />;

  const props = { onLogout: logout, extTab: wide ? dTab : undefined, setExtTab: wide ? setDTab : undefined };

  const AppEl = showDocs ? <Docs onBack={() => setShowDocs(false)} /> :
    role === "parent"  ? <Parent  {...props} /> :
    role === "teacher" ? <Teacher {...props} /> :
    role === "admin"   ? <Admin   {...props} /> :
                         <Student {...props} />;

  if (!wide) return AppEl;

  return (
    <Shell role={role} activeTab={showDocs ? "docs" : dTab} setTab={t => { setDTab(t); setShowDocs(false); }} onLogout={logout} onDocs={() => setShowDocs(true)}>
      {AppEl}
    </Shell>
  );
}
