import { useState, useEffect, useRef } from "react";

const GOLD = "#f7c640";

/* ====== EDIT YOUR INFO HERE ====== */
const chips = ["C", "C++", "Python", "Django", "PHP", "JavaScript", "React", "Tailwind"];
const skills = {
  Programming: [ "C++", "Python", "PHP", "JavaScript"],
  Frontend: ["HTML", "CSS", "Tailwind", "React"],
  Backend: ["Django(basic)", "PHP", "Python","laravel"],
};
const projects = [
  { title: "shop&tuff", text: "Online store.", img: "/page.png", href: "https://web-liard-psi-28.vercel.app/" },
  { title: "nexora", text: "Computer Store.", img: "/2.png", href: "https://page-nexoral.onrender.com" },
];
const contacts = [
  ["nounchanmony1@gmail.com", "mail", "mailto:nounchanmony1@gmail.com", true],
  ["GitHub", "git", "https://github.com/chanmony21wu-png"],
  ["Facebook", "fb", "https://www.facebook.com/"],       // put your link
  ["Instagram", "insta", "https://www.instagram.com/"],  // put your link
  ["TikTok", "tik", "https://www.tiktok.com/@steav1chiko"],
  ["Telegram", "tele", "https://t.me/doobiestillrizz"],
];
/* ================================= */

const ico = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
const icons = {
  mail: <svg {...ico}><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m3 7 9 6 9-6" /></svg>,
  git: <svg {...ico}><path d="M9 19c-4 1.5-4-2-6-2m12 4v-3.5a3 3 0 0 0-.8-2.3c2.700-.3 5.500-1.300 5.500-6a4.700 4.700 0 0 0-1.300-3.200 4.400 4.400 0 0 0-.1-3.200s-1-.3-3.300 1.300a11.400 11.400 0 0 0-6 0C6.700 2.500 5.700 2.800 5.700 2.800a4.400 4.400 0 0 0-.1 3.200A4.700 4.700 0 0 0 4.300 9.200c0 4.700 2.800 5.700 5.500 6a3 3 0 0 0-.8 2.300V21" /></svg>,
  fb: <svg {...ico}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>,
  insta: <svg {...ico}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>,
  tik: <svg {...ico}><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg>,
  tele: <svg {...ico}><path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4 20-7z" /></svg>,
  arrow: <svg {...ico} width="18" height="18"><path d="M7 17 17 7M8 7h9v9" /></svg>,
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;700;800&display=swap');
html { scroll-behavior:smooth; }
.pf { font-family:'Outfit',system-ui,sans-serif; background:#04060f; color:#e8edff; min-height:100vh; position:relative; isolation:isolate; }
.pf::after { content:""; position:fixed; inset:-20%; z-index:-1; pointer-events:none;
  background: radial-gradient(40% 40% at 15% 20%, rgba(59,130,246,.28), transparent 70%),
    radial-gradient(35% 35% at 85% 25%, rgba(139,92,246,.24), transparent 70%),
    radial-gradient(40% 40% at 60% 85%, rgba(20,210,200,.16), transparent 70%);
  animation: aur 22s ease-in-out infinite alternate; }
@keyframes aur { to { transform: translate(3%,-3%) scale(1.1); } }
.glass { background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.09); backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px); }
.card { position:relative; overflow:hidden; border-radius:1.5rem; transition:transform .3s, border-color .3s; }
.card::before { content:""; position:absolute; inset:0; pointer-events:none; opacity:0; transition:opacity .3s;
  background: radial-gradient(380px circle at var(--mx,50%) var(--my,50%), rgba(96,165,250,.16), transparent 60%); }
.card:hover { transform:translateY(-6px); border-color:rgba(96,165,250,.45); }
.card:hover::before { opacity:1; }
.grad { background:linear-gradient(90deg,#60a5fa,#a78bfa 50%,#2dd4bf); -webkit-background-clip:text; background-clip:text; color:transparent; }
.float { animation: fl 6s ease-in-out infinite; }
@keyframes fl { 50% { transform: translateY(-14px); } }
.reveal { opacity:0; transform:translateY(40px); transition:opacity .7s ease, transform .7s ease; }
.reveal.show { opacity:1; transform:none; }
.bar { position:fixed; top:0; left:0; height:3px; width:100%; background:linear-gradient(90deg,${GOLD},#60a5fa); transform-origin:left; transform:scaleX(var(--p,0)); z-index:60; }
.btn { transition:transform .2s, box-shadow .2s; } .btn:hover { transform:translateY(-3px); box-shadow:0 10px 30px -10px rgba(96,165,250,.6); }
.pf a:focus-visible, .pf button:focus-visible { outline:2px solid ${GOLD}; outline-offset:3px; }
@media (prefers-reduced-motion: reduce) { .pf::after,.float { animation:none; } .reveal { opacity:1; transform:none; transition:none; } html { scroll-behavior:auto; } }
`;

function Background3D() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, ctx = c.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = 100, R = 420, F = 700, LINK = 190;
    let w = 0, h = 0, sc = 1, mx = 0, my = 0, t = 0, raf;
    const pts = Array.from({ length: N }, () => {
      const u = Math.random() * 2 - 1, a = Math.random() * 6.283, r = R * Math.cbrt(Math.random()), s = Math.sqrt(1 - u * u);
      return { x: r * s * Math.cos(a), y: r * u, z: r * s * Math.sin(a) };
    });
    const resize = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight; sc = (Math.min(w, 1200) / 1000) * 1.4;
      c.width = w * d; c.height = h * d; c.style.width = w + "px"; c.style.height = h + "px";
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    const onMove = (e) => { mx = e.clientX / w - 0.5; my = e.clientY / h - 0.5; };
    const draw = () => {
      if (!reduce) t += 0.0025;
      const ay = t + mx * 0.8, ax = my * 0.6 + scrollY * 0.0004;
      const cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
      ctx.clearRect(0, 0, w, h);
      const p = pts.map((q) => {
        const x = q.x * cy - q.z * sy; let z = q.x * sy + q.z * cy;
        const y = q.y * cx - z * sx; z = q.y * sx + z * cx;
        const k = F / (F + z + R);
        return { X: x, Y: y, Z: z, sx: w / 2 + x * k * sc, sy: h / 2 + y * k * sc, k };
      });
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const d = Math.hypot(p[i].X - p[j].X, p[i].Y - p[j].Y, p[i].Z - p[j].Z);
        if (d < LINK) {
          ctx.strokeStyle = `rgba(110,170,255,${(1 - d / LINK) * 0.35 * ((p[i].k + p[j].k) / 2)})`;
          ctx.beginPath(); ctx.moveTo(p[i].sx, p[i].sy); ctx.lineTo(p[j].sx, p[j].sy); ctx.stroke();
        }
      }
      p.forEach((q, i) => {
        ctx.fillStyle = i % 9 === 0 ? "rgba(247,198,64,.9)" : i % 2 ? "rgba(80,200,230,.85)" : "rgba(120,160,255,.85)";
        ctx.beginPath(); ctx.arc(q.sx, q.sy, 1 + q.k * 2.4, 0, 6.283); ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    resize(); draw();
    addEventListener("resize", resize); addEventListener("mousemove", onMove);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("mousemove", onMove); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: -1, pointerEvents: "none" }} />;
}

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${show ? "show" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function Card({ children, className = "" }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", e.clientX - r.left + "px");
    e.currentTarget.style.setProperty("--my", e.clientY - r.top + "px");
  };
  return <div onMouseMove={move} className={`card glass ${className}`}>{children}</div>;
}

const Title = ({ small, children }) => (
  <Reveal>
    <p className="text-sm font-bold uppercase tracking-[.25em]" style={{ color: GOLD }}>{small}</p>
    <h2 className="mt-2 text-4xl font-extrabold md:text-5xl">{children}</h2>
  </Reveal>
);

export default function App() {
  useEffect(() => {
    const root = document.documentElement;
    const onScroll = () => {
      const max = root.scrollHeight - innerHeight;
      root.style.setProperty("--p", max > 0 ? scrollY / max : 0);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pf">
      <Background3D />
      <style>{css}</style>
      <div className="bar" />

      <nav className="glass fixed left-1/2 top-4 z-50 flex -translate-x-1/2 gap-1 rounded-full p-1.5 text-sm font-medium">
        {["about", "skills", "projects", "contact"].map((s) => (
          <a key={s} href={`#${s}`} className="rounded-full px-4 py-2 capitalize text-[#aab6dc] transition hover:bg-white/10 hover:text-white">{s}</a>
        ))}
      </nav>

      <main className="mx-auto max-w-6xl px-6">
        {/* Hero */}
        <section id="about" className="grid min-h-screen items-center gap-12 pb-16 pt-28 md:grid-cols-[1.1fr_.9fr]">
          <Reveal>
            <span className="glass inline-block rounded-full px-4 py-1.5 text-sm text-[#aab6dc]">Computer scientist</span>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] md:text-7xl">
              Hi, I'm <span className="grad">Noun chanMony.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#9aa7cc]">
              I'm a senior student at the Western University, majoring in Computer Science. I have a passion for programming and web development.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn rounded-full px-7 py-3.5 font-bold text-[#0b1020]" style={{ background: GOLD }}>View projects</a>
              <a href="#contact" className="btn glass rounded-full px-7 py-3.5 font-bold">Contact me</a>
            </div>
            <ul className="mt-10 flex flex-wrap gap-2">
              {chips.map((c) => <li key={c} className="glass rounded-full px-3.5 py-1.5 text-sm text-[#c5cff0]">{c}</li>)}
            </ul>
          </Reveal>

          <Reveal delay={150} className="flex justify-center">
            <div className="float relative">
              <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-blue-500/40 via-violet-500/30 to-teal-400/30 blur-3xl" />
              <div className="glass relative overflow-hidden rounded-[2.5rem] p-2">
                <img src="/me.png" alt="Portrait of Kheng Liheng" className="h-[440px] w-auto rounded-[2rem] object-cover" />
              </div>
            </div>
          </Reveal>
        </section>

        {/* Skills */}
        <section id="skills" className="py-20">
          <Title small="What I use">Skills</Title>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {Object.entries(skills).map(([g, items], i) => (
              <Reveal key={g} delay={i * 120} className="h-full">
                <Card className="h-full p-7">
                  <h3 className="text-xl font-bold">{g}</h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {items.map((s) => <span key={s} className="rounded-full bg-white/5 px-3.5 py-1.5 text-sm text-[#c5cff0]">{s}</span>)}
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-20">
          <Title small="My work">Projects</Title>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 120} className="h-full">
                <Card className="h-full">
                  <img src={p.img} alt={`${p.title} preview`} className="h-64 w-full object-cover" />
                  <div className="p-7">
                    <h3 className="text-2xl font-bold">{p.title}</h3>
                    <p className="mt-2 text-[#9aa7cc]">{p.text}</p>
                    {p.href && (
                      <a href={p.href} target="_blank" rel="noreferrer" className="btn mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold text-[#0b1020]" style={{ background: GOLD }}>
                        Visit site {icons.arrow}
                      </a>
                    )}
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20">
          <Reveal>
            <div className="glass rounded-[2rem] p-8 md:p-12">
              <p className="text-sm font-bold uppercase tracking-[.25em]" style={{ color: GOLD }}>Get in touch</p>
              <h2 className="mt-2 text-4xl font-extrabold md:text-5xl">Let's <span className="grad">work together.</span></h2>
              <div className="mt-8 flex flex-wrap gap-3">
                {contacts.map(([label, icon, href, primary]) => (
                  <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                    className={`btn flex items-center gap-2.5 rounded-full px-6 py-3.5 font-bold ${primary ? "text-[#0b1020]" : "glass"}`}
                    style={primary ? { background: GOLD } : undefined}>
                    <span style={primary ? undefined : { color: GOLD }}>{icons[icon]}</span>{label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <footer className="pb-10 text-center text-sm text-[#6f7da8]">© {new Date().getFullYear()} Noun chanMony</footer>
      </main>
    </div>
  );
}