/*
 * DESIGN PHILOSOPHY: "Midnight Depth" — Dark Luxury Wellness Report
 * Deep navy darkness with luminous gold accents.
 * Typography: Cormorant Garamond (display) + Raleway (UI) + Roboto Mono (data)
 * Color: Deep navy (#0D1B2A), Gold (#C9A84C), Pearl (#F5F0E8), Teal (#4A7FA5)
 */

import { useEffect, useRef, useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, Cell, PieChart, Pie
} from "recharts";

// ─── Data ────────────────────────────────────────────────────────────────────

const marketGrowthData = [
  { year: "2020", breathwork: 0.8, wellness: 4.5 },
  { year: "2021", breathwork: 1.0, wellness: 5.0 },
  { year: "2022", breathwork: 1.2, wellness: 5.6 },
  { year: "2023", breathwork: 1.4, wellness: 6.0 },
  { year: "2024", breathwork: 1.8, wellness: 6.8 },
  { year: "2025", breathwork: 2.2, wellness: 7.3 },
  { year: "2026E", breathwork: 2.7, wellness: 7.9 },
  { year: "2027E", breathwork: 3.2, wellness: 8.5 },
  { year: "2028E", breathwork: 3.8, wellness: 9.1 },
];

const competitorData = [
  { name: "Oddychaj.me (PL App)", reach: 72, price: 49, online: true },
  { name: "A. Korzeniewska (Londyn)", reach: 35, price: 85, online: false },
  { name: "M. Glowacka (Londyn)", reach: 30, price: 90, online: false },
  { name: "9D Global Platform", reach: 95, price: 97, online: true },
  { name: "Ewa - Oddech Przebaczenia", reach: 20, price: 75, online: true },
];

const channelPotentialData = [
  { channel: "Instagram Reels", potential: 88, effort: 55, priority: "Wysoki" },
  { channel: "TikTok", potential: 82, effort: 60, priority: "Wysoki" },
  { channel: "Google SEO", potential: 75, effort: 80, priority: "Średni" },
  { channel: "Email Marketing", potential: 90, effort: 40, priority: "Wysoki" },
  { channel: "YouTube", potential: 70, effort: 85, priority: "Średni" },
  { channel: "Partnerstwa Lokalne", potential: 65, effort: 50, priority: "Wysoki" },
  { channel: "Facebook Ads", potential: 60, effort: 70, priority: "Niski" },
];

const radarData = [
  { subject: "Autentyczność", A: 95, fullMark: 100 },
  { subject: "Certyfikacja", A: 85, fullMark: 100 },
  { subject: "Nisza PL/UK", A: 90, fullMark: 100 },
  { subject: "Obecność Online", A: 30, fullMark: 100 },
  { subject: "Treści Edukacyjne", A: 25, fullMark: 100 },
  { subject: "Sieć Kontaktów", A: 45, fullMark: 100 },
];

const audienceData = [
  { name: "Polacy w UK", value: 35, color: "#C9A84C" },
  { name: "Polacy w Polsce", value: 40, color: "#4A7FA5" },
  { name: "Angielskojęzyczni", value: 15, color: "#7C9A7E" },
  { name: "Inne", value: 10, color: "#8B7355" },
];

const timelineSteps = [
  {
    month: "Miesiąc 1–2",
    title: "Fundamenty",
    items: [
      "Nowa strona internetowa (wg brand identity)",
      "System rezerwacji online (Calendly + płatności)",
      "Lead magnet: darmowe nagranie audio 10 min",
      "Profil Google Business (Londyn)",
    ],
    color: "#C9A84C",
  },
  {
    month: "Miesiąc 2–4",
    title: "Content & Społeczność",
    items: [
      "Instagram Reels 3x/tydzień (edukacja + praktyka)",
      "TikTok — krótkie ćwiczenia oddechowe",
      "Newsletter tygodniowy (Mailchimp/Flodesk)",
      "Pierwsze grupowe warsztaty w Londynie",
    ],
    color: "#4A7FA5",
  },
  {
    month: "Miesiąc 4–6",
    title: "Wzrost & Partnerstwa",
    items: [
      "Współpraca z polskimi terapeutami w UK",
      "Pakiety sesji (3, 6, 12 sesji)",
      "Webinar bezpłatny: Czym jest 9D Breathwork?",
      "Pierwsze reklamy Meta (Facebook/Instagram)",
    ],
    color: "#7C9A7E",
  },
  {
    month: "Miesiąc 6–12",
    title: "Skalowanie",
    items: [
      "Program grupowy online (8 tygodni)",
      "Kurs online / nagrania sesji",
      "SEO blog po polsku i angielsku",
      "Ambasadorzy marki (klienci z testimonialami)",
    ],
    color: "#C9784C",
  },
];

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glow-card rounded-lg p-3 text-sm">
        <p className="text-amber-300 font-medium mb-1" style={{ fontFamily: 'Roboto Mono, monospace' }}>{label}</p>
        {payload.map((entry: any, i: number) => (
          <p key={i} style={{ color: entry.color, fontFamily: 'Roboto Mono, monospace', fontSize: '0.75rem' }}>
            {entry.name}: {typeof entry.value === 'number' ? entry.value.toFixed(1) : entry.value}
            {entry.name?.includes("breathwork") || entry.name?.includes("wellness") ? " mld $" : ""}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// ─── Animated Counter ─────────────────────────────────────────────────────────

function AnimatedCounter({ target, suffix = "", prefix = "" }: { target: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current * 10) / 10);
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="stat-number">
      {prefix}{typeof target === 'number' && target % 1 !== 0 ? count.toFixed(1) : Math.floor(count)}{suffix}
    </span>
  );
}

// ─── Fade In Observer ─────────────────────────────────────────────────────────

function FadeInSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Navigation ───────────────────────────────────────────────────────────────

const navItems = [
  { id: "rynek", label: "Rynek" },
  { id: "analiza", label: "Analiza" },
  { id: "brand", label: "Brand Identity" },
  { id: "copy", label: "Copy & Treści" },
  { id: "plan", label: "Plan Działania" },
];

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Home() {
  const [activeSection, setActiveSection] = useState("rynek");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.12 0.025 255)' }}>

      {/* ── Sticky Navigation ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: 'oklch(0.12 0.025 255 / 0.92)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid oklch(1 0 0 / 8%)',
        }}
      >
        <div className="container flex items-center justify-between py-4">
          <div>
            <p className="text-xs tracking-widest uppercase" style={{ color: 'oklch(0.75 0.12 75)', fontFamily: 'Raleway, sans-serif', fontWeight: 600 }}>
              Oddech Przebaczenia
            </p>
            <p className="text-xs" style={{ color: 'oklch(0.55 0.01 80)', fontFamily: 'Roboto Mono, monospace' }}>
              Raport Strategiczny 2026
            </p>
          </div>
          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </div>
          {/* Mobile menu */}
          <button
            className="md:hidden text-amber-400"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen
                ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
              }
            </svg>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden px-4 pb-4 flex flex-col gap-3" style={{ borderTop: '1px solid oklch(1 0 0 / 8%)' }}>
            {navItems.map(item => (
              <button key={item.id} onClick={() => scrollTo(item.id)} className="nav-link text-left py-2">
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ── Hero Section ── */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663441330938/KYeLqsJH2rcha8Z7zs6dyq/hero-breathwork-WnvsgrwQR6rq75ZgEhwZW2.webp)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, oklch(0.12 0.025 255 / 0.7) 0%, oklch(0.12 0.025 255 / 0.85) 60%, oklch(0.12 0.025 255) 100%)' }}
        />
        <div className="relative z-10 container text-center py-32 pt-40">
          <FadeInSection>
            <p className="text-xs tracking-[0.3em] uppercase mb-6" style={{ color: 'oklch(0.75 0.12 75)', fontFamily: 'Raleway, sans-serif', fontWeight: 600 }}>
              Raport Strategiczny · Marzec 2026
            </p>
            <h1
              className="text-5xl md:text-7xl lg:text-8xl font-light mb-6 leading-tight"
              style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.95 0.01 80)' }}
            >
              Oddech<br />
              <span className="gold-text italic">Przebaczenia</span>
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto mb-12" style={{ color: 'oklch(0.72 0.01 80)', fontFamily: 'Raleway, sans-serif', fontWeight: 300, lineHeight: 1.8 }}>
              Kompleksowa analiza rynku, brand identity i plan działania dla certyfikowanej trenerki 9D Breathwork. Jak zbudować rozpoznawalną markę i pozyskiwać klientów w 2026 roku.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="px-6 py-3 rounded-full text-sm font-medium transition-all duration-300"
                  style={{
                    background: 'oklch(1 0 0 / 6%)',
                    border: '1px solid oklch(1 0 0 / 15%)',
                    color: 'oklch(0.85 0.01 80)',
                    fontFamily: 'Raleway, sans-serif',
                    letterSpacing: '0.05em',
                  }}
                  onMouseEnter={e => {
                    (e.target as HTMLButtonElement).style.background = 'oklch(0.75 0.12 75 / 0.15)';
                    (e.target as HTMLButtonElement).style.borderColor = 'oklch(0.75 0.12 75 / 0.5)';
                    (e.target as HTMLButtonElement).style.color = 'oklch(0.75 0.12 75)';
                  }}
                  onMouseLeave={e => {
                    (e.target as HTMLButtonElement).style.background = 'oklch(1 0 0 / 6%)';
                    (e.target as HTMLButtonElement).style.borderColor = 'oklch(1 0 0 / 15%)';
                    (e.target as HTMLButtonElement).style.color = 'oklch(0.85 0.01 80)';
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </FadeInSection>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <p className="text-xs tracking-widest" style={{ color: 'oklch(0.55 0.01 80)', fontFamily: 'Roboto Mono, monospace' }}>SCROLL</p>
          <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
            <rect x="1" y="1" width="14" height="22" rx="7" stroke="oklch(0.55 0.01 80)" strokeWidth="1.5"/>
            <circle cx="8" cy="7" r="2.5" fill="oklch(0.75 0.12 75)" className="animate-pulse"/>
          </svg>
        </div>
      </section>

      {/* ── Key Stats Bar ── */}
      <section style={{ background: 'oklch(0.14 0.022 255)', borderTop: '1px solid oklch(1 0 0 / 8%)', borderBottom: '1px solid oklch(1 0 0 / 8%)' }}>
        <div className="container py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: 1.8, suffix: " mld $", label: "Rynek Breathwork 2024", prefix: "" },
              { value: 21, suffix: "%", label: "Wzrost branży rocznie", prefix: "+" },
              { value: 6.8, suffix: " bln $", label: "Rynek Wellness globalnie", prefix: "" },
              { value: 800, suffix: "+", label: "Certyfikowanych 9D Facilitatorów", prefix: "" },
            ].map((stat, i) => (
              <FadeInSection key={i} delay={i * 100}>
                <div>
                  <div className="text-4xl md:text-5xl font-light mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                  </div>
                  <p className="text-xs tracking-wide uppercase" style={{ color: 'oklch(0.55 0.01 80)', fontFamily: 'Raleway, sans-serif' }}>
                    {stat.label}
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 1: Rynek ── */}
      <section id="rynek" className="py-24">
        <div className="container">
          <FadeInSection>
            <div className="mb-16">
              <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: 'oklch(0.75 0.12 75)', fontFamily: 'Raleway, sans-serif', fontWeight: 600 }}>
                01 · Badanie Rynku
              </p>
              <h2 className="text-4xl md:text-6xl font-light mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>
                Rynek rośnie.<br />
                <span className="gold-text italic">Nisza czeka.</span>
              </h2>
              <p className="max-w-2xl text-base leading-relaxed" style={{ color: 'oklch(0.65 0.01 80)', fontFamily: 'Raleway, sans-serif', fontWeight: 300 }}>
                Branża breathwork to jeden z najszybciej rosnących segmentów globalnego rynku wellness. Wzrost o 21% rocznie plasuje ją znacznie powyżej średniej dla całego sektora zdrowia i dobrostanu.
              </p>
            </div>
          </FadeInSection>

          {/* Market Growth Chart */}
          <FadeInSection delay={200}>
            <div className="glow-card rounded-2xl p-6 md:p-8 mb-8"
              style={{
                backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663441330938/KYeLqsJH2rcha8Z7zs6dyq/market-bg-GPWduf689d77ELFbLByLur.webp)`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 rounded-2xl" style={{ background: 'oklch(0.12 0.025 255 / 0.88)' }} />
              <div className="relative z-10">
                <h3 className="text-2xl font-light mb-2" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>
                  Wzrost Rynku (mld USD)
                </h3>
                <p className="text-xs mb-6" style={{ color: 'oklch(0.55 0.01 80)', fontFamily: 'Roboto Mono, monospace' }}>
                  Breathwork vs. Globalny Rynek Wellness · 2020–2028
                </p>
                <ResponsiveContainer width="100%" height={320}>
                  <AreaChart data={marketGrowthData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#C9A84C" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#C9A84C" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="tealGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4A7FA5" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#4A7FA5" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 6%)" />
                    <XAxis dataKey="year" tick={{ fill: 'oklch(0.55 0.01 80)', fontSize: 11, fontFamily: 'Roboto Mono' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: 'oklch(0.55 0.01 80)', fontSize: 11, fontFamily: 'Roboto Mono' }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="breathwork" name="Breathwork" stroke="#C9A84C" strokeWidth={2} fill="url(#goldGrad)" />
                    <Area type="monotone" dataKey="wellness" name="Wellness (x1)" stroke="#4A7FA5" strokeWidth={2} fill="url(#tealGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
                <div className="flex gap-6 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ background: '#C9A84C' }} />
                    <span className="text-xs" style={{ color: 'oklch(0.65 0.01 80)', fontFamily: 'Roboto Mono, monospace' }}>Rynek Breathwork (mld $)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ background: '#4A7FA5' }} />
                    <span className="text-xs" style={{ color: 'oklch(0.65 0.01 80)', fontFamily: 'Roboto Mono, monospace' }}>Wellness Globalnie (bln $)</span>
                  </div>
                </div>
              </div>
            </div>
          </FadeInSection>

          {/* Trends Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              {
                icon: "🧠",
                title: "Neurowellness",
                desc: "Zdrowie mózgu i układu nerwowego to trend #1 w 2026. 9D Breathwork bezpośrednio reguluje układ nerwowy — idealne dopasowanie.",
                badge: "Trend 2026"
              },
              {
                icon: "🌍",
                title: "Digitalizacja Wellness",
                desc: "Sesje online stają się normą. Klienci z całego świata mogą korzystać z usług terapeutki bez ograniczeń geograficznych.",
                badge: "Szansa"
              },
              {
                icon: "🇵🇱",
                title: "Polska Diaspora UK",
                desc: "800,000+ Polaków w UK, z czego większość w Londynie. Brak polskojęzycznych terapeutów 9D to ogromna nisza rynkowa.",
                badge: "Nisza"
              },
            ].map((item, i) => (
              <FadeInSection key={i} delay={i * 150}>
                <div className="glow-card rounded-xl p-6 h-full">
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <div className="inline-block px-2 py-1 rounded text-xs mb-3" style={{ background: 'oklch(0.75 0.12 75 / 0.15)', color: 'oklch(0.75 0.12 75)', fontFamily: 'Roboto Mono, monospace' }}>
                    {item.badge}
                  </div>
                  <h4 className="text-xl font-medium mb-3" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>
                    {item.title}
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: 'oklch(0.62 0.01 80)', fontFamily: 'Raleway, sans-serif', fontWeight: 300 }}>
                    {item.desc}
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      <div className="gold-divider container" />

      {/* ── Section 2: Analiza ── */}
      <section id="analiza" className="py-24">
        <div className="container">
          <FadeInSection>
            <div className="mb-16">
              <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: 'oklch(0.75 0.12 75)', fontFamily: 'Raleway, sans-serif', fontWeight: 600 }}>
                02 · Analiza Obecności Online
              </p>
              <h2 className="text-4xl md:text-6xl font-light mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>
                Co działa.<br />
                <span className="gold-text italic">Co wymaga zmiany.</span>
              </h2>
            </div>
          </FadeInSection>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Strengths */}
            <FadeInSection delay={100}>
              <div className="glow-card rounded-xl p-6 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'oklch(0.75 0.12 75 / 0.2)' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-medium" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.75 0.12 75)' }}>
                    Mocne Strony
                  </h3>
                </div>
                {[
                  "Autentyczna, poetycka narracja — wyróżnia się na tle konkurencji",
                  "Certyfikacja 9D Breathwork — prestiżowa, rozpoznawalna metoda",
                  "Osobista historia transformacji — buduje zaufanie i empatię",
                  "Dwujęzyczność (PL/EN) — dostęp do dwóch rynków",
                  "Sesje online i stacjonarne (Londyn) — elastyczność",
                  "Jasna lista przeciwwskazań — profesjonalizm i bezpieczeństwo",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 mb-3">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: '#C9A84C' }} />
                    <p className="text-sm leading-relaxed" style={{ color: 'oklch(0.72 0.01 80)', fontFamily: 'Raleway, sans-serif', fontWeight: 300 }}>{item}</p>
                  </div>
                ))}
              </div>
            </FadeInSection>

            {/* Weaknesses */}
            <FadeInSection delay={200}>
              <div className="glow-card rounded-xl p-6 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'oklch(0.65 0.10 30 / 0.2)' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C97A4C" strokeWidth="2.5">
                      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-medium" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#C97A4C' }}>
                    Obszary do Rozwoju
                  </h3>
                </div>
                {[
                  "Strona na Carrd.co — ograniczone możliwości SEO i konwersji",
                  "Brak systemu rezerwacji online — utrudnia pozyskiwanie klientów",
                  "Brak lead magnetu — nie zbiera bazy emailowej",
                  "Brak aktywności na social media (Instagram, TikTok)",
                  "Brak treści edukacyjnych — klienci nie wiedzą czym jest 9D",
                  "Brak pakietów sesji — tylko jednorazowe sesje",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 mb-3">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: '#C97A4C' }} />
                    <p className="text-sm leading-relaxed" style={{ color: 'oklch(0.72 0.01 80)', fontFamily: 'Raleway, sans-serif', fontWeight: 300 }}>{item}</p>
                  </div>
                ))}
              </div>
            </FadeInSection>
          </div>

          {/* Radar Chart */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <FadeInSection delay={100}>
              <div className="glow-card rounded-xl p-6">
                <h3 className="text-xl font-light mb-2" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>
                  Profil Kompetencji
                </h3>
                <p className="text-xs mb-6" style={{ color: 'oklch(0.55 0.01 80)', fontFamily: 'Roboto Mono, monospace' }}>
                  Aktualna pozycja marki (0–100)
                </p>
                <ResponsiveContainer width="100%" height={280}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="oklch(1 0 0 / 10%)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: 'oklch(0.60 0.01 80)', fontSize: 11, fontFamily: 'Raleway' }} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar name="Ewa" dataKey="A" stroke="#C9A84C" fill="#C9A84C" fillOpacity={0.25} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </FadeInSection>

            <FadeInSection delay={200}>
              <div className="glow-card rounded-xl p-6">
                <h3 className="text-xl font-light mb-2" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>
                  Potencjał Kanałów
                </h3>
                <p className="text-xs mb-6" style={{ color: 'oklch(0.55 0.01 80)', fontFamily: 'Roboto Mono, monospace' }}>
                  Potencjał vs. Wysiłek wdrożenia
                </p>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={channelPotentialData} layout="vertical" margin={{ left: 10, right: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 6%)" horizontal={false} />
                    <XAxis type="number" domain={[0, 100]} tick={{ fill: 'oklch(0.55 0.01 80)', fontSize: 10, fontFamily: 'Roboto Mono' }} axisLine={false} tickLine={false} />
                    <YAxis type="category" dataKey="channel" width={130} tick={{ fill: 'oklch(0.65 0.01 80)', fontSize: 10, fontFamily: 'Raleway' }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="potential" name="Potencjał" radius={[0, 4, 4, 0]}>
                      {channelPotentialData.map((entry, index) => (
                        <Cell key={index} fill={entry.priority === 'Wysoki' ? '#C9A84C' : entry.priority === 'Średni' ? '#4A7FA5' : '#7C9A7E'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                <div className="flex gap-4 mt-2">
                  {[['#C9A84C', 'Wysoki'], ['#4A7FA5', 'Średni'], ['#7C9A7E', 'Niski']].map(([color, label]) => (
                    <div key={label} className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} />
                      <span className="text-xs" style={{ color: 'oklch(0.55 0.01 80)', fontFamily: 'Roboto Mono, monospace' }}>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeInSection>
          </div>

          {/* Audience Pie */}
          <FadeInSection delay={150}>
            <div className="glow-card rounded-xl p-6">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-light mb-4" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>
                    Docelowa Grupa Odbiorców
                  </h3>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: 'oklch(0.65 0.01 80)', fontFamily: 'Raleway, sans-serif', fontWeight: 300 }}>
                    Ewa ma unikalną pozycję do obsługi dwóch rynków jednocześnie: polskiej diaspory w UK (800,000+ osób) oraz klientów z Polski. Polskojęzyczna nisza w Londynie jest praktycznie nieobsadzona w segmencie 9D Breathwork.
                  </p>
                  <div className="space-y-3">
                    {audienceData.map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: item.color }} />
                        <div className="flex-1">
                          <div className="flex justify-between mb-1">
                            <span className="text-xs" style={{ color: 'oklch(0.72 0.01 80)', fontFamily: 'Raleway, sans-serif' }}>{item.name}</span>
                            <span className="text-xs" style={{ color: item.color, fontFamily: 'Roboto Mono, monospace' }}>{item.value}%</span>
                          </div>
                          <div className="h-1.5 rounded-full" style={{ background: 'oklch(1 0 0 / 8%)' }}>
                            <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${item.value}%`, background: item.color }} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-center">
                  <ResponsiveContainer width={220} height={220}>
                    <PieChart>
                      <Pie data={audienceData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3} dataKey="value">
                        {audienceData.map((entry, index) => (
                          <Cell key={index} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      <div className="gold-divider container" />

      {/* ── Section 3: Brand Identity ── */}
      <section id="brand" className="py-24">
        <div className="container">
          <FadeInSection>
            <div className="mb-16">
              <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: 'oklch(0.75 0.12 75)', fontFamily: 'Raleway, sans-serif', fontWeight: 600 }}>
                03 · Brand Identity
              </p>
              <h2 className="text-4xl md:text-6xl font-light mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>
                Tożsamość marki<br />
                <span className="gold-text italic">zbudowana na prawdzie.</span>
              </h2>
              <p className="max-w-2xl text-base leading-relaxed" style={{ color: 'oklch(0.65 0.01 80)', fontFamily: 'Raleway, sans-serif', fontWeight: 300 }}>
                Brand identity Ewy opiera się na archetyp Uzdrowiciela-Przewodnika. Autentyczność i osobista historia są jej największym atutem — to fundament, na którym budujemy całą tożsamość wizualną i komunikacyjną.
              </p>
            </div>
          </FadeInSection>

          {/* Brand Identity Visual */}
          <FadeInSection delay={100}>
            <div
              className="rounded-2xl overflow-hidden mb-8 relative"
              style={{ minHeight: '400px' }}
            >
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663441330938/KYeLqsJH2rcha8Z7zs6dyq/brand-identity-bg-evYWPTMDxmVdCBSwdeHKde.webp"
                alt="Brand Identity Concept"
                className="w-full h-full object-cover absolute inset-0"
              />
              <div className="absolute inset-0" style={{ background: 'oklch(0.12 0.025 255 / 0.75)' }} />
              <div className="relative z-10 p-8 md:p-12 flex flex-col justify-end h-full" style={{ minHeight: '400px' }}>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <p className="text-xs tracking-widest uppercase mb-3" style={{ color: 'oklch(0.75 0.12 75)', fontFamily: 'Roboto Mono, monospace' }}>Archetyp</p>
                    <p className="text-2xl font-light italic" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>Uzdrowiciel & Przewodnik</p>
                    <p className="text-sm mt-2" style={{ color: 'oklch(0.65 0.01 80)', fontFamily: 'Raleway, sans-serif', fontWeight: 300 }}>Towarzyszka w podróży, nie guru. Blizny jako siła.</p>
                  </div>
                  <div>
                    <p className="text-xs tracking-widest uppercase mb-3" style={{ color: 'oklch(0.75 0.12 75)', fontFamily: 'Roboto Mono, monospace' }}>Ton Komunikacji</p>
                    <p className="text-2xl font-light italic" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>Empatyczny & Poetycki</p>
                    <p className="text-sm mt-2" style={{ color: 'oklch(0.65 0.01 80)', fontFamily: 'Raleway, sans-serif', fontWeight: 300 }}>Bez presji. Bezpieczna przestrzeń. Autentyczność.</p>
                  </div>
                  <div>
                    <p className="text-xs tracking-widest uppercase mb-3" style={{ color: 'oklch(0.75 0.12 75)', fontFamily: 'Roboto Mono, monospace' }}>Pozycjonowanie</p>
                    <p className="text-2xl font-light italic" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>Premium & Niszowe</p>
                    <p className="text-sm mt-2" style={{ color: 'oklch(0.65 0.01 80)', fontFamily: 'Raleway, sans-serif', fontWeight: 300 }}>Polska nisza w UK. Głęboka transformacja, nie relaks.</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeInSection>

          {/* Color Palette */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <FadeInSection delay={100}>
              <div className="glow-card rounded-xl p-6">
                <h3 className="text-xl font-light mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>
                  Paleta Kolorów
                </h3>
                <div className="space-y-4">
                  {[
                    { name: "Ciepły Piasek", hex: "#D4B896", desc: "Baza — uziemienie, bezpieczeństwo", role: "Tło / Sekcje" },
                    { name: "Głęboka Zieleń", hex: "#2D5016", desc: "Akcent — natura, głębia, oddech", role: "Nagłówki / CTA" },
                    { name: "Przydymiony Róż", hex: "#C4877A", desc: "Ciepło — miłość do siebie, czułość", role: "Akcenty / Ikony" },
                    { name: "Antracyt", hex: "#2C2C2C", desc: "Tekst — czytelność, powaga", role: "Tekst główny" },
                    { name: "Kremowa Biel", hex: "#FAF7F2", desc: "Przestrzeń — czystość, oddech", role: "Tło strony" },
                  ].map((color, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg flex-shrink-0 shadow-lg" style={{ background: color.hex }} />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-sm font-medium" style={{ color: 'oklch(0.85 0.01 80)', fontFamily: 'Raleway, sans-serif' }}>{color.name}</span>
                          <span className="text-xs" style={{ color: 'oklch(0.55 0.01 80)', fontFamily: 'Roboto Mono, monospace' }}>{color.hex}</span>
                        </div>
                        <p className="text-xs" style={{ color: 'oklch(0.60 0.01 80)', fontFamily: 'Raleway, sans-serif', fontWeight: 300 }}>{color.desc}</p>
                      </div>
                      <span className="text-xs px-2 py-1 rounded" style={{ background: 'oklch(1 0 0 / 6%)', color: 'oklch(0.65 0.01 80)', fontFamily: 'Roboto Mono, monospace' }}>
                        {color.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={200}>
              <div className="glow-card rounded-xl p-6 h-full flex flex-col">
                <h3 className="text-xl font-light mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>
                  System Typografii
                </h3>
                <div className="space-y-6 flex-1">
                  <div className="pb-6" style={{ borderBottom: '1px solid oklch(1 0 0 / 8%)' }}>
                    <p className="text-xs tracking-widest uppercase mb-2" style={{ color: 'oklch(0.55 0.01 80)', fontFamily: 'Roboto Mono, monospace' }}>Nagłówki Display</p>
                    <p className="text-4xl font-light" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>Playfair Display</p>
                    <p className="text-sm mt-1" style={{ color: 'oklch(0.55 0.01 80)', fontFamily: 'Raleway, sans-serif' }}>Elegancja, poetyckość, emocja</p>
                  </div>
                  <div className="pb-6" style={{ borderBottom: '1px solid oklch(1 0 0 / 8%)' }}>
                    <p className="text-xs tracking-widest uppercase mb-2" style={{ color: 'oklch(0.55 0.01 80)', fontFamily: 'Roboto Mono, monospace' }}>Tekst Główny</p>
                    <p className="text-2xl" style={{ fontFamily: 'Raleway, sans-serif', fontWeight: 300, color: 'oklch(0.80 0.01 80)' }}>Lato / Raleway</p>
                    <p className="text-sm mt-1" style={{ color: 'oklch(0.55 0.01 80)', fontFamily: 'Raleway, sans-serif' }}>Czytelność, nowoczesność, spokój</p>
                  </div>
                  <div>
                    <p className="text-xs tracking-widest uppercase mb-2" style={{ color: 'oklch(0.55 0.01 80)', fontFamily: 'Roboto Mono, monospace' }}>Dane / Liczby</p>
                    <p className="text-2xl" style={{ fontFamily: 'Roboto Mono, monospace', fontWeight: 300, color: 'oklch(0.75 0.12 75)' }}>Roboto Mono</p>
                    <p className="text-sm mt-1" style={{ color: 'oklch(0.55 0.01 80)', fontFamily: 'Raleway, sans-serif' }}>Precyzja, technologia, zaufanie</p>
                  </div>
                </div>
                <div className="mt-6 p-4 rounded-lg" style={{ background: 'oklch(0.75 0.12 75 / 0.1)', border: '1px solid oklch(0.75 0.12 75 / 0.2)' }}>
                  <p className="text-xs" style={{ color: 'oklch(0.75 0.12 75)', fontFamily: 'Raleway, sans-serif' }}>
                    <strong>Zasada 2026:</strong> Unikaj Inter jako jedynego fontu. Mieszanie serif (nagłówki) z sans-serif (body) tworzy głębię i charakter.
                  </p>
                </div>
              </div>
            </FadeInSection>
          </div>

          {/* UX Principles */}
          <FadeInSection delay={150}>
            <div className="glow-card rounded-xl p-6 md:p-8">
              <h3 className="text-2xl font-light mb-8" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>
                Zasady UX/UI dla Nowej Strony (2026)
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { num: "01", title: "Mobile-First", desc: "Ponad 70% ruchu pochodzi z telefonów. Strona musi być perfekcyjna na mobile." },
                  { num: "02", title: "Konwersja w 3 klikach", desc: "Od wejścia na stronę do rezerwacji sesji — maksymalnie 3 kroki." },
                  { num: "03", title: "Social Proof", desc: "Opinie klientów, certyfikaty, liczby — budują zaufanie przed zakupem." },
                  { num: "04", title: "Bezpieczeństwo", desc: "Jasna komunikacja o procesie, przeciwwskazaniach i poufności danych." },
                ].map((item, i) => (
                  <div key={i} className="text-center">
                    <div className="text-5xl font-light mb-3 stat-number" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{item.num}</div>
                    <h4 className="text-base font-semibold mb-2" style={{ color: 'oklch(0.85 0.01 80)', fontFamily: 'Raleway, sans-serif' }}>{item.title}</h4>
                    <p className="text-sm leading-relaxed" style={{ color: 'oklch(0.60 0.01 80)', fontFamily: 'Raleway, sans-serif', fontWeight: 300 }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      <div className="gold-divider container" />

      {/* ── Section 4: Copy & Treści ── */}
      <section id="copy" className="py-24">
        <div className="container">
          <FadeInSection>
            <div className="mb-16">
              <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: 'oklch(0.75 0.12 75)', fontFamily: 'Raleway, sans-serif', fontWeight: 600 }}>
                04 · Copy & Treści Strony
              </p>
              <h2 className="text-4xl md:text-6xl font-light mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>
                Słowa, które<br />
                <span className="gold-text italic">dotykają serca.</span>
              </h2>
              <p className="max-w-2xl text-base leading-relaxed" style={{ color: 'oklch(0.65 0.01 80)', fontFamily: 'Raleway, sans-serif', fontWeight: 300 }}>
                Poniżej znajdziesz gotowe propozycje copy dla każdej sekcji nowej strony. Teksty oparte są na najlepszych praktykach konwersji 2026 — empatyczne, autentyczne, prowadzące do działania.
              </p>
            </div>
          </FadeInSection>

          <div className="space-y-6">
            {[
              {
                section: "Hero — Pierwsze Wrażenie",
                tag: "Above the Fold",
                headline: "Znajdź spokój tam, gdzie najmniej się go spodziewasz. W swoim oddechu.",
                subheadline: "Transformacyjne sesje 9D Breathwork online i w Londynie. Bezpieczna przestrzeń, w której możesz zrzucić zbroję, uwolnić napięcie i wrócić do siebie.",
                cta: "Umów bezpłatną konsultację",
                note: "H1 musi odpowiadać na emocję, nie na metodę. Klient kupuje transformację, nie technikę.",
              },
              {
                section: "Problem & Agitacja",
                tag: "Sekcja 2",
                headline: "Nosimy w sobie ciężary, których nikt nie widzi.",
                subheadline: "Z pozoru uśmiechnięci, a w środku zmęczeni. Przytłoczeni. Oddzieleni od siebie. Jeśli czujesz, że utknąłeś, a tradycyjne metody nie przynoszą ulgi — to miejsce jest dla Ciebie. Tu nie musisz niczego udowadniać. Tu nie musisz być gotowy.",
                cta: null,
                note: "Technika PAS (Problem-Agitation-Solution). Klient musi poczuć, że go rozumiesz, zanim zaproponujesz rozwiązanie.",
              },
              {
                section: "O Metodzie",
                tag: "Sekcja 3",
                headline: "Świadomy oddech. Cicha rewolucja dla Twojego układu nerwowego.",
                subheadline: "9D Breathwork to nie kolejna technika relaksacyjna. To głęboka, transformacyjna sesja łącząca starożytną mądrość oddechu z najnowszą technologią dźwięku wielowymiarowego. Omijamy analityczny umysł i docieramy prosto do podświadomości, gdzie zapisane są Twoje blokady.",
                cta: "Dowiedz się więcej",
                note: "Edukacja przed sprzedażą. Klient musi rozumieć metodę, aby jej zaufać.",
              },
              {
                section: "O Mnie",
                tag: "Sekcja 4",
                headline: "Z miłości do życia i zaufania do wewnętrznej prawdy. Cześć, jestem Ewa.",
                subheadline: "Moja droga do pracy z oddechem zaczęła się z potrzeby głębokiej zmiany. Blizny, które kiedyś były symbolem porażki, stały się moim symbolem przetrwania. Dziś, jako certyfikowana trenerka 9D Breathwork, nie naprawiam Cię — towarzyszę Ci. Krok po kroku, oddech po oddechu.",
                cta: "Poznaj moją historię",
                note: "Vulnerability = zaufanie. Autentyczna historia Ewy to jej największy wyróżnik na rynku.",
              },
              {
                section: "Lead Magnet",
                tag: "Sekcja 9",
                headline: "Zrób pierwszy krok. Zupełnie za darmo.",
                subheadline: "Pobierz moje 10-minutowe nagranie 'Oddech na uziemienie' i poczuj ulgę w ciele już dziś. Zapisz się do newslettera i otrzymaj dostęp oraz regularne inspiracje o pracy z układem nerwowym.",
                cta: "Pobieram darmowe nagranie",
                note: "Lead magnet to klucz do budowania bazy emailowej. Darmowe nagranie audio to niski próg wejścia.",
              },
            ].map((item, i) => (
              <FadeInSection key={i} delay={i * 100}>
                <div className="glow-card rounded-xl overflow-hidden">
                  <div className="flex items-center gap-3 px-6 py-4" style={{ borderBottom: '1px solid oklch(1 0 0 / 8%)', background: 'oklch(0.14 0.022 255)' }}>
                    <span className="text-xs px-2 py-1 rounded" style={{ background: 'oklch(0.75 0.12 75 / 0.15)', color: 'oklch(0.75 0.12 75)', fontFamily: 'Roboto Mono, monospace' }}>
                      {item.tag}
                    </span>
                    <h4 className="text-base font-medium" style={{ color: 'oklch(0.85 0.01 80)', fontFamily: 'Raleway, sans-serif' }}>
                      {item.section}
                    </h4>
                  </div>
                  <div className="p-6">
                    <div className="mb-4">
                      <p className="text-xs tracking-widest uppercase mb-2" style={{ color: 'oklch(0.55 0.01 80)', fontFamily: 'Roboto Mono, monospace' }}>Nagłówek H1/H2</p>
                      <p className="text-2xl md:text-3xl font-light leading-snug" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>
                        {item.headline}
                      </p>
                    </div>
                    <div className="mb-4">
                      <p className="text-xs tracking-widest uppercase mb-2" style={{ color: 'oklch(0.55 0.01 80)', fontFamily: 'Roboto Mono, monospace' }}>Subheadline / Tekst</p>
                      <p className="text-sm leading-relaxed" style={{ color: 'oklch(0.68 0.01 80)', fontFamily: 'Raleway, sans-serif', fontWeight: 300 }}>
                        {item.subheadline}
                      </p>
                    </div>
                    {item.cta && (
                      <div className="mb-4">
                        <p className="text-xs tracking-widest uppercase mb-2" style={{ color: 'oklch(0.55 0.01 80)', fontFamily: 'Roboto Mono, monospace' }}>CTA Button</p>
                        <span className="inline-block px-5 py-2.5 rounded-full text-sm font-medium" style={{ background: 'oklch(0.75 0.12 75 / 0.2)', border: '1px solid oklch(0.75 0.12 75 / 0.4)', color: 'oklch(0.75 0.12 75)', fontFamily: 'Raleway, sans-serif' }}>
                          {item.cta} →
                        </span>
                      </div>
                    )}
                    <div className="flex items-start gap-2 p-3 rounded-lg" style={{ background: 'oklch(0.65 0.10 180 / 0.08)', border: '1px solid oklch(0.65 0.10 180 / 0.15)' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4A7FA5" strokeWidth="2" className="mt-0.5 flex-shrink-0">
                        <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                      </svg>
                      <p className="text-xs leading-relaxed" style={{ color: 'oklch(0.65 0.10 180)', fontFamily: 'Raleway, sans-serif', fontWeight: 400 }}>
                        <strong>Wskazówka:</strong> {item.note}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>

          {/* Site Structure */}
          <FadeInSection delay={200}>
            <div className="glow-card rounded-xl p-6 md:p-8 mt-8">
              <h3 className="text-2xl font-light mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>
                Struktura Strony — Sitemap
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { num: "01", name: "Hero", desc: "Nagłówek + CTA" },
                  { num: "02", name: "Problem", desc: "Empatia + Agitacja" },
                  { num: "03", name: "Metoda", desc: "Edukacja 9D" },
                  { num: "04", name: "O Mnie", desc: "Historia Ewy" },
                  { num: "05", name: "Proces", desc: "Jak wygląda sesja" },
                  { num: "06", name: "Opinie", desc: "Social Proof" },
                  { num: "07", name: "Oferta", desc: "Cennik + Pakiety" },
                  { num: "08", name: "FAQ", desc: "Bezpieczeństwo" },
                  { num: "09", name: "Lead Magnet", desc: "Darmowe nagranie" },
                  { num: "10", name: "Footer", desc: "Kontakt + Linki" },
                ].map((item, i) => (
                  <div key={i} className="text-center p-4 rounded-lg" style={{ background: 'oklch(1 0 0 / 4%)', border: '1px solid oklch(1 0 0 / 6%)' }}>
                    <div className="text-2xl font-light mb-1 stat-number" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{item.num}</div>
                    <div className="text-sm font-semibold mb-1" style={{ color: 'oklch(0.85 0.01 80)', fontFamily: 'Raleway, sans-serif' }}>{item.name}</div>
                    <div className="text-xs" style={{ color: 'oklch(0.55 0.01 80)', fontFamily: 'Raleway, sans-serif', fontWeight: 300 }}>{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      <div className="gold-divider container" />

      {/* ── Section 5: Plan Działania ── */}
      <section id="plan" className="py-24">
        <div className="container">
          <FadeInSection>
            <div className="mb-16">
              <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: 'oklch(0.75 0.12 75)', fontFamily: 'Raleway, sans-serif', fontWeight: 600 }}>
                05 · Plan Działania
              </p>
              <h2 className="text-4xl md:text-6xl font-light mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>
                12 miesięcy<br />
                <span className="gold-text italic">do pełnego kalendarza.</span>
              </h2>
              <p className="max-w-2xl text-base leading-relaxed" style={{ color: 'oklch(0.65 0.01 80)', fontFamily: 'Raleway, sans-serif', fontWeight: 300 }}>
                Realistyczny, krok po kroku plan działania. Zaczynamy od fundamentów, budujemy społeczność, a następnie skalujemy. Każdy etap jest zaprojektowany tak, aby generować klientów przy minimalnym budżecie reklamowym.
              </p>
            </div>
          </FadeInSection>

          {/* Timeline */}
          <div className="space-y-6 mb-12">
            {timelineSteps.map((step, i) => (
              <FadeInSection key={i} delay={i * 150}>
                <div className="glow-card rounded-xl overflow-hidden">
                  <div className="flex items-stretch">
                    <div
                      className="w-2 flex-shrink-0"
                      style={{ background: step.color }}
                    />
                    <div className="flex-1 p-6">
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="text-xs px-3 py-1 rounded-full" style={{ background: `${step.color}20`, color: step.color, fontFamily: 'Roboto Mono, monospace', border: `1px solid ${step.color}40` }}>
                          {step.month}
                        </span>
                        <h4 className="text-xl font-light" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>
                          Etap {i + 1}: <strong>{step.title}</strong>
                        </h4>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {step.items.map((item, j) => (
                          <div key={j} className="flex items-start gap-3">
                            <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: `${step.color}20`, border: `1px solid ${step.color}40` }}>
                              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={step.color} strokeWidth="3">
                                <polyline points="20 6 9 17 4 12"/>
                              </svg>
                            </div>
                            <p className="text-sm leading-relaxed" style={{ color: 'oklch(0.70 0.01 80)', fontFamily: 'Raleway, sans-serif', fontWeight: 300 }}>{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>

          {/* Key Metrics */}
          <FadeInSection delay={100}>
            <div className="glow-card rounded-xl p-6 md:p-8 mb-8">
              <h3 className="text-2xl font-light mb-8" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>
                Kluczowe Wskaźniki Sukcesu (KPIs)
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    period: "Miesiąc 3",
                    metrics: [
                      { label: "Nowa strona live", value: "✓" },
                      { label: "Subskrybenci email", value: "100+" },
                      { label: "Obserwujący Instagram", value: "500+" },
                      { label: "Sesje miesięcznie", value: "8–12" },
                    ],
                    color: "#C9A84C"
                  },
                  {
                    period: "Miesiąc 6",
                    metrics: [
                      { label: "Subskrybenci email", value: "500+" },
                      { label: "Obserwujący Instagram", value: "2,000+" },
                      { label: "Sesje miesięcznie", value: "20–30" },
                      { label: "Warsztaty grupowe", value: "2/mies." },
                    ],
                    color: "#4A7FA5"
                  },
                  {
                    period: "Miesiąc 12",
                    metrics: [
                      { label: "Subskrybenci email", value: "2,000+" },
                      { label: "Obserwujący Instagram", value: "8,000+" },
                      { label: "Sesje miesięcznie", value: "40–50" },
                      { label: "Program grupowy", value: "1 kurs/kwartał" },
                    ],
                    color: "#7C9A7E"
                  },
                ].map((col, i) => (
                  <div key={i} className="p-5 rounded-xl" style={{ background: `${col.color}10`, border: `1px solid ${col.color}25` }}>
                    <p className="text-lg font-medium mb-4" style={{ color: col.color, fontFamily: 'Cormorant Garamond, serif' }}>{col.period}</p>
                    <div className="space-y-3">
                      {col.metrics.map((m, j) => (
                        <div key={j} className="flex justify-between items-center">
                          <span className="text-xs" style={{ color: 'oklch(0.65 0.01 80)', fontFamily: 'Raleway, sans-serif' }}>{m.label}</span>
                          <span className="text-sm font-medium" style={{ color: 'oklch(0.85 0.01 80)', fontFamily: 'Roboto Mono, monospace' }}>{m.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeInSection>

          {/* SEO Keywords */}
          <FadeInSection delay={200}>
            <div className="glow-card rounded-xl p-6 md:p-8">
              <h3 className="text-2xl font-light mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.92 0.01 80)' }}>
                Kluczowe Słowa SEO
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <p className="text-xs tracking-widest uppercase mb-4" style={{ color: 'oklch(0.75 0.12 75)', fontFamily: 'Roboto Mono, monospace' }}>Polskie Frazy Kluczowe</p>
                  <div className="flex flex-wrap gap-2">
                    {["sesje oddechowe Londyn", "9D breathwork po polsku", "terapia oddechowa online", "oddech holotropowy", "transformacja przez oddech", "uwolnienie traumy oddech", "breathwork Polska", "9D breathwork sesja", "trenerka oddechu Londyn", "oddech przebaczenia"].map(kw => (
                      <span key={kw} className="px-3 py-1.5 rounded-full text-xs" style={{ background: 'oklch(0.75 0.12 75 / 0.1)', border: '1px solid oklch(0.75 0.12 75 / 0.25)', color: 'oklch(0.75 0.12 75)', fontFamily: 'Roboto Mono, monospace' }}>
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase mb-4" style={{ color: 'oklch(0.65 0.10 180)', fontFamily: 'Roboto Mono, monospace' }}>Angielskie Frazy Kluczowe</p>
                  <div className="flex flex-wrap gap-2">
                    {["9D breathwork London", "Polish breathwork therapist", "breathwork session online", "9D breathwork facilitator", "breathwork healing trauma", "conscious breathwork London", "breathwork for anxiety", "somatic breathwork UK"].map(kw => (
                      <span key={kw} className="px-3 py-1.5 rounded-full text-xs" style={{ background: 'oklch(0.65 0.10 180 / 0.1)', border: '1px solid oklch(0.65 0.10 180 / 0.25)', color: 'oklch(0.65 0.10 180)', fontFamily: 'Roboto Mono, monospace' }}>
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ background: 'oklch(0.10 0.020 255)', borderTop: '1px solid oklch(1 0 0 / 8%)' }}>
        <div className="container py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <p className="text-xl font-light italic mb-1" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'oklch(0.75 0.12 75)' }}>
                Oddech Przebaczenia
              </p>
              <p className="text-xs" style={{ color: 'oklch(0.45 0.01 80)', fontFamily: 'Roboto Mono, monospace' }}>
                Raport Strategiczny · Marzec 2026
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs leading-relaxed" style={{ color: 'oklch(0.45 0.01 80)', fontFamily: 'Raleway, sans-serif', fontWeight: 300 }}>
                Opracowany przez Manus AI · Dane rynkowe: Global Wellness Institute, Precedence Research, 9D Breathwork<br />
                Wszystkie dane rynkowe są szacunkowe i oparte na publicznie dostępnych raportach branżowych.
              </p>
            </div>
            <div>
              <a href="https://oddechprzebaczenia.carrd.co" target="_blank" rel="noopener noreferrer"
                className="text-xs transition-colors"
                style={{ color: 'oklch(0.55 0.01 80)', fontFamily: 'Roboto Mono, monospace' }}
                onMouseEnter={e => (e.target as HTMLAnchorElement).style.color = 'oklch(0.75 0.12 75)'}
                onMouseLeave={e => (e.target as HTMLAnchorElement).style.color = 'oklch(0.55 0.01 80)'}
              >
                oddechprzebaczenia.carrd.co →
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
