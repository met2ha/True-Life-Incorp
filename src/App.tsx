import { useState, useEffect, useRef } from 'react';
import {
  Menu, X, ChevronDown, Building2, BookOpen, Calculator,
  FileCheck, DollarSign, Users, TrendingUp, Award, Shield,
  CheckCircle, Globe, Target, Heart, Lightbulb, Scale,
  Phone, Mail, Linkedin, MapPin, ArrowRight, Quote, ChevronUp,
  Sparkles, BadgeCheck, BarChart3, Handshake, CheckCircle2,
  Briefcase, GraduationCap, Rocket, Users2, Truck, ExternalLink, Clock,
} from 'lucide-react';
import markLogo from './components/Img/true-life-mark-64-1.png';
import founderImg from './components/Img/Img-founder-3.png';
import watermarkLogo from './components/Img/True-life-full-logo-1.png';
import sg1 from './components/Img/sg-1.jpg';
import sg2 from './components/Img/sg-2.jpg';
import sg3 from './components/Img/sg-3.jpg';

function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -80px 0px', ...options }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Reveal({ children, delay = 0, className = '', style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0px)' : 'translateY(40px)',
        transition: `opacity 0.75s cubic-bezier(.4,0,.2,1) ${delay}ms, transform 0.75s cubic-bezier(.4,0,.2,1) ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function RevealLeft({ children, delay = 0, className = '', style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateX(0px)' : 'translateX(-50px)',
        transition: `opacity 0.85s cubic-bezier(.4,0,.2,1) ${delay}ms, transform 0.85s cubic-bezier(.4,0,.2,1) ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function RevealRight({ children, delay = 0, className = '', style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateX(0px)' : 'translateX(50px)',
        transition: `opacity 0.85s cubic-bezier(.4,0,.2,1) ${delay}ms, transform 0.85s cubic-bezier(.4,0,.2,1) ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function StaggerGrid({ children, className = '', baseDelay = 0, step = 120 }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={className}>
      {Array.isArray(children)
        ? children.map((child, i) => (
          <div
            key={i}
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0px) scale(1)' : 'translateY(32px) scale(0.97)',
              transition: `opacity 0.65s cubic-bezier(.4,0,.2,1) ${baseDelay + i * step}ms, transform 0.65s cubic-bezier(.4,0,.2,1) ${baseDelay + i * step}ms`,
            }}
          >
            {child}
          </div>
        ))
        : children}
    </div>
  );
}

function CountUp({ target, suffix = '', duration = 1800 }) {
  const [ref, inView] = useInView();
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView]);
  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const BUBBLE_PRESETS = [
  { size: 300, top: '-8%', left: '-4%', dur: 22, delay: 0 },
  { size: 180, top: '62%', left: '6%', dur: 18, delay: 2 },
  { size: 120, top: '12%', left: '86%', dur: 26, delay: 1 },
  { size: 220, top: '68%', left: '80%', dur: 20, delay: 3 },
  { size: 90, top: '40%', left: '46%', dur: 16, delay: 4 },
  { size: 150, top: '4%', left: '56%', dur: 24, delay: 1.5 },
];

function FloatingBubbles({ variant = 'light', count = 6 }) {
  const bg =
    variant === 'dark'
      ? 'radial-gradient(circle at 32% 30%, rgba(255,255,255,0.16), rgba(255,255,255,0.04) 68%, transparent 72%)'
      : 'radial-gradient(circle at 32% 30%, rgba(37,99,235,0.10), rgba(20,184,166,0.07) 68%, transparent 72%)';

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      {BUBBLE_PRESETS.slice(0, count).map((b, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: b.size,
            height: b.size,
            top: b.top,
            left: b.left,
            borderRadius: '50%',
            background: bg,
            filter: 'blur(1px)',
            animation: `floatOrb ${b.dur}s ease-in-out ${b.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [formSuccess, setFormSuccess] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [bgPrev, setBgPrev] = useState(null);
  const [bgCurrent, setBgCurrent] = useState(null);
  const [bgFading, setBgFading] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const isFirstRender = useRef(true);
  const heroRef = useRef(null);
  const [heroParallax, setHeroParallax] = useState(0);

  const heroSlides = [
    { img: sg1, title: 'Clarity', subtitle: 'Clear Financials, Confident Decisions', pos: 'center 30%' },
    { img: sg2, title: 'Growth', subtitle: 'Helping Singapore SMEs Grow with Confidence', pos: 'center 30%' },
    { img: sg3, title: 'Trust', subtitle: 'Precision, Compliance & Confidence Every Step', pos: 'center 30%' },
  ];

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    let loaded = 0;
    heroSlides.forEach((s) => {
      const im = new Image();
      im.src = s.img;
      im.onload = () => {
        if (++loaded === 1) {
          setBgCurrent(heroSlides[0].img);
          setHeroReady(true);
        }
      };
    });
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setBgPrev(bgCurrent);
    setBgCurrent(heroSlides[heroIndex].img);
    setBgFading(true);
    const t = setTimeout(() => setBgFading(false), 1500);
    return () => clearTimeout(t);
  }, [heroIndex]);

  useEffect(() => {
    const t = setInterval(() => setHeroIndex((p) => (p + 1) % heroSlides.length), 8000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHeroParallax(y * 0.35);
      setScrolled(y > 10);

      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docH > 0 ? Math.min((y / docH) * 100, 100) : 0);

      const sections = document.querySelectorAll('section[id]');
      const sp = y + 100;
      sections.forEach((s) => {
        const top = s.offsetTop;
        const h = s.offsetHeight;
        const id = s.getAttribute('id') || '';
        if (sp >= top && sp < top + h) setActiveSection(id);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="min-h-screen bg-white relative">
      <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-blue-400 via-teal-300 to-blue-400"
          style={{ width: `${scrollProgress}%`, transition: 'width 0.1s linear' }}
        />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 cta-primary ${scrolled ? 'shadow-lg' : 'shadow-md'
          }`}
      >
        <nav className="max-w-[1400px] mx-auto px-6">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-6 px-4 py-2 rounded-xl">
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 10,
                  overflow: 'hidden',
                  background: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <img src={markLogo} alt="True Life Global Pte. Ltd." className="w-8 h-8 object-contain" />
              </div>
              <div>
                <div className="text-white font-semibold tracking-tight whitespace-nowrap text-base">
                  True Life Global Pte. Ltd.
                </div>
                <div className="text-xs text-white/60 whitespace-nowrap">Clarity Today. Growth Tomorrow.</div>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-1 whitespace-nowrap flex-1 justify-center">
              {['home', 'about', 'services', 'engagement', 'founder', 'why-choose-us', 'careers', 'insights'].map((id) => {
                const labels = {
                  home: 'Home',
                  about: 'About Us',
                  services: 'Services',
                  engagement: 'How We Work',
                  founder: 'Director',
                  'why-choose-us': 'Why Us',
                  careers: 'Careers',
                  insights: 'Insights',
                  values: 'Values',
                };
                const isActive = activeSection === id;
                return (
                  <button key={id} onClick={() => scrollToSection(id)} className="nav-item relative group">
                    <span className={`nav-label ${isActive ? 'nav-label--active' : ''}`}>{labels[id]}</span>
                    <span className={`nav-underline ${isActive ? 'nav-underline--active' : ''}`} />
                  </button>
                );
              })}
              <button onClick={() => scrollToSection('contact')} className="nav-cta-btn ml-4">
                <Mail className="w-4 h-4" />
                <span>Get a Free Quote</span>
              </button>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="lg:hidden py-4 border-t border-white/20 animate-fadeIn">
              {['home', 'about', 'services', 'engagement', 'founder', 'why-choose-us', 'careers', 'insights', 'contact'].map(
                (id) => {
                  const labels = {
                    home: 'Home',
                    about: 'About Us',
                    services: 'Services',
                    engagement: 'How We Work',
                    founder: 'Director',
                    'why-choose-us': 'Why Us',
                    careers: 'Careers',
                    insights: 'Insights',
                    values: 'Values',
                    contact: 'Get a Free Quote',
                  };
                  return (
                    <button
                      key={id}
                      onClick={() => scrollToSection(id)}
                      className="block w-full text-left px-4 py-3 rounded-lg font-semibold text-white active:bg-white/20 transition-colors text-sm"
                    >
                      {labels[id]}
                    </button>
                  );
                }
              )}
            </div>
          )}
        </nav>
      </header>
      <section id="home" className="pt-20 relative overflow-hidden" ref={heroRef}>
        <div
          className="relative"
          style={{ height: isMobile ? 'clamp(360px,70vh,480px)' : 'clamp(560px,calc(100svh - 80px),820px)' }}
        >
          <div className="absolute inset-0">
            {bgPrev && (
              <img
                src={bgPrev}
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  opacity: bgFading ? 0 : 1,
                  transition: 'opacity 1500ms ease-in-out',
                  objectPosition: isMobile ? 'center 20%' : heroSlides[heroIndex]?.pos || 'center',
                  transform: `translateY(${heroParallax * 0.4}px)`,
                }}
              />
            )}
            <img
              src={bgCurrent}
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                opacity: bgFading ? 1 : heroReady ? 1 : 0,
                transition: 'opacity 1500ms ease-in-out',
                objectPosition: isMobile ? 'center 20%' : heroSlides[heroIndex]?.pos || 'center',
                transform: `translateY(${heroParallax * 0.4}px)`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
          </div>

          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="hero-orb hero-orb-1" />
            <div className="hero-orb hero-orb-2" />
            <div className="hero-orb hero-orb-3" />
          </div>

          <div className="relative z-10 h-full">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 h-full">
              <div className="h-full grid lg:grid-cols-[520px_1fr] items-center">
                <div className="hero-card-enter flex justify-start pt-28 sm:pt-32 lg:pt-0">
                  <div
                    className="rounded-3xl shadow-2xl p-6 sm:p-7 lg:p-10 space-y-6 lg:space-y-7"
                    style={{
                      width: 'min(560px,94vw)',
                      background: 'rgba(105,118,138,0.65)',
                      border: '1px solid rgba(255,255,255,0.18)',
                      backdropFilter: 'blur(6px)',
                      borderRadius: '20px',
                    }}
                  >
                    <h1
                      className="font-semibold text-white leading-[1.2] hero-text-transition"
                      style={{
                        fontSize: isMobile ? 'clamp(1.4rem,5vw,1.8rem)' : 'clamp(1.6rem,4vw,2.4rem)',
                        textShadow: '0 8px 22px rgba(0,0,0,0.55)',
                      }}
                    >
                      {heroSlides[heroIndex].subtitle}
                    </h1>
                    <p className="text-sm sm:text-base lg:text-lg text-white leading-relaxed max-w-[48ch]">
                      True Life Global Pte. Ltd. is an ACRA-registered Singapore firm offering professional
                      accounting, auditing, tax consultancy, and courier services.
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <button
                        onClick={() => scrollToSection('contact')}
                        className="cta-primary btn-shine px-6 py-3 rounded-xl font-semibold shadow-lg text-sm"
                      >
                        Book a Consultation
                      </button>
                      <button
                        onClick={() => scrollToSection('services')}
                        className="cta-secondary px-6 py-3 rounded-xl font-semibold text-sm"
                      >
                        Our Services
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setHeroIndex(i)}
                className="transition-all duration-400"
                style={{
                  width: i === heroIndex ? 24 : 8,
                  height: 8,
                  borderRadius: 4,
                  background: i === heroIndex ? '#fff' : 'rgba(255,255,255,0.4)',
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─── STATS STRIP ───────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-14 bg-gradient-to-r from-blue-600 via-blue-700 to-teal-600">
        <FloatingBubbles variant="dark" count={5} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center" baseDelay={100} step={150}>
            {[
              { val: 4, suffix: '', label: 'Core Services' },
              { val: 100, suffix: 'K', label: 'Paid-Up Capital SGD' },
              { val: 1, suffix: '', label: 'ACRA Registered' },
              { val: 100, suffix: '%', label: 'Compliance Focus' },
            ].map((s, i) => (
              <div key={i} className="text-white space-y-1">
                <div className="text-4xl font-bold">
                  <CountUp target={s.val} suffix={s.suffix} />
                </div>
                <div className="text-blue-100 text-sm font-medium">{s.label}</div>
              </div>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ─── COMPANY OVERVIEW ──────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-24 bg-white">
        <FloatingBubbles variant="light" count={4} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <div className="inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                True Life Global Pte. Ltd
              </div>
              <p className="text-xl text-gray-600 leading-relaxed">
                True Life Global Pte. Ltd. is an ACRA-registered Singapore firm committed to delivering professional
                accounting, auditing, tax consultancy, and courier services. We are a Private Company Limited by Shares
                with SGD 100,000 paid-up capital and Live Company status working seamlessly as an extension of our
                clients' teams.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── ABOUT ─────────────────────────────────────────────────────────── */}
      <section id="about" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <RevealLeft>
              <div className="relative rounded-2xl overflow-hidden shadow-xl hover:scale-[1.02] transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80"
                  alt="About True Life Global"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 to-transparent" />
                <div
                  className="absolute bottom-5 left-5 flex items-center gap-3 px-4 py-2.5 rounded-xl"
                  style={{
                    background: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.12)',
                  }}
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
            </RevealLeft>
            <RevealRight delay={150}>
              <div className="space-y-6">
                <h2 className="text-4xl lg:text-5xl text-gray-900 font-semibold">About Us</h2>
                <p className="text-base lg:text-lg text-gray-600 leading-relaxed">
                  True Life Global Pte. Ltd. is a Singapore-based professional services company committed to delivering
                  reliable, efficient, and client-focused business solutions. Incorporated in Singapore and operating as
                  an active Private Company Limited by Shares, we specialize in accounting, auditing, tax consultancy, and
                  courier services.
                </p>
                <p className="text-base text-gray-600 leading-relaxed">
                  Our mission is to help businesses streamline their financial operations, maintain regulatory
                  compliance, and achieve sustainable growth through practical and professional support. We combine
                  industry knowledge, attention to detail, and a customer-centric approach to provide tailored solutions
                  that meet the unique needs of startups, SMEs, and growing enterprises.
                </p>
                <p className="text-base text-gray-600 leading-relaxed">
                  At True Life Global, we believe in building long-term relationships with our clients by acting as a
                  trusted extension of their teams. Whether it is managing financial records, providing tax advisory
                  services, supporting audit requirements, or delivering dependable courier solutions, we are dedicated to
                  excellence, integrity, and service quality.
                </p>
                <p className="text-base text-gray-600 leading-relaxed">
                  With a strong commitment to professionalism and continuous improvement, True Life Global Pte. Ltd.
                  strives to create value for every client while contributing to their success in an increasingly
                  competitive business environment.
                </p>
                {/*
                  NOTE: "ACRA Registered" / "Compliance-First" mini cards removed here per request
                  (these were duplicating information already shown in the About image badge above
                  and in the Why Choose Us section below).
                */}
              </div>
            </RevealRight>
          </div>
        </div>
      </section>

      {/* ─── VISION & MISSION ──────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid md:grid-cols-2 gap-8" baseDelay={0} step={200}>
            {[
              {
                bg: 'bg-gradient-to-r from-blue-600 via-blue-700 to-teal-600',
                Icon: Target,
                title: 'Our Vision',
                text: '"To be a trusted global partner empowering businesses and individuals through seamless financial solutions and reliable delivery services connecting lives, one transaction at a time."',
                textColor: 'text-blue-100',
              },
              {
                bg: 'bg-gradient-to-br from-gray-800 to-gray-900',
                Icon: TrendingUp,
                title: 'Our Mission',
                text: '"At True Life Global, we deliver expert accounting, auditing, tax, and courier services — simplifying compliance and empowering businesses to grow with confidence."',
                textColor: 'text-gray-300',
              },


            ].map(({ bg, Icon, title, text, textColor }, i) => (
              <div
                key={i}
                className={`relative overflow-hidden ${bg} text-white p-10 lg:p-12 rounded-2xl space-y-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-400`}
              >
                <FloatingBubbles variant="dark" count={3} />
                <div className="relative z-10 w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="relative z-10 text-3xl lg:text-4xl font-semibold">{title}</h3>
                <p className={`relative z-10 ${textColor} text-base lg:text-lg leading-relaxed`}>{text}</p>
              </div>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ─── SERVICES ──────────────────────────────────────────────────────── */}
      <section id="services" className="relative overflow-hidden py-24 bg-gray-50">
        <FloatingBubbles variant="light" count={5} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl text-gray-900 font-semibold">Our Services</h2>
            {/* <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive business solutions tailored to your needs — from financial management and compliance to strategic tax planning and reliable courier services
            </p> */}
          </Reveal>
          <StaggerGrid className="grid md:grid-cols-2 lg:grid-cols-4 gap-6" baseDelay={100} step={110}>
            {[
              {
                Icon: BookOpen,
                title: 'Accounting & Bookkeeping',
                desc: 'Accurate, timely bookkeeping and financial record management to keep your accounts in order and ready for IRAS reporting.',
              },
              {
                Icon: FileCheck,
                title: 'Auditing Services',
                desc: 'Independent audits conducted with rigor and transparency, ensuring your financial statements meet Singapore regulatory standards.',
              },
              {
                Icon: BarChart3,
                title: 'Financial Advisory',
                desc: 'Practical financial planning and business advisory support to help you make informed decisions and grow with confidence.',
              },
              {
                Icon: Truck,
                title: 'Courier Services',
                desc: 'Reliable document and parcel delivery within Singapore ideal for businesses needing secure, time-sensitive courier solutions.',
              },
            ].map(({ Icon, title, desc }, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-xl border border-gray-200 hover:border-teal-400 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group cursor-default"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-teal-50 rounded-xl flex items-center justify-center mb-4 group-hover:from-blue-600 group-hover:to-teal-500 group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">{title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ─── ENGAGEMENT MODEL ──────────────────────────────────────────────── */}
      <section id="engagement" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl text-gray-900 font-semibold">How We Work</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our structured engagement model ensures seamless collaboration and exceptional results
            </p>
          </Reveal>
          <StaggerGrid className="grid md:grid-cols-4 gap-8" baseDelay={0} step={180}>
            {[
              {
                number: '01',
                title: 'Understanding Your Requirements',
                desc: 'Deep discovery sessions to understand your business goals, accounting needs, and compliance requirements',
              },
              {
                number: '02',
                title: 'Structured Financial Review',
                desc: 'Comprehensive assessment of your current financial systems, processes, and regulatory status',
              },
              {
                number: '03',
                title: 'Compliance & Execution',
                desc: 'Implementation of ACRA-compliant accounting, audit, tax, or courier solutions with precision and care',
              },
              {
                number: '04',
                title: 'Continuous Advisory & Support',
                desc: 'Ongoing partnership with proactive guidance and responsive support for your Singapore business',
              },
            ].map((step, i) => (
              <div key={i} className="relative group">
                <div className="space-y-4 p-6 rounded-xl hover:bg-gradient-to-br hover:from-blue-50 hover:to-teal-50 transition-all duration-300 hover:-translate-y-1">
                  <div className="text-7xl font-bold bg-gradient-to-br from-blue-200 to-teal-200 bg-clip-text text-transparent group-hover:from-blue-400 group-hover:to-teal-400 transition-all">
                    {step.number}
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900">{step.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute top-12 -right-4 h-0.5 w-8 bg-gradient-to-r from-blue-200 to-teal-200" />
                )}
              </div>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ─── FOUNDER / DIRECTOR ─────────────────────────────────────────────── */}
      <section
        id="founder"
        className="relative py-24 bg-gradient-to-br from-gray-50 via-blue-50 to-teal-50 overflow-hidden"
      >
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="founder-shape founder-shape-1" />
          <div className="founder-shape founder-shape-2" />
          <div className="founder-shape founder-shape-3" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <RevealLeft>
              <div className="relative isolate flex justify-center">
                <div
                  className="absolute w-[340px] h-[340px] rounded-full"
                  style={{
                    background: 'conic-gradient(from 0deg, #2563eb, #14b8a6, #8b5cf6, #2563eb)',
                    mask: 'radial-gradient(circle, transparent 62%, black 64%)',
                    WebkitMask: 'radial-gradient(circle, transparent 62%, black 64%)',
                    animation: 'slowSpin 26s linear infinite',
                  }}
                />
                <div className="relative z-10 w-[240px] h-[240px] rounded-full overflow-hidden shadow-2xl bg-white">
                  <img src={founderImg} className="w-full h-full object-cover object-top" />
                </div>
              </div>
            </RevealLeft>

            <RevealRight delay={200}>
              <div className="space-y-6">
                <span className="inline-block px-4 py-2 text-sm font-medium rounded-full border border-blue-600 text-blue-600">
                  Leadership
                </span>

                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">Director</h2>

                {/*
                  NOTE: Director name updated and "Singapore Citizen" pill badge removed
                  per request.
                */}
                <h3 className="text-2xl lg:text-3xl font-semibold text-blue-600">
                  Katijah Beebi Binte Mohamed Hanifa
                </h3>

                <div className="space-y-4 text-base text-gray-600 leading-relaxed pt-4">
                  <h4 className="text-2xl font-semibold text-gray-900">Founder &amp; CEO</h4>

                  <p className="text-lg font-medium text-blue-600">Soundarrajan Vaithiyanathan</p>

                  <p>
                    Soundarrajan Vaithiyanathan is the visionary Founder and Chief Executive Officer of True Life Global
                    Pte. Ltd., a Singapore-incorporated company delivering integrated accounting and logistics services.
                    With over 14 years of progressive financial and operations experience across multinational corporations
                    in Singapore and India, he brings deep expertise in financial management, compliance, and business
                    operations to every client engagement.
                  </p>

                  <p>
                    His professional journey spans industry leaders including Genpact, Capgemini, Teleperformance, and
                    Rohlig Blue Service, where he managed high-volume financial transactions, led cross-functional teams,
                    and implemented SAP ERP systems across global business environments. He is a certified US GAAP
                    professional from Ernst &amp; Young (2026) and holds a Master of Business Administration (MBA),
                    reinforcing his commitment to professional excellence.
                  </p>

                  <p>
                    Driven by a passion for empowering SMEs and individuals with reliable financial guidance and seamless
                    logistics solutions, Soundarrajan founded True Life Global to bridge the gap between professional
                    financial services and everyday business needs in Singapore.
                  </p>
                </div>
              </div>
            </RevealRight>
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─────────────────────────────────────────────────── */}
      <section id="why-choose-us" className="relative overflow-hidden py-24 bg-white">
        <FloatingBubbles variant="light" count={5} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl text-gray-900 font-semibold">Why Choose True Life Global Pte. Ltd.?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              A Singapore-registered company delivering trusted financial expertise and reliable courier support for
              modern businesses.
            </p>
          </Reveal>

          <StaggerGrid className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" baseDelay={0} step={100}>
            {[
              {
                Icon: Shield,
                title: 'Officially Registered in Singapore',
                desc: 'True Life Global Pte. Ltd. is a legitimate ACRA-registered private limited company (UEN: 202626385E), incorporated on 11 June 2026. You are working with a real, accountable business you can trust.',
              },
              {
                Icon: Briefcase,
                title: 'Two Essential Services Under One Roof',
                desc: 'We provide Accounting, Auditing & Tax Consultancy together with Courier & Delivery Services, giving your business one dependable partner for both financial and logistics support.',
              },
              {
                Icon: CheckCircle,
                title: 'Fully Compliant & Accountable',
                desc: 'As a Singapore-registered company, we operate in line with ACRA and IRAS requirements, ensuring your finances and deliveries are managed with compliance, care, and professionalism.',
              },
              {
                Icon: DollarSign,
                title: 'Transparent & Affordable Pricing',
                desc: 'No hidden charges and no unexpected costs. We offer clear, competitive pricing tailored for SMEs, startups, and growing businesses in Singapore.',
              },
              {
                Icon: TrendingUp,
                title: 'Fast & Reliable Operations',
                desc: "Whether it's handling tax submissions or delivering important documents, we work around your deadlines with speed, reliability, and attention to detail.",
              },
              {
                Icon: Globe,
                title: 'Built for Singapore Businesses',
                desc: 'We understand the local business environment, from GST and ACRA compliance to last-mile delivery across Singapore. We provide practical solutions that match real business needs.',
              },
            ].map(({ Icon, title, desc }, i) => (
              <div
                key={i}
                className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-xl hover:from-blue-50 hover:to-teal-50 hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-teal-50 rounded-xl flex items-center justify-center mb-6 group-hover:from-blue-600 group-hover:to-teal-500 group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">{title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ─── CAREERS ───────────────────────────────────────────────────────── */}
      <section id="careers" className="relative overflow-hidden py-24 bg-gradient-to-b from-white via-gray-50 to-white">
        <FloatingBubbles variant="light" count={4} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-teal-50 text-blue-700 text-sm font-medium mb-5 shadow-sm">
              <Briefcase className="w-4 h-4" />
              Careers
            </div>
            <h2 className="text-4xl lg:text-5xl text-gray-900 leading-tight font-semibold">Join True Life Global Pte. Ltd.</h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              A place to grow, learn, and build a meaningful career backed by real-world Singapore business exposure.
            </p>
          </Reveal>

          <div className="grid lg:grid-cols-2 gap-10 items-stretch">
            <RevealLeft delay={100}>
              <div className="relative h-full">
                <div
                  className="absolute -inset-1 bg-gradient-to-br from-blue-200/30 to-teal-200/30 blur-2xl"
                  style={{ borderRadius: 28 }}
                />
                <div
                  className="relative bg-white/90 backdrop-blur-xl border border-gray-200 shadow-[0_10px_40px_rgba(0,0,0,0.06)] p-8 lg:p-10 h-full transition-all duration-500 hover:shadow-[0_20px_60px_rgba(0,0,0,0.10)]"
                  style={{ borderRadius: 28 }}
                >
                  <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 tracking-tight">
                    More than a job , it's an opportunity.
                  </h3>

                  <div className="mt-5 space-y-4 text-sm text-gray-600 leading-relaxed">
                    <p>
                      Becoming a part of True Life Global Pte. Ltd. is not merely about securing employment; it is about
                      building your career in a Singapore-registered, ACRA-compliant professional services environment.
                    </p>
                    <p>
                      Whether you are an experienced professional or a recent graduate eager to launch your career, True
                      Life Global presents outstanding prospects for growth in accounting, tax, and business services.
                    </p>
                    <p className="text-gray-800 font-medium">Take the first step towards a fulfilling career with us.</p>
                  </div>

                  <StaggerGrid className="mt-8 grid grid-cols-1 gap-4" baseDelay={300} step={100}>
                    {[
                      {
                        Icon: Rocket,
                        title: 'Growth & Learning',
                        desc: 'Structured support, guidance, and skill development in Singapore accounting.',
                      },
                      {
                        Icon: BadgeCheck,
                        title: 'Real Exposure',
                        desc: 'Hands-on work across ACRA-compliant accounting and courier operations.',
                      },
                      {
                        Icon: GraduationCap,
                        title: 'Mentorship',
                        desc: 'Learn alongside experienced Singapore business professionals.',
                      },
                    ].map(({ Icon, title, desc }, idx) => (
                      <div
                        key={idx}
                        className="border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                        style={{ borderRadius: 22 }}
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className="w-12 h-12 bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center shadow-md flex-shrink-0"
                            style={{ borderRadius: 16 }}
                          >
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div className="space-y-1.5">
                            <div className="text-sm font-semibold text-gray-900">{title}</div>
                            <div className="text-sm text-gray-600 leading-relaxed">{desc}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </StaggerGrid>

                  <div className="mt-12 pt-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button
                        onClick={() => scrollToSection('contact')}
                        className="group btn-shine relative overflow-hidden px-7 py-4 font-semibold text-white shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex-1 text-sm"
                        style={{ borderRadius: 18 }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-700 to-teal-600" />
                        <div className="relative flex items-center justify-center gap-2">
                          <span>Apply / Get in Touch</span>
                          <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </RevealLeft>

            <RevealRight delay={200}>
              <div className="relative h-full">
                <div
                  className="absolute -inset-1 bg-gradient-to-br from-blue-200/30 to-teal-200/30 blur-2xl"
                  style={{ borderRadius: 28 }}
                />
                <div
                  className="relative overflow-hidden border border-gray-200 shadow-[0_12px_40px_rgba(0,0,0,0.08)] h-full min-h-[720px] transition-all duration-500 hover:shadow-[0_20px_60px_rgba(0,0,0,0.14)]"
                  style={{ borderRadius: 28 }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80"
                    alt="Careers at True Life Global"
                    className="w-full h-full object-cover object-center scale-[1.01] hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-gray-900/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                    <div className="text-white text-xl lg:text-2xl font-semibold leading-tight">Learn. Build. Lead.</div>
                    <div className="text-white/85 mt-2 text-sm leading-relaxed max-w-xl">
                      Work with a team that values discipline, compliance, and continuous improvement.
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      {[
                        { label: 'Mentorship', Icon: GraduationCap },
                        { label: 'Collaboration', Icon: Users2 },
                        { label: 'Career Growth', Icon: Rocket },
                      ].map(({ label, Icon }) => (
                        <div
                          key={label}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-sm transition-all duration-300 hover:bg-white/20"
                        >
                          <Icon className="w-4 h-4" />
                          {label}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </RevealRight>
          </div>

        </div>
      </section>

      <section
        className="relative overflow-hidden py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-teal-600 text-white"
        data-animate="trust"
      >
        <FloatingBubbles variant="dark" count={6} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 opacity-100 translate-y-0">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl font-semibold">Trusted by Businesses Worldwide</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">Our commitment to excellence drives everything we do</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'Compliance Driven', desc: 'Regulatory excellence' },
              { icon: FileCheck, title: 'Confidentiality Assured', desc: 'Data protection guaranteed' },
              { icon: Globe, title: 'Global Experience', desc: 'International expertise' },
              { icon: Award, title: 'Process Excellence', desc: 'Best-in-class standards' },
            ].map((item, index) => (
              <div key={index} className="text-center space-y-4 group hover:-translate-y-2 transition-transform duration-300">
                <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto backdrop-blur-sm group-hover:bg-white/30 transition-colors">
                  <item.icon className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-semibold">{item.title}</h4>
                <p className="text-sm text-blue-100">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS (auto-scrolling marquee) ─────────────────────────── */}
      <section className="relative overflow-hidden py-24 bg-white">
        <FloatingBubbles variant="light" count={4} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl text-gray-900 font-semibold">Client Testimonials</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              What our clients say about True Life Global Pte. Ltd.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div className="marquee relative z-10">
            <div className="marquee-track">
              {[
                {
                  quote:
                    'True Life Global transformed our financial operations with meticulous attention to detail and compliance-first approach. Their ACRA registration gave us full confidence in every engagement.',
                  name: 'Michael Chen',
                },
                {
                  quote:
                    'The professionalism demonstrated by True Life Global is exceptional. They handled our GST filing and tax consultancy with deep knowledge of Singapore IRAS regulations.',
                  name: 'Sarah Thompson',
                },
                {
                  quote:
                    'Working with True Life Global has been a game-changer for our Singapore business. Their transparent pricing and ACRA-registered status make them a trusted partner in our success.',
                  name: 'David Lim',
                },
              ]
                .concat([
                  {
                    quote:
                      'True Life Global transformed our financial operations with meticulous attention to detail and compliance-first approach. Their ACRA registration gave us full confidence in every engagement.',
                    name: 'Michael Chen',
                  },
                  {
                    quote:
                      'The professionalism demonstrated by True Life Global is exceptional. They handled our GST filing and tax consultancy with deep knowledge of Singapore IRAS regulations.',
                    name: 'Sarah Thompson',
                  },
                  {
                    quote:
                      'Working with True Life Global has been a game-changer for our Singapore business. Their transparent pricing and ACRA-registered status make them a trusted partner in our success.',
                    name: 'David Lim',
                  },
                ])
                .map(({ quote, name }, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0 bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-2xl border border-gray-200 hover:border-teal-300 hover:shadow-xl transition-all duration-300"
                    style={{ width: 360 }}
                  >
                    <div className="mb-6">
                      <Quote className="w-10 h-10 text-blue-600 opacity-50" />
                    </div>
                    <p
                      className="text-sm text-gray-700 leading-relaxed mb-6 italic"
                      style={{
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      "{quote}"
                    </p>
                    <div className="border-t border-gray-200 pt-6">
                      <div className="font-semibold text-gray-900 text-sm">{name}</div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </Reveal>
      </section>
      {/* ─── INSIGHTS ──────────────────────────────────────────────────────── */}
      <section id="insights" className="relative overflow-hidden py-24 bg-gray-50" data-animate="insights">
        <FloatingBubbles variant="light" count={4} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 opacity-100 translate-y-0">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl text-gray-900 font-semibold">Key Insights</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              What sets us apart in the accounting and advisory landscape
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: BadgeCheck,
                title: 'Compliance-First',
                desc: 'Every process designed with regulatory requirements at the core, ensuring your business meets all statutory obligations with confidence and precision.',
              },
              {
                icon: Handshake,
                title: 'Transparent Pricing',
                desc: 'Clear cost structures with no hidden fees or unexpected charges, providing complete financial clarity and predictable engagement costs.',
              },
              {
                icon: BarChart3,
                title: 'Monthly Discipline',
                desc: 'Consistent monthly close processes for reliable financial insights, timely reporting cycles, and proactive financial management.',
              },
              {
                icon: Sparkles,
                title: 'Personalized Service',
                desc: 'Tailored solutions that adapt to your unique business requirements, growth trajectory, and evolving compliance needs.',
              },
            ].map((insight, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl border-2 border-gray-200 hover:border-teal-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-teal-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <insight.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">{insight.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{insight.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ───────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl text-gray-900 font-semibold">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Quick answers to common questions about our services</p>
          </Reveal>

          <StaggerGrid className="space-y-4" baseDelay={0} step={80}>
            {[
              {
                question: 'What services do you provide?',
                answer:
                  'We offer comprehensive accounting and compliance services including bookkeeping, AP/AR management, reconciliation, GST services, payroll processing, ACRA compliance, audit support, and specialized logistics accounting.',
              },
              {
                question: 'Do you support international clients?',
                answer:
                  'Yes, we work with businesses expanding globally. Our team has extensive experience with multinational corporations and cross-border accounting requirements, particularly for Singapore and Asia-Pacific.',
              },
              {
                question: 'How do you ensure compliance?',
                answer:
                  'Compliance is at the core of everything we do. We maintain up-to-date knowledge of regulatory requirements, implement robust internal controls, follow industry best practices, and conduct regular reviews.',
              },
              {
                question: 'How do we get started?',
                answer:
                  "Getting started is simple. Contact us through our website or email, and we'll schedule an initial consultation to understand your requirements. We'll then provide a tailored proposal with transparent pricing.",
              },
              {
                question: 'What industries do you specialize in?',
                answer:
                  "We have particular expertise in logistics, technology, professional services, and businesses undergoing international expansion. Our founder's extensive multinational experience enables specialized industry solutions.",
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-teal-300 hover:shadow-md transition-all duration-300"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  className="w-full p-6 flex items-center justify-between gap-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-100 to-teal-50 rounded-lg flex items-center justify-center mt-1">
                      {expandedFaq === i ? (
                        <ChevronUp className="w-5 h-5 text-blue-600" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-blue-600" />
                      )}
                    </div>
                    <h4 className="text-base font-semibold text-gray-900 flex-1">{faq.question}</h4>
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-400 ease-in-out ${expandedFaq === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                >
                  <div className="px-6 pb-6 pl-16">
                    <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ─── CONTACT ───────────────────────────────────────────────────────── */}
      <section id="contact" className="relative overflow-hidden py-24 bg-white">
        <FloatingBubbles variant="light" count={4} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <RevealLeft>
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl lg:text-5xl text-gray-900 font-semibold">Get in Touch</h2>
                  <p className="text-xl text-gray-600">
                    Reach out for a free consultation. We respond within 1 business day.
                  </p>
                </div>
                <div className="space-y-6">
                  {[
                    { Icon: Mail, label: 'Email', content: <span className="text-sm text-gray-600">To be confirmed</span> },
                    { Icon: Phone, label: 'Phone', content: <span className="text-sm text-gray-600">To be confirmed</span> },
                    {
                      Icon: MapPin,
                      label: 'Registered Office',
                      content: (
                        <span className="text-sm text-gray-600">1003 Toa Payoh Industrial Park, #07-1501, Singapore 319075</span>
                      ),
                    },
                    {
                      Icon: Clock,
                      label: 'Operating Hours',
                      content: <span className="text-sm text-gray-600">Mon–Fri: 9:00 AM – 6:00 PM | Sat: 9:00 AM – 1:00 PM</span>,
                    },
                  ].map(({ Icon, label, content }, i) => (
                    <div key={i} className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-300">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-teal-50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:from-blue-600 group-hover:to-teal-500 transition-colors">
                        <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 mb-1 text-sm">{label}</div>
                        {content}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealLeft>

            <RevealRight delay={150}>
              <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 lg:p-10 rounded-2xl hover:shadow-lg transition-shadow duration-300 border border-gray-200">
                {formSuccess && (
                  <div className="bg-green-100 border border-green-300 text-green-800 px-4 py-3 rounded-lg text-sm animate-fadeIn mb-6">
                    ✅ Your message has been submitted. We'll respond within 1 business day.
                  </div>
                )}
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const form = e.target;
                    const formData = new FormData(form);
                    await fetch('https://formsubmit.co/ajax/placeholder@truelifeglobal.com.sg', {
                      method: 'POST',
                      body: formData,
                    });
                    form.reset();
                    setFormSuccess(true);
                    setTimeout(() => setFormSuccess(false), 5000);
                  }}
                  className="space-y-6"
                >
                  <input type="hidden" name="_subject" value="New Enquiry — True Life Global Pte. Ltd." />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_template" value="table" />
                  {[
                    { id: 'name', label: 'Full Name *', type: 'text', required: true, placeholder: 'Your name' },
                    { id: 'email', label: 'Email Address *', type: 'email', required: true, placeholder: 'your@email.com' },
                    { id: 'company', label: 'Company Name', type: 'text', required: false, placeholder: 'Your company' },
                    {
                      id: 'service',
                      label: 'Service Needed',
                      type: 'text',
                      required: false,
                      placeholder: 'e.g. Accounting, Tax, Courier...',
                    },
                  ].map(({ id, label, type, required, placeholder }) => (
                    <div key={id}>
                      <label htmlFor={id} className="block text-sm font-semibold text-gray-900 mb-2">
                        {label}
                      </label>
                      <input
                        type={type}
                        id={id}
                        name={id}
                        required={required}
                        placeholder={placeholder}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all bg-white text-sm"
                      />
                    </div>
                  ))}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell us about your requirements..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none transition-all bg-white text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-shine relative overflow-hidden w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-4 rounded-lg hover:from-blue-700 hover:to-teal-700 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 font-semibold text-sm"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </RevealRight>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ────────────────────────────────────────────────────────── */}
      <footer className="relative overflow-hidden bg-gray-900 text-gray-300 py-16">
        <FloatingBubbles variant="dark" count={3} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="space-y-6 flex flex-col items-center text-center">
                <div>
                  <div className="text-white font-semibold text-base">True Life Global Pte. Ltd.</div>
                  <div className="text-xs text-gray-400">Singapore</div>
                </div>

                <p className="text-sm text-gray-400 leading-relaxed max-w-xl">
                  A specialized advisory and accounting firm committed to delivering enduring value through precision,
                  compliance, and strategic clarity. Based in Singapore, serving clients worldwide.
                </p>
                <div
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-800/60 border border-gray-700 text-xs text-teal-400"
                  style={{ borderRadius: 999 }}
                >
                  <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Quick Links</h4>
              <div className="space-y-3">
                {[
                  ['Home', 'home'],
                  ['About Us', 'about'],
                  ['Services', 'services'],
                  ['How We Work', 'engagement'],
                  ['Director', 'founder'],
                  ['Careers', 'careers'],
                  ['Contact', 'contact'],
                ].map(([lbl, id]) => (
                  <button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className="group flex items-center gap-2 text-gray-400 hover:text-teal-400 transition-all duration-300 text-sm"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-teal-400 transition-all duration-300" />
                    <span>{lbl}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Services</h4>
              <div className="space-y-3 text-sm">
                {['Accounting & Bookkeeping', 'Auditing Services', 'Tax Consultancy', 'Courier Services'].map((service) => (
                  <div key={service} className="flex items-center gap-2 text-gray-400 hover:text-gray-200 transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-600 flex-shrink-0" />
                    {service}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 space-y-2 text-center">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-2 max-w-7xl mx-auto">
              <div className="text-sm text-gray-600">
                © 2026 True Life Global Pte. Ltd. All rights reserved. Singapore Jurisdiction.
              </div>
              <div className="flex gap-6 text-sm">
                <button className="text-gray-400 hover:text-teal-400 transition-colors">Privacy Policy</button>
                <button className="text-gray-400 hover:text-teal-400 transition-colors">Terms of Service</button>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* ─── BACK TO TOP ───────────────────────────────────────────────────── */}
      {scrolled && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="back-to-top fixed bottom-6 right-6 z-50 w-12 h-12 flex items-center justify-center text-white shadow-lg hover:-translate-y-1 transition-all duration-300"
          style={{ borderRadius: 14, background: 'linear-gradient(135deg,#2563eb,#14b8a6)' }}
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}

      {/* ─── STYLES ────────────────────────────────────────────────────────── */}
      <style>{`
        .hero-card-enter { animation: heroSlideIn 1s cubic-bezier(.4,0,.2,1) both; }
        @keyframes heroSlideIn { from{opacity:0;transform:translateX(-48px) translateY(20px);} to{opacity:1;transform:translateX(0) translateY(0);} }
        .hero-text-transition { animation: textFadeUp 0.7s cubic-bezier(.4,0,.2,1) both; }
        @keyframes textFadeUp { from{opacity:0;transform:translateY(14px);} to{opacity:1;transform:translateY(0);} }

        .hero-orb { position:absolute;border-radius:50%;pointer-events:none;background:rgba(255,255,255,0.06); }
        .hero-orb-1 { width:320px;height:320px;top:-80px;right:10%;animation:floatOrb 14s ease-in-out infinite; }
        .hero-orb-2 { width:200px;height:200px;bottom:10%;right:20%;animation:floatOrb 10s ease-in-out infinite reverse; }
        .hero-orb-3 { width:140px;height:140px;top:30%;left:5%;animation:floatOrb 18s ease-in-out infinite 3s; }

        .founder-shape { position:absolute;border-radius:50%;pointer-events:none; }
        .founder-shape-1 { width:400px;height:400px;top:-100px;right:-80px;background:rgba(37,99,235,0.06);animation:floatOrb 20s ease-in-out infinite; }
        .founder-shape-2 { width:260px;height:260px;bottom:-60px;left:5%;background:rgba(20,184,166,0.07);animation:floatOrb 16s ease-in-out infinite reverse; }
        .founder-shape-3 { width:160px;height:160px;top:40%;left:45%;background:rgba(139,92,246,0.05);animation:floatOrb 12s ease-in-out infinite 4s; }

        @keyframes floatOrb { 0%{transform:translate(0,0);} 50%{transform:translate(20px,-25px);} 100%{transform:translate(0,0);} }
        @keyframes slowSpin { from{transform:rotate(0deg);} to{transform:rotate(360deg);} }
        @keyframes fadeIn { from{opacity:0;} to{opacity:1;} }
        .animate-fadeIn { animation:fadeIn 0.6s ease-out; }

        .cta-primary { background:linear-gradient(90deg,rgba(37,99,235,1),rgba(20,184,166,1));color:#fff;transition:transform 0.25s ease,box-shadow 0.25s ease; }
        .cta-secondary { background:rgba(255,255,255,0.10);border:1px solid rgba(255,255,255,0.26);color:#fff;transition:transform 0.25s ease,box-shadow 0.25s ease; }
        .cta-primary:hover,.cta-primary:active { transform:translateY(-3px) scale(1.03);box-shadow:0 18px 45px rgba(20,184,166,0.45); }
        .cta-secondary:hover,.cta-secondary:active { transform:translateY(-3px) scale(1.03);box-shadow:0 14px 36px rgba(0,0,0,0.35); }

        .btn-shine { position:relative; }
        .btn-shine::after {
          content:'';position:absolute;inset:0;pointer-events:none;border-radius:inherit;
          background:linear-gradient(120deg,transparent 30%,rgba(255,255,255,0.35) 50%,transparent 70%);
          transform:translateX(-130%);transition:transform 0.7s ease;
        }
        .btn-shine:hover::after { transform:translateX(130%); }

        .nav-item { position:relative;display:inline-flex;flex-direction:column;align-items:center;padding:6px 12px 8px;border-radius:8px;background:transparent;border:none;cursor:pointer;transition:background 0.2s ease; }
        .nav-item:hover { background:rgba(255,255,255,0.12); }
        .nav-label { font-size:13.5px;font-weight:500;color:rgba(255,255,255,0.75);letter-spacing:0.01em;white-space:nowrap;transition:color 0.2s ease;line-height:1; }
        .nav-item:hover .nav-label { color:#ffffff; }
        .nav-label--active { color:#ffffff !important;font-weight:700; }
        .nav-underline { display:block;margin-top:4px;height:3px;width:0;border-radius:2px;background:#ffffff;transition:width 0.3s cubic-bezier(.4,0,.2,1),opacity 0.3s ease;opacity:0; }
        .nav-item:hover .nav-underline { width:16px;opacity:0.5; }
        .nav-underline--active { width:24px !important;opacity:1 !important;background:#7dd3fc; }
        .nav-cta-btn { display:inline-flex;align-items:center;gap:7px;padding:8px 18px;border-radius:999px;background:rgba(255,255,255,0.18);border:1.5px solid rgba(255,255,255,0.45);color:#ffffff;font-size:13.5px;font-weight:600;letter-spacing:0.01em;cursor:pointer;transition:background 0.2s ease,border-color 0.2s ease,transform 0.2s ease,box-shadow 0.2s ease;white-space:nowrap; }
        .nav-cta-btn:hover { background:rgba(255,255,255,0.28);border-color:rgba(255,255,255,0.75);transform:translateY(-2px);box-shadow:0 6px 20px rgba(0,0,0,0.2); }
        nav, nav * { list-style:none !important;list-style-type:none !important; }

        .marquee {
          overflow:hidden;
          -webkit-mask-image:linear-gradient(to right, transparent, #000 6%, #000 94%, transparent);
          mask-image:linear-gradient(to right, transparent, #000 6%, #000 94%, transparent);
        }
        .marquee-track {
          display:flex;gap:2rem;width:max-content;padding:0 2rem;
          animation:marqueeScroll 38s linear infinite;
        }
        .marquee:hover .marquee-track { animation-play-state:paused; }
        @keyframes marqueeScroll { from{transform:translateX(0);} to{transform:translateX(-50%);} }

        .back-to-top { animation:fadeIn 0.4s ease-out; }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation:none; }
          .hero-orb,.founder-shape { animation:none; }
        }

        html { scroll-behavior:smooth; }
      `}</style>
    </div>
  );
}