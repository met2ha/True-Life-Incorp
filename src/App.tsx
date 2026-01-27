import { useState, useEffect } from 'react';
import {
  Menu, X, ChevronDown, Building2, BookOpen, Calculator,
  FileCheck, DollarSign, Users, TrendingUp, Award, Shield,
  CheckCircle, Globe, Target, Heart, Lightbulb, Scale,
  Phone, Mail, Linkedin, MapPin, ArrowRight, Quote, ChevronUp, Sparkles, BadgeCheck, BarChart3, Handshake, CheckCircle2, Briefcase, GraduationCap, Rocket, Users2
} from 'lucide-react';
import { useRef } from "react";
import markLogo from './components/Img/true-life-mark-64.png';
import founderImg from './components/Img/Img-founder.jpeg';
import watermarkLogo from './components/Img/True-life-full-logo.jpeg';
import sg1 from "./components/Img/sg-1.jpg";
import sg2 from "./components/Img/sg-2.jpg";
import sg3 from "./components/Img/sg-3.jpg";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const isFirstRender = useRef(true);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const heroSlides = [
    { img: sg1, title: "Singapore", subtitle: "Clarity Today. Growth Tomorrow", pos: "center 30%" },
    { img: sg2, title: "Marina Bay", subtitle: "Accounting & Compliance for growing businesses", pos: "center 30%" },
    { img: sg3, title: "Global Finance", subtitle: "Precision, compliance, and confidence every month", pos: "center 30%" },
  ];
  const [heroIndex, setHeroIndex] = useState(0);

  const [bgPrev, setBgPrev] = useState(heroSlides[0].img);
  const [bgCurrent, setBgCurrent] = useState(heroSlides[0].img);
  const [bgFading, setBgFading] = useState(false);


  useEffect(() => {
    heroSlides.forEach(s => {
      const im = new Image();
      im.src = s.img;
    });
  }, []);


  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return; // 🚫 skip animation on first load
    }

    setBgPrev(bgCurrent);
    setBgCurrent(heroSlides[heroIndex].img);
    setBgFading(true);

    const t = setTimeout(() => setBgFading(false), 1500);
    return () => clearTimeout(t);
  }, [heroIndex]);
  useEffect(() => {
    const t = setInterval(() => {
      setHeroIndex((p) => (p + 1) % heroSlides.length);
    }, 8000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      const sections = document.querySelectorAll('section[id]');
      const scrollPosition = window.scrollY + 100;

      sections.forEach(section => {
        const sectionTop = (section as HTMLElement).offsetTop;
        const sectionHeight = (section as HTMLElement).offsetHeight;
        const sectionId = section.getAttribute('id') || '';

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(sectionId);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('data-animate') || '';
          setVisibleSections(prev => new Set([...prev, id]));
        }
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('[data-animate]');
    animatedElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white relative overflow-x-hidden">
      <div className="relative z-10">
        <header
          className={`fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50 transition-all duration-300 ${scrolled ? 'shadow-md' : 'shadow-sm'
            }`}
        >
          <nav className="max-w-[1400px] mx-auto px-6">

            <div className="flex justify-between items-center h-20">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-white shadow-md border border-gray-200 flex items-center justify-center">
                  <img
                    src={markLogo}
                    alt="True Life Incorporation"
                    className="w-full h-full object-contain p-1"
                  />
                </div>
                <div>
                  <div className="text-gray-900 font-semibold tracking-tight">True Life Incorporation</div>
                  <div className="text-xs text-gray-500"> Clarity Today. Growth Tomorrow.</div>
                </div>
              </div>

              <div className="hidden lg:flex items-center gap-6 whitespace-nowrap flex-1 justify-center">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About Us' },
                  { id: 'services', label: 'Services' },
                  { id: 'engagement', label: 'Engagement' },
                  { id: 'founder', label: 'Founder' },
                  { id: 'why-choose-us', label: 'Why Us' },
                  { id: 'careers', label: 'Careers' },
                  { id: 'insights', label: 'Insights' },
                  { id: 'values', label: 'Values' },
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-sm px-2 pt-2 pb-2 transition-all duration-300 whitespace-nowrap
    border-b-2
    ${activeSection === item.id
                        ? "text-blue-600 font-medium border-blue-600"
                        : "text-gray-600 border-transparent hover:text-gray-900 hover:border-blue-400"
                      }`}
                  >
                    {item.label}
                  </button>

                ))}
                <button
                  onClick={() => scrollToSection('contact')}
                  className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 hover:shadow-md transition-all duration-300 text-sm font-medium inline-flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  Contact Us
                </button>
              </div>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {isMenuOpen && (
              <div className="lg:hidden py-4 border-t border-gray-200 animate-fadeIn">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About Us' },
                  { id: 'services', label: 'Services' },
                  { id: 'engagement', label: 'Engagement' },
                  { id: 'founder', label: 'Founder' },
                  { id: 'why-choose-us', label: 'Why Us' },
                  { id: 'careers', label: 'Careers' },
                  { id: 'insights', label: 'Insights' },
                  { id: 'values', label: 'Values' },
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="block w-full text-left px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors rounded-lg"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </nav>
        </header>
      </div>

      {/* HERO SECTION (UPDATED) */}
      <section id="home" className="pt-20 relative overflow-hidden">
        <div
          className="relative"
          style={{
            height: isMobile
              ? "clamp(360px, 70vh, 480px)" // 📱 MOBILE
              : "clamp(560px, calc(100svh - 80px), 820px)", // 💻 DESKTOP
          }}
        >
          {/* BACKGROUND (cross-fade) */}
          <div className="absolute inset-0">
            <img
              src={bgPrev}
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                opacity: bgFading ? 0 : 1,
                transition: "opacity 1500ms ease-in-out",
                objectPosition: isMobile
                  ? "center 20%"
                  : heroSlides[heroIndex]?.pos || "center",
              }}
            />

            <img
              src={bgCurrent}
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                opacity: bgFading ? 1 : 0,
                transition: "opacity 1500ms ease-in-out",
                objectPosition: isMobile
                  ? "center 20%"
                  : heroSlides[heroIndex]?.pos || "center",
              }}
            />

            {/* Overlay for readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
          </div>

          <div className="relative z-10 h-full">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 h-full">
              <div className="h-full grid lg:grid-cols-[520px_1fr] items-center">

                {/* CONTENT WRAPPER — ONLY MOVED DOWN */}
                <div className="animate-slideInLeft flex justify-start pt-28 sm:pt-32 lg:pt-0">

                  {/* CARD — ONLY SPACING ADJUSTED */}
                  <div
                    className="
            rounded-3xl shadow-2xl
            p-6 sm:p-7 lg:p-10
            space-y-7
          "
                    style={{
                      width: "min(560px, 94vw)",   // slightly wider = more air
                      background: "rgba(105, 118, 138, 0.65)",
                      border: "1px solid rgba(255,255,255,0.18)",
                      backdropFilter: "blur(6px)",
                      borderRadius: "20px",
                    }}
                  >
                    {/* BADGE — UNCHANGED */}
                    <div
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full
                       text-white text-xs sm:text-sm font-medium w-fit"
                      style={{
                        background: "rgba(255,255,255,0.12)",
                        border: "1px solid rgba(255,255,255,0.22)",
                      }}
                    >
                      Accounting & Compliance Services
                    </div>

                    {/* TITLE — SAME STYLE, MORE AIR */}
                    <h1
                      className="font-semibold text-white leading-[1.2]"
                      style={{
                        fontSize: isMobile
                          ? "clamp(1.4rem, 5vw, 1.8rem)"
                          : "clamp(1.6rem, 4vw, 2.4rem)",
                        textShadow: "0 8px 22px rgba(0,0,0,0.55)",
                      }}
                    >
                      {heroSlides[heroIndex].subtitle}
                    </h1>

                    {/* DESCRIPTION — MORE LINE BREATH */}
                    <p className="text-sm sm:text-base lg:text-lg text-white leading-relaxed max-w-[48ch]">
                      Accounting & Compliance Services for Businesses Expanding Globally
                    </p>

                    {/* CTA — EXACTLY AS YOU HAD */}
                    <div className="pt-3 flex flex-wrap items-center gap-3 sm:gap-4">
                      <button className="cta-primary px-6 py-3 rounded-xl font-semibold shadow-lg">
                        Get in Touch
                      </button>

                      <button className="cta-secondary px-6 py-3 rounded-xl font-semibold">
                        Our Services
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPANY OVERVIEW */}
      <section className="py-24 bg-white" data-animate="overview">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${visibleSections.has('overview') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
              True Life Incorporation
            </div>
            <p className="text-xl text-gray-600 leading-relaxed">
              True Life is a specialised advisory and accounting firm committed to delivering
              enduring value while building long-term, trusted client relationships. We operate
              with a client- and deal-centric approach, working seamlessly as an extension of
              our clients' teams.
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section id="about" className="py-24 bg-gray-50" data-animate="about">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${visibleSections.has('about') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl transform hover:scale-[1.02] transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80"
                  alt="Corporate Advisory Excellence"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 to-transparent"></div>
              </div>
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl text-gray-900">About Us</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                True Life Incorporation is driven by a culture of excellence, quality, and innovation.
                Our leadership team consists of carefully selected professionals with deep expertise
                in accounting, finance, and consulting, focused on precision, strategic clarity, and
                sustainable success.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We combine industry best practices with innovative solutions to deliver exceptional value to our clients,
                ensuring every engagement reflects our commitment to excellence.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="space-y-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-teal-300 hover:shadow-md transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-teal-50 rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="font-semibold text-gray-900">Excellence</div>
                  <div className="text-sm text-gray-600">Delivering quality in every engagement</div>
                </div>
                <div className="space-y-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-teal-300 hover:shadow-md transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-teal-50 rounded-lg flex items-center justify-center">
                    <Lightbulb className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="font-semibold text-gray-900">Innovation</div>
                  <div className="text-sm text-gray-600">Modern solutions for complex challenges</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="py-24 bg-white" data-animate="vision">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${visibleSections.has('vision') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-10 lg:p-12 rounded-2xl space-y-6 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-3xl lg:text-4xl font-semibold">Our Vision</h3>
              <p className="text-blue-100 text-lg leading-relaxed">
                To be a trusted global boutique advisory and accounting firm, recognized for
                delivering enduring value, strategic clarity, and excellence.
              </p>
            </div>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 text-white p-10 lg:p-12 rounded-2xl space-y-6 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h3 className="text-3xl lg:text-4xl font-semibold">Our Mission</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                To support clients through high-quality advisory and accounting services by acting
                as a seamless extension of their teams, delivering compliant and results-driven solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section id="services" className="py-24 bg-gray-50" data-animate="services">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${visibleSections.has('services') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl text-gray-900">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive accounting and compliance solutions tailored for your business needs
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: BookOpen,
                title: 'Bookkeeping',
                desc: 'Accurate and timely recording of all financial transactions to keep your books clean, compliant, and reporting-ready at all times.'
              },
              {
                icon: Calculator,
                title: 'AP / AR & Book Close',
                desc: 'End-to-end AP/AR management including invoice processing, payment tracking, collections, and month-end closing to support healthy cash flow.'
              },
              {
                icon: FileCheck,
                title: 'Reconciliation',
                desc: 'Regular bank, vendor, and customer reconciliations to match actual balances, detect discrepancies early, and maintain financial accuracy.'
              },
              {
                icon: DollarSign,
                title: 'GST Services',
                desc: 'GST registration, calculation, filing, and compliance support to prepare and submit GST returns accurately and on time in line with IRAS.'
              },
              {
                icon: CheckCircle,
                title: 'Year-End & Audit Support',
                desc: 'Smooth year-end closing, schedule preparation, and audit coordination for a clean and efficient reporting cycle.'
              },
              {
                icon: TrendingUp,
                title: 'Logistics Accounting Support',
                desc: 'Cost tracking, billing support, and finance process assistance tailored for logistics and supply chain businesses.'
              }
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl border border-gray-200 hover:border-teal-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-teal-50 rounded-xl flex items-center justify-center mb-6 group-hover:from-blue-600 group-hover:to-teal-500 group-hover:scale-110 transition-all duration-300">
                  <service.icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">{service.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENGAGEMENT MODEL */}
      <section
        id="engagement"
        className="py-24 bg-white"
        data-animate="engagement"
      >
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000
${visibleSections.has('engagement')
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
            }`}
        >
          {/* Header */}
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl text-gray-900">
              How We Work
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our structured engagement model ensures seamless collaboration and exceptional results
            </p>
          </div>


          {/* Steps */}
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                number: '01',
                title: 'Understanding Client Requirements',
                desc: 'Deep discovery sessions to understand your business goals and compliance needs',
              },
              {
                number: '02',
                title: 'Structured Financial Review',
                desc: 'Comprehensive assessment of your current financial systems and processes',
              },
              {
                number: '03',
                title: 'Compliance & Execution',
                desc: 'Implementation of compliant accounting solutions with precision and care',
              },
              {
                number: '04',
                title: 'Continuous Advisory & Support',
                desc: 'Ongoing partnership with proactive guidance and responsive support',
              },
            ].map((step, index) => (
              <div
                key={index}
                className={`relative group
  ${visibleSections.has('engagement')
                    ? 'animate-stepUp'
                    : 'opacity-0 translate-y-8'
                  }
`}
                style={{ animationDelay: `${index * 180}ms` }}
              >
                <div className="space-y-4 p-6 rounded-xl hover:bg-gradient-to-br hover:from-blue-50 hover:to-teal-50 transition-all duration-300">
                  <div className="text-7xl font-bold bg-gradient-to-br from-blue-100 to-teal-100 bg-clip-text text-transparent group-hover:from-blue-200 group-hover:to-teal-200 transition-all">
                    {step.number}
                  </div>


                  <h4 className="text-xl font-semibold text-gray-900">
                    {step.title}
                  </h4>


                  <p className="text-gray-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>


                {/* Connector line */}
                {index < 3 && (
                  <div
                    className={`hidden md:block absolute top-12 -right-4 h-0.5 bg-gradient-to-r from-blue-200 to-teal-200
  ${visibleSections.has('engagement') ? 'animate-lineGrow' : 'w-0 opacity-0'}
`}
                    style={{ animationDelay: `${index * 180 + 250}ms` }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER PROFILE - ENHANCED */}
      <section
        id="founder"
        className="py-24 bg-gradient-to-br from-gray-50 via-blue-50 to-teal-50 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

             <div className="relative flex justify-center lg:justify-start">

         
              <div className="absolute -top-24 -left-32 w-[420px] h-[420px] rounded-full bg-blue-300/40 blur-[120px] animate-[float_8s_ease-in-out_infinite]" />

     
              <div className="absolute top-24 -right-32 w-[360px] h-[360px] rounded-full bg-teal-300/40 blur-[120px] animate-[float_10s_ease-in-out_infinite]" />

      
              <div className="absolute -bottom-24 left-6 w-[360px] h-[360px] rounded-full border border-blue-300/40 animate-[spin_60s_linear_infinite]" />

 
              <div className="relative mx-auto w-[220px] sm:w-[250px] lg:w-[280px]">
                <div className="relative rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={founderImg}
                    alt="Vaithiyanathan Soundarrajan - Founder & CEO"
                    className="w-full h-[260px] object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/25 to-transparent" />
                </div>
              </div>
            </div>

            {/* ================= RIGHT : CONTENT ================= */}
            <div className="space-y-6">

              <span className="inline-block px-4 py-2 text-sm font-medium rounded-full bg-blue-100 text-blue-700">
                Leadership
              </span>

              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                Founder & CEO
              </h2>

              <h3 className="text-3xl font-semibold text-blue-600">
                Vaithiyanathan Soundarrajan
              </h3>

              {/* Stats */}
              <div className="flex gap-4 pt-2">
                <div className="bg-white rounded-xl px-6 py-4 shadow-sm border">
                  <div className="text-3xl font-bold text-blue-600">14+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
                <div className="bg-white rounded-xl px-6 py-4 shadow-sm border">
                  <div className="text-3xl font-bold text-blue-600">Global</div>
                  <div className="text-sm text-gray-600">Multinational Expertise</div>
                </div>
              </div>

              {/* Quote */}
              <div className="relative bg-white rounded-2xl p-6 shadow-sm border">
                <div className="absolute left-0 top-5 bottom-5 w-1 bg-blue-500 rounded-full" />
                <p className="pl-6 italic text-gray-700 leading-relaxed">
                  I’m a finance and accounting professional with 14+ years of experience
                  delivering high-impact financial operations in multinational environments,
                  with a strong focus on accuracy, compliance, and process excellence.
                </p>
              </div>

              {/* Description */}
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  My expertise includes lease accounting, reconciliations, accounts payable,
                  general ledger management, and end-to-end financial operations. Before
                  founding True Life Incorporation, I worked with global firms such as
                  Genpact, Sure Minds, Röhlig Logistics, Teleperformance, Capgemini,
                  and Hinduja Global Solutions.
                </p>

                <p>
                  I have extensive hands-on experience across invoice processing,
                  vendor & intercompany reconciliations, payment operations, and
                  financial reporting using ERP platforms like SAP, Oracle, and TRIRIGA,
                  along with tools such as Tangro and Concur.
                </p>

                <p>
                  I hold an MBA in Finance and a B.Com, along with international certification
                  in Financial Performance from Berlin University (Germany) and SAP FICO certification.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* 🔧 Custom animation */}

      </section>

      {/* WHY CHOOSE US */}
      <section id="why-choose-us" className="py-24 bg-white" data-animate="why">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${visibleSections.has('why') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl text-gray-900">Why Choose Us</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Trusted expertise and commitment to your financial success
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Compliance-First Approach',
                desc: 'Every service we deliver is built on a foundation of regulatory compliance and best practices, ensuring your business stays ahead of all statutory requirements and industry standards.'
              },
              {
                icon: DollarSign,
                title: 'Transparent Pricing',
                desc: 'No hidden fees, no surprises. Clear and honest pricing structure for all our services with upfront cost visibility and flexible engagement models.'
              },
              {
                icon: CheckCircle,
                title: 'Monthly Financial Discipline',
                desc: 'Regular monthly close processes ensuring timely and accurate financial reporting for informed decision-making and stakeholder confidence.'
              },
              {
                icon: Heart,
                title: 'Personalized Client-Centric Service',
                desc: 'Dedicated attention to your unique business needs with tailored solutions that grow with your organization and adapt to changing requirements.'
              },
              {
                icon: Scale,
                title: 'Strong Governance & Risk Management',
                desc: 'Robust internal controls and risk mitigation strategies for your peace of mind, stakeholder confidence, and long-term business sustainability.'
              },
              {
                icon: Globe,
                title: 'Global Experience',
                desc: 'International expertise supporting businesses expanding across borders with local market knowledge and cross-border compliance understanding.'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-xl hover:from-blue-50 hover:to-teal-50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-teal-50 rounded-xl flex items-center justify-center mb-6 group-hover:from-blue-600 group-hover:to-teal-500 group-hover:scale-110 transition-all duration-300">
                  <item.icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h4>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREERS (UPDATED STRUCTURE - IMAGE KEPT) */}
      <section
        id="careers"
        className="py-24 bg-gradient-to-b from-white via-gray-50 to-white"
        data-animate="careers"
      >
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${visibleSections.has("careers") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
          {/* Section header */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-teal-50 text-blue-700 text-sm font-medium">
              <Briefcase className="w-4 h-4" />
              Careers
            </div>
            <h2 className="mt-5 text-4xl lg:text-5xl text-gray-900 leading-tight">
              Join True Life Incorporation
            </h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              A place to grow, learn, and build a meaningful career—backed by strong mentorship and real-world exposure.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-stretch">
            {/* LEFT: Modern content card */}
            <div className="relative"
            >

              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-blue-200/40 to-teal-200/40 blur-xl"
                style={{
                  marginTop: "10px"
                }}
              />
              <div className="relative bg-white/90 backdrop-blur rounded-3xl border border-gray-200 shadow-sm p-8 lg:p-10 h-full"
                style={{
                  borderRadius: "10px",
                  marginTop: "10px"
                }}>
                <h3 className="text-2xl font-semibold text-gray-900">
                  More than a job — it’s an opportunity.
                </h3>

                <div className="mt-4 space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Becoming a part of True Life Incorporation is not merely about securing employment; it is about delving into a
                    realm of opportunities.
                  </p>
                  <p>
                    Whether you are an experienced professional in search of new challenges or a recent graduate eager to launch
                    your career, True Life Incorporation presents outstanding prospects for advancement and personal development.
                  </p>
                  <p className="text-gray-800 font-medium">
                    Take the first step towards a fulfilling career with us.
                  </p>
                </div>

                {/* NEW: 2x2 Feature cards (instead of long pill list) */}
                <div className="mt-8 grid sm:grid-cols-2 gap-5">
                  {[
                    {
                      icon: Rocket,
                      title: "Growth & Learning",
                      desc: "Structured support, guidance and skill development.",
                    },
                    {
                      icon: Users2,
                      title: "Team Culture",
                      desc: "Collaboration, innovation and ownership mindset.",
                    },
                    {
                      icon: BadgeCheck,
                      title: "Real Exposure",
                      desc: "Hands-on work across accounting & compliance.",
                    },
                    {
                      icon: GraduationCap,
                      title: "Mentorship",
                      desc: "Learn alongside experienced professionals and leaders.",
                    },
                  ].map((f, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center shadow-md flex-shrink-0">
                          <f.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="text-base font-semibold text-gray-900">{f.title}</div>
                          <div className="text-sm text-gray-600 mt-1 leading-relaxed">{f.desc}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                {/* CTA row (NEW STYLE) */}
                <div className="h-6" />
                <div className="mt-14 pt-9 border-t border-gray-200 grid sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => scrollToSection("contact")}
                    className="group relative overflow-hidden rounded-2xl px-7 py-4 font-semibold text-white shadow-md transition-all hover:shadow-xl hover:-translate-y-0.5"
                  >
                    {/* gradient background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-700 to-teal-600" />
                    {/* soft glow */}
                    <div className="absolute -inset-10 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-blue-400/30 to-teal-400/30 blur-2xl" />

                    <div className="relative flex items-center justify-center gap-2">
                      <span>Apply / Get in Touch</span>
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </button>

                  <a
                    href="mailto:Soundar.vaithiyanathan@gmail.com?subject=Career%20Application%20-%20True%20Life%20Incorporation"
                    className="group rounded-2xl border-2 border-gray-200 bg-white px-7 py-4 font-semibold text-gray-900 shadow-sm transition-all hover:shadow-lg hover:-translate-y-0.5 hover:border-teal-300"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-blue-100 to-teal-50 border border-gray-200">
                        <Mail className="w-5 h-5 text-blue-600" />
                      </span>
                      <div className="text-left leading-tight">
                        <div>Email Resume</div>
                        <div className="text-xs font-medium text-gray-500 group-hover:text-gray-600">
                          soundar.vaithiyanathan@gmail.com
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT: Image hero card (KEPT) */}
            <div className="relative">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-blue-200/40 to-teal-200/40 blur-xl" />
              <div className="relative rounded-3xl overflow-hidden border border-gray-200 shadow-lg h-full min-h-[420px]">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80"
                  alt="Careers at True Life Incorporation"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-gray-900/10 to-transparent" />

                {/* Bottom overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                  <div className="max-w-md">
                    <div className="text-white text-2xl font-semibold leading-tight">
                      Learn. Build. Lead.
                    </div>
                    <div className="text-white/85 mt-2 leading-relaxed">
                      Work with a team that values discipline, excellence, and continuous improvement.
                    </div>
                  </div>

                  {/* Chips */}
                  <div className="mt-6 flex flex-wrap gap-3">
                    {[
                      { label: "Mentorship", icon: GraduationCap },
                      { label: "Collaboration", icon: Users2 },
                      { label: "Career Growth", icon: Rocket },
                    ].map((c) => (
                      <div
                        key={c.label}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur border border-white/20 text-white text-sm"
                      >
                        <c.icon className="w-4 h-4" />
                        {c.label}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* END RIGHT IMAGE (KEPT) */}
          </div>
        </div>
      </section>

      {/* CLIENT TRUST & CREDIBILITY */}
      <section className="py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-teal-600 text-white" data-animate="trust">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${visibleSections.has('trust') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl">Trusted by Businesses Worldwide</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Our commitment to excellence drives everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'Compliance Driven', desc: 'Regulatory excellence' },
              { icon: FileCheck, title: 'Confidentiality Assured', desc: 'Data protection guaranteed' },
              { icon: Globe, title: 'Global Experience', desc: 'International expertise' },
              { icon: Award, title: 'Process Excellence', desc: 'Best-in-class standards' }
            ].map((item, index) => (
              <div key={index} className="text-center space-y-4 group hover:-translate-y-2 transition-transform duration-300">
                <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto backdrop-blur-sm group-hover:bg-white/30 transition-colors">
                  <item.icon className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-semibold">{item.title}</h4>
                <p className="text-blue-100">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT TESTIMONIALS - NEW SECTION */}
      <section className="py-24 bg-white" data-animate="testimonials">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${visibleSections.has('testimonials') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl text-gray-900">Client Testimonials</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Hear what our clients say about working with True Life Incorporation
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "True Life Incorporation transformed our financial operations with their meticulous attention to detail and compliance-first approach. Their team became a seamless extension of ours.",
                name: "Michael Chen",
              },
              {
                quote: "The professionalism and expertise demonstrated by True Life are exceptional. They helped us navigate complex cross-border compliance requirements with ease and confidence.",
                name: "Sarah Thompson",
                // role: "Finance Director, Global Logistics Group"
              },
              {
                quote: "Working with True Life has been a game-changer for our growing business. Their transparent pricing and personalized service make them a trusted partner in our success.",
                name: "David Lim",
                // role: "Managing Director, Horizon Enterprises"
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-2xl border border-gray-200 hover:border-teal-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="mb-6">
                  <Quote className="w-10 h-10 text-blue-600 opacity-50" />
                </div>
                <p className="text-gray-700 leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div className="border-t border-gray-200 pt-6">
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  {/* <div className="text-sm text-gray-600 mt-1">{testimonial.role}</div> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSIGHTS */}
      <section id="insights" className="py-24 bg-gray-50" data-animate="insights">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${visibleSections.has('insights') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl text-gray-900">Key Insights</h2>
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
              }
            ].map((insight, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl border-2 border-gray-200 hover:border-teal-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-teal-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <insight.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900">{insight.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{insight.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section id="values" className="py-24 bg-white" data-animate="values">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${visibleSections.has('values') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl text-gray-900">Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              The principles that guide our work and relationships
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Shield,
                title: 'Integrity & Compliance',
                desc: 'We uphold the highest standards of professional integrity and regulatory compliance in every engagement, ensuring trust and reliability.'
              },
              {
                icon: FileCheck,
                title: 'Transparency & Trust',
                desc: 'Open communication and honest practices form the foundation of our client relationships, building lasting partnerships.'
              },
              {
                icon: CheckCircle,
                title: 'Discipline & Accountability',
                desc: 'We maintain rigorous processes and take full ownership of our commitments, delivering consistent excellence.'
              },
              {
                icon: Heart,
                title: 'Client-Centric Excellence',
                desc: 'Your success is our priority. We go beyond service delivery to become a true partner in your growth journey.'
              }
            ].map((value, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-blue-50 p-10 lg:p-12 rounded-2xl border border-gray-200 hover:border-teal-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-teal-600 rounded-xl flex items-center justify-center hover:scale-110 transition-transform duration-300">
                      <value.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-2xl font-semibold text-gray-900">{value.title}</h4>
                    <p className="text-gray-600 leading-relaxed">{value.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION - ENHANCED WITH ACCORDION */}
      <section className="py-24 bg-gray-50" data-animate="faq">
        <div className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${visibleSections.has('faq') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl text-gray-900">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Quick answers to common questions about our services
            </p>
          </div>
          <div className="space-y-4">
            {[
              {
                question: 'What services do you provide?',
                answer: 'We offer comprehensive accounting and compliance services including bookkeeping, AP/AR management, reconciliation, GST services, payroll processing, ACRA compliance, audit support, and specialized logistics accounting. Our services are designed to meet the needs of businesses at every stage of growth.'
              },
              {
                question: 'Do you support international clients?',
                answer: 'Yes, we work with businesses expanding globally. Our team has extensive experience with multinational corporations and cross-border accounting requirements, particularly for businesses operating in or expanding to Singapore and the Asia-Pacific region. We understand the complexities of international compliance and provide tailored solutions.'
              },
              {
                question: 'How do you ensure compliance?',
                answer: 'Compliance is at the core of everything we do. We maintain up-to-date knowledge of regulatory requirements, implement robust internal controls, follow industry best practices, and conduct regular reviews to ensure all work meets or exceeds regulatory standards. Our team stays current with changing regulations and proactively adapts our processes.'
              },
              {
                question: 'How do we get started?',
                answer: 'Getting started is simple. Contact us through our website or email, and we\'ll schedule an initial consultation to understand your requirements. We\'ll then provide a tailored proposal outlining our approach, timeline, and transparent pricing. Our onboarding process is designed to be smooth and efficient.'
              },
              {
                question: 'What industries do you specialize in?',
                answer: 'While we serve clients across various industries, we have particular expertise in logistics, technology, professional services, and businesses undergoing international expansion. Our founder\'s extensive experience with multinational organizations enables us to understand complex industry-specific requirements and deliver specialized solutions.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-teal-300 hover:shadow-md transition-all duration-300">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-6 flex items-center justify-between gap-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-100 to-teal-50 rounded-lg flex items-center justify-center mt-1">
                      {expandedFaq === index ? (
                        <ChevronUp className="w-5 h-5 text-blue-600" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-blue-600" />
                      )}
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 flex-1">{faq.question}</h4>
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${expandedFaq === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                >
                  <div className="px-6 pb-6 pl-16">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-teal-600 text-white" data-animate="cta">
        <div className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 transition-all duration-1000 ${visibleSections.has('cta') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl lg:text-5xl font-semibold">Looking for clarity in compliance and finance?</h2>
          <p className="text-xl text-blue-100">
            Let's discuss how we can support your business growth with precision and confidence
          </p>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-white text-blue-600 px-10 py-4 rounded-lg hover:bg-gray-100 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 text-lg font-semibold inline-flex items-center gap-2"
          >
            Schedule a Consultation
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-white" data-animate="contact">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${visibleSections.has('contact') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl lg:text-5xl text-gray-900">Get in Touch</h2>
                <p className="text-xl text-gray-600">
                  Ready to transform your accounting and compliance operations? Let's start a conversation.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-teal-50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:from-blue-600 group-hover:to-teal-500 transition-colors">
                    <Mail className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Email</div>
                    <a href="mailto:Soundar.vaithiyanathan@gmail.com" className="text-gray-600 hover:text-blue-600 transition-colors">
                      Soundar.vaithiyanathan@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-teal-50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:from-blue-600 group-hover:to-teal-500 transition-colors">
                    <Phone className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Phone</div>
                    <a href="tel:+6585414696" className="text-gray-600 hover:text-blue-600 transition-colors">
                      +65 8541 4696
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-teal-50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:from-blue-600 group-hover:to-teal-500 transition-colors">
                    <MapPin className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Location</div>
                    <div className="text-gray-600">
                      Singapore
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-teal-50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:from-blue-600 group-hover:to-teal-500 transition-colors">
                    <Linkedin className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">LinkedIn</div>
                    <a
                      href="https://www.linkedin.com/in/vaithiyanathan-soundarrajan-4a4b101a2/"
                      target="_blank"
                      rel="noreferrer"
                      className="text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      View LinkedIn Profile
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 lg:p-10 rounded-2xl hover:shadow-lg transition-shadow duration-300 border border-gray-200">
              {formSuccess && (
                <div className="bg-green-100 border border-green-300 text-green-800 px-4 py-3 rounded-lg text-sm animate-fadeIn">
                  ✅ Your message has been submitted successfully. We’ll get back to you shortly.
                </div>
              )}

              <form
                onSubmit={async (e) => {
                  e.preventDefault();

                  const form = e.target as HTMLFormElement;
                  const formData = new FormData(form);

                  await fetch("https://formsubmit.co/ajax/Soundar.vaithiyanathan@gmail.com", {
                    method: "POST",
                    body: formData,
                  });

                  form.reset();
                  setFormSuccess(true);

                  setTimeout(() => setFormSuccess(false), 4000);
                }}
                className="space-y-6"
              >

                {/* REQUIRED HIDDEN CONFIG */}
                <input
                  type="hidden"
                  name="_subject"
                  value="New Contact Request - True Life Incorporation"
                />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_next" value="/" />

                {/* FULL NAME */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-gray-900 mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all bg-white"
                    placeholder="Your name"
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-900 mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all bg-white"
                    placeholder="your.email@company.com"
                  />
                </div>

                {/* COMPANY */}
                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-semibold text-gray-900 mb-2"
                  >
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all bg-white"
                    placeholder="Your company"
                  />
                </div>

                {/* MESSAGE */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-gray-900 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none transition-all bg-white"
                    placeholder="Tell us about your requirements..."
                  ></textarea>
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-4 rounded-lg hover:from-blue-700 hover:to-teal-700 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 font-semibold"
                >
                  Send Message
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2 space-y-6">
              <div className="md:col-span-2 space-y-6 flex flex-col items-center text-center">
                <img
                  src={watermarkLogo}
                  alt="True Life Incorporation"
                  className="h-16 w-auto object-contain"
                />

                <div>
                  <div className="text-white font-semibold">True Life Incorporation</div>
                  <div className="text-xs text-gray-400">Singapore</div>
                </div>

                <p className="text-gray-400 leading-relaxed max-w-xl">
                  A specialized advisory and accounting firm committed to delivering enduring value
                  through precision, compliance, and strategic clarity. Based in Singapore, serving
                  clients worldwide.
                </p>

                <div className="text-sm text-gray-400 italic">
                  Clarity Today. Growth Tomorrow.
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <div className="space-y-3">
                {['Home', 'About Us', 'Services', 'Founder', 'Contact'].map(link => (
                  <button
                    key={link}
                    onClick={() => scrollToSection(link.toLowerCase().replace(' ', '-'))}
                    className="block text-gray-400 hover:text-teal-400 hover:translate-x-1 transition-all duration-300"
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <div className="space-y-3 text-sm">
                {['Bookkeeping', 'GST Services', 'Payroll & CPF', 'ACRA Compliance', 'Audit Support'].map(service => (
                  <div key={service} className="text-gray-400 hover:text-gray-300 transition-colors">{service}</div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-400">
              © 2026 True Life Incorporation. All rights reserved. Singapore Jurisdiction.
            </div>
            <div className="flex gap-6 text-sm">
              <button className="text-gray-400 hover:text-teal-400 transition-colors">Privacy Policy</button>
              <button className="text-gray-400 hover:text-teal-400 transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
        .animate-slideInLeft {
          animation: slideInLeft 0.8s ease-out;
        }
        .animate-slideInRight {
          animation: slideInRight 0.8s ease-out;
        }
          @keyframes stepUp {
  from {
    opacity: 0;
    transform: translateY(32px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes lineGrow {
  from {
    width: 0;
    opacity: 0;
  }
  to {
    width: 2rem;
    opacity: 1;
  }
}

.animate-stepUp {
  animation: stepUp 0.7s ease-out forwards;
}

.animate-lineGrow {
  animation: lineGrow 0.6s ease-out forwards;
}
  /* PRIMARY CTA */
.cta-primary {
  background: linear-gradient(90deg, rgba(37,99,235,1), rgba(20,184,166,1));
  color: #ffffff;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

/* SECONDARY CTA */
.cta-secondary {
  background: rgba(255,255,255,0.10);
  border: 1px solid rgba(255,255,255,0.26);
  color: #ffffff;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

/* 🔥 HOVER / TOUCH ANIMATION */
.cta-primary:hover,
.cta-primary:active {
  transform: translateY(-3px) scale(1.03);
  box-shadow: 0 18px 45px rgba(20,184,166,0.45);
}

.cta-secondary:hover,
.cta-secondary:active {
  transform: translateY(-3px) scale(1.03);
  box-shadow: 0 14px 36px rgba(0,0,0,0.35);
}
     
      @keyframes float {
        0% { transform: translateY(0px); }
        50% { transform: translateY(-18px); }
        100% { transform: translateY(0px); }
      }
    
  
      `}</style>
    </div>
  );
}
