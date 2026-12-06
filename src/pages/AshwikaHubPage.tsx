import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Film,
  Globe,
  Megaphone,
  Menu,
  Music,
  Radio,
  Sparkles,
  Tv,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { AshwikaLogo, ZenLogo } from '../components/BrandLogos';
import {
  ClientBadge,
  ClientsGrid,
  ContactSection,
  DivisionFooterStrip,
  DivisionSwitcher,
  LegalModal,
  LightboxModal,
  SocialLinks,
  TenantLink,
  useTenantSeo,
  type LightboxItem,
} from '../components/SharedSections';
import {
  AshwikaTopShowreel,
  PaaneriShowcaseSection,
  SunMarathiFeaturedPlayer,
  VideoHighlightGrid,
} from '../components/VideoShowcases';
import {
  AD_SHOWCASE,
  ALL_VIDEO_HIGHLIGHTS,
  CLIENTS,
  COMPANY_META,
  COMPANY_OVERVIEW,
  CONTACT_INFO,
  DISTRIBUTION_COPY,
  ECOSYSTEM_DISCIPLINES,
  HUB_COPY,
  HUB_FEATURED_WORK_IDS,
  HUB_METRICS,
  MISSION_STATEMENT,
  PRESS_CLIPPINGS,
  SERVICE_VERTICALS,
  SHOWS_CATALOG,
  TEAM_MEMBERS,
} from '../data/content';
import { DIVISION_IDS, TENANTS } from '../data/tenants';
import { assetUrl } from '../utils/assets';

const ECOSYSTEM_ICONS = [
  Film,
  Tv,
  Music,
  Sparkles,
  Clapperboard,
  Megaphone,
  Radio,
  Wrench,
  Globe,
];

export default function AshwikaHubPage() {
  useTenantSeo('hub');

  const [lang, setLang] = useState<'en' | 'mr'>('en');
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'done' | 'error'>('idle');
  const [newsletterMsg, setNewsletterMsg] = useState('');
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'legal' | null>(null);
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  const copy = HUB_COPY[lang];
  const activeDivision = TENANTS[DIVISION_IDS[activeSlideIdx]];
  const featuredWork = SHOWS_CATALOG.filter((item) => HUB_FEATURED_WORK_IDS.includes(item.id));

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterStatus('error');
      setNewsletterMsg('Please enter a valid email address.');
      return;
    }
    setNewsletterStatus('done');
    setNewsletterMsg('Subscribed. Updates from Ashwika Group will be sent to your inbox.');
    setNewsletterEmail('');
  };

  return (
    <div className="min-h-screen bg-[#050914] text-slate-100 font-hub-sans">
      {/* Slim Non-Sticky Utility Strip */}
      <div className="border-b border-white/10 bg-[#03060E]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 py-2 text-xs">
          <div className="flex items-center gap-3 text-slate-400">
            <a
              href={`tel:+91${CONTACT_INFO.phones[0]}`}
              className="hover:text-white transition-colors tabular-nums whitespace-nowrap"
            >
              +91 {CONTACT_INFO.phones[0]}
            </a>
            <span aria-hidden="true" className="hidden sm:inline text-slate-600">
              ·
            </span>
            <span className="hidden sm:inline text-slate-400">Mahim West, Mumbai</span>
          </div>

          <div className="flex items-center gap-3">
            <SocialLinks size="sm" className="hidden md:inline-flex" />
            <div
              className="inline-flex items-center rounded-md border border-white/10 bg-white/[0.03] p-0.5"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#0B93D8] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('mr')}
                className={`px-2 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer ${
                  lang === 'mr'
                    ? 'bg-[#0B93D8] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                मराठी
              </button>
            </div>
            <DivisionSwitcher currentTenant="hub" />
          </div>
        </div>
      </div>

      {/* Clean 3-Zone Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050914]/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 py-3.5">
          {/* Zone 1: Brand Mark */}
          <TenantLink tenant="hub" ariaLabel="Ashwika Group Home">
            <AshwikaLogo size="sm" />
          </TenantLink>

          {/* Zone 2: Concise Single-Line Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a
              href="#showreel"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Showreel
            </a>

            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                type="button"
                onClick={() => setMegaOpen((o) => !o)}
                aria-expanded={megaOpen}
                className="inline-flex items-center gap-1 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
              >
                <span>Businesses</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${megaOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {megaOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[640px]">
                  <div className="rounded-2xl border border-white/15 bg-[#080F22]/98 backdrop-blur-2xl p-4 shadow-2xl grid grid-cols-2 gap-2.5">
                    {DIVISION_IDS.map((divId) => {
                      const cfg = TENANTS[divId];
                      return (
                        <TenantLink
                          key={divId}
                          tenant={divId}
                          onClick={() => setMegaOpen(false)}
                          className="group flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.02] p-3.5 hover:bg-white/[0.06] transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2">
                            {divId === 'zen' ? (
                              <ZenLogo size="sm" />
                            ) : (
                              <span className="text-sm font-semibold text-white">{cfg.name}</span>
                            )}
                            <ArrowUpRight
                              className="h-4 w-4 text-slate-400 group-hover:text-white transition-colors"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="mt-1.5 text-xs text-slate-300 leading-relaxed line-clamp-2">
                            {lang === 'mr' ? cfg.oneLinerMr : cfg.oneLiner}
                          </p>
                        </TenantLink>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <a
              href="#work"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Work
            </a>
            <a
              href="#paaneri"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Paaneri
            </a>
            <a
              href="#contact"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <TenantLink
              tenant="zen"
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#0B93D8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B93D8]/90 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Zen Entertainment</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </TenantLink>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden rounded-lg border border-white/15 p-2 text-slate-200 hover:bg-white/10 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#060B18] px-4 py-4 space-y-4">
            <div className="grid grid-cols-2 gap-2 text-sm">
              {[
                { label: 'Showreel', href: '#showreel' },
                { label: 'About', href: '#about' },
                { label: 'Businesses', href: '#businesses' },
                { label: 'Work', href: '#work' },
                { label: 'Paaneri', href: '#paaneri' },
                { label: 'News & Media', href: '#press' },
                { label: 'Contact', href: '#contact' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg border border-white/10 px-3 py-2.5 text-slate-200 hover:bg-white/5"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="border-t border-white/10 pt-3 flex flex-wrap gap-2">
              {DIVISION_IDS.map((divId) => (
                <TenantLink
                  key={divId}
                  tenant={divId}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-200"
                >
                  {TENANTS[divId].name}
                </TenantLink>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ============================================================ */}
        {/* 1. TOP OF HOMEPAGE: ASHWIKA SHOWREEL                         */}
        {/* ============================================================ */}
        <section id="showreel" className="relative pt-10 pb-14 sm:pt-14 sm:pb-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 65% 50% at 75% 15%, rgba(11,147,216,0.16), transparent 60%), radial-gradient(ellipse 45% 45% at 15% 80%, rgba(245,138,58,0.09), transparent 65%)',
            }}
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            {/* Editorial Top Title Bar */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl space-y-3">
                <p className="text-xs font-semibold text-[#38BDF8] tracking-wide">
                  {copy.showreelKicker} · {copy.heroKicker}
                </p>
                <h1 className="font-hub-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.06]">
                  {copy.heroHeadline}
                </h1>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  {copy.heroLead}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <TenantLink
                  tenant="zen"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B93D8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B93D8]/90 transition-colors whitespace-nowrap"
                >
                  <span>{copy.heroCtaPrimary}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </TenantLink>
                <a
                  href="#paaneri"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white hover:bg-white/[0.09] transition-colors whitespace-nowrap"
                >
                  <span>Paaneri Showcase</span>
                </a>
              </div>
            </div>

            {/* Dominant Top Ashwika Showreel Theater */}
            <AshwikaTopShowreel accentColor="#0B93D8" kickerText="Ashwika Showreel" />
          </div>
        </section>

        {/* Key Group Metrics Strip */}
        <section className="border-y border-white/10 bg-[#070C1A] py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {HUB_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <p className="font-hub-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-sm font-medium text-slate-200">{metric.label}</p>
                  <p className="text-xs text-slate-400">{metric.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Corporate Overview (#about) */}
        <section id="about" className="py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-semibold text-[#38BDF8]">
                {COMPANY_META.legalName}
              </p>
              <h2 className="font-hub-display text-2xl sm:text-4xl font-bold text-white leading-tight">
                One Production House. Five Focused Divisions.
              </h2>
              <p className="text-xs text-slate-400 tabular-nums">
                CIN: {COMPANY_META.cin} · Mahim West, Mumbai
              </p>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {COMPANY_OVERVIEW}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#businesses"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] hover:text-white transition-colors"
                >
                  <span>{copy.heroCtaSecondary}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>
                <a
                  href="#work"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                >
                  <span>Featured Work</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive "Art Of" Divisions Showcase */}
        <section
          aria-label="Group Divisions Showcase"
          className="relative flex items-center border-y border-white/10 bg-[#040710] py-16 sm:py-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-colors duration-700"
            style={{
              background: `radial-gradient(circle at 70% 45%, ${activeDivision.accentPrimary}22 0%, transparent 58%)`,
            }}
          />

          <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span>Art Of Showcase</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-slate-200 font-medium">
                  0{activeSlideIdx + 1} / 0{DIVISION_IDS.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlideIdx(
                      (prev) => (prev - 1 + DIVISION_IDS.length) % DIVISION_IDS.length,
                    )
                  }
                  aria-label="Previous brand slide"
                  className="rounded-lg border border-white/15 bg-white/[0.04] p-2.5 text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlideIdx((prev) => (prev + 1) % DIVISION_IDS.length)
                  }
                  aria-label="Next brand slide"
                  className="rounded-lg border border-white/15 bg-white/[0.04] p-2.5 text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeDivision.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
              >
                <div className="lg:col-span-6 space-y-5">
                  <div className="flex items-center gap-3 text-sm font-medium text-slate-300">
                    {activeDivision.id === 'zen' ? (
                      <ZenLogo size="sm" />
                    ) : (
                      <span>{activeDivision.name}</span>
                    )}
                    {activeDivision.status === 'coming-soon' && (
                      <span className="text-slate-400">· Coming Soon</span>
                    )}
                  </div>

                  <h2 className="font-hub-display text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.04]">
                    Art of{' '}
                    <span style={{ color: activeDivision.accentPrimary }}>
                      {activeDivision.artOfWord}
                    </span>
                  </h2>

                  <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                    {activeDivision.id === 'ad'
                      ? AD_SHOWCASE.digitalServiceText
                      : lang === 'mr'
                        ? activeDivision.oneLinerMr
                        : activeDivision.oneLiner}
                  </p>

                  <div className="pt-2">
                    <TenantLink
                      tenant={activeDivision.id}
                      className="inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold text-[#050914] transition-transform hover:scale-[1.01] whitespace-nowrap"
                      style={{ backgroundColor: activeDivision.accentPrimary }}
                    >
                      <span>
                        {activeDivision.status === 'live'
                          ? `Enter ${activeDivision.name}`
                          : `Explore ${activeDivision.name}`}
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </TenantLink>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  {activeDivision.id === 'zen' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                      <div className="rounded-2xl border border-white/12 bg-[#0A1122] p-3 space-y-2.5">
                        <img
                          src={assetUrl('/tv-ott/planet-marathi-standup-comedy-show.png')}
                          alt="Planet Marathi — Stand-Up Comedy Show"
                          referrerPolicy="no-referrer"
                          className="w-full h-auto object-contain block rounded-xl"
                        />
                        <ClientBadge clientId="planet-marathi" compact />
                      </div>
                      <div className="rounded-2xl border border-white/12 bg-[#0A1122] p-3 space-y-2.5">
                        <img
                          src={assetUrl('/tv-ott/sun-marathi-hou-de-charcha.png')}
                          alt="Sun Marathi — Hou De Charcha"
                          referrerPolicy="no-referrer"
                          className="w-full h-auto object-contain block rounded-xl"
                        />
                        <ClientBadge clientId="sun-marathi" compact />
                      </div>
                    </div>
                  )}

                  {activeDivision.id === 'event' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                      <div className="rounded-2xl border border-white/12 bg-[#0A1122] p-3 space-y-2.5">
                        <img
                          src={assetUrl('/festival-csmpaf/csmpaf-crowd.png')}
                          alt="Chhatrapati Shivaji Maharaj Park Art Festival"
                          referrerPolicy="no-referrer"
                          className="w-full h-auto object-contain block rounded-xl"
                        />
                        <ClientBadge clientId="csmpaf" compact />
                      </div>
                      <div className="rounded-2xl border border-white/12 bg-[#0A1122] p-3 space-y-2.5">
                        <img
                          src={assetUrl('/concerts/gazaliyat.png')}
                          alt="Gazaliyat Live Musical Concert"
                          referrerPolicy="no-referrer"
                          className="w-full h-auto object-contain block rounded-xl"
                        />
                        <p className="text-xs text-slate-300 px-1">
                          Gazaliyat — Live Musical Concert
                        </p>
                      </div>
                    </div>
                  )}

                  {activeDivision.id === 'ad' && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-start">
                      {AD_SHOWCASE.works.map((work) => (
                        <button
                          key={work.id}
                          type="button"
                          onClick={() =>
                            setLightboxItem({
                              image: work.image,
                              title: work.title,
                              category: work.label,
                              caption: work.note,
                            })
                          }
                          className="text-left rounded-xl border border-white/12 bg-[#0A1122] p-2.5 space-y-2 hover:border-[#0B93D8]/60 transition-colors cursor-pointer"
                        >
                          <img
                            src={assetUrl(work.image)}
                            alt={work.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-auto object-contain block rounded-lg"
                          />
                          <p className="text-[11px] font-semibold text-[#38BDF8]">
                            {work.label}
                          </p>
                          <p className="text-xs font-semibold text-white leading-snug">
                            {work.title}
                          </p>
                        </button>
                      ))}
                    </div>
                  )}

                  {activeDivision.id === 'promotion' && (
                    <div className="rounded-2xl border border-white/12 bg-[#0A1122] p-4 space-y-3">
                      <p className="text-xs font-semibold text-[#E0357F]">
                        Clients We Promoted
                      </p>
                      <div className="grid grid-cols-3 gap-2.5">
                        {CLIENTS.map((client) => (
                          <div
                            key={client.id}
                            className="rounded-xl border border-white/10 bg-[#050914] p-2.5 flex flex-col items-center text-center gap-1.5"
                          >
                            <div className="w-full rounded-md bg-[#F7F8FA] p-2 flex items-center justify-center">
                              <img
                                src={assetUrl(client.logo)}
                                alt={client.name}
                                referrerPolicy="no-referrer"
                                className="max-h-10 w-auto max-w-full object-contain block"
                              />
                            </div>
                            <span className="text-[11px] font-medium text-slate-200 leading-tight">
                              {client.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeDivision.id === 'services' && (
                    <div className="rounded-2xl border border-white/12 bg-[#0A1122] p-3 space-y-2.5">
                      <img
                        src={assetUrl('/tv-ott/sun-marathi-set-of-show.png')}
                        alt="Set of Show — Sun Marathi"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto object-contain block rounded-xl"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                        <span className="text-xs text-slate-300">
                          End-to-End Production Verticals &amp; Distribution
                        </span>
                        <ClientBadge clientId="sun-marathi" compact />
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-5 gap-2.5 border-t border-white/10 pt-6">
              {DIVISION_IDS.map((divId, idx) => {
                const cfg = TENANTS[divId];
                const isSelected = idx === activeSlideIdx;
                return (
                  <button
                    key={divId}
                    type="button"
                    onClick={() => setActiveSlideIdx(idx)}
                    className={`text-left rounded-xl border px-3.5 py-2.5 transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-white/30 bg-white/[0.08] text-white'
                        : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
                    }`}
                  >
                    <p className="text-[11px] opacity-75">Art of {cfg.artOfWord}</p>
                    <p className="mt-0.5 text-sm font-semibold truncate">{cfg.name}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Our Businesses */}
        <section id="businesses" className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-hub-display text-3xl sm:text-4xl font-bold text-white">
                {copy.businessesTitle}
              </h2>
              <p className="mt-3 text-base text-slate-300">{copy.businessesSubtitle}</p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {DIVISION_IDS.map((divId, idx) => {
                const cfg = TENANTS[divId];
                return (
                  <TenantLink
                    key={divId}
                    tenant={divId}
                    className={`group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0A1122] p-6 hover:border-white/25 transition-colors ${
                      idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-slate-400">
                          Art of {cfg.artOfWord} ·{' '}
                          {cfg.status === 'live' ? 'Flagship Brand' : 'Coming Soon'}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-slate-400 group-hover:text-white transition-colors"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="mt-4">
                        {divId === 'zen' ? (
                          <ZenLogo size="md" showMarketedBy />
                        ) : (
                          <h3 className="font-hub-display text-2xl font-bold text-white">
                            {cfg.name}
                          </h3>
                        )}
                      </div>

                      <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                        {lang === 'mr' ? cfg.oneLinerMr : cfg.oneLiner}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold">
                      <span style={{ color: cfg.accentPrimary }}>
                        {cfg.status === 'live' ? 'Visit Full Website' : 'Preview & Send Enquiry'}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        style={{ color: cfg.accentPrimary }}
                        aria-hidden="true"
                      />
                    </div>
                  </TenantLink>
                );
              })}
            </div>
          </div>
        </section>

        {/* Creative Ecosystem & Six Production Verticals */}
        <section className="border-y border-white/10 bg-[#070C1A] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
            <div>
              <div className="max-w-2xl">
                <h2 className="font-hub-display text-3xl sm:text-4xl font-bold text-white">
                  {copy.ecosystemTitle}
                </h2>
                <p className="mt-3 text-base text-slate-300">{copy.ecosystemSubtitle}</p>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {ECOSYSTEM_DISCIPLINES.map((disc, idx) => {
                  const Icon = ECOSYSTEM_ICONS[idx % ECOSYSTEM_ICONS.length];
                  return (
                    <TenantLink
                      key={disc.title}
                      tenant={disc.tenant}
                      className="group rounded-xl border border-white/10 bg-[#050914] p-5 hover:border-[#0B93D8]/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B93D8]/15 text-[#38BDF8] shrink-0">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-white group-hover:text-[#38BDF8] transition-colors">
                            {disc.title}
                          </h3>
                          <p className="text-xs text-slate-400">{TENANTS[disc.tenant].name}</p>
                        </div>
                      </div>
                      <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                        {disc.summary}
                      </p>
                    </TenantLink>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#050914] p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-3">
                  <p className="text-xs font-semibold text-[#F58A3A]">
                    Mission &amp; Production Services
                  </p>
                  <h3 className="font-hub-display text-2xl sm:text-3xl font-bold text-white">
                    Artistic Integrity, Global Reach
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{MISSION_STATEMENT}</p>
                  <p className="text-xs text-slate-400 leading-relaxed pt-3 border-t border-white/10">
                    {DISTRIBUTION_COPY}
                  </p>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {SERVICE_VERTICALS.map((svc, idx) => (
                    <div
                      key={svc.id}
                      className="rounded-xl border border-white/10 bg-[#0A1122] p-4 space-y-1.5"
                    >
                      <p className="text-xs font-bold text-[#38BDF8] tabular-nums">
                        0{idx + 1}. {svc.title}
                      </p>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {svc.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Work */}
        <section id="work" className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-hub-display text-3xl sm:text-4xl font-bold text-white">
                  {copy.workTitle}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-300">
                  Selected productions executed across broadcast, OTT, digital, and live stages.
                </p>
              </div>
              <TenantLink
                tenant="zen"
                hashOrPath="#shows-films"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#38BDF8] hover:text-white transition-colors whitespace-nowrap"
              >
                <span>View All {SHOWS_CATALOG.length} Shows on Zen Entertainment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TenantLink>
            </div>

            <SunMarathiFeaturedPlayer className="bg-[#0A1122]" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
              {featuredWork.map((item) => (
                <article
                  key={item.id}
                  className="group rounded-2xl border border-white/10 bg-[#0A1122] hover:border-white/25 transition-colors flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem({
                        image: item.image,
                        title: item.title,
                        category: item.category,
                        caption: item.note,
                        clientIds: item.clientIds,
                        videoUrl: item.videoUrl,
                      })
                    }
                    aria-label={`View ${item.title}`}
                    className="block w-full p-3 bg-[#060C1A] rounded-t-2xl cursor-pointer"
                  >
                    <img
                      src={assetUrl(item.image)}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-contain block rounded-xl"
                    />
                  </button>

                  <div className="p-5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs text-[#38BDF8] font-medium">{item.category}</p>
                      {item.clientIds && item.clientIds.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {item.clientIds.map((cid) => (
                            <ClientBadge key={cid} clientId={cid} compact />
                          ))}
                        </div>
                      )}
                    </div>
                    <h3 className="text-base font-semibold text-white group-hover:text-[#38BDF8] transition-colors leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* PAANERI DEDICATED SHOWCASE — ADDED BELOW ON HOMEPAGE         */}
        {/* ============================================================ */}
        <PaaneriShowcaseSection title={copy.paaneriTitle} subtitle={copy.paaneriSubtitle} />

        {/* Broadcast, OTT, Stage & Client Video Highlights */}
        <section
          aria-label="Client and Show Video Showcase"
          className="bg-[#070C1A] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#F58A3A]">Video Archive</p>
                <h2 className="mt-1.5 font-hub-display text-2xl sm:text-4xl font-bold text-white">
                  Broadcast, OTT, Stage &amp; Client Video Highlights
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
                  Watch verified YouTube highlights from Sun Marathi, Planet Marathi, Advait
                  Theatre, Chhatrapati Shivaji Maharaj Park Art Festival, Society Tea, Paaneri,
                  and Lokmat Sakhi.
                </p>
              </div>
              <a
                href="#showreel"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Back to Top Showreel</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <VideoHighlightGrid
              videos={ALL_VIDEO_HIGHLIGHTS}
              accentColor="#0B93D8"
              cardBgClass="bg-[#050914]"
            />
          </div>
        </section>

        {/* Clients & Partners */}
        <section className="border-y border-white/10 bg-[#050914] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-hub-display text-2xl sm:text-3xl font-bold text-white">
                {copy.clientsTitle}
              </h2>
              <p className="text-sm text-slate-400">
                Broadcast · OTT · Theatre · Retail &amp; Heritage Brands · Cultural Festivals
              </p>
            </div>
            <ClientsGrid
              columnsClass="grid-cols-2 sm:grid-cols-3 lg:grid-cols-3"
              cardBgClass="bg-[#0A1122]"
            />
          </div>
        </section>

        {/* Group Leadership */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-hub-display text-3xl sm:text-4xl font-bold text-white">
                  {copy.leadershipTitle}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
                  Experienced creative, editorial, and operational leaders guiding every
                  division.
                </p>
              </div>
              <TenantLink
                tenant="zen"
                hashOrPath="#team"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F58A3A] hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Meet the Team on Zen Entertainment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TenantLink>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              {TEAM_MEMBERS.map((member) => (
                <article
                  key={member.id}
                  className="rounded-2xl border border-white/10 bg-[#0A1122] overflow-hidden flex flex-col"
                >
                  <div className="bg-[#060C1A] p-3">
                    <img
                      src={assetUrl(member.image)}
                      alt={member.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-72 object-contain block rounded-xl"
                    />
                  </div>
                  <div className="p-5 space-y-2.5">
                    <h3 className="font-hub-display text-xl font-bold text-white">
                      {member.name}
                    </h3>
                    <p className="text-xs font-medium text-[#38BDF8]">{member.role}</p>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-4">
                      {member.bio}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* News & Media + Careers & Newsletter */}
        <section id="press" className="border-y border-white/10 bg-[#070C1A] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="font-hub-display text-3xl sm:text-4xl font-bold text-white">
                    {copy.pressTitle}
                  </h2>
                  <p className="mt-2 text-sm text-slate-300">
                    Print coverage across Sakal, Saamana, Lokmat, Navrashtra, and Mumbai press.
                  </p>
                </div>
                <TenantLink
                  tenant="zen"
                  hashOrPath="#news-press"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>View All 12 Clippings</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </TenantLink>
              </div>

              <div className="columns-1 sm:columns-2 gap-4 space-y-4">
                {PRESS_CLIPPINGS.slice(0, 6).map((item) => (
                  <article
                    key={item.id}
                    className="break-inside-avoid rounded-xl border border-white/10 bg-[#050914] hover:border-[#0B93D8]/50 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxItem({
                          image: item.image,
                          title: item.title,
                          category: item.outlet,
                          caption: item.caption,
                          clientIds: item.clientIds,
                          videoUrl: item.videoUrl,
                        })
                      }
                      aria-label={`View ${item.title}`}
                      className="block w-full p-2 cursor-pointer"
                    >
                      <img
                        src={assetUrl(item.image)}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto object-contain block rounded-lg"
                      />
                    </button>
                    <div className="px-3.5 pb-3.5 space-y-1">
                      <p className="text-[11px] text-[#38BDF8] font-medium">{item.outlet}</p>
                      <h3 className="text-sm font-semibold text-white leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div id="careers" className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="rounded-2xl border border-white/10 bg-[#0A1122] p-6 space-y-4">
                <div className="flex items-center gap-2.5 text-[#F58A3A]">
                  <Users className="h-5 w-5" aria-hidden="true" />
                  <h2 className="font-hub-display text-2xl font-bold text-white">
                    {copy.careersTitle}
                  </h2>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{copy.careersBody}</p>
                <a
                  href={`mailto:${CONTACT_INFO.email}?subject=Careers%20%2F%20Collaboration%20Enquiry%20%E2%80%94%20Ashwika%20Group`}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  <span>Send Portfolio / CV</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0A1122] p-6 space-y-4">
                <h3 className="text-lg font-semibold text-white">{copy.newsletterTitle}</h3>
                <p className="text-xs text-slate-400">
                  Receive announcements on new productions, live festivals, and division
                  launches.
                </p>
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex flex-col sm:flex-row gap-2.5"
                >
                  <label htmlFor="hub-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="hub-newsletter-email"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="flex-1 rounded-lg border border-white/15 bg-[#050914] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#0B93D8] focus:outline-none min-h-[44px]"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#0B93D8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0B93D8]/90 transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
                  >
                    Subscribe
                  </button>
                </form>
                {newsletterStatus === 'done' && (
                  <p className="flex items-center gap-2 text-xs text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{newsletterMsg}</span>
                  </p>
                )}
                {newsletterStatus === 'error' && (
                  <p className="text-xs text-rose-300">{newsletterMsg}</p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ContactSection
              brandName="Ashwika Group"
              accentColor="#0B93D8"
              heading="Connect with Ashwika Group"
              subheading="Direct corporate, production, event, advertising, promotion, or distribution enquiries routed to our Mumbai desk."
            />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#03060E] pt-14 pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 space-y-4">
              <AshwikaLogo size="md" showLegalSubline />
              <p className="text-sm text-slate-400 leading-relaxed max-w-md">
                {COMPANY_META.legalName} — Uniting entertainment production, live events,
                advertising, promotion, and production services from Mumbai to global audiences.
              </p>
              <p className="text-xs text-slate-400 tabular-nums">CIN: {COMPANY_META.cin}</p>
              <SocialLinks size="sm" />
            </div>

            <div className="md:col-span-2 space-y-3 text-sm">
              <p className="text-xs font-medium text-slate-400">Navigation</p>
              <ul className="space-y-2 text-slate-300">
                <li>
                  <a href="#showreel" className="hover:text-white">
                    Showreel
                  </a>
                </li>
                <li>
                  <a href="#businesses" className="hover:text-white">
                    Our Businesses
                  </a>
                </li>
                <li>
                  <a href="#work" className="hover:text-white">
                    Work
                  </a>
                </li>
                <li>
                  <a href="#paaneri" className="hover:text-white">
                    Paaneri
                  </a>
                </li>
                <li>
                  <a href="#press" className="hover:text-white">
                    News &amp; Media
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3 text-sm">
              <p className="text-xs font-medium text-slate-400">Divisions</p>
              <ul className="space-y-2 text-slate-300">
                {DIVISION_IDS.map((divId) => (
                  <li key={divId}>
                    <TenantLink tenant={divId} className="hover:text-white">
                      {TENANTS[divId].name}
                    </TenantLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3 text-sm">
              <p className="text-xs font-medium text-slate-400">Mumbai Office</p>
              <p className="text-slate-300 leading-relaxed">{CONTACT_INFO.address}</p>
              <p>
                <a href={`mailto:${CONTACT_INFO.email}`} className="text-white hover:underline">
                  {CONTACT_INFO.email}
                </a>
              </p>
              <p>
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white"
                >
                  Instagram: {CONTACT_INFO.instagramHandle}
                </a>
              </p>
            </div>
          </div>

          <DivisionFooterStrip currentTenant="hub" />

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} {COMPANY_META.legalName}. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalDoc('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('legal')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Legal &amp; CIN Notice
              </button>
            </div>
          </div>
        </div>
      </footer>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
