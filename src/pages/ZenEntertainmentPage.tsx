import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Menu, Play, X } from 'lucide-react';
import { ZenLogo } from '../components/BrandLogos';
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
import { SunMarathiFeaturedPlayer, VideoHighlightGrid } from '../components/VideoShowcases';
import {
  ALL_VIDEO_HIGHLIGHTS,
  CLIENTS,
  COMPANY_META,
  COMPANY_OVERVIEW,
  CONTACT_INFO,
  DISTRIBUTION_COPY,
  MISSION_PILLARS,
  MISSION_STATEMENT,
  PRESS_CLIPPINGS,
  PROCESS_STEPS,
  SERVICE_VERTICALS,
  SHOW_CATEGORIES,
  SHOWS_CATALOG,
  TEAM_INTRO,
  TEAM_MEMBERS,
  WHY_CHOOSE_US,
  ZEN_HERO_SLIDES,
} from '../data/content';
import { assetUrl } from '../utils/assets';

export default function ZenEntertainmentPage() {
  useTenantSeo('zen');

  const [heroIdx, setHeroIdx] = useState(0);
  const [serviceIdx, setServiceIdx] = useState(0);
  const [category, setCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'legal' | null>(null);

  const activeHero = ZEN_HERO_SLIDES[heroIdx];
  const activeService = SERVICE_VERTICALS[serviceIdx] ?? SERVICE_VERTICALS[0];
  const filteredShows =
    category === 'All'
      ? SHOWS_CATALOG
      : SHOWS_CATALOG.filter((item) => item.category === category);

  const navItems = [
    { label: 'Our Story', href: '#our-story' },
    { label: 'Services', href: '#services' },
    { label: 'Shows & Films', href: '#shows-films' },
    { label: 'Team', href: '#team' },
    { label: 'News & Press', href: '#news-press' },
  ];

  return (
    <div className="min-h-screen bg-[#06060A] text-[#F4F2ED] font-zen-sans relative">
      {/* Utility Strip */}
      <div className="border-b border-white/10 bg-[#040407]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 py-2 text-xs">
          <div className="flex items-center gap-3 text-slate-400">
            <TenantLink tenant="hub" className="hover:text-white transition-colors whitespace-nowrap">
              Ashwika Group Hub
            </TenantLink>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <a
              href={`tel:+91${CONTACT_INFO.phones[0]}`}
              className="hidden sm:inline hover:text-[#E8B04A] transition-colors tabular-nums"
            >
              +91 {CONTACT_INFO.phones[0]}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <SocialLinks size="sm" className="hidden sm:inline-flex" />
            <DivisionSwitcher currentTenant="zen" />
          </div>
        </div>
      </div>

      {/* 3-Zone Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06060A]/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 py-3">
          <a href="#home" aria-label="Zen Entertainment Home">
            <ZenLogo size="sm" />
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#E8B04A] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#connect"
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#E8B04A] px-4 py-2 text-xs font-semibold text-[#06060A] hover:bg-[#f2be5c] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Zen navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden rounded-lg border border-white/15 p-2 text-slate-200 hover:bg-white/10 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#090910] px-4 py-4 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-sm">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg border border-white/10 px-3 py-2 text-slate-200 hover:border-[#E8B04A]/50 hover:text-[#E8B04A]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#connect"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg border border-[#E8B04A]/40 px-3 py-2 text-[#E8B04A]"
              >
                Connect
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Carousel */}
        <section id="home" className="relative border-b border-white/10 py-14 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(ellipse 60% 50% at 75% 20%, ${activeHero.accent}1A, transparent 60%)`,
            }}
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeHero.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
              >
                <div className="lg:col-span-7 space-y-6">
                  <p className="text-xs sm:text-sm font-medium text-[#E8B04A]">
                    {activeHero.kicker}
                  </p>
                  <h1 className="font-zen-display text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.02]">
                    {activeHero.headline}
                  </h1>
                  <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                    {activeHero.sub}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href={activeHero.ctaHref}
                      className="inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold text-[#06060A] transition-transform hover:scale-[1.01] whitespace-nowrap"
                      style={{ backgroundColor: activeHero.accent }}
                    >
                      <span>{activeHero.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="#our-story"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap"
                    >
                      <span>Our Story</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-white/12 bg-[#0B0B12] p-3">
                    <img
                      src={assetUrl(activeHero.image)}
                      alt={activeHero.headline}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-contain block rounded-xl"
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex flex-wrap gap-2">
              {ZEN_HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setHeroIdx(idx)}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    idx === heroIdx
                      ? 'border-[#E8B04A] bg-[#E8B04A]/15 text-[#E8B04A]'
                      : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
                  }`}
                >
                  0{idx + 1} · {slide.headline}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Client Marquee */}
        <section
          aria-label="Client Marquee"
          className="border-b border-white/10 bg-[#0A0A10] py-5 overflow-x-clip"
        >
          <div className="animate-marquee items-center gap-8">
            {[...CLIENTS, ...CLIENTS].map((client, idx) => (
              <div
                key={`${client.id}-${idx}`}
                className="inline-flex items-center gap-8 whitespace-nowrap"
              >
                <span className="inline-flex items-center gap-3">
                  <span className="inline-flex items-center justify-center rounded-md bg-[#F7F8FA] px-2 py-1">
                    <img
                      src={assetUrl(client.logo)}
                      alt={client.name}
                      referrerPolicy="no-referrer"
                      className="h-7 w-auto max-w-[84px] object-contain block"
                    />
                  </span>
                  <span className="font-zen-display text-xl sm:text-2xl font-semibold tracking-wide text-slate-200">
                    {client.name}
                  </span>
                </span>
                <span className="text-[#E8B04A]" aria-hidden="true">
                  ✦
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Our Story */}
        <section id="our-story" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/12 bg-[#0B0B12] p-3">
                <img
                  src={assetUrl('/backdrops/reel-2.png')}
                  alt="ASHWIKA INTERLINK (OPC) PVT. LTD. — Marketed by Zen Entertainment"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain block rounded-xl"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold text-[#E0357F]">Our Story</p>
              <h2 className="font-zen-display text-3xl sm:text-5xl font-bold text-white leading-[1.08]">
                Stories crafted with cinema discipline and global ambition.
              </h2>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                {COMPANY_OVERVIEW}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                <span className="tabular-nums">CIN: {COMPANY_META.cin}</span>
                <span aria-hidden="true">·</span>
                <span>Mahim West, Mumbai</span>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Statement */}
        <section
          id="the-company"
          className="relative border-y border-white/10 bg-[#07070D] py-20 sm:py-24"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 film-grain opacity-20" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold text-[#E8B04A]">
                The Company · Mission Statement
              </p>
              <h2 className="font-zen-display text-4xl sm:text-5xl font-bold text-white leading-[1.04]">
                Artistic Integrity.{' '}
                <span className="italic font-medium text-[#E8B04A]">Lasting Impact.</span>
              </h2>
              <p className="text-base sm:text-lg text-slate-200/95 leading-relaxed">
                {MISSION_STATEMENT}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {MISSION_PILLARS.map((pillar, idx) => {
                const colors = ['#E8B04A', '#E0357F', '#7B5CFF', '#E8B04A'];
                const color = colors[idx % colors.length];
                return (
                  <div
                    key={pillar.num}
                    className="rounded-2xl border border-white/12 bg-white/[0.025] p-6 flex flex-col justify-between gap-4"
                  >
                    <span
                      className="font-zen-display text-3xl font-bold tabular-nums"
                      style={{ color }}
                    >
                      {pillar.num}
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="text-base font-semibold text-white">{pillar.title}</h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{pillar.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Six Specialized Production Verticals */}
        <section id="services" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
              <p className="text-xs font-semibold text-[#7B5CFF]">Services</p>
              <h2 className="font-zen-display text-3xl sm:text-5xl font-bold text-white">
                Six Specialized Production Verticals
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Select any vertical to inspect its production visual and partner credits.
              </p>
              <div className="rounded-2xl border border-white/12 bg-[#0B0B12] p-3 space-y-3">
                <img
                  src={assetUrl(activeService.image)}
                  alt={activeService.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain block rounded-xl"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <span className="text-xs font-semibold text-white">
                    {activeService.title}
                  </span>
                  {activeService.clientIds && (
                    <div className="flex flex-wrap gap-2">
                      {activeService.clientIds.map((cid) => (
                        <ClientBadge key={cid} clientId={cid} compact />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {SERVICE_VERTICALS.map((svc, idx) => {
                const isSelected = idx === serviceIdx;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setServiceIdx(idx)}
                    onMouseEnter={() => setServiceIdx(idx)}
                    className={`w-full text-left rounded-2xl border p-6 transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#E8B04A]/60 bg-[#0E0E17]'
                        : 'border-white/10 bg-[#090910] hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-zen-display text-2xl font-bold text-white">
                        0{idx + 1}. {svc.title}
                      </h3>
                      <span className="text-xs text-[#E8B04A] font-medium">
                        {isSelected ? 'Selected' : 'View'}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                      {svc.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Shows & Films Filterable Gallery */}
        <section id="shows-films" className="border-y border-white/10 bg-[#08080F] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#E8B04A]">Productions</p>
                <h2 className="mt-1.5 font-zen-display text-3xl sm:text-5xl font-bold text-white">
                  Shows, Theatre &amp; Live Catalogue
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5 p-1 rounded-xl border border-white/10 bg-[#05050A]">
                {SHOW_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                      category === cat
                        ? 'bg-[#E8B04A] text-[#06060A]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <SunMarathiFeaturedPlayer />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
              {filteredShows.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-white/10 bg-[#0B0B14] hover:border-[#E8B04A]/45 transition-colors flex flex-col"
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
                    className="block w-full p-3 bg-[#06060C] rounded-t-2xl cursor-pointer"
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
                      <span className="text-xs font-medium text-[#E8B04A]">{item.category}</span>
                      {item.clientIds && (
                        <div className="flex flex-wrap gap-1.5">
                          {item.clientIds.map((cid) => (
                            <ClientBadge key={cid} clientId={cid} compact />
                          ))}
                        </div>
                      )}
                    </div>
                    <h3 className="text-base font-semibold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.note}</p>
                    {item.videoUrl && (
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
                            autoPlayVideo: true,
                          })
                        }
                        className="mt-2 w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E8B04A]/35 bg-[#E8B04A]/10 px-3 py-2 text-xs font-semibold text-[#E8B04A] hover:bg-[#E8B04A] hover:text-[#06060A] transition-colors cursor-pointer"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>Watch Video</span>
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Video Highlights */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div>
              <p className="text-xs font-semibold text-[#E0357F]">Video Reel</p>
              <h2 className="mt-1.5 font-zen-display text-3xl sm:text-4xl font-bold text-white">
                Show &amp; Client Video Highlights
              </h2>
            </div>
            <VideoHighlightGrid
              videos={ALL_VIDEO_HIGHLIGHTS}
              accentColor="#E8B04A"
              cardBgClass="bg-[#0B0B14]"
            />
          </div>
        </section>

        {/* Process & Distribution */}
        <section
          id="distribution"
          className="border-y border-white/10 bg-[#08080F] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-semibold text-[#E8B04A]">
                  Distribution &amp; Why Zen
                </p>
                <h2 className="font-zen-display text-3xl sm:text-4xl font-bold text-white">
                  From Script to Global Distribution
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {DISTRIBUTION_COPY}
                </p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {PROCESS_STEPS.map((step) => (
                  <div
                    key={step.step}
                    className="rounded-xl border border-white/10 bg-[#0B0B14] p-4 space-y-1.5"
                  >
                    <p className="text-xs font-bold text-[#E8B04A] tabular-nums">
                      {step.step}. {step.name}
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-6 border-t border-white/10">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.num}
                  className="rounded-xl border border-white/10 bg-[#06060C] p-5 space-y-1.5"
                >
                  <p className="text-xs font-semibold text-[#E0357F] tabular-nums">
                    {item.num}. {item.title}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section id="team" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-semibold text-[#E8B04A]">Leadership &amp; Team</p>
              <h2 className="font-zen-display text-3xl sm:text-5xl font-bold text-white">
                The People Behind Every Production
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{TEAM_INTRO}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              {TEAM_MEMBERS.map((member) => (
                <article
                  key={member.id}
                  className="rounded-2xl border border-white/10 bg-[#0B0B14] overflow-hidden flex flex-col"
                >
                  <div className="bg-[#06060C] p-3">
                    <img
                      src={assetUrl(member.image)}
                      alt={member.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-80 object-contain block rounded-xl"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="font-zen-display text-2xl font-bold text-white">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#E8B04A]">{member.role}</p>
                    <ul className="space-y-2 text-xs text-slate-300 leading-relaxed list-disc pl-4">
                      {member.bioPoints.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Clients */}
        <section id="credentials" className="border-y border-white/10 bg-[#08080F] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <h2 className="font-zen-display text-3xl font-bold text-white">
              Clients &amp; Partners
            </h2>
            <ClientsGrid cardBgClass="bg-[#0B0B14]" />
          </div>
        </section>

        {/* News & Press */}
        <section id="news-press" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div>
              <p className="text-xs font-semibold text-[#E0357F]">Press Coverage</p>
              <h2 className="mt-1.5 font-zen-display text-3xl sm:text-5xl font-bold text-white">
                News &amp; Media Clippings
              </h2>
            </div>

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {PRESS_CLIPPINGS.map((item) => (
                <article
                  key={item.id}
                  className="break-inside-avoid rounded-xl border border-white/10 bg-[#0B0B14] hover:border-[#E8B04A]/50 transition-colors"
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
                    className="block w-full p-2.5 cursor-pointer"
                  >
                    <img
                      src={assetUrl(item.image)}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-contain block rounded-lg"
                    />
                  </button>
                  <div className="px-4 pb-4 space-y-1">
                    <p className="text-xs font-medium text-[#E8B04A]">{item.outlet}</p>
                    <h3 className="text-sm font-semibold text-white leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Connect */}
        <section id="connect" className="border-t border-white/10 bg-[#08080F] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ContactSection
              brandName="Zen Entertainment"
              accentColor="#E8B04A"
              heading="Collaborate with Zen Entertainment"
              subheading="Share your film, TV, OTT, theatre, music, or live concert brief with our Mumbai production team."
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#040407] pt-12 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <ZenLogo size="md" showMarketedBy />
            <SocialLinks size="sm" />
          </div>
          <DivisionFooterStrip currentTenant="zen" />
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} {COMPANY_META.legalName} · {COMPANY_META.zenTag}
            </p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalDoc('privacy')}
                className="hover:text-white cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('legal')}
                className="hover:text-white cursor-pointer"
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
