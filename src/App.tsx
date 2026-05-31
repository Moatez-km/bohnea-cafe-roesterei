/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Coffee,
  MapPin,
  Calendar,
  Clock,
  Phone,
  Mail,
  Users,
  Music,
  Tv,
  Award,
  Globe,
  Star,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Smile,
  Cake,
  Sparkles,
  Heart,
  Compass,
  Gift,
  Utensils,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  BookOpen
} from 'lucide-react';

import { MENU_CATEGORIES, MENU_ITEMS, CAFE_EVENTS, GOOGLE_REVIEWS } from './data';
import { ReservationData } from './types';
// @ts-ignore
import storyImage from './assets/images/iced_latte_cafe_1780067367531.png';
// @ts-ignore
import serviceCounterImage from './assets/images/service_counter_1780146630998.png';
// @ts-ignore
import serviceCakesImage from './assets/images/service_cakes_1780146646851.png';
// @ts-ignore
import serviceTerraceImage from './assets/images/service_terrace_1780146664044.png';
// @ts-ignore
import serviceCoffeeCakeImage from './assets/images/service_coffee_cake_1780146681907.png';

// Reusable animated counter component using IntersectionObserver
function Counter({ targetValue, duration = 1500, suffix = "" }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );
    
    const element = document.getElementById(`counter-${targetValue}`);
    if (element) {
      observer.observe(element);
    }
    return () => observer.disconnect();
  }, [targetValue]);

  useEffect(() => {
    if (!hasStarted) return;
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = progress * (2 - progress); // easeOutQuad
      setCount(Math.floor(easeProgress * targetValue));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(targetValue);
      }
    };
    window.requestAnimationFrame(step);
  }, [hasStarted, targetValue, duration]);

  return (
    <span id={`counter-${targetValue}`} className="font-display font-bold text-4xl text-caramel md:text-5xl">
      {count}{suffix}
    </span>
  );
}

export default function App() {
  // Navigation & Scroll State
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('coffee');
  const [activeEventIndex, setActiveEventIndex] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  // Reservation Form State
  const [reservation, setReservation] = useState<ReservationData>({
    fullName: '',
    email: '',
    phone: '',
    date: '',
    timeSlot: 'Nachmittag',
    guests: 2,
    occasion: 'Kaffee & Kuchen',
    specialRequests: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Café Open/Close Real-Time Status Check (German Translations)
  const [openStatus, setOpenStatus] = useState({ isOpen: true, text: 'Jetzt geöffnet' });

  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      const day = now.getDay(); // 0 is Sunday, 1-6 is Monday-Saturday
      const hour = now.getHours();
      const minute = now.getMinutes();
      const currentTimeInMinutes = hour * 60 + minute;
      
      // Mon-Fri: 8:00 - 19:00 (480 to 1140 minutes)
      // Sat-Sun: 9:00 - 19:00 (540 to 1140 minutes)
      const isWeekend = day === 0 || day === 6;
      const openTime = isWeekend ? 9 * 60 : 8 * 60;
      const closeTime = 19 * 60;

      if (currentTimeInMinutes >= openTime && currentTimeInMinutes < closeTime) {
        const totalMinutesLeft = closeTime - currentTimeInMinutes;
        const hoursLeft = Math.floor(totalMinutesLeft / 60);
        const minutesLeft = totalMinutesLeft % 60;
        setOpenStatus({
          isOpen: true,
          text: `Jetzt geöffnet • Wir freuen uns auf Sie am Fischmarkt bis 19:00 Uhr (Noch ${hoursLeft} Std. und ${minutesLeft} Min.)`
        });
      } else {
        const nextTime = isWeekend ? '09:00' : '08:00';
        setOpenStatus({
          isOpen: false,
          text: `Geschlossen • Morgen wieder ab ${nextTime} Uhr geöffnet`
        });
      }
    };

    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000); // refresh every minute
    return () => clearInterval(interval);
  }, []);

  // Monitor scrolling to transition Navbar backgrounds
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setShowToast(true);
    // Auto hide success toast after 6s
    setTimeout(() => {
      setShowToast(false);
    }, 6000);
  };

  const handleResetForm = () => {
    setReservation({
      fullName: '',
      email: '',
      phone: '',
      date: '',
      timeSlot: 'Nachmittag',
      guests: 2,
      occasion: 'Kaffee & Kuchen',
      specialRequests: ''
    });
    setFormSubmitted(false);
  };

  return (
    <div className="bg-cream font-sans text-espresso selection:bg-caramel/30 selection:text-espresso relative min-h-screen">
      {/* 1. STICKY NAVIGATION BAR */}
      <header
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          scrolled 
            ? 'bg-espresso shadow-lg py-3 backdrop-blur-md' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group mt-0.5">
            <span className="font-display text-2xl font-bold tracking-tight text-white transition-colors duration-300">
              bohnea<span className="text-caramel">.</span>
            </span>
            <div className="bg-caramel p-1.5 rounded-full shadow-md transform group-hover:rotate-12 transition-transform duration-300">
              <Coffee className="w-4 h-4 text-espresso" />
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-sm">
            {[
              { label: 'Startseite', href: '#home' },
              { label: 'Über uns', href: '#story' },
              { label: 'Speisekarte', href: '#menu' },
              { label: 'Services', href: '#services' },
              { label: 'Anfahrt', href: '#findus' }
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`transition-colors duration-300 relative py-1 group ${
                  scrolled 
                    ? 'text-caramel hover:text-cream font-medium' 
                    : 'text-caramel hover:text-espresso font-semibold'
                }`}
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-caramel transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Call to Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#reserve"
              className="bg-caramel hover:bg-caramel/90 text-espresso font-semibold px-5 py-2 rounded-lg shadow-sm hover:shadow transition-all duration-300 transform hover:-translate-y-0.5 text-sm"
            >
              Tisch reservieren
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex flex-col items-center justify-center gap-0.5 p-1 rounded-lg transition-colors border border-transparent text-white active:scale-95"
            aria-label="Navigation umschalten"
          >
            {mobileMenuOpen ? (
              <>
                <X className="w-6 h-6 text-white" />
                <span className="text-[9px] uppercase font-mono tracking-widest font-bold text-white/90">menu</span>
              </>
            ) : (
              <>
                <Menu className="w-6 h-6 text-white" />
                <span className="text-[9px] uppercase font-mono tracking-widest font-bold text-white/90">menu</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Slide-in Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 mt-[64px] z-40 bg-espresso border-b border-latte/20 shadow-2xl md:hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6 text-cream font-medium text-lg">
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-caramel flex items-center justify-between border-b border-latte/10 pb-2"
              >
                <span>Startseite</span> <ChevronRight className="w-4 h-4 text-caramel" />
              </a>
              <a
                href="#story"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-caramel flex items-center justify-between border-b border-latte/10 pb-2"
              >
                <span>Über uns</span> <ChevronRight className="w-4 h-4 text-caramel" />
              </a>
              <a
                href="#menu"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-caramel flex items-center justify-between border-b border-latte/10 pb-2"
              >
                <span>Speisekarte</span> <ChevronRight className="w-4 h-4 text-caramel" />
              </a>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-caramel flex items-center justify-between border-b border-latte/10 pb-2"
              >
                <span>Services</span> <ChevronRight className="w-4 h-4 text-caramel" />
              </a>
              <a
                href="#reserve"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-caramel flex items-center justify-between border-b border-latte/10 pb-2"
              >
                <span>Tisch reservieren</span> <ChevronRight className="w-4 h-4 text-caramel" />
              </a>
              <a
                href="#findus"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-caramel flex items-center justify-between"
              >
                <span>Anfahrt</span> <ChevronRight className="w-4 h-4 text-caramel" />
              </a>

              <a
                href="#reserve"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-caramel text-espresso font-bold text-center py-3 rounded-xl mt-2 block shadow-lg"
              >
                Tisch reservieren
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. HERO SECTION */}
      <section
        id="home"
        className="min-h-screen pt-24 md:pt-0 relative flex items-center justify-center overflow-hidden bg-grain bg-espresso"
        style={{
          backgroundImage: 'linear-gradient(rgba(44, 26, 14, 0.82), rgba(44, 26, 14, 0.94)), url("https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=1600")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 text-cream space-y-6 md:space-y-8 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-caramel/20 text-caramel border border-caramel/35 text-xs md:text-sm font-semibold tracking-wide">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-caramel animate-pulse"></span>
              Spezialitätenkaffee-Café & Lokale Rösterei
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08]">
              Wo jede Tasse <span className="text-caramel font-cursive font-medium block mt-1 normal-case">eine Geschichte erzählt</span>
            </h1>

            <p className="text-cream/80 text-base md:text-lg lg:text-xl font-light tracking-wide max-w-xl">
              Täglich röstfrischer Specialty Coffee aus kleinen Chargen vor Ort. Herzlich willkommen bei <span className="text-caramel font-semibold">Bohnea Café & Rösterei</span>, direkt im wunderschönen mittelalterlichen Kern der Erfurter Altstadt.
            </p>

            {/* Micro Badges */}
            <div className="flex flex-wrap gap-4 text-xs font-mono text-cream/70 pt-2">
              <span className="flex items-center gap-1 bg-cream/5 px-2.5 py-1 rounded">
                📍 Historischer Fischmarkt 6
              </span>
              <span className="flex items-center gap-1 bg-cream/5 px-2.5 py-1 rounded">
                🌱 Direct-Trade-Kaffeebohnen
              </span>
              <span className="flex items-center gap-1 bg-cream/5 px-2.5 py-1 rounded">
                🐕 Hunde & Kinder willkommen
              </span>
              <span className="flex items-center gap-1 bg-cream/5 px-2.5 py-1 rounded">
                ♿ Barrierefreier Zugang
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#menu"
                className="bg-caramel hover:bg-caramel/90 text-espresso font-bold text-center px-8 py-4 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2 text-base font-semibold"
              >
                <span>Speisekarte entdecken</span> <ArrowRight className="w-5 h-5 text-espresso" />
              </a>
              <a
                href="#reserve"
                className="border border-cream/30 hover:border-cream bg-cream/5 hover:bg-cream/15 text-cream font-semibold text-center px-8 py-4 rounded-xl transition-all duration-300 transform hover:-translate-y-1 block text-base"
              >
                Tisch reservieren
              </a>
            </div>
          </div>

          {/* Hero Right Visual: Elegant Coffee Cup and Rising Steam animation */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative py-6">
            <div className="relative flex flex-col items-center select-none scale-90 sm:scale-100">
              {/* Backlight Glow effect */}
              <div className="absolute top-12 w-64 h-64 bg-radial from-caramel/25 to-transparent rounded-full filter blur-2xl -z-10" />

              {/* SVG Floating Steam */}
              <div className="mb-[-12px] z-10">
                <svg className="w-32 h-36 text-caramel/35" viewBox="0 0 100 120" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                  {/* Animating rising steam paths using embedded CSS keyframes */}
                  <path className="animate-steam-1" d="M35,90 C15,65 35,45 25,20 C18,8 28,3 25,-5" />
                  <path className="animate-steam-2" d="M50,90 C35,60 55,40 45,15 C40,5 48,2 45,-5" />
                  <path className="animate-steam-3" d="M65,90 C50,70 70,50 60,25 C55,15 62,10 58,-5" />
                </svg>
              </div>

              {/* Graphic Cup Coffee design */}
              <svg className="w-56 h-48 drop-shadow-2xl" viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Plate */}
                <path d="M10 160 C10 185, 230 185, 230 160 Z" fill="#F0EAE0" opacity="0.9" />
                <path d="M40 160 C40 172, 200 172, 200 160 Z" fill="#8B6343" opacity="0.3" />
                
                {/* Cup Body */}
                <path d="M40 50 L200 50 C200 50, 195 140, 120 140 C45 140, 40 50, 40 50 Z" fill="#C47D3E" />
                {/* Inner shadow/highlight */}
                <path d="M48 58 L192 58 C192 58, 187 130, 120 130 C53 130, 48 58, 48 58 Z" fill="#2C1A0E" opacity="0.85" />
                {/* Hot drink fluid */}
                <path d="M52 65 L188 65 C182 105, 120 118, 52 65 Z" fill="#523215" />
                
                {/* Foam / latte art swirl */}
                <path d="M90 75 Q120 100, 135 75 Q150 55, 120 65 Q95 75, 90 75" fill="#F5EFE0" opacity="0.9" />

                {/* Cup Handle */}
                <path d="M195 70 C240 70, 235 120, 190 115" stroke="#C47D3E" strokeWidth="16" strokeLinecap="round" />
              </svg>

              {/* Under-cup shadow shadow */}
              <div className="w-48 h-3 bg-black/40 blur-md rounded-full mt-2" />
            </div>

            {/* Quick Stats Bar in Hero */}
            <div className="mt-8 text-center text-cream/75 flex items-center justify-center gap-2 text-xs md:text-sm bg-black/35 backdrop-blur-md border border-cream/10 px-5 py-3 rounded-2xl w-full max-w-sm">
              <Clock className="w-4 h-4 text-caramel shrink-0" />
              <span className="font-semibold">{openStatus.text}</span>
            </div>
          </div>
        </div>

        {/* Decorative divider */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream to-transparent pointer-events-none" />
      </section>

      {/* 3. ABOUT / OUR STORY SECTION */}
      <section id="story" className="py-20 md:py-28 px-6 bg-cream bg-grain relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Layout Story Text */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="text-sm font-bold text-caramel tracking-widest uppercase font-mono">
              ★ Unsere Kaffeetradition
            </div>
            
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              Schonende Röstung im Herzen der Erfurter Altstadt
            </h2>

            <p className="text-latte text-lg font-cursive font-medium italic">
              "Handwerklich veredelter Spezialitätenkaffee, direkt vor Ort mit purer Hingabe präzise geröstet."
            </p>

            <div className="space-y-4 text-espresso/80 leading-relaxed text-sm md:text-base">
              <p>
                Bei der <strong>Bohnea Café & Rösterei</strong> beginnt unsere Mission bei fairen Handelsbeziehungen auf Augenhöhe (Direct Trade). Wir beziehen ausschließlich hochwertige Single-Origin Arabica-Bohnen von ökologisch bewirtschafteten Kleinstplantagen in Äthiopien, Costa Rica und Peru. Das sichert den Kaffeebauern faire Preise und garantiert höchste Nachhaltigkeit.
              </p>
              <p>
                Direkt am historischen, mittelalterlichen <strong>Erfurter Fischmarkt 6</strong> rösten wir in bester Handwerkstradition. Unser Röstmeister entwirft für jede Charge ein individuelles Temperaturprofil, um die feinen, terroirspezifischen Aromen perfekt freizulegen – von fruchtig-floralem Lavendel bis hin zu reichhaltigem, dunklem Kakao.
              </p>
              <p>
                Egal, ob Sie für Ihren morgendlichen Flat White hereinschauen, an unseren Workshops die Geheimnisse des Kaffeekupferaufbrühens lernen oder einen gemütlichen Nachmittag bei traditionellem Kirschstreuselkuchen unter alten Gewölben verbringen – bei Bohnea pflegen wir den bewussten Genuss in einer entschleunigten Atmosphäre.
              </p>
            </div>

            {/* Icons indicators block */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-espresso/10">
              <div className="flex items-start gap-3">
                <div className="bg-espresso p-2.5 rounded-lg text-cream shrink-0 mt-0.5">
                  <Award className="w-5 h-5 text-caramel" />
                </div>
                <div>
                  <h4 className="font-semibold font-display text-espresso">Premium-Klasse</h4>
                  <p className="text-xs text-latte">Alle Rohkaffees übertreffen 84 SCA-Qualitätspunkte.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-espresso p-2.5 rounded-lg text-cream shrink-0 mt-0.5">
                  <Star className="w-5 h-5 text-caramel" />
                </div>
                <div>
                  <h4 className="font-semibold font-display text-espresso">Altstadt-Liebling</h4>
                  <p className="text-xs text-latte">4.4 von 5 Sternen auf Google Reviews von über 500 Gästen.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Layout Visual Image & Counters */}
          <div className="lg:col-span-5 space-y-8">
            {/* Split layout image holder with premium border treatment */}
            <div className="relative group overflow-visible">
              {/* Decorative accent frames */}
              <div className="absolute -inset-2 rounded-2xl border border-caramel/30 -rotate-2 group-hover:rotate-0 transition-transform duration-500 -z-10" />
              <div className="absolute -inset-2 rounded-2xl border border-espresso/10 rotate-2 group-hover:rotate-0 transition-transform duration-500 -z-10" />

              <div className="rounded-2xl overflow-hidden shadow-2xl relative">
                <img
                  src={storyImage}
                  alt="Iced Caramel Macchiato Spezialität bei Bohnea"
                  className="w-full h-80 object-cover transform duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* On-image aesthetic label */}
                <div className="absolute bottom-4 left-4 bg-espresso/90 text-cream text-xs font-mono px-3 py-1.5 rounded backdrop-blur-sm uppercase tracking-wider">
                  Live-Röstung • Fischmarkt 6
                </div>
              </div>
            </div>

            {/* Statistic Grid Counters */}
            <div className="grid grid-cols-2 gap-4 md:gap-6 pt-4 text-left">
              <div className="bg-smoke p-5 rounded-xl border border-espresso/5 shadow-sm hover:shadow transition-shadow">
                <div className="flex items-center gap-1.5 mb-1.5 text-espresso/70">
                  <Coffee className="w-4 h-4 text-caramel" />
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider">ERFAHRUNG</span>
                </div>
                <div className="flex items-baseline">
                  <Counter targetValue={3} suffix="+" />
                </div>
                <p className="text-xs text-latte mt-1">Jahre Erfahrung im Rösten & Brühen</p>
              </div>

              <div className="bg-smoke p-5 rounded-xl border border-espresso/5 shadow-sm hover:shadow transition-shadow">
                <div className="flex items-center gap-1.5 mb-1.5 text-espresso/70">
                  <Globe className="w-4 h-4 text-caramel" />
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider">PROVENIENZEN</span>
                </div>
                <div className="flex items-baseline">
                  <Counter targetValue={12} suffix="+" />
                </div>
                <p className="text-xs text-latte mt-1">Single Origins weltweit handverlesen bezogen</p>
              </div>

              <div className="bg-smoke p-5 rounded-xl border border-espresso/5 shadow-sm hover:shadow transition-shadow">
                <div className="flex items-center gap-1.5 mb-1.5 text-espresso/70">
                  <Star className="w-4 h-4 text-caramel" />
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider">BEWERTUNG</span>
                </div>
                <div className="flex items-baseline">
                  <span className="font-display font-bold text-4xl text-caramel md:text-5xl">4.4</span>
                  <span className="text-latte font-normal text-sm ml-1">/5</span>
                </div>
                <p className="text-xs text-latte mt-1">Besucher-Durchschnitt auf Google Reviews</p>
              </div>

              <div className="bg-smoke p-5 rounded-xl border border-espresso/5 shadow-sm hover:shadow transition-shadow">
                <div className="flex items-center gap-1.5 mb-1.5 text-espresso/70">
                  <Music className="w-4 h-4 text-caramel" />
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider">EVENTS</span>
                </div>
                <div className="flex items-baseline">
                  <Counter targetValue={12} suffix="+" />
                </div>
                <p className="text-xs text-latte mt-1 font-sans">Kulturelle Highlights und kreative Treffen pro Monat</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. MENU SECTION */}
      <section id="menu" className="py-20 md:py-28 px-6 bg-smoke bg-grain relative border-y border-espresso/5">
        <div className="max-w-7xl mx-auto text-center space-y-12">
          
          <div className="space-y-4 max-w-xl mx-auto">
            <span className="text-sm font-bold text-caramel tracking-widest uppercase font-mono">
              ☕ Speisekarte & Bohnenverkauf
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold">
              Im Haus geröstet, für Sie meisterhaft gebrüht
            </h2>
            <p className="text-latte text-sm md:text-base">
              Entdecken Sie unsere täglich wechselnden Röstprofile, feine Kaffeespezialitäten, hausgebackene Thüringer Klassiker sowie versiegelte Bohnenpakete für zu Hause.
            </p>
          </div>

          {/* Dynamic Interactive Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-cream/70 rounded-2xl max-w-3xl mx-auto border border-espresso/5">
            {MENU_CATEGORIES.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300 transform-gpu cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-espresso text-cream shadow-md scale-102 font-bold'
                    : 'text-espresso/70 hover:text-espresso hover:bg-cream/45'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Menu Items Grid */}
          <div className="relative min-h-[380px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 text-left max-w-5xl mx-auto"
              >
                {MENU_ITEMS[activeTab]?.map((item) => (
                  <div
                    key={item.id}
                    className="bg-cream p-6 rounded-2xl border border-espresso/5 shadow-sm hover:shadow-md transition-all duration-300 relative group flex flex-col justify-between"
                  >
                    <div>
                      {/* Flex Header */}
                      <div className="flex justify-between items-start gap-4">
                        <h3 className="font-display text-lg font-bold text-espresso group-hover:text-caramel transition-colors">
                          {item.name}
                        </h3>
                        <span className="font-mono font-bold text-caramel text-base shrink-0">
                          €{item.price.toFixed(2)}
                        </span>
                      </div>

                      <p className="text-latte text-xs sm:text-sm mt-2 leading-relaxed font-light">
                        {item.description}
                      </p>
                    </div>

                    {/* Item Tags footer */}
                    {item.tags && item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-espresso/5">
                        {item.tags.map(t => (
                          <span key={t} className="text-[10px] font-mono font-semibold uppercase bg-smoke text-latte px-2 py-0.5 rounded">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Reservation highlight announcement banner inside section */}
          <div className="max-w-4xl mx-auto pt-8">
            <div className="bg-espresso text-cream p-8 rounded-3xl shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 text-left bg-grain">
              {/* Backdrop Glow */}
              <div className="absolute right-0 bottom-0 w-32 h-32 bg-caramel/15 rounded-full filter blur-xl" />
              
              <div className="space-y-2 md:max-w-xl">
                <div className="inline-block bg-caramel/25 text-caramel text-xs font-mono font-bold px-2.5 py-1 rounded">
                  📅 Jetzt reservieren
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold">
                  Sichern Sie sich Ihren Lieblingsplatz!
                </h3>
                <p className="text-cream/80 text-xs sm:text-sm leading-relaxed">
                  Planen Sie Ihr nächstes Sonntagsfrühstück, ein gemütliches Treffen oder ein Business-Meeting bei uns. Sichern Sie sich jetzt ganz unkompliziert Ihren Tisch und wir halten Ihren Lieblingsplatz für Sie frei.
                </p>
              </div>

              <a
                href="#reserve"
                className="bg-caramel hover:bg-caramel/90 text-espresso font-bold px-6 py-3.5 rounded-xl flex items-center gap-2 text-sm shadow-md shrink-0 transition-transform hover:scale-102 font-semibold"
              >
                <span>Tisch reservieren</span> <Calendar className="w-4 h-4 text-espresso" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 5. SERVICES SECTION - ENHANCED COVERSLIDER CAROUSEL */}
      <section id="services" className="py-24 md:py-32 px-4 bg-[#0a0503] relative overflow-hidden bg-grain">
        {/* Cinematic Backdrop Glow Elements */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-caramel/5 rounded-full filter blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-caramel/5 rounded-full filter blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto text-center space-y-12 relative z-10">
          
          <div className="space-y-4 max-w-2xl mx-auto px-4">
            <span className="text-xs sm:text-sm font-bold text-caramel tracking-widest uppercase font-mono bg-caramel/10 px-3.5 py-1.5 rounded-full border border-caramel/15 inline-block">
              ✨ Erstklassiger Service & Genuss
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              Unser Service & Wohlfühlangebot
            </h2>
            <p className="text-cream/70 text-xs sm:text-sm md:text-base leading-relaxed max-w-xl mx-auto font-light">
              Entdecken Sie unsere Leidenschaft für perfekten Geschmack: Ob handgefilterte Raritäten, täglich frische Kuchenkreationen, sonnige Stunden am Fischmarkt oder ein liebevolles Frühstück.
            </p>
          </div>

          {/* Interactive Coverflow Carousel */}
          <div 
            className="relative w-full flex items-center justify-center overflow-visible min-h-[440px] sm:min-h-[540px] py-6 sm:py-10"
            style={{ perspective: "1500px" }}
          >
            {/* Carousel Track wrapper */}
            <div className="relative flex justify-center items-center h-[400px] sm:h-[480px] w-full max-w-4xl">
              <AnimatePresence mode="popLayout" initial={false}>
                {CAFE_EVENTS.map((event, idx) => {
                  // Coverflow coordinates calculation
                  const getOffset = (index: number) => {
                    const diff_mod = (index - activeEventIndex + 4) % 4;
                    if (diff_mod === 0) return 0;
                    if (diff_mod === 1) return 1;
                    if (diff_mod === 2) return 2;
                    if (diff_mod === 3) return -1;
                    return 0;
                  };

                  const offset = getOffset(idx);
                  const isActive = offset === 0;
                  const isLeft = offset === -1;
                  const isRight = offset === 1;
                  const isFar = offset === 2;
                  
                  // Icon mapping
                  const renderIcon = (type: string) => {
                    switch (type) {
                      case 'live-music':
                        return <Sparkles className="w-5 h-5 text-espresso" />;
                      case 'sports':
                        return <Smile className="w-5 h-5 text-espresso" />;
                      case 'workshop':
                        return <Cake className="w-5 h-5 text-espresso" />;
                      case 'barista':
                        return <Coffee className="w-5 h-5 text-espresso" />;
                      default:
                        return <Sparkles className="w-5 h-5 text-espresso" />;
                    }
                  };

                  // Assign image based on event id
                  const eventImgMap: Record<string, string> = {
                    'e1': serviceCounterImage,
                    'e2': serviceCakesImage,
                    'e3': serviceTerraceImage,
                    'e4': serviceCoffeeCakeImage,
                  };
                  const bgImage = eventImgMap[event.id] || serviceCounterImage;

                  // Define exact style values for premium coverflow spacing
                  let xValue = "0%";
                  let opacityVal = 1;
                  let rotationVal = 0;
                  let zIndexVal = 10;
                  let scaleVal = 1;

                  if (isActive) {
                    xValue = "0%";
                    opacityVal = 1;
                    rotationVal = 0;
                    zIndexVal = 30;
                    scaleVal = 1;
                  } else if (isLeft) {
                    xValue = isMobile ? "-45%" : "-60%";
                    opacityVal = 0.6;
                    rotationVal = 35;
                    zIndexVal = 20;
                    scaleVal = 0.82;
                  } else if (isRight) {
                    xValue = isMobile ? "45%" : "60%";
                    opacityVal = 0.6;
                    rotationVal = -35;
                    zIndexVal = 20;
                    scaleVal = 0.82;
                  } else if (isFar) {
                    xValue = isMobile ? "100%" : "120%";
                    opacityVal = 0;
                    rotationVal = -50;
                    zIndexVal = 10;
                    scaleVal = 0.65;
                  }

                  return (
                    <motion.div
                      key={event.id}
                      style={{
                        transformStyle: "preserve-3d",
                        backfaceVisibility: "hidden",
                        zIndex: zIndexVal,
                      }}
                      animate={{
                        x: xValue,
                        scale: scaleVal,
                        rotateY: rotationVal,
                        opacity: opacityVal,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 280,
                        damping: 24,
                      }}
                      onClick={() => {
                        if (!isActive) {
                          setActiveEventIndex(idx);
                        }
                      }}
                      className={`absolute w-[260px] h-[380px] sm:w-[310px] sm:h-[460px] rounded-3xl overflow-hidden shadow-2xl transition-shadow duration-300 ${
                        isActive 
                          ? 'cursor-default shadow-caramel/15 border border-caramel/20' 
                          : 'cursor-pointer hover:shadow-black/60 shadow-lg'
                      }`}
                    >
                      {/* Event Image Backer */}
                      <img
                        src={bgImage}
                        alt={event.title}
                        className={`w-full h-full object-cover transition-all duration-700 pointer-events-none select-none ${
                          isActive ? 'brightness-[0.95] contrast-[1.03]' : 'brightness-[0.45] saturate-75 contrast-95'
                        }`}
                        referrerPolicy="no-referrer"
                      />

                      {/* Card Overlay Mask - Higher contrast for Active, Soft gradient for non-active */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0e0805]/95 via-[#0e0805]/40 to-black/10 flex flex-col justify-between p-5 sm:p-7 text-left">
                        {/* Top Badge (Shows Category + Icon on Center Active, Badge only on Side slides) */}
                        <div className="flex items-center justify-between pointer-events-none">
                          <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider bg-black/40 backdrop-blur-md text-caramel border border-caramel/30 px-3 py-1 rounded-full">
                            {event.tag}
                          </span>
                          
                          {/* Animated Icon badge on center card */}
                          <motion.div 
                            animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className={`p-2 rounded-full shadow ${
                              isActive ? 'bg-caramel text-espresso' : 'bg-white/10 text-cream backdrop-blur-sm'
                            }`}
                          >
                            {renderIcon(event.type)}
                          </motion.div>
                        </div>

                        {/* Bottom Info details - Content is subtly faded out/simplified for inactive side cards */}
                        <div className="space-y-2 sm:space-y-3 pointer-events-none">
                          <div className="space-y-1">
                            <h3 className="font-display font-black text-xl sm:text-2xl text-white tracking-tight uppercase line-clamp-2">
                              {event.title}
                            </h3>
                            <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-caramel font-mono tracking-wide">
                              <span>🗓️ {event.date}</span>
                              <span className="opacity-40">•</span>
                              <span>⏰ {event.time}</span>
                            </div>
                          </div>

                          {/* Detail summary & action button (shown cleanly when active or space permits) */}
                          <div className={`transition-all duration-500 origin-bottom ${
                            isActive ? 'opacity-100 max-h-40 visible mt-2' : 'opacity-0 max-h-0 invisible pointer-events-none'
                          }`}>
                            <p className="text-white/80 text-[11px] sm:text-xs font-light leading-relaxed mb-4 line-clamp-3">
                              {event.description}
                            </p>

                            <div className="pointer-events-auto">
                              <a
                                href="#reserve"
                                className="inline-flex items-center gap-2 bg-caramel hover:bg-[#b06f35] text-espresso active:scale-95 font-semibold text-[11px] sm:text-xs uppercase tracking-wider px-5 py-2.5 rounded-full shadow-lg shadow-caramel/10 transition-all font-semibold"
                              >
                                <span>Platz reservieren</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Left/Right Circular Navigation Buttons (Glassmorphic) */}
            <button
              onClick={() => setActiveEventIndex((prev) => (prev === 0 ? CAFE_EVENTS.length - 1 : prev - 1))}
              aria-label="Vorheriges Event"
              className="absolute left-2 sm:left-4 md:left-10 z-40 bg-black/45 dark:bg-white/5 text-cream border border-white/15 hover:border-caramel/45 p-3.5 rounded-full backdrop-blur-md shadow-2xl hover:bg-caramel hover:text-espresso transition-all duration-300 focus:outline-none"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <button
              onClick={() => setActiveEventIndex((prev) => (prev === CAFE_EVENTS.length - 1 ? 0 : prev + 1))}
              aria-label="Nächstes Event"
              className="absolute right-2 sm:right-4 md:right-10 z-40 bg-black/45 dark:bg-white/5 text-cream border border-white/15 hover:border-caramel/45 p-3.5 rounded-full backdrop-blur-md shadow-2xl hover:bg-caramel hover:text-espresso transition-all duration-300 focus:outline-none"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center items-center gap-2 mt-4">
            {CAFE_EVENTS.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => setActiveEventIndex(dotIdx)}
                aria-label={`Gehe zu Slide ${dotIdx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeEventIndex === dotIdx ? 'w-8 bg-caramel' : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 6. RESERVATION / CONTACT FORM SECTION */}
      <section id="reserve" className="py-20 md:py-28 px-6 bg-smoke bg-grain relative">
        <div className="max-w-4xl mx-auto">
          <div className="bg-espresso text-cream p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden bg-grain">
            {/* Decors glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-caramel/10 rounded-full filter blur-3xl pointer-events-none" />
            
            <div className="text-center space-y-4 max-w-xl mx-auto mb-10 relative z-10">
              <span className="text-xs font-bold text-caramel uppercase tracking-widest font-mono">
                ☕ Wir halten einen Platz frei
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold">
                Tisch reservieren
              </h2>
              <p className="text-cream/70 text-xs sm:text-sm">
                Bequem planen für Geburtstage, gemütliche Stunden, Lerntreffen oder Ihren Halt in der wunderschönen Thüringer Altstadt.
              </p>
            </div>

            {/* Simulated Form Handler */}
            {formSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6 py-8 relative z-10"
              >
                <div className="w-16 h-16 bg-caramel rounded-full flex items-center justify-center mx-auto text-espresso shadow">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold text-cream">
                    Anfrage erhalten, {reservation.fullName}!
                  </h3>
                  <p className="text-cream/70 text-sm max-w-md mx-auto">
                    Vielen Dank! Unser Team wird Ihre Reservierung für den <strong>{reservation.date}</strong> prüfen und Ihnen schnellstmöglich Bescheid geben. Wir freuen uns riesig auf Sie!
                  </p>
                </div>
                <div className="pt-4">
                  <button
                    onClick={handleResetForm}
                    className="border border-cream/30 hover:border-cream bg-cream/5 hover:bg-cream/15 text-cream font-semibold px-6 py-2.5 rounded-lg text-xs"
                  >
                    Weitere Reservierung anlegen
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleReservationSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left relative z-10">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="fullName" className="text-xs font-semibold text-cream/80 block uppercase tracking-wide">
                    Vollständiger Name <span className="text-caramel">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    required
                    value={reservation.fullName}
                    onChange={(e) => setReservation({ ...reservation, fullName: e.target.value })}
                    placeholder="Ihrem Namen eingeben"
                    className="w-full bg-cream/10 border border-cream/20 text-cream placeholder-cream/40 px-4 py-3 rounded-lg focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition text-sm"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-semibold text-cream/80 block uppercase tracking-wide">
                    E-Mail-Adresse <span className="text-caramel">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={reservation.email}
                    onChange={(e) => setReservation({ ...reservation, email: e.target.value })}
                    placeholder="Ihre E-Mail eingeben"
                    className="w-full bg-cream/10 border border-cream/20 text-cream placeholder-cream/40 px-4 py-3 rounded-lg focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition text-sm"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="text-xs font-semibold text-cream/80 block uppercase tracking-wide">
                    Telefonnummer
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={reservation.phone}
                    onChange={(e) => setReservation({ ...reservation, phone: e.target.value })}
                    placeholder="+49 176 12345678"
                    className="w-full bg-cream/10 border border-cream/20 text-cream placeholder-cream/40 px-4 py-3 rounded-lg focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition text-sm"
                  />
                </div>

                {/* Date Picker */}
                <div className="space-y-1.5">
                  <label htmlFor="date" className="text-xs font-semibold text-cream/80 block uppercase tracking-wide">
                    Datum des Besuchs <span className="text-caramel">*</span>
                  </label>
                  <input
                    type="date"
                    id="date"
                    required
                    value={reservation.date}
                    onChange={(e) => setReservation({ ...reservation, date: e.target.value })}
                    className="w-full bg-cream/10 border border-cream/20 text-cream px-4 py-3 rounded-lg focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition text-sm"
                  />
                </div>

                {/* Time Preference */}
                <div className="space-y-1.5">
                  <label htmlFor="timeSlot" className="text-xs font-semibold text-cream/80 block uppercase tracking-wide">
                    Tageszeit <span className="text-caramel">*</span>
                  </label>
                  <select
                    id="timeSlot"
                    required
                    value={reservation.timeSlot}
                    onChange={(e) => setReservation({ ...reservation, timeSlot: e.target.value })}
                    className="w-full bg-cream/10 border border-cream/20 text-cream px-4 py-3 rounded-lg focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition text-sm"
                  >
                    <option value="Vormittag" className="bg-espresso text-cream">Vormittag (8:00 - 12:00 Uhr)</option>
                    <option value="Nachmittag" className="bg-espresso text-cream">Nachmittag (12:00 - 16:00 Uhr)</option>
                    <option value="Abend" className="bg-espresso text-cream">Abend (16:00 - 19:00 Uhr)</option>
                  </select>
                </div>

                {/* Guests */}
                <div className="space-y-1.5">
                  <label htmlFor="guests" className="text-xs font-semibold text-cream/80 block uppercase tracking-wide">
                    Anzahl der Personen <span className="text-caramel">*</span>
                  </label>
                  <select
                    id="guests"
                    required
                    value={reservation.guests}
                    onChange={(e) => setReservation({ ...reservation, guests: parseInt(e.target.value) })}
                    className="w-full bg-cream/10 border border-cream/20 text-cream px-4 py-3 rounded-lg focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition text-sm"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, '9-12', '12+'].map((g) => (
                      <option key={g} value={typeof g === 'number' ? g : 10} className="bg-espresso text-cream">
                        {g} {typeof g === 'number' && g === 1 ? 'Person' : 'Personen'}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Occasion */}
                <div className="space-y-1.5 md:col-span-2">
                  <label htmlFor="occasion" className="text-xs font-semibold text-cream/80 block uppercase tracking-wide">
                    Anlass
                  </label>
                  <select
                    id="occasion"
                    value={reservation.occasion}
                    onChange={(e) => setReservation({ ...reservation, occasion: e.target.value })}
                    className="w-full bg-cream/10 border border-cream/20 text-cream px-4 py-3 rounded-lg focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition text-sm"
                  >
                    <option value="Kaffee & Kuchen" className="bg-espresso text-cream">Kaffee & Kuchen ☕</option>
                    <option value="Geburtstag" className="bg-espresso text-cream">Geburtstag 🎂</option>
                    <option value="Jahrestag" className="bg-espresso text-cream">Jahrestag 🎉</option>
                    <option value="Business Dialogue" className="bg-espresso text-cream">Geschäftstreffen / Arbeiten 💼</option>
                    <option value="Familienfeier" className="bg-espresso text-cream">Familienfeier ✨</option>
                    <option value="Anderer" className="bg-espresso text-cream">Anderer Anlass</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-1.5 md:col-span-2">
                  <label htmlFor="specialRequests" className="text-xs font-semibold text-cream/80 block uppercase tracking-wide">
                    Besondere Wünsche / Nachricht
                  </label>
                  <textarea
                    id="specialRequests"
                    rows={4}
                    value={reservation.specialRequests}
                    onChange={(e) => setReservation({ ...reservation, specialRequests: e.target.value })}
                    placeholder="Hochstühle für Kinder, Barrierefreiheit oder kleine Tischdekos zum Jahrestag gern hier vermerken."
                    className="w-full bg-cream/10 border border-cream/20 text-cream placeholder-cream/40 px-4 py-3 rounded-lg focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition text-sm"
                  />
                </div>

                {/* Submit button */}
                <div className="md:col-span-2 pt-4">
                  <button
                    type="submit"
                    className="w-full bg-caramel hover:bg-caramel/90 text-espresso font-bold py-4 rounded-xl shadow-lg transition-transform hover:scale-101 shrink-0 text-base flex items-center justify-center gap-2 cursor-pointer font-semibold"
                  >
                    <span>Reservierungsanfrage absenden</span> <Coffee className="w-5 h-5" />
                  </button>
                </div>
              </form>
            )}

            {/* Direct Callback Helpline details */}
            <div className="mt-8 pt-6 border-t border-cream/10 text-center flex flex-col md:flex-row items-center justify-center gap-6 text-xs text-cream/55">
              <span>📳 Direkter Draht (Hotline): <strong>+49 176 23885704</strong></span>
              <span className="hidden md:inline">|</span>
              <span>📧 E-Mail: <strong>moatez.kamounn@gmail.com</strong></span>
            </div>

          </div>
        </div>

        {/* Dynamic Reservation toast notification popped absolute on screen */}
        <AnimatePresence>
          {showToast && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              className="fixed bottom-6 right-6 z-50 max-w-md bg-espresso border border-caramel/40 px-5 py-4 rounded-2xl shadow-2xl flex gap-3 text-left bg-grain items-start cursor-default"
            >
              <div className="bg-caramel p-2 rounded-lg text-espresso shrink-0 mt-0.5">
                <Coffee className="w-5 h-5 shrink-0" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-caramel uppercase tracking-widest font-mono">
                  Anfrage eingegangen
                </span>
                <p className="text-cream text-xs font-semibold">
                  Vielen Dank! Wir bestätigen Ihre Reservierung in Kürze ☕
                </p>
                <p className="text-cream/55 text-[10px] italic">
                  E-Mail-Rückmeldung an {reservation.email} unterwegs
                </p>
                <button
                  onClick={() => setShowToast(false)}
                  className="text-[10px] text-caramel hover:underline mt-1 block font-semibold text-left"
                >
                  Schließen
                </button>
              </div>
              <button
                onClick={() => setShowToast(false)}
                className="text-cream/40 hover:text-cream ml-auto self-start"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Google Reviews Carousel/Feature section embedded within Reservation/Find sections */}
      <section className="py-12 px-6 bg-cream bg-grain text-center border-t border-espresso/5">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-1 text-caramel">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-4.5 h-4.5 fill-caramel text-caramel" />
              ))}
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold">
              Das sagen unsere Gäste
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto text-left">
            {GOOGLE_REVIEWS.map((rev) => (
              <div key={rev.id} className="bg-white p-6 rounded-2xl shadow-sm border border-espresso/5 flex flex-col justify-between">
                <p className="text-espresso/85 text-xs sm:text-sm font-light leading-relaxed italic">
                  "{rev.comment}"
                </p>
                <div className="mt-4 pt-4 border-t border-espresso/5 flex items-center justify-between">
                  <span className="font-semibold text-xs text-espresso">{rev.name}</span>
                  <span className="text-[10px] font-mono text-latte">{rev.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FIND US / MAP SECTION */}
      <section id="findus" className="py-20 md:py-28 px-6 bg-cream bg-grain relative border-t border-espresso/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left maps Embed */}
          <div className="lg:col-span-7 w-full h-[350px] md:h-[450px] rounded-3xl overflow-hidden shadow-xl border-4 border-white relative group">
            <iframe
              src="https://maps.google.com/maps?q=Fischmarkt%206,%2099084%20Erfurt&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lage der Bohnea Rösterei in Erfurt"
              className="absolute inset-0 w-full h-full"
            />
            
            {/* Maps location floating banner */}
            <div className="absolute top-4 left-4 bg-espresso text-cream text-[11px] font-mono font-bold px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-caramel animate-ping" />
              📍 Fischmarkt 6, Erfurter Altstadt
            </div>
          </div>

          {/* Right Hours Board & Details */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="text-sm font-bold text-caramel tracking-widest uppercase font-mono">
              📍 Besuchen Sie uns
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
              Komm an den historischen Fischmarkt
            </h2>
            <p className="text-espresso/80 text-sm md:text-base font-light">
              Wir öffnen täglich im Herzen der Erfurter Altstadt direkt gegenüber dem historischen Rathaus. Schauen Sie auf eine Auszeit, ein gutes Gespräch, frisch geröstete Bohnen oder zum Kennenlernen vorbei.
            </p>

            {/* Opening schedule card board */}
            <div className="bg-smoke p-6 rounded-2xl border border-espresso/5 shadow-sm space-y-4">
              <h3 className="font-display font-bold text-lg text-espresso border-b border-espresso/10 pb-2 flex items-center justify-between">
                <span>Öffnungszeiten</span>
                <span className="text-caramel font-mono text-xs">{openStatus.isOpen ? "🟢 JETZT GEÖFFNET" : "🔴 GESCHLOSSEN"}</span>
              </h3>

              <div className="space-y-2 text-sm text-espresso/95">
                <div className="flex justify-between items-center bg-cream/40 px-3 py-1.5 rounded-lg">
                  <span className="font-semibold">Montag – Freitag</span>
                  <span className="font-mono">08:00 – 19:00 Uhr</span>
                </div>
                <div className="flex justify-between items-center bg-cream/40 px-3 py-1.5 rounded-lg">
                  <span className="font-semibold">Samstag – Sonntag</span>
                  <span className="font-mono">09:00 – 19:00 Uhr</span>
                </div>
              </div>

              <div className="text-xs text-latte flex items-center gap-1.5 pt-2 font-mono">
                🐾 Hunde willkommen • ♿ Barrierefreier Eingang • 👶 Hochstühle vorhanden
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="https://maps.google.com/?q=Fischmarkt+6,+99084+Erfurt"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-espresso hover:bg-espresso/90 text-cream font-bold text-center px-6 py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm shadow transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <MapPin className="w-4.5 h-4.5 text-caramel" />
                <span>Route berechnen</span> <ExternalLink className="w-4 h-4 text-cream/70" />
              </a>
              <a
                href="tel:+4917623885704"
                className="border border-espresso/20 hover:border-espresso text-espresso font-semibold text-center px-6 py-3.5 rounded-xl transition-all duration-300 text-sm flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-caramel" />
                <span>Anrufen: +49 176 23885704</span>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-espresso text-cream pt-16 pb-8 px-6 bg-grain relative border-t border-latte/15 text-left">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-cream/10">
          
          {/* Col 1 Brand details */}
          <div className="lg:col-span-5 space-y-4">
            <a href="#home" className="flex items-center gap-2">
              <span className="font-display text-2.5xl font-bold tracking-tight text-cream">
                bohnea<span className="text-caramel">.</span>
              </span>
              <div className="bg-caramel p-1 rounded-full">
                <Coffee className="w-3.5 h-3.5 text-espresso" />
              </div>
            </a>
            <p className="text-cream/75 text-sm font-light max-w-sm">
              "Handcrafted Specialty Coffee — Roasted with Passion". Kleine Chargen, meisterhaft vor Ort geröstet für ein feines, beeriges bis schokoladiges Aromenprofil.
            </p>
            
            <div className="flex items-center gap-4 text-xs font-mono text-cream/45 pt-2">
              <span>🐾 Hunde willkommen</span>
              <span>•</span>
              <span>👶 Familienfreundlich</span>
              <span>•</span>
              <span>♿ Barrierefrei</span>
            </div>
          </div>

          {/* Col 2 Quick Menu navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display font-semibold text-sm text-caramel uppercase tracking-widest">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-sm text-cream/80">
              <a href="#home" className="hover:text-caramel transition-colors">Startseite</a>
              <a href="#story" className="hover:text-caramel transition-colors">Über uns</a>
              <a href="#menu" className="hover:text-caramel transition-colors">Speisekarte</a>
              <a href="#services" className="hover:text-caramel transition-colors">Services</a>
              <a href="#reserve" className="hover:text-caramel transition-colors">Tisch frei halten</a>
              <a href="#findus" className="hover:text-caramel transition-colors">Anfahrt</a>
            </div>
          </div>

          {/* Col 3 Contact details */}
          <div className="lg:col-span-4 space-y-3 text-sm text-cream/80">
            <h4 className="font-display font-semibold text-sm text-caramel uppercase tracking-widest">
              Die Rösterei besuchen
            </h4>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-caramel mt-0.5 shrink-0" />
              <span>Fischmarkt 6, 99084 Erfurt, Altstadt, Thüringen, Deutschland</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-caramel shrink-0" />
              <span>+49 176 23885704</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-caramel shrink-0" />
              <span>moatez.kamounn@gmail.com</span>
            </p>
          </div>

        </div>

        {/* Outer credit lines */}
        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/50">
          
          <p>© 2026 Bohnea Café & Rösterei, Erfurt. Alle Rechte vorbehalten.</p>

          <div className="flex items-center gap-4">
            {/* Instagram Link */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream/50 hover:text-caramel transition-colors flex items-center gap-1.5"
              aria-label="Folgen Sie Bohnea auf Instagram"
            >
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24" fill="none">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
              <span>Instagram</span>
            </a>
            {/* Facebook Link */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream/50 hover:text-caramel transition-colors flex items-center gap-1.5"
              aria-label="Folgen Sie Bohnea auf Facebook"
            >
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24" fill="none">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span>Facebook</span>
            </a>

            <span className="text-cream/20">|</span>
            <a
              href="https://bohnea.de"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream/50 hover:text-caramel transition-colors flex items-center gap-1"
            >
              <span>Webshop: bohnea.de</span>
              <ExternalLink className="w-3 h-3 text-cream/45" />
            </a>
          </div>

        </div>
      </footer>
    </div>
  );
}
