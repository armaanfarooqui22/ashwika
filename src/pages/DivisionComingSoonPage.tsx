import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { AshwikaLogo } from '../components/BrandLogos';
import {
  ClientsGrid,
  ContactSection,
  DivisionFooterStrip,
  DivisionSwitcher,
  LegalModal,
  LightboxModal,
  TenantLink,
  useTenantSeo,
  type LightboxItem,
} from '../components/SharedSections';
import { PaaneriShowcaseSection } from '../components/VideoShowcases';
import { AD_SHOWCASE, COMPANY_META, SHOWS_CATALOG } from '../data/content';
import { TENANTS, type TenantId } from '../data/tenants';
import { assetUrl } from '../utils/assets';

interface DivisionComingSoonPageProps {
  tenantId: Exclude<TenantId, 'hub' | 'zen'>;
}

export default function DivisionComingSoonPage({ tenantId }: DivisionComingSoonPageProps) {
  useTenantSeo(tenantId);
  const config = TENANTS[tenantId];
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'legal' | null>(null);

  const eventWorks = SHOWS_CATALOG.filter(
    (item) => item.category === 'CSMPAF Festival' || item.category === 'Live Concerts',
  );

  return (
    <div
      className="min-h-screen text-slate-100 font-hub-sans"
      style={{ backgroundColor: config.bgHex }}
    >
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 py-3.5">
          <TenantLink tenant="hub" ariaLabel="Back to Ashwika Group">
            <AshwikaLogo size="sm" />
          </TenantLink>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <TenantLink
              tenant="hub"
              className="inline-flex items-center gap-1.5 hover:text-white whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ashwika Hub</span>
            </TenantLink>
            <a href="#capabilities" className="hover:text-white whitespace-nowrap">
              Capabilities
            </a>
            <a href="#enquire" className="hover:text-white whitespace-nowrap">
              Enquire
            </a>
            <DivisionSwitcher currentTenant={tenantId} />
          </nav>

          <TenantLink
            tenant="zen"
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-[#050914] whitespace-nowrap shrink-0"
            style={{ backgroundColor: config.accentPrimary }}
          >
            <span>Zen Entertainment</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </TenantLink>
        </div>
      </header>

      <main>
        <section className="py-16 sm:py-24 border-b border-white/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
            <p className="text-xs font-semibold" style={{ color: config.accentPrimary }}>
              {config.name} · Coming Soon · Enquiries Open
            </p>
            <h1 className="font-hub-display text-4xl sm:text-6xl font-bold text-white leading-tight max-w-3xl">
              {config.comingSoonHeadline ?? `Art of ${config.artOfWord}`}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {config.comingSoonLead ?? config.oneLiner}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#enquire"
                className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-[#050914] whitespace-nowrap"
                style={{ backgroundColor: config.accentPrimary }}
              >
                <span>Send {config.shortName} Enquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <TenantLink
                tenant="hub"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white hover:bg-white/10 whitespace-nowrap"
              >
                <span>Return to Ashwika Group</span>
              </TenantLink>
            </div>
          </div>
        </section>

        <section id="capabilities" className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(config.plannedCapabilities ?? []).map((cap) => (
                <div
                  key={cap}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-5 flex items-start gap-3"
                >
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 mt-0.5"
                    style={{ color: config.accentPrimary }}
                    aria-hidden="true"
                  />
                  <p className="text-sm sm:text-base font-medium text-white">{cap}</p>
                </div>
              ))}
            </div>

            {tenantId === 'ad' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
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
                    className="text-left rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-3 hover:border-white/25 transition-colors cursor-pointer"
                  >
                    <img
                      src={assetUrl(work.image)}
                      alt={work.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-contain block rounded-xl"
                    />
                    <p className="text-xs font-semibold text-[#38BDF8]">{work.label}</p>
                    <p className="text-sm font-semibold text-white">{work.title}</p>
                  </button>
                ))}
              </div>
            )}

            {tenantId === 'event' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {eventWorks.map((item) => (
                  <button
                    key={item.id}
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
                    className="text-left rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-3 hover:border-white/25 transition-colors cursor-pointer"
                  >
                    <img
                      src={assetUrl(item.image)}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-contain block rounded-xl"
                    />
                    <p className="text-xs font-semibold text-[#F58A3A]">{item.category}</p>
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                  </button>
                ))}
              </div>
            )}

            {tenantId === 'promotion' && (
              <div className="space-y-8">
                <ClientsGrid cardBgClass="bg-white/[0.03]" />
              </div>
            )}
          </div>
        </section>

        {tenantId === 'promotion' && (
          <PaaneriShowcaseSection
            title="Paaneri — Sarees & Bridal Wear"
            subtitle="Promoted retail & bridal couture showcase executed under Ashwika Promotion."
          />
        )}

        <section id="enquire" className="border-t border-white/10 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ContactSection
              brandName={config.name}
              accentColor={config.accentPrimary}
              heading={`Connect with ${config.name}`}
              subheading="Our Mumbai team is accepting project briefs and brand partnerships ahead of the standalone division launch."
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <DivisionFooterStrip currentTenant={tenantId} />
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} {COMPANY_META.legalName}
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
