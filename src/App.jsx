import { useState, useEffect, useRef } from "react";
import "./App.css";
import logoImg from "./logo.jpeg";

/* ── GATE registration URL from brochure QR code ── */
const GATE_URL = "https://forms.gle/QBSnGh2Rm6NKKMmJA";
const GATE_QR  = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&color=2d1b69&bgcolor=ffffff&qzone=1&data=${encodeURIComponent(GATE_URL)}`;

/* ── SCROLL REVEAL ── */
function useReveal() {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setV(true); obs.disconnect(); }
    }, { threshold: 0.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, v];
}

/* ── COUNTER ── */
function Counter({ to, suffix = "", active }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    let cur = 0; const step = to / 60;
    const t = setInterval(() => { cur += step; if (cur >= to) { setN(to); clearInterval(t); } else setN(Math.floor(cur)); }, 22);
    return () => clearInterval(t);
  }, [active, to]);
  return <>{n}{suffix}</>;
}

/* ── CAROUSEL VISIBLE COUNT ── */
function useCardCount() {
  const [c, setC] = useState(3);
  useEffect(() => {
    const fn = () => { if (window.innerWidth <= 640) setC(1); else if (window.innerWidth <= 960) setC(2); else setC(3); };
    fn(); window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return c;
}

/* ════════════════════════════════
   DATA
════════════════════════════════ */
const PROGRAMS = [
  { icon:"🩺", code:"NEET",  full:"Medical Entrance",      color:"#f87171", bg:"rgba(248,113,113,0.1)", desc:"Comprehensive NEET-UG prep — NCERT mastery, experimental workshops, NEET Challengers & intensive test series.", tags:["MBBS","BDS","BAMS","BHMS"] },
  { icon:"⚙️", code:"JEE",   full:"Mains & Advanced",      color:"#60a5fa", bg:"rgba(96,165,250,0.1)",  desc:"Rigorous IIT-JEE coaching — JEE Challengers, Spotlight Programs, workshops & archive test series.", tags:["IIT","NIT","IIIT","VIT"] },
  { icon:"📐", code:"CET",   full:"Maharashtra State CET", color:"#34d399", bg:"rgba(52,211,153,0.1)",  desc:"State-level engineering & pharmacy prep — unit tests, term exams, final & mock test series, daily tests.", tags:["Engineering","Pharmacy","Architecture"] },
  { icon:"💼", code:"CA",    full:"CA Foundation",         color:"#fbbf24", bg:"rgba(251,191,36,0.1)",  desc:"Commerce foundation for aspiring Chartered Accountants with structured plans and expert CA faculty.", tags:["CA Foundation","Commerce","Finance"] },
  { icon:"📚", code:"6–10",  full:"School Foundation",     color:"#c084fc", bg:"rgba(192,132,252,0.1)", desc:"Activity-based learning, quiz activities, Knowledge Bytes & PPTs for CBSE & Board foundation.", tags:["CBSE","Board","Class 6–10"] },
  { icon:"🎓", code:"11–12", full:"Board + Entrance",      color:"#f472b6", bg:"rgba(244,114,182,0.1)", desc:"Integrated board + competitive prep with smart classrooms & concept-based teaching.", tags:["Science","Commerce","Arts"] },
];

const TOPPERS = {
  NEET:[
    { name:"Yash Kotrange",      sub:"NEET · AIIMS", college:"AIIMS Nagpur · MBBS",                        init:"YK", b:"AIIMS" },
    { name:"Chafe Sanskruti",    sub:"NEET 2025",    college:"N.K.P. Salve Medical College, Nagpur",       init:"CS", b:"MBBS" },
    { name:"Poul Nakul",         sub:"NEET 2025",    college:"Govt. Medical College, Jalgao · MBBS",       init:"PN", b:"MBBS" },
    { name:"Ankita Dolse",       sub:"NEET 2025",    college:"Govt. Medical College, Washim · MBBS",       init:"AD", b:"MBBS" },
    { name:"Rohit Pawar",        sub:"NEET 2025",    college:"MBBS",                                       init:"RP", b:"MBBS" },
    { name:"Sneha Jadhav",       sub:"NEET 2025",    college:"MBBS",                                       init:"SJ", b:"MBBS" },
    { name:"Ashay Aadte",        sub:"NEET 2025",    college:"MBBS / MD",                                  init:"AA", b:"MD" },
    { name:"Samruddhi Sontakke", sub:"NEET 2025",    college:"MGM Physiotherapy, Chh. Sambhajinagar",      init:"SS", b:"Allied" },
  ],
  JEE:[
    { name:"Prem Wankhede",       sub:"JEE Advanced", college:"IIT Roorkee · AI Branch",              init:"PW", b:"IIT" },
    { name:"Shubham Borade",      sub:"JEE Advanced", college:"IIIT Bhopal · CS Branch",              init:"SB", b:"IIIT" },
    { name:"Shantanu Thorat",     sub:"JEE Advanced", college:"VIT Pune · CS Branch",                 init:"ST", b:"VIT" },
    { name:"Indrayani Sontakke",  sub:"JEE 2025",     college:"P.C.C.O.E. Akurdi, Pune · E&TC",      init:"IS", b:"JEE" },
    { name:"Chaitali Nannore",    sub:"JEE 2025",     college:"P.C.C.O.E. Ravet, Pune · CS",         init:"CN", b:"JEE" },
    { name:"Aaryan Fulari",       sub:"JEE 2025",     college:"D.Y. Patil Engg, Akurdi · E&TC",      init:"AF", b:"JEE" },
    { name:"Sameer Shaikh",       sub:"JEE 2025",     college:"MIT College of Engg, Alandi · CS",     init:"SS", b:"JEE" },
    { name:"Samruddhi Janakwade", sub:"JEE 2025",     college:"MMIT College of Engg, Pune · AI",      init:"SJ", b:"JEE" },
  ],
  CET:[
    { name:"Keshav Bengal",      sub:"CET 2025", college:"Govt. College of Engg, Nagpur · E&TC",      init:"KB", b:"CET" },
    { name:"Yogita Tekale",      sub:"CET 2025", college:"Govt. College of Engg, Pune · CS",          init:"YT", b:"CET" },
    { name:"Aishwarya Bhorkade", sub:"CET 2025", college:"MIT, Chh. Sambhajinagar · CS",             init:"AB", b:"CET" },
    { name:"Rohini Bende",       sub:"CET 2025", college:"MIT College of Engg · E&TC",               init:"RB", b:"CET" },
    { name:"Dipali Rasal",       sub:"CET 2025", college:"MIT College of Engg · E&TC",               init:"DR", b:"CET" },
    { name:"Shivam Patange",     sub:"CET 2025", college:"B. Naik College, Pusad · CS",              init:"SP", b:"CET" },
    { name:"Pawan Madhuwar",     sub:"CET 2025", college:"Matoshree College, Nanded · E&TC",         init:"PM", b:"CET" },
    { name:"Geeta Mahatme",      sub:"JEE/CET",  college:"B.Tech IIIT College, Dharwad",             init:"GM", b:"IIIT" },
  ],
};

const FAQS = [
  { q:"What is GATE (Gen Alpha Test for Entrance)?", a:"GATE is our scholarship entrance exam. Students who qualify receive merit-based scholarships up to 100%. Two sessions available: Morning (10 AM–12 PM) and Afternoon (2–4 PM). Registration is completely free — scan the QR code in the GATE section to register instantly." },
  { q:"Which classes and streams are offered?",      a:"We offer Foundation (Class 6–10), Board + Entrance (Class 11–12), NEET (Medical), JEE Mains & Advanced, Maharashtra CET, and CA Foundation — covering Science, Commerce and Arts streams." },
  { q:"Are residential / hostel facilities available?", a:"Yes. Through Dnyansadhana Pratishthan, residential facilities are available for outstation students. Call 9226089420 for details on residential NEET/JEE programs." },
  { q:"How are classes conducted?",                  a:"Classes use smart boards, projector-enabled classrooms, and online learning integration. Physical study material is also provided. Both offline and blended modes available." },
  { q:"What testing system is followed?",            a:"Practice Tests, Term Exams, Final Test Series, NCERT Booster Programs, Daily Tests for Medical/Engineering, and Subjective/Mock/Objective Tests for Foundation students." },
  { q:"How can I register for GATE / Admissions?",   a:"Scan the QR code in the GATE section, or fill the form on this page, or visit us at Near Narmadeshwar Mahadev Temple, Jintur Road, Parbhani. Call: 9226089400 / 9503680113 / 8055569705." },
];

const ADVANTAGES = [
  { l:"A", title:"Advanced Technology Driven Teaching", desc:"Smart classrooms, projector-enabled rooms & integrated online + offline learning with study material." },
  { l:"D", title:"Dynamic Academic Edge",               desc:"NCERT mastery, JEE/NEET Challengers, Spotlight Programs, workshops and Knowledge Bytes." },
  { l:"V", title:"Vigorous Testing System",             desc:"Practice tests, term exams, final series, NCERT Booster and daily tests." },
  { l:"A", title:"Academic Excellence",                 desc:"Qualified faculty, one-to-one doubt sessions & concept + application-based learning." },
  { l:"N", title:"Network of Safety & Security",        desc:"CCTV surveillance, security guards at all buildings, attendance alert SMS for parents." },
  { l:"T", title:"Target Oriented Study Material",      desc:"Latest syllabus, level-wise material with variety of questions for board & competitive exams." },
  { l:"A", title:"Action Oriented Student Feedback",    desc:"NPS & CSAT feedback, grievance redressal and regular Parent-Teacher Meetings." },
  { l:"G", title:"Genuine Care & Attention",            desc:"Post-result guidance, motivational seminars & stress management / counselling." },
  { l:"E", title:"Excellence is the Motto",             desc:"Consistent excellent results — AIIMS, IITs, NITs and top government medical colleges." },
  { l:"S", title:"Save the Talent",                     desc:"Scholarships for genius students, cultural activities for stress relief & counselling." },
];

const TC = ["#a78bfa","#60a5fa","#f87171","#34d399","#fbbf24","#f472b6","#818cf8","#fb923c"];

/* ════════════════════════════════
   NAVBAR
════════════════════════════════ */
function Navbar({ onReg }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [["#programs","Programs"],["#whyus","Why Us"],["#toppers","Toppers"],["#gate","GATE"],["#faq","FAQ"],["#contact","Contact"]];

  return (
    <>
      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <a href="#" className="nav-brand">
          <img src={logoImg} alt="Logo" className="nav-logo" />
          <div>
            <div className="nav-brand-name">Gen Alpha</div>
            <div className="nav-brand-sub">EduSouls</div>
          </div>
        </a>

        <div className="nav-links">
          {links.map(([h,l]) => <a key={h} href={h} className="nav-link">{l}</a>)}
          <button className="nav-cta" onClick={onReg}>Register Free →</button>
        </div>

        <button className="hamburger" onClick={() => setOpen(o => !o)} aria-label="Menu">
          <span className="hline" style={{ transform: open ? "rotate(45deg) translate(5px,5px)" : "none" }} />
          <span className="hline" style={{ opacity: open ? 0 : 1 }} />
          <span className="hline" style={{ transform: open ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
        </button>
      </nav>

      <div className={`nav-drawer${open ? " open" : ""}`}>
        {links.map(([h,l]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
        <button className="drawer-cta" onClick={() => { onReg(); setOpen(false); }}>Register Free →</button>
      </div>
    </>
  );
}

/* ════════════════════════════════
   HERO
════════════════════════════════ */
function Hero({ onReg }) {
  const [ref, vis] = useReveal();
  return (
    <section className="hero-section" ref={ref}>
      {/* BG grid */}
      <div style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(rgba(167,139,250,0.055) 1px,transparent 1px),linear-gradient(90deg,rgba(167,139,250,0.055) 1px,transparent 1px)", backgroundSize:"56px 56px", pointerEvents:"none" }} />
      <div style={{ position:"absolute", top:100, right:"15%", width:300, height:300, borderRadius:"50%", background:"radial-gradient(circle,rgba(109,40,217,0.28) 0%,transparent 70%)", animation:"glow 5s ease-in-out infinite", pointerEvents:"none" }} />

      <div className="container" style={{ position:"relative", zIndex:2 }}>
        <div className="hero-grid">
          {/* Left */}
          <div className={`reveal${vis ? " visible" : ""}`} style={{ transitionDelay:".05s" }}>
            <div className="hero-badge">
              <span className="pulse-dot" />
              Admissions Open 2026 · Scholarship Upto 100%
            </div>
            <h1 className="hero-h1">
              Your Gateway<br />
              <span className="hero-shimmer">to Success</span>
            </h1>
            <p className="hero-p">From Class 6 to IIT &amp; AIIMS — Parbhani's most trusted coaching destination. Smart classrooms · Expert faculty · Scholarship up to 100%.</p>
            <div className="hero-btns">
              <button className="btn-primary" onClick={onReg}>Register Now — Free →</button>
              <a href="#gate" className="btn-outline">Book GATE Exam</a>
            </div>
            <div className="hero-stats">
              {[{to:500,s:"+",l:"Students"},{to:22,s:"+",l:"Years"},{to:100,s:"%",l:"Scholarship"},{to:50,s:"+",l:"Achievers"}].map((s,i) => (
                <div key={i} style={{ textAlign:"center" }}>
                  <div className="stat-num"><Counter to={s.to} suffix={s.s} active={vis} /></div>
                  <div className="stat-lbl">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right ring — desktop only via CSS */}
          <div className="hero-ring-col">
            <div style={{ position:"relative", width:300, height:300, animation:"float 6s ease-in-out infinite" }}>
              <div style={{ position:"absolute", inset:0, borderRadius:"50%", border:"1px dashed rgba(167,139,250,0.22)", animation:"spinR 28s linear infinite" }} />
              <div style={{ position:"absolute", inset:16, borderRadius:"50%", border:"1px solid rgba(245,158,11,0.2)" }} />
              <div style={{ position:"absolute", inset:42, borderRadius:"50%", background:"radial-gradient(circle at 40% 40%,rgba(109,40,217,0.55) 0%,rgba(45,27,105,0.9) 100%)", border:"2px solid rgba(245,158,11,0.32)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:8, boxShadow:"0 0 60px rgba(109,40,217,0.4)" }}>
                <img src={logoImg} alt="" style={{ width:90, height:90, objectFit:"cover", borderRadius:"50%", border:"3px solid rgba(245,158,11,0.4)" }} />
                <div style={{ fontFamily:"'Syne',sans-serif", fontSize:11, fontWeight:900, letterSpacing:3, color:"#fbbf24" }}>GEN ALPHA</div>
                <div style={{ fontSize:8, letterSpacing:4, color:"#a78bfa", textTransform:"uppercase" }}>EduSouls</div>
              </div>
              {[{t:"NEET 🩺",c:"#f87171",s:{top:-6,left:8}},{t:"JEE ⚙️",c:"#60a5fa",s:{top:6,right:-16}},{t:"CET 📐",c:"#34d399",s:{bottom:-6,left:6}},{t:"CA 💼",c:"#fbbf24",s:{bottom:16,right:-12}}].map((b,i) => (
                <div key={i} style={{ position:"absolute", ...b.s, background:"rgba(13,5,32,0.93)", border:`1px solid ${b.c}45`, borderRadius:10, padding:"6px 12px", fontSize:11, fontWeight:800, color:b.c, backdropFilter:"blur(10px)", fontFamily:"'Syne',sans-serif", animation:`float ${4+i}s ease-in-out infinite ${i*0.7}s` }}>{b.t}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════
   PROGRAMS
════════════════════════════════ */
function Programs() {
  const [ref, vis] = useReveal();
  return (
    <section id="programs" className="section" ref={ref} style={{ background:"linear-gradient(180deg,#1a0a2e 0%,#240d3d 100%)" }}>
      <div className="container">
        <div className={`sec-head reveal${vis ? " visible" : ""}`}>
          <div className="sec-label">What We Offer</div>
          <h2 className="sec-title">World-Class <em style={{ color:"#fbbf24" }}>Programs</em></h2>
          <p className="sec-sub">Courses for every aspiration — from school foundations to premier national entrances.</p>
        </div>
        <div className="prog-grid">
          {PROGRAMS.map((p,i) => (
            <div key={i} className={`prog-card reveal${vis ? " visible" : ""}`} style={{ transitionDelay:`${i*0.07}s`, borderTop:`3px solid ${p.color}` }}>
              <div className="prog-icon" style={{ background:p.bg, border:`1px solid ${p.color}30` }}>{p.icon}</div>
              <div className="prog-code">{p.code}</div>
              <div className="prog-full" style={{ color:p.color }}>{p.full}</div>
              <p className="prog-desc">{p.desc}</p>
              <div className="prog-tags">
                {p.tags.map((t,j) => <span key={j} className="prog-tag" style={{ background:`${p.color}18`, border:`1px solid ${p.color}35`, color:p.color }}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════
   WHY US
════════════════════════════════ */
function WhyUs() {
  const [ref, vis] = useReveal();
  return (
    <section id="whyus" className="section" ref={ref} style={{ background:"#1a0a2e" }}>
      <div className="container">
        <div className={`sec-head reveal${vis ? " visible" : ""}`}>
          <div className="sec-label">Our Edge</div>
          <h2 className="sec-title">The <em style={{ color:"#a78bfa" }}>ADVANTAGE</em> System</h2>
          <p className="sec-sub">Every element engineered for one outcome — your success.</p>
        </div>
        <div className="adv-grid">
          {ADVANTAGES.map((a,i) => (
            <div key={i} className={`adv-row reveal${vis ? " visible" : ""}`} style={{ transitionDelay:`${i*0.04}s` }}>
              <div className="adv-letter">{a.l}</div>
              <div>
                <div className="adv-title">{a.title}</div>
                <div className="adv-desc">{a.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <div className={`scholarship-banner reveal${vis ? " visible" : ""}`} style={{ transitionDelay:".5s" }}>
          <div>
            <div className="sb-title">🎓 Admissions Open — 2026</div>
            <div className="sb-sub">Merit-based scholarships for deserving students</div>
          </div>
          <div style={{ textAlign:"center" }}>
            <div className="sb-pct">100%</div>
            <div className="sb-pct-lbl">Scholarship Upto</div>
          </div>
          <div className="sb-features">
            {["Smart Boards","CCTV Security","Daily Tests","Expert Faculty"].map((f,i) => <div key={i} className="sb-feat">✓ {f}</div>)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════
   TOPPERS
════════════════════════════════ */
function TopperCard({ t, ci, featured }) {
  const c = TC[ci % TC.length];
  return (
    <div className="topper-card" style={{ border:`1px solid ${featured ? `${c}55` : "rgba(167,139,250,0.18)"}`, boxShadow: featured ? `0 20px 50px rgba(0,0,0,.4)` : "none", transform: featured ? "scale(1.04)" : "scale(1)" }}>
      <div style={{ position:"absolute", top:0, left:"15%", right:"15%", height:3, background:`linear-gradient(90deg,transparent,${c},transparent)`, borderRadius:"0 0 4px 4px" }} />
      <div className="topper-avatar-wrap">
        <div className="topper-avatar" style={{ background:`linear-gradient(135deg,${c}35,${c}12)`, border:`2.5px solid ${c}55`, color:c }}>{t.init}</div>
        <div className="topper-ring" style={{ border:`1.5px dashed ${c}30` }} />
      </div>
      <span className="topper-badge" style={{ background:`${c}20`, border:`1px solid ${c}40`, color:c }}>{t.b}</span>
      <div className="topper-name">{t.name}</div>
      <div className="topper-sub" style={{ color:c }}>{t.sub}</div>
      <div className="topper-college">{t.college}</div>
    </div>
  );
}

function Toppers() {
  const [tab, setTab] = useState("NEET");
  const [idx, setIdx] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [ref, vis] = useReveal();
  const cc = useCardCount();

  const tabColor = { NEET:"#f87171", JEE:"#60a5fa", CET:"#34d399" };
  const list = TOPPERS[tab];
  const maxIdx = Math.max(0, list.length - cc);
  const changeTab = t => { setTab(t); setIdx(0); setShowAll(false); };

  useEffect(() => {
    if (showAll) return;
    const t = setInterval(() => setIdx(i => i >= maxIdx ? 0 : i + 1), 3200);
    return () => clearInterval(t);
  }, [tab, showAll, maxIdx]);

  const cardW = `calc(${100/cc}% - ${(16*(cc-1))/cc}px)`;

  return (
    <section id="toppers" className="section" ref={ref} style={{ background:"linear-gradient(180deg,#240d3d 0%,#1a0a2e 100%)", overflow:"hidden" }}>
      <div className="container">
        <div className={`toppers-header reveal${vis ? " visible" : ""}`}>
          <div>
            <div className="sec-label">Hall of Fame · 2025</div>
            <h2 className="sec-title">Our <em style={{ color:"#a78bfa" }}>Toppers</em></h2>
          </div>
          <div className="tab-row">
            {["NEET","JEE","CET"].map(t => (
              <button key={t} className="tab-btn" onClick={() => changeTab(t)}
                style={{ background: tab===t ? `linear-gradient(135deg,${tabColor[t]}cc,#7c3aed)` : "rgba(109,40,217,0.18)", color: tab===t ? "#fff" : "#a78bfa", boxShadow: tab===t ? `0 4px 14px ${tabColor[t]}40` : "none" }}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {!showAll && (
          <div className={`carousel-wrap reveal${vis ? " visible" : ""}`} style={{ transitionDelay:".1s" }}>
            <div className="carousel-track">
              {list.slice(idx, idx+cc).map((t,i) => (
                <div key={`${tab}-${idx+i}`} style={{ width:cardW, flexShrink:0 }}>
                  <TopperCard t={t} ci={idx+i} featured={cc===3 && i===1} />
                </div>
              ))}
            </div>

            <button className="arrow-btn arrow-left" onClick={() => setIdx(i => Math.max(0,i-1))} disabled={idx===0}
              style={{ border:`1.5px solid ${idx===0?"rgba(167,139,250,0.12)":"rgba(167,139,250,0.4)"}`, background:idx===0?"rgba(45,27,105,0.2)":"rgba(109,40,217,0.38)", color:idx===0?"rgba(196,181,253,0.3)":"#fff" }}>‹</button>
            <button className="arrow-btn arrow-right" onClick={() => setIdx(i => Math.min(maxIdx,i+1))} disabled={idx>=maxIdx}
              style={{ border:`1.5px solid ${idx>=maxIdx?"rgba(167,139,250,0.12)":"rgba(167,139,250,0.4)"}`, background:idx>=maxIdx?"rgba(45,27,105,0.2)":"rgba(109,40,217,0.38)", color:idx>=maxIdx?"rgba(196,181,253,0.3)":"#fff" }}>›</button>

            <div className="dots">
              {Array.from({length:maxIdx+1}).map((_,i) => (
                <button key={i} className="dot" onClick={() => setIdx(i)}
                  style={{ width:i===idx?20:7, background:i===idx?"linear-gradient(90deg,#7c3aed,#ec4899)":"rgba(167,139,250,0.25)" }} />
              ))}
            </div>
            <p className="carousel-info">{idx+1}–{Math.min(idx+cc,list.length)} of {list.length} toppers</p>
          </div>
        )}

        {showAll && (
          <div className="all-toppers-grid">
            {list.map((t,i) => <TopperCard key={`all-${i}`} t={t} ci={i} featured={false} />)}
          </div>
        )}

        <div style={{ textAlign:"center", marginTop:28 }}>
          <button className="show-more-btn" onClick={() => setShowAll(s => !s)}
            style={{ border: showAll ? "none" : "1.5px solid rgba(167,139,250,0.35)", background: showAll ? "linear-gradient(135deg,#7c3aed,#ec4899)" : "rgba(109,40,217,0.18)", boxShadow: showAll ? "0 8px 28px rgba(139,92,246,0.4)" : "none" }}>
            {showAll ? "← Show Less" : `🏆 View All ${list.length} Toppers`}
          </button>
          <p style={{ marginTop:10, fontSize:11, color:"rgba(196,181,253,0.65)" }}>+ Hundreds more achievers each year from Gen Alpha EduSouls</p>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════
   GATE  (with real QR code)
════════════════════════════════ */
function GATESection({ onReg }) {
  const [ref, vis] = useReveal();
  return (
    <section id="gate" className="section" ref={ref} style={{ background:"#1a0a2e" }}>
      <div className="container">
        <div className={`gate-box reveal${vis ? " visible" : ""}`}>
          {/* decorative grid */}
          <div style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(rgba(167,139,250,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(167,139,250,0.04) 1px,transparent 1px)", backgroundSize:"40px 40px", pointerEvents:"none" }} />
          {/* big watermark */}
          <div style={{ position:"absolute", right:170, top:"50%", transform:"translateY(-50%)", fontFamily:"'Syne',sans-serif", fontSize:140, fontWeight:900, color:"rgba(139,92,246,0.05)", lineHeight:1, userSelect:"none", pointerEvents:"none" }}>GATE</div>

          {/* Left content */}
          <div style={{ position:"relative", zIndex:1 }}>
            <div className="sec-label">Scholarship Entrance Test</div>
            <h2 className="sec-title" style={{ marginBottom:14 }}>
              Gen Alpha Test for<br /><em style={{ color:"#a78bfa" }}>Entrance (GATE)</em>
            </h2>
            <p style={{ fontSize:"clamp(13px,1.8vw,15px)", fontWeight:300, color:"rgba(196,181,253,0.65)", lineHeight:1.8, maxWidth:500, marginBottom:22 }}>
              Appear for our scholarship entrance exam and unlock merit-based scholarships up to 100%. No financial barrier to your success.
            </p>
            <div className="gate-info-row">
              {[{k:"Morning Session",v:"10:00 AM – 12:00 PM"},{k:"Afternoon Session",v:"2:00 PM – 4:00 PM"},{k:"Scholarship",v:"Up to 100%"}].map((d,i) => (
                <div key={i}>
                  <div className="gate-session-k">{d.k}</div>
                  <div className="gate-session-v">{d.v}</div>
                </div>
              ))}
            </div>
            <div className="gate-action-row">
              <button className="btn-primary" onClick={onReg} style={{ padding:"13px 28px", fontSize:14 }}>Register for GATE — Free →</button>
              <div className="gate-phone">
                <span className="gate-phone-icon">📞</span>
                <div>
                  <div className="gate-phone-k">Call Now</div>
                  <div className="gate-phone-v">9226089400</div>
                </div>
              </div>
            </div>
          </div>

          {/* QR code box — hidden on mobile via CSS */}
          <div className="gate-qr-box">
            <img
              src={GATE_QR}
              alt="GATE Registration QR Code"
              className="gate-qr-img"
              onError={e => { e.target.style.display="none"; }}
            />
            <div className="gate-qr-label">Scan to Register<br />for GATE 2026</div>
            <a href={GATE_URL} target="_blank" rel="noopener noreferrer" className="gate-qr-link">
              Register Online →
            </a>
          </div>
        </div>

        {/* Mobile QR — visible only on small screens */}
        <div style={{ marginTop:20, display:"flex", justifyContent:"center" }} className="mobile-qr">
          <a href={GATE_URL} target="_blank" rel="noopener noreferrer"
            style={{ display:"inline-flex", alignItems:"center", gap:10, background:"rgba(255,255,255,0.95)", borderRadius:14, padding:"12px 20px", color:"#2d1b69", fontWeight:700, fontSize:13, boxShadow:"0 8px 24px rgba(0,0,0,.2)" }}>
            <span style={{ fontSize:20 }}>📋</span>
            Tap Here to Register for GATE
          </a>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════
   FAQ
════════════════════════════════ */
function FAQ() {
  const [open, setOpen] = useState(null);
  const [ref, vis] = useReveal();
  return (
    <section id="faq" className="section" ref={ref} style={{ background:"linear-gradient(180deg,#1a0a2e 0%,#240d3d 100%)" }}>
      <div className="container" style={{ maxWidth:760 }}>
        <div className={`sec-head reveal${vis ? " visible" : ""}`}>
          <div className="sec-label">Common Questions</div>
          <h2 className="sec-title">Frequently Asked <em style={{ color:"#a78bfa" }}>Questions</em></h2>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:9 }} className={`reveal${vis ? " visible" : ""}`} style2={{ transitionDelay:".1s" }}>
          {FAQS.map((f,i) => (
            <div key={i} className="faq-item" onClick={() => setOpen(open===i ? null : i)}
              style={{ background: open===i ? "rgba(109,40,217,0.28)" : "rgba(45,27,105,0.35)", border:`1px solid ${open===i ? "rgba(167,139,250,0.32)" : "rgba(167,139,250,0.12)"}` }}>
              <div className="faq-q-row">
                <div className="faq-q" style={{ color: open===i ? "#fff" : "#c4b5fd" }}>{f.q}</div>
                <div className="faq-icon" style={{ background: open===i ? "linear-gradient(135deg,#7c3aed,#ec4899)" : "rgba(139,92,246,0.22)", transform: open===i ? "rotate(45deg)" : "none" }}>+</div>
              </div>
              {open===i && <div className="faq-a">{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════
   CONTACT
════════════════════════════════ */
function Contact() {
  const [ref, vis] = useReveal();
  return (
    <section id="contact" className="section" ref={ref} style={{ background:"#240d3d" }}>
      <div className="container">
        <div className={`sec-head reveal${vis ? " visible" : ""}`}>
          <div className="sec-label">Get in Touch</div>
          <h2 className="sec-title">Visit Us in <em style={{ color:"#a78bfa" }}>Parbhani</em></h2>
        </div>
        <div className={`contact-grid reveal${vis ? " visible" : ""}`} style={{ transitionDelay:".1s" }}>
          {[
            { icon:"📍", l:"Our Address",   v:"Near Narmadeshwar Mahadev Temple, Eknath Nagar, Behind New Power House, Jintur Road, Parbhani" },
            { icon:"📞", l:"Phone Numbers", v:"9226089400 · 9503680113\n8055569705 · 9226089415\n9226089417 · 9226089421" },
            { icon:"🏛️", l:"Powered By",    v:"Dnyansadhana Pratishthan\nParbhani · Est. 2002\nKiran & Sheetal Sontakke" },
          ].map((c,i) => (
            <div key={i} className="contact-card">
              <div className="contact-icon">{c.icon}</div>
              <div>
                <div className="contact-label">{c.l}</div>
                <div className="contact-val">{c.v}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════
   REGISTRATION MODAL
════════════════════════════════ */
function RegModal({ onClose }) {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name:"", mobile:"", email:"", dob:"", curClass:"", program:"", school:"", city:"", parentName:"", parentMobile:"", gateSession:"", message:"", scholarship:"" });
  const F = (k,v) => setForm(p => ({...p,[k]:v}));

  const iCls = "form-input";
  const sStyle = { background:"rgba(45,27,105,0.5)", border:"1px solid rgba(167,139,250,0.18)", borderRadius:10, color:"#fff" };

  return (
    <div className="modal-overlay" onClick={e => e.target===e.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="modal-head">
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <img src={logoImg} alt="" className="modal-logo" />
            <div>
              <div className="modal-title">Student Registration</div>
              <div className="modal-sub">Gen Alpha EduSouls · Parbhani 2026</div>
            </div>
          </div>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        {!done ? (
          <div className="modal-body">
            <div className="steps">
              {["Student Info","Program","Parent & GATE"].map((s,i) => (
                <div key={i} className="step-bar">
                  <div className="step-track" style={{ background: step>i ? "linear-gradient(90deg,#7c3aed,#ec4899)" : "rgba(167,139,250,0.14)" }} />
                  <div className="step-lbl" style={{ color: step>i ? "#a78bfa" : "rgba(196,181,253,0.45)" }}>{s}</div>
                </div>
              ))}
            </div>

            {step===1 && (
              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                <div className="form-grid-2">
                  <div className="form-group"><label className="form-label">Full Name *</label><input className="form-input" style={sStyle} placeholder="Student's full name" value={form.name} onChange={e=>F("name",e.target.value)}/></div>
                  <div className="form-group"><label className="form-label">Date of Birth</label><input type="date" className="form-input" style={sStyle} value={form.dob} onChange={e=>F("dob",e.target.value)}/></div>
                </div>
                <div className="form-grid-2">
                  <div className="form-group"><label className="form-label">Mobile *</label><input className="form-input" style={sStyle} placeholder="+91 XXXXX XXXXX" value={form.mobile} onChange={e=>F("mobile",e.target.value)}/></div>
                  <div className="form-group"><label className="form-label">Email</label><input className="form-input" style={sStyle} placeholder="student@email.com" value={form.email} onChange={e=>F("email",e.target.value)}/></div>
                </div>
                <div className="form-grid-2">
                  <div className="form-group"><label className="form-label">Current School</label><input className="form-input" style={sStyle} placeholder="School name" value={form.school} onChange={e=>F("school",e.target.value)}/></div>
                  <div className="form-group"><label className="form-label">City / Town</label><input className="form-input" style={sStyle} placeholder="Your city" value={form.city} onChange={e=>F("city",e.target.value)}/></div>
                </div>
              </div>
            )}

            {step===2 && (
              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                <div className="form-group"><label className="form-label">Current Class *</label>
                  <select className="form-select" style={sStyle} value={form.curClass} onChange={e=>F("curClass",e.target.value)}>
                    <option value="">Select class</option>
                    {["Class 6","Class 7","Class 8","Class 9","Class 10","Class 11 (Science)","Class 11 (Commerce)","Class 11 (Arts)","Class 12 (Science)","Class 12 (Commerce)","Class 12 (Arts)","Repeater / Dropper"].map(c=><option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group"><label className="form-label">Program *</label>
                  <select className="form-select" style={sStyle} value={form.program} onChange={e=>F("program",e.target.value)}>
                    <option value="">Select program</option>
                    {["NEET — Medical Entrance","JEE Mains & Advanced","CET — Maharashtra State","CA Foundation","Foundation — Class 6 to 10","11th–12th Board Preparation"].map(v=><option key={v}>{v}</option>)}
                  </select>
                </div>
                <div className="form-group"><label className="form-label">Scholarship Interest</label>
                  <select className="form-select" style={sStyle} value={form.scholarship} onChange={e=>F("scholarship",e.target.value)}>
                    <option value="">Interested in scholarship?</option>
                    <option>Yes — Appear for GATE (Scholarship Test)</option>
                    <option>No — Direct Admission</option>
                  </select>
                </div>
                <div className="form-group"><label className="form-label">Goals / Message</label>
                  <textarea className="form-textarea" style={sStyle} rows={3} placeholder="Tell us about your goals..." value={form.message} onChange={e=>F("message",e.target.value)}/>
                </div>
              </div>
            )}

            {step===3 && (
              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                <div className="form-grid-2">
                  <div className="form-group"><label className="form-label">Parent Name</label><input className="form-input" style={sStyle} placeholder="Father / Mother name" value={form.parentName} onChange={e=>F("parentName",e.target.value)}/></div>
                  <div className="form-group"><label className="form-label">Parent Mobile</label><input className="form-input" style={sStyle} placeholder="+91 XXXXX XXXXX" value={form.parentMobile} onChange={e=>F("parentMobile",e.target.value)}/></div>
                </div>
                <div className="form-group"><label className="form-label">GATE Exam Session</label>
                  <select className="form-select" style={sStyle} value={form.gateSession} onChange={e=>F("gateSession",e.target.value)}>
                    <option value="">Select session</option>
                    <option>Morning — 10:00 AM to 12:00 PM</option>
                    <option>Afternoon — 2:00 PM to 4:00 PM</option>
                    <option>Any Session</option>
                    <option>Not Appearing — Direct Admission</option>
                  </select>
                </div>
                <div className="modal-summary">
                  <div className="summary-title">Summary</div>
                  {[["Student",form.name||"—"],["Mobile",form.mobile||"—"],["Program",form.program||"—"],["Class",form.curClass||"—"],["GATE",form.gateSession||"—"]].map(([k,v]) => (
                    <div key={k} className="summary-row"><span className="summary-k">{k}</span><span className="summary-v">{v}</span></div>
                  ))}
                </div>
              </div>
            )}

            <div className="modal-footer-btns">
              {step > 1 ? <button className="btn-back" onClick={() => setStep(s => s-1)}>← Back</button> : <div />}
              {step < 3
                ? <button className="btn-next" onClick={() => setStep(s => s+1)}>Continue →</button>
                : <button className="btn-submit" onClick={() => setDone(true)}>Submit ✓</button>
              }
            </div>
          </div>
        ) : (
          <div className="success-box">
            <div className="success-icon">🎉</div>
            <h3 className="success-title">Registration Successful!</h3>
            <p className="success-p">Thank you <strong style={{color:"#fff"}}>{form.name||"Student"}</strong>! Our team will call <strong style={{color:"#fbbf24"}}>{form.mobile||"you"}</strong> within 24 hours.</p>
            <div className="success-contact">📞 9226089400 / 9503680113 / 8055569705<br />📍 Near Narmadeshwar Mahadev Temple, Jintur Road, Parbhani</div>
            <button className="btn-next" onClick={onClose}>Close</button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ════════════════════════════════
   FOOTER
════════════════════════════════ */
function Footer({ onReg }) {
  return (
    <footer style={{ background:"#0d0520", borderTop:"1px solid rgba(167,139,250,0.1)", padding:"52px 20px 28px" }}>
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:0 }}>
              <img src={logoImg} alt="" className="footer-logo" />
              <div>
                <div className="footer-brand-name">Gen Alpha EduSouls</div>
                <div className="footer-brand-sub">Parbhani, Maharashtra</div>
              </div>
            </div>
            <p className="footer-p">Powered by Dnyansadhana Pratishthan (Est. 2002). Your gateway to NEET · JEE · CET · CA Foundation and beyond.</p>
            <div className="footer-socials">
              {["📘","📸","▶️"].map((s,i) => <div key={i} className="social-btn">{s}</div>)}
            </div>
          </div>
          <div>
            <div className="footer-col-title">Programs</div>
            {["NEET (Medical)","JEE Mains & Adv.","CET (State)","CA Foundation","Foundation 6–10","11th–12th Board"].map(p => <div key={p} className="footer-link">{p}</div>)}
          </div>
          <div>
            <div className="footer-col-title">Quick Links</div>
            {[["#programs","Programs"],["#whyus","Why Gen Alpha"],["#toppers","Toppers"],["#gate","GATE Exam"],["#faq","FAQ"],["#contact","Contact"]].map(([h,l]) => <a key={l} href={h} className="footer-link">{l}</a>)}
          </div>
          <div className="footer-contact-col">
            <div className="footer-col-title">Contact Us</div>
            {[["📞","9226089400"],["📞","9503680113"],["📞","8055569705"],["📍","Jintur Road, Parbhani"]].map(([ic,v],k) => (
              <div key={k} className="footer-link" style={{ display:"flex", gap:6 }}><span>{ic}</span><span>{v}</span></div>
            ))}
            <button onClick={onReg} style={{ marginTop:8, padding:"9px 14px", borderRadius:10, border:"none", cursor:"pointer", background:"linear-gradient(135deg,#7c3aed,#ec4899)", color:"#fff", fontSize:11, fontWeight:700, width:"100%", letterSpacing:1 }}>Enroll Now →</button>
          </div>
        </div>
        <div className="footer-bar">
          <span className="footer-bar-txt">© 2026 Gen Alpha EduSouls · Dnyansadhana Pratishthan, Parbhani.</span>
          <span className="footer-bar-txt">NEET · JEE · CET · CA · Class 6–12</span>
        </div>
      </div>
    </footer>
  );
}

/* ════════════════════════════════
   APP
════════════════════════════════ */
export default function App() {
  const [modal, setModal] = useState(false);
  return (
    <>
      <Navbar onReg={() => setModal(true)} />
      <Hero   onReg={() => setModal(true)} />
      <Programs />
      <WhyUs />
      <Toppers />
      <GATESection onReg={() => setModal(true)} />
      <FAQ />
      <Contact />
      <Footer onReg={() => setModal(true)} />
      {modal && <RegModal onClose={() => setModal(false)} />}
    </>
  );
}
