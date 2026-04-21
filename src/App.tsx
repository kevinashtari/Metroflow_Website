import { useEffect, useRef, useState } from "react";

const ICON = "data:image/png;base64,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";

// ─── Logo Component ────────────────────────────────────────────────────────
// Pure SVG: icon + both text lines share the same coordinate system,
// so alignment is guaranteed regardless of letter-spacing.
function MetrofloLogo({ height = 48 }: { height?: number }) {
  // SVG viewBox is fixed; we scale via height prop
  const vw = 340;
  const vh = 80;
  return (
    <svg
      viewBox={`0 0 ${vw} ${vh}`}
      height={height}
      width={(height * vw) / vh}
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", overflow: "visible" }}
    >
      {/* ── Circle icon (centred at 38,40, r=30) ── */}
      <image href={ICON} x={2} y={4} width={72} height={72} />

      {/* ── METROFLO wordmark ── */}
      <text
        x={90}
        y={46}
        fontFamily="'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif"
        fontSize={34}
        fontWeight={800}
        letterSpacing={2}
        fill="white"
        dominantBaseline="auto"
      >
        METROFLO
      </text>

      {/* ── Tagline — x matches wordmark exactly ── */}
      <text
        x={90}
        y={66}
        fontFamily="'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif"
        fontSize={13}
        fontWeight={400}
        letterSpacing={2}
        fill="#8cb8d0"
        dominantBaseline="auto"
      >
        WORKFLOW AUTOMATION
      </text>
    </svg>
  );
}

// ─── CSS ──────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:    #07090e;
    --s1:    #0d1420;
    --s2:    #111b2a;
    --b1:    #1a2d42;
    --b2:    #233550;
    --c1:    #38bdf8;
    --c2:    #4ade80;
    --white: #ffffff;
    --body:  #b8cfe0;
    --sub:   #7aaabb;
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--white);
    font-family: 'Plus Jakarta Sans', sans-serif;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
  }

  /* grain sits BEHIND content — pointer-events off, z-index 0 */
  body::before {
    content: '';
    position: fixed; inset: 0; z-index: 0;
    pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
    opacity: 0.45;
  }

  /* everything sits above the grain */
  nav, main, section, footer, .page-section { position: relative; z-index: 1; }

  .grad {
    background: linear-gradient(130deg, var(--c1), var(--c2));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* ── NAV ──────────────────────────────────────── */
  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; justify-content: space-between; align-items: center;
    padding: 0 48px; height: 80px;
    background: rgba(7,9,14,0.88);
    backdrop-filter: blur(18px);
    border-bottom: 1px solid var(--b1);
  }

  .logo-btn { cursor: pointer; user-select: none; display: flex; align-items: center; }

  .nav-links { display: flex; gap: 28px; align-items: center; }

  .nav-link {
    color: var(--body); font-size: 14px; font-weight: 500;
    cursor: pointer; transition: color .18s; white-space: nowrap;
    background: none; border: none;
  }
  .nav-link:hover { color: var(--white); }

  /* ── BUTTONS ─────────────────────────────────── */
  .btn-p {
    padding: 10px 22px; border-radius: 7px;
    background: linear-gradient(130deg, var(--c1), var(--c2));
    border: none; color: #07090e; font-weight: 700;
    cursor: pointer; font-size: 14px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    transition: transform .18s, box-shadow .18s;
    position: relative; overflow: hidden; white-space: nowrap;
  }
  .btn-p::after {
    content:''; position:absolute; inset:0;
    background: white; opacity: 0; transition: opacity .18s;
    pointer-events: none;
  }
  .btn-p:hover::after { opacity: .12; }
  .btn-p:hover { transform: translateY(-1px); box-shadow: 0 8px 22px rgba(56,189,248,.25); }
  .btn-p.lg { padding: 14px 30px; font-size: 15px; }

  .btn-g {
    padding: 10px 22px; border-radius: 7px; background: transparent;
    border: 1px solid var(--b2); color: var(--body); font-weight: 500;
    cursor: pointer; font-size: 14px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    transition: border-color .18s, color .18s, transform .18s;
    white-space: nowrap;
  }
  .btn-g:hover { border-color: rgba(56,189,248,.5); color: var(--white); transform: translateY(-1px); }
  .btn-g.lg { padding: 14px 30px; font-size: 15px; }

  /* ── HERO ────────────────────────────────────── */
  #hero {
    min-height: 100vh;
    padding: 120px 48px 80px;
    display: flex; align-items: center;
    position: relative; overflow: hidden;
  }

  .hero-grid {
    position: absolute; inset: 0; z-index: 0;
    background-image:
      linear-gradient(rgba(56,189,248,.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(56,189,248,.05) 1px, transparent 1px);
    background-size: 62px 62px;
    mask-image: radial-gradient(ellipse 80% 65% at 50% 0%, black 20%, transparent 100%);
    pointer-events: none;
  }

  .glow-l {
    position:absolute; z-index:0; pointer-events:none;
    top:-80px; left:0; right:55%; height:680px;
    background: radial-gradient(ellipse, rgba(56,189,248,.07) 0%, transparent 65%);
  }
  .glow-r {
    position:absolute; z-index:0; pointer-events:none;
    top:-80px; right:0; left:44%; height:680px;
    background: radial-gradient(ellipse, rgba(74,222,128,.05) 0%, transparent 65%);
  }

  .hero-inner {
    position: relative; z-index: 1;
    display: flex; justify-content: space-between; align-items: center;
    gap: 56px; width: 100%; max-width: 1180px; margin: 0 auto; flex-wrap: wrap;
  }

  .hero-text { flex: 1 1 320px; max-width: 530px; }

  .badge {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 5px 14px 5px 8px; border-radius: 100px;
    background: rgba(56,189,248,.09); border: 1px solid rgba(56,189,248,.25);
    font-size: 12px; font-weight: 600; color: var(--c1);
    margin-bottom: 22px; letter-spacing: .04em;
  }
  .bdot { width:6px;height:6px;background:var(--c1);border-radius:50%;animation:pulse 2s infinite; }

  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1);}50%{opacity:.4;transform:scale(.8);} }

  h1 {
    font-size: clamp(40px,5vw,68px); font-weight: 800;
    line-height: 1.05; letter-spacing: -2px;
    color: var(--white); margin-bottom: 18px;
  }

  .hero-sub {
    color: var(--body); font-size: 17px; line-height: 1.72;
    max-width: 440px; margin-bottom: 34px;
  }

  .ctas { display: flex; gap: 12px; flex-wrap: wrap; }

  .proof { margin-top: 46px; display: flex; align-items: center; flex-wrap: wrap; }
  .pnum  { font-size: 22px; font-weight: 800; letter-spacing: -.5px; display: block; }
  .plbl  { font-size: 11px; color: var(--sub); letter-spacing: .06em; text-transform: uppercase; font-weight: 500; }
  .pdiv  { width:1px; height:28px; background:var(--b2); margin: 0 22px; }

  /* ── DASHBOARD ───────────────────────────────── */
  .dash {
    flex: 0 0 352px; width: 352px;
    background: var(--s1); border: 1px solid var(--b1);
    border-radius: 18px; padding: 20px;
    box-shadow: 0 40px 80px rgba(0,0,0,.55);
    position: relative; z-index: 1;
  }
  .dash::before {
    content:''; position:absolute; top:0; left:20%; right:20%; height:1px;
    background: linear-gradient(90deg,transparent,rgba(56,189,248,.6),rgba(74,222,128,.4),transparent);
    border-radius: 1px;
  }
  .dh { display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid var(--b1); }
  .dt  { font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--sub); }
  .dlive { display:flex;align-items:center;gap:5px;font-size:10px;color:#4ade80;font-weight:600; }
  .ldot  { width:6px;height:6px;background:#4ade80;border-radius:50%;animation:pulse 2s infinite; }
  .dgrid { display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px; }
  .dc    { background:var(--s2);border:1px solid var(--b1);border-radius:9px;padding:12px;transition:border-color .2s;cursor:default; }
  .dc:hover { border-color:rgba(56,189,248,.4); }
  .dlbl  { font-size:9px;color:var(--sub);text-transform:uppercase;letter-spacing:.1em;margin-bottom:5px;font-weight:600; }
  .dnum  { font-size:24px;font-weight:800;letter-spacing:-.5px;color:var(--white); }
  .ddelta { font-size:10px;margin-top:2px;font-weight:500; }
  .up   { color:#4ade80; }
  .alrt { color:#f87171; }
  .barlbl { display:flex;justify-content:space-between;font-size:10px;color:var(--sub);margin-bottom:4px;font-weight:500; }
  .bartrack { background:var(--b1);height:4px;border-radius:99px;margin-bottom:9px;overflow:hidden; }
  .barfill  { height:100%;border-radius:99px;background:linear-gradient(90deg,#38bdf8,#4ade80);transition:width 1.2s cubic-bezier(.4,0,.2,1); }

  /* ── DIVIDER / SECTION ───────────────────────── */
  .page-section { border-top: 1px solid var(--b1); }
  .sec { padding: 92px 48px; max-width: 1180px; margin: 0 auto; }

  .eye  { font-size:11px;text-transform:uppercase;letter-spacing:.18em;font-weight:700;margin-bottom:10px; }
  h2    { font-size:clamp(28px,3.2vw,44px);font-weight:800;letter-spacing:-1.5px;line-height:1.1;color:var(--white); }
  .ssub { color:var(--body);font-size:16px;line-height:1.72;margin-top:10px;max-width:450px; }

  /* ── FEATURES ────────────────────────────────── */
  .fhdr { display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:46px;gap:36px;flex-wrap:wrap; }
  .fgrid { display:grid;grid-template-columns:repeat(3,1fr);gap:18px; }

  /* ── Flip cards ── */
  .flip-card {
    height: 268px;
    cursor: default;
  }

  /* Default (touch / no-hover): static, just show front */
  .flip-inner {
    width: 100%; height: 100%;
    position: relative;
  }

  .flip-front {
    position: absolute; inset: 0;
    border-radius: 14px; padding: 26px;
    border: 1px solid var(--b1);
    background: var(--s1);
    display: flex; flex-direction: column; justify-content: flex-end;
    overflow: hidden;
  }
  .flip-front::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg,transparent,rgba(56,189,248,.6),rgba(74,222,128,.4),transparent);
    opacity: 0; transition: opacity .3s;
  }

  .flip-back {
    position: absolute; inset: 0;
    border-radius: 14px; padding: 26px;
    border: 1px solid rgba(56,189,248,.32);
    background: var(--s2);
    display: flex; flex-direction: column; justify-content: center; gap: 13px;
    opacity: 0;
    pointer-events: none;
  }

  /* Hover-capable devices: enable full 3D flip */
  @media (hover: hover) {
    .flip-card { perspective: 1100px; }

    .flip-inner {
      transform-style: preserve-3d;
      transition: transform 0.62s cubic-bezier(.4,.15,.2,1);
    }
    .flip-card:hover .flip-inner { transform: rotateY(180deg); }

    .flip-front, .flip-back {
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
    }

    .flip-back {
      transform: rotateY(180deg);
      opacity: 1;
      pointer-events: auto;
    }

    .flip-card:hover .flip-front::before { opacity: 1; }
  }

  .ficon  { font-size: 30px; margin-bottom: 10px; display: block; }
  .ftitle { font-size: 17px; font-weight: 700; letter-spacing: -.3px; margin-bottom: 4px; color: var(--white); }
  .fdesc  { color: var(--body); font-size: 14px; line-height: 1.55; }

  .beye   { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .12em; margin-bottom: 2px; }
  .bitem  { display: flex; align-items: center; gap: 9px; font-size: 14px; color: var(--body); }
  .bitem::before { content: '→'; font-size: 11px; color: var(--c1); flex-shrink: 0; }

  /* ── STEPS ───────────────────────────────────── */
  .steps {
    display: grid; grid-template-columns: repeat(4,1fr);
    gap: 2px; margin-top: 46px;
    background: var(--b1); border-radius: 16px; overflow: hidden;
  }
  .step { background: var(--s1); padding: 28px 22px; transition: background .2s; }
  .step:hover { background: var(--s2); }
  .snum   { font-size: 44px; font-weight: 800; line-height: 1; margin-bottom: 14px; color: var(--b2); transition: color .2s; }
  .step:hover .snum { color: rgba(56,189,248,.18); }
  .stitle { font-size: 15px; font-weight: 700; margin-bottom: 6px; color: var(--white); }
  .sdesc  { font-size: 13px; color: var(--body); line-height: 1.55; }

  /* ── PRICING ─────────────────────────────────── */
  .phdr { text-align:center; margin-bottom:50px; }
  .phdr .ssub { margin:10px auto 0; }
  .pgrid { display:grid;grid-template-columns:repeat(3,1fr);gap:18px;align-items:start; }

  .pcard {
    background: var(--s1); border: 1px solid var(--b1);
    border-radius: 18px; padding: 30px 24px;
    transition: transform .28s, box-shadow .28s, border-color .28s;
    position: relative;
  }
  .pcard:hover { transform:translateY(-5px);box-shadow:0 20px 60px rgba(0,0,0,.4);border-color:rgba(56,189,248,.3); }
  .pcard.pop {
    background: var(--s2);
    border-color: transparent;
    box-shadow: 0 0 0 1.5px rgba(56,189,248,.5), 0 0 0 3px rgba(74,222,128,.15);
  }
  .pbadge {
    position:absolute; top:-12px; left:50%; transform:translateX(-50%);
    background: linear-gradient(130deg,#38bdf8,#4ade80);
    color: #07090e; font-size:10px; font-weight:700; letter-spacing:.1em;
    text-transform:uppercase; padding:4px 14px; border-radius:99px; white-space:nowrap;
  }
  .pname  { font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:var(--sub);margin-bottom:12px; }
  .pprice { font-size:40px;font-weight:800;letter-spacing:-2px;line-height:1;margin-bottom:3px;color:var(--white); }
  .pprice sup { font-size:20px;vertical-align:top;margin-top:8px;display:inline-block; }
  .pprice .per { font-size:14px;font-weight:400;color:var(--sub);letter-spacing:0; }
  .ptag   { font-size:13px;color:var(--body);margin-bottom:20px;padding-bottom:20px;border-bottom:1px solid var(--b1); }
  .pfeats { list-style:none;display:flex;flex-direction:column;gap:10px;margin-bottom:24px; }
  .pfeat  { display:flex;align-items:center;gap:9px;font-size:14px;color:var(--body); }
  .pfeat::before {
    content:'✓'; width:17px; height:17px;
    background:rgba(56,189,248,.12); color:var(--c1);
    border-radius:50%; font-size:9px; font-weight:700;
    display:flex; align-items:center; justify-content:center; flex-shrink:0;
  }

  /* ── CTA ─────────────────────────────────────── */
  .cta-section { border-top:1px solid var(--b1); text-align:center; position:relative; overflow:hidden; }
  .cta-glow {
    position:absolute; top:50%; left:50%; transform:translate(-50%,-50%);
    width:700px; height:380px; pointer-events:none;
    background: radial-gradient(ellipse, rgba(56,189,248,.06) 0%, rgba(74,222,128,.04) 40%, transparent 70%);
  }
  .cta-inner { position:relative; z-index:1; }
  .cta-section h2   { font-size:clamp(32px,4.2vw,54px); }
  .cta-section .ssub { margin:12px auto 32px; }

  /* ── FOOTER ──────────────────────────────────── */
  footer {
    border-top:1px solid var(--b1);
    padding: 28px 48px;
    display:flex; justify-content:space-between; align-items:center;
    flex-wrap:wrap; gap:14px;
    position: relative; z-index: 1;
  }
  .fcopy { font-size:13px; color:var(--sub); }
  .flink { font-size:13px; color:var(--sub); cursor:pointer; transition:color .18s; text-decoration:none; }
  .flink:hover { color:var(--white); }

  /* ── SCROLL REVEAL ───────────────────────────── */
  .reveal { opacity:0; transform:translateY(20px); transition:opacity .65s ease, transform .65s ease; }
  .reveal.vis { opacity:1; transform:translateY(0); }

  /* ── RESPONSIVE ──────────────────────────────── */
  @media (max-width: 920px) {
    nav { padding: 0 20px; height: 68px; }
    .nav-link { display: none; }

    #hero { padding: 108px 20px 60px; }
    .hero-inner { flex-direction: column; gap: 40px; }
    .hero-text { max-width: 100%; }
    h1 { letter-spacing: -1px; }
    .hero-sub { font-size: 16px; max-width: 100%; }
    .dash { width: 100%; flex: 1 1 auto; max-width: 420px; align-self: center; }

    .sec { padding: 60px 20px; }
    h2   { letter-spacing: -1px; }

    .fhdr { flex-direction: column; align-items: flex-start; margin-bottom: 32px; }
    .fgrid { grid-template-columns: 1fr; }
    .flip-card { height: 220px; }

    .steps { grid-template-columns: 1fr 1fr; }

    .pgrid { grid-template-columns: 1fr; max-width: 380px; margin: 0 auto; }

    footer { padding: 22px 20px; flex-direction: column; align-items: center; text-align: center; gap: 10px; }
  }

  @media (max-width: 480px) {
    nav { height: 62px; }
    h1 { font-size: 36px; letter-spacing: -.5px; }
    .ctas { flex-direction: column; }
    .btn-p.lg, .btn-g.lg { width:100%; text-align:center; }
    .steps { grid-template-columns: 1fr; }
    .proof { gap: 14px; flex-wrap: wrap; }
    .pdiv  { display: none; }
  }
`;

// ─── Data ─────────────────────────────────────────────────────────────────
const features = [
  { icon:"⚡", title:"Work Orders",    desc:"Create, assign, and track jobs in a single streamlined flow.",
    back:["One-click job creation","SLA tracking & priority queues","Mobile field updates","Photo attachments"] },
  { icon:"🏗️", title:"Asset Tracking", desc:"Know exactly what's running, aging, or overdue for service.",
    back:["Full lifecycle history","Health & condition scoring","QR code scanning","PM schedule alerts"] },
  { icon:"🤖", title:"Automation",     desc:"Set triggers once — let Metroflo handle the rest automatically.",
    back:["Recurring PM auto-scheduling","Alert-to-work-order triggers","Parts reorder automation","Team notifications"] },
];

const steps = [
  { num:"01", title:"Connect Assets",  desc:"Import your asset list or scan QR codes on-site in minutes." },
  { num:"02", title:"Configure Teams", desc:"Add techs, define roles, and set coverage zones." },
  { num:"03", title:"Build Workflows", desc:"Set PM schedules, approval chains, and automation rules." },
  { num:"04", title:"Go Live",         desc:"Launch in days, not months. Free data migration included." },
];

const plans = [
  { name:"Starter", price:"29", tag:"Everything to get started",
    feats:["Up to 5 users","250 work orders/mo","Asset registry","Email support"], cta:"Get Started", pop:false },
  { name:"Pro",     price:"79", tag:"For growing operations",
    feats:["Unlimited users","Unlimited work orders","Automation rules","Priority support","API access"], cta:"Start Free Trial", pop:true },
  { name:"Enterprise", price:null, tag:"Custom for large teams",
    feats:["Everything in Pro","SSO & SAML","Dedicated CSM","SLA guarantees","Custom integrations"], cta:"Contact Sales", pop:false },
];

const EMAIL = "hello@metroflo.com";

// ─── App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [bars, setBars] = useState(false);
  const dashRef = useRef<HTMLDivElement>(null);

  const go     = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });
  const mailto = () => { window.location.href = `mailto:${EMAIL}`; };

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("vis")),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

    const bObs = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) setBars(true); },
      { threshold: 0.35 }
    );
    if (dashRef.current) bObs.observe(dashRef.current);
    return () => { obs.disconnect(); bObs.disconnect(); };
  }, []);

  return (
    <>
      <style>{css}</style>

      {/* ── NAV ── */}
      <nav>
        <div className="logo-btn" onClick={() => go("hero")}>
          <MetrofloLogo height={48} />
        </div>
        <div className="nav-links">
          <span className="nav-link" onClick={() => go("features")}>Features</span>
          <span className="nav-link" onClick={() => go("how")}>How it works</span>
          <span className="nav-link" onClick={() => go("pricing")}>Pricing</span>
          <button className="btn-p" onClick={mailto}>Book Demo</button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="hero">
        <div className="hero-grid" />
        <div className="glow-l" /><div className="glow-r" />
        <div className="hero-inner">
          <div className="hero-text">
            <div className="badge"><span className="bdot" />Now with AI-powered scheduling</div>
            <h1>Maintenance.<br /><span className="grad">Reimagined.</span></h1>
            <p className="hero-sub">
              Run maintenance operations faster and smarter — without spreadsheets, chaos, or missed PMs.
            </p>
            <div className="ctas">
              <button className="btn-p lg" onClick={mailto}>Book a Demo</button>
              <button className="btn-g lg" onClick={() => go("features")}>See Features</button>
            </div>
            <div className="proof">
              {[["2,400+","Teams"],["99.9%","Uptime SLA"],["4.9★","Rating"]].map(([n,l],i) => (
                <div key={i} style={{display:"flex",alignItems:"center"}}>
                  {i > 0 && <div className="pdiv" />}
                  <div>
                    <span className="pnum grad">{n}</span>
                    <span className="plbl">{l}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dashboard mock */}
          <div className="dash" ref={dashRef}>
            <div className="dh">
              <span className="dt">Operations Overview</span>
              <span className="dlive"><span className="ldot" />Live</span>
            </div>
            <div className="dgrid">
              {[
                {l:"Work Orders", n:24,  d:"↑ 3 this week",  c:"up"},
                {l:"Assets",      n:132, d:"98% healthy",    c:"up"},
                {l:"Automations", n:8,   d:"Running fine",   c:"up"},
                {l:"Open Alerts", n:3,   d:"↑ 1 critical",  c:"alrt"},
              ].map((c,i) => (
                <div className="dc" key={i}>
                  <p className="dlbl">{c.l}</p>
                  <p className="dnum">{c.n}</p>
                  <p className={`ddelta ${c.c}`}>{c.d}</p>
                </div>
              ))}
            </div>
            {[{l:"HVAC Systems",v:78},{l:"Electrical",v:53}].map((b,i) => (
              <div key={i}>
                <div className="barlbl"><span>{b.l}</span><span>{b.v}%</span></div>
                <div className="bartrack">
                  <div className="barfill" style={{width: bars ? `${b.v}%` : "0%"}} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <div className="page-section">
        <div className="sec" id="features">
          <div className="fhdr reveal">
            <div>
              <p className="eye grad">What Metroflo Does</p>
              <h2>Everything your team<br />needs to ship</h2>
            </div>
            <p className="ssub">
              From first work order to full automation — one platform, zero chaos.
              <br /><br />
              <span style={{color:"rgba(56,189,248,.55)",fontSize:"13px"}}>↖ Hover cards to explore</span>
            </p>
          </div>
          <div className="fgrid">
            {features.map((f,i) => (
              <div className="flip-card reveal" key={i} style={{transitionDelay:`${i*.1}s`}}>
                <div className="flip-inner">
                  <div className="flip-front">
                    <span className="ficon">{f.icon}</span>
                    <p className="ftitle">{f.title}</p>
                    <p className="fdesc">{f.desc}</p>
                  </div>
                  <div className="flip-back">
                    <p className="beye grad">What's included</p>
                    {f.back.map((item,j) => <div className="bitem" key={j}>{item}</div>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <div className="page-section">
        <div className="sec" id="how">
          <div className="reveal">
            <p className="eye grad">How It Works</p>
            <h2>Up and running in days,<br />not months</h2>
          </div>
          <div className="steps reveal">
            {steps.map((s,i) => (
              <div className="step" key={i}>
                <p className="snum">{s.num}</p>
                <p className="stitle">{s.title}</p>
                <p className="sdesc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── PRICING ── */}
      <div className="page-section">
        <div className="sec" id="pricing">
          <div className="phdr reveal">
            <p className="eye grad">Pricing</p>
            <h2>Simple, transparent pricing</h2>
            <p className="ssub">No per-seat gotchas. No hidden fees. Cancel any time.</p>
          </div>
          <div className="pgrid">
            {plans.map((p,i) => (
              <div className={`pcard reveal ${p.pop?"pop":""}`} key={i} style={{transitionDelay:`${i*.1}s`}}>
                {p.pop && <span className="pbadge">Most Popular</span>}
                <p className="pname">{p.name}</p>
                <p className="pprice">
                  {p.price ? <><sup>$</sup>{p.price}<span className="per">/mo</span></> : "Custom"}
                </p>
                <p className="ptag">{p.tag}</p>
                <ul className="pfeats">
                  {p.feats.map((f,j) => <li className="pfeat" key={j}>{f}</li>)}
                </ul>
                <button className={p.pop?"btn-p":"btn-g"} style={{width:"100%"}} onClick={mailto}>
                  {p.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA ── */}
      <div className="cta-section page-section">
        <div className="sec cta-inner">
          <div className="cta-glow" />
          <div className="reveal">
            <p className="eye grad">Get Started</p>
            <h2>Run maintenance<br />without the chaos.</h2>
            <p className="ssub">
              Join 2,400+ teams that switched to Metroflo. Setup takes one afternoon.
            </p>
            <div className="ctas" style={{justifyContent:"center"}}>
              <button className="btn-p lg" onClick={mailto}>Book a Demo</button>
              <button className="btn-g lg" onClick={mailto}>Contact Sales</button>
            </div>
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer>
        <MetrofloLogo height={34} />
        <p className="fcopy">© 2025 Metroflo, Inc. All rights reserved.</p>
        <div style={{display:"flex",gap:"20px"}}>
          <a className="flink" href={`mailto:${EMAIL}`}>Contact</a>
          <span className="flink">Privacy</span>
          <span className="flink">Terms</span>
        </div>
      </footer>
    </>
  );
}
