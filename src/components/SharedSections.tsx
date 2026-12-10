import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Send,
  X,
} from 'lucide-react';
import {
  CLIENT_MAP,
  CLIENTS,
  COMPANY_META,
  CONTACT_INFO,
  type ClientItem,
} from '../data/content';
import {
  DIVISION_IDS,
  TENANTS,
  getTenantPath,
  type TenantId,
} from '../data/tenants';
import {
  getVideoPlatformLabel,
  getYouTubeEmbedUrl,
  isInstagramUrl,
} from './VideoShowcases';
import { assetUrl } from '../utils/assets';

export function useTenantSeo(tenantId: TenantId) {
  useEffect(() => {
    const config = TENANTS[tenantId];
    document.title = config.seoTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', config.seoDescription);
    }
  }, [tenantId]);
}

interface TenantLinkProps {
  tenant: TenantId;
  hashOrPath?: string;
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  ariaLabel?: string;
}

export function TenantLink({
  tenant,
  hashOrPath = '',
  children,
  className = '',
  style,
  onClick,
  ariaLabel,
}: TenantLinkProps) {
  const to = getTenantPath(tenant, hashOrPath);
  return (
    <Link
      to={to}
      className={className}
      style={style}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}

interface DivisionSwitcherProps {
  currentTenant: TenantId;
}

export function DivisionSwitcher({ currentTenant }: DivisionSwitcherProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const allTenants: TenantId[] = ['hub', ...DIVISION_IDS];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
      >
        <span>{TENANTS[currentTenant].shortName}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-60 rounded-xl border border-white/15 bg-[#080F22] p-1.5 shadow-2xl z-50">
          {allTenants.map((id) => {
            const cfg = TENANTS[id];
            const isCurrent = id === currentTenant;
            return (
              <TenantLink
                key={id}
                tenant={id}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs transition-colors ${
                  isCurrent
                    ? 'bg-white/10 text-white font-semibold'
                    : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <span>{cfg.name}</span>
                <span className="text-[11px] text-slate-400">
                  {cfg.status === 'live' ? 'Live' : 'Preview'}
                </span>
              </TenantLink>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function DivisionFooterStrip({ currentTenant }: { currentTenant: TenantId }) {
  const allTenants: TenantId[] = ['hub', ...DIVISION_IDS];

  return (
    <div className="border-t border-white/10 pt-6 pb-2">
      <p className="text-xs font-medium text-slate-400 mb-3">Ashwika Group Network</p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
        {allTenants.map((id) => {
          const cfg = TENANTS[id];
          const active = id === currentTenant;
          return (
            <TenantLink
              key={id}
              tenant={id}
              className={`transition-colors whitespace-nowrap ${
                active ? 'text-white font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              {cfg.name}
            </TenantLink>
          );
        })}
      </div>
    </div>
  );
}

export function SocialLinks({
  size = 'sm',
  className = '',
}: {
  size?: 'sm' | 'md';
  className?: string;
}) {
  const box = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';
  const icon = size === 'sm' ? 'h-4 w-4' : 'h-4.5 w-4.5';

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <a
        href={CONTACT_INFO.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Zen Entertainment Instagram"
        title="Instagram"
        className={`inline-flex ${box} items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-slate-200 hover:border-white/40 hover:bg-white/10 hover:text-white transition-colors`}
      >
        <Instagram className={icon} aria-hidden="true" />
      </a>
      <a
        href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Ashwika Group"
        title="WhatsApp"
        className={`inline-flex ${box} items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-slate-200 hover:border-white/40 hover:bg-white/10 hover:text-white transition-colors`}
      >
        <MessageCircle className={icon} aria-hidden="true" />
      </a>
    </div>
  );
}

export function ClientBadge({
  clientId,
  compact = false,
  className = '',
}: {
  clientId: string;
  compact?: boolean;
  className?: string;
}) {
  const client = CLIENT_MAP[clientId];
  if (!client) return null;

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="inline-flex items-center justify-center rounded bg-[#F7F8FA] px-1.5 py-0.5 shrink-0">
        <img
          src={assetUrl(client.logo)}
          alt={client.name}
          referrerPolicy="no-referrer"
          className={`${compact ? 'h-4 max-w-[52px]' : 'h-5 max-w-[68px]'} w-auto object-contain block`}
        />
      </span>
      <span className="text-xs font-medium text-slate-300 whitespace-nowrap">{client.name}</span>
    </span>
  );
}

export function ClientsGrid({
  clients = CLIENTS,
  columnsClass = 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-3',
  cardBgClass = 'bg-[#0B0B12]',
}: {
  clients?: ClientItem[];
  columnsClass?: string;
  cardBgClass?: string;
}) {
  return (
    <div className={`grid ${columnsClass} gap-4 sm:gap-5`}>
      {clients.map((client) => (
        <div
          key={client.id}
          className={`rounded-xl border border-white/10 ${cardBgClass} p-4 flex flex-col items-center text-center justify-between gap-3 hover:border-white/25 transition-colors`}
        >
          <div className="w-full h-20 rounded-lg bg-[#F7F8FA] px-4 py-3 flex items-center justify-center">
            <img
              src={assetUrl(client.logo)}
              alt={client.name}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="max-h-14 w-auto max-w-full object-contain block"
            />
          </div>
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-white leading-snug">{client.name}</p>
            {client.subtitle && (
              <p className="text-xs text-slate-400 leading-snug">{client.subtitle}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export interface LightboxItem {
  image: string;
  title: string;
  category: string;
  caption?: string;
  clientIds?: string[];
  videoUrl?: string;
  autoPlayVideo?: boolean;
}

export function LightboxModal({
  item,
  onClose,
}: {
  item: LightboxItem | null;
  onClose: () => void;
}) {
  const [mode, setMode] = useState<'image' | 'video'>('image');

  useEffect(() => {
    if (item) {
      setMode(item.videoUrl && item.autoPlayVideo ? 'video' : 'image');
    }
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  const embedUrl = item.videoUrl ? getYouTubeEmbedUrl(item.videoUrl) : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#080C18] p-4 sm:p-6 space-y-4 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#38BDF8]">{item.category}</p>
            <h3 className="text-lg sm:text-xl font-semibold text-white">{item.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="rounded-lg border border-white/15 p-2 text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {mode === 'video' && embedUrl ? (
          item.videoUrl && isInstagramUrl(item.videoUrl) ? (
            <div className="flex justify-center rounded-xl bg-[#040710] border border-white/10 p-3">
              <div className="w-full max-w-[380px] h-[540px] rounded-xl overflow-hidden bg-white">
                <iframe
                  src={embedUrl}
                  title={item.title}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          ) : (
            <div className="relative w-full aspect-video rounded-xl bg-black overflow-hidden">
              <iframe
                src={embedUrl}
                title={item.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          )
        ) : (
          <div className="rounded-xl bg-[#040710] border border-white/10 p-2">
            <img
              src={assetUrl(item.image)}
              alt={item.title}
              referrerPolicy="no-referrer"
              className="w-full max-h-[62vh] object-contain block mx-auto rounded-lg"
            />
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <div className="space-y-2">
            {item.caption && (
              <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                {item.caption}
              </p>
            )}
            {item.clientIds && item.clientIds.length > 0 && (
              <div className="flex flex-wrap items-center gap-3">
                {item.clientIds.map((cid) => (
                  <ClientBadge key={cid} clientId={cid} compact />
                ))}
              </div>
            )}
          </div>

          {item.videoUrl && (
            <div className="flex items-center gap-2.5">
              {embedUrl && (
                <button
                  type="button"
                  onClick={() => setMode((m) => (m === 'video' ? 'image' : 'video'))}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#E8B04A] px-4 py-2 text-xs font-semibold text-[#06060A] hover:bg-[#f2be5c] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>{mode === 'video' ? 'View Poster' : 'Watch Video'}</span>
                </button>
              )}
              <a
                href={item.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <span>{getVideoPlatformLabel(item.videoUrl)}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function LegalModal({
  docType,
  onClose,
}: {
  docType: 'privacy' | 'legal' | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!docType) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [docType, onClose]);

  if (!docType) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={docType === 'privacy' ? 'Privacy Policy' : 'Legal & CIN Notice'}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#080C18] p-6 space-y-4 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-hub-display text-xl font-bold text-white">
            {docType === 'privacy' ? 'Privacy Policy' : 'Legal & CIN Notice'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notice"
            className="rounded-lg border border-white/15 p-2 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {docType === 'privacy' ? (
          <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <p>
              {COMPANY_META.legalName} collects contact details submitted via enquiry forms
              strictly to respond to project, production, promotion, and collaboration requests.
            </p>
            <p>
              We do not sell or share client information with third-party data brokers. For any
              privacy or data removal requests, write to{' '}
              <a href={`mailto:${CONTACT_INFO.email}`} className="text-white underline">
                {CONTACT_INFO.email}
              </a>
              .
            </p>
          </div>
        ) : (
          <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <p>
              <strong className="text-white">Corporate Entity:</strong> {COMPANY_META.legalName}
            </p>
            <p className="tabular-nums">
              <strong className="text-white">CIN:</strong> {COMPANY_META.cin}
            </p>
            <p>
              <strong className="text-white">Registered Desk:</strong> {CONTACT_INFO.address}
            </p>
            <p>
              All show posters, press clippings, and client trademarks remain the property of
              their respective owners and are presented solely as verified production and
              promotion credentials.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

interface ContactSectionProps {
  brandName: string;
  accentColor?: string;
  heading?: string;
  subheading?: string;
}

export function ContactSection({
  brandName,
  accentColor = '#0B93D8',
  heading = 'Start a Conversation',
  subheading = 'Share your project brief, production requirement, or partnership enquiry.',
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('Film / OTT / TV Production');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setFeedback('Please enter your name, email address, and project message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setFeedback(
      `Thank you, ${name.trim()}. Your enquiry for ${brandName} (${projectType}) has been prepared for our Mumbai desk (${CONTACT_INFO.email}).`,
    );
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      <div className="lg:col-span-5 space-y-6">
        <div>
          <h2 className="font-hub-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {heading}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
            {subheading}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
              `Hello ${brandName}, I would like to discuss a project enquiry.`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-[#06060A] transition-transform hover:scale-[1.01] min-h-[44px] whitespace-nowrap"
            style={{ backgroundColor: accentColor }}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp Mumbai Desk</span>
          </a>
          <a
            href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
              `Project Enquiry — ${brandName}`,
            )}`}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors min-h-[44px] whitespace-nowrap"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email Directly</span>
          </a>
        </div>

        <div className="space-y-4 pt-2 border-t border-white/10 text-sm">
          <div className="flex items-start gap-3">
            <Mail className="h-4 w-4 mt-1 shrink-0 text-slate-400" aria-hidden="true" />
            <div>
              <p className="text-xs text-slate-400">Official Email</p>
              <a href={`mailto:${CONTACT_INFO.email}`} className="text-white hover:underline">
                {CONTACT_INFO.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="h-4 w-4 mt-1 shrink-0 text-slate-400" aria-hidden="true" />
            <div>
              <p className="text-xs text-slate-400">Phone Lines</p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                {CONTACT_INFO.phones.map((num, i) => (
                  <span key={num} className="inline-flex items-center gap-3">
                    <a
                      href={`tel:+91${num}`}
                      className="text-white hover:underline tabular-nums"
                    >
                      +91 {num}
                    </a>
                    {i === 0 && <span className="text-slate-600">/</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="h-4 w-4 mt-1 shrink-0 text-slate-400" aria-hidden="true" />
            <div>
              <p className="text-xs text-slate-400">Mumbai Office</p>
              <p className="text-slate-300 leading-relaxed">{CONTACT_INFO.address}</p>
            </div>
          </div>

          <div className="pt-2 space-y-2">
            <p className="text-xs text-slate-400">Connect Online</p>
            <div className="flex flex-wrap items-center gap-3">
              <SocialLinks size="md" />
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-slate-300 hover:text-white hover:underline"
              >
                {CONTACT_INFO.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="lg:col-span-7 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor={`name-${brandName}`}
              className="block text-xs font-medium text-slate-300 mb-1.5"
            >
              Full Name *
            </label>
            <input
              id={`name-${brandName}`}
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full rounded-lg border border-white/15 bg-[#060810] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-white/50 focus:outline-none min-h-[44px]"
            />
          </div>
          <div>
            <label
              htmlFor={`email-${brandName}`}
              className="block text-xs font-medium text-slate-300 mb-1.5"
            >
              Email Address *
            </label>
            <input
              id={`email-${brandName}`}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-lg border border-white/15 bg-[#060810] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-white/50 focus:outline-none min-h-[44px]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor={`phone-${brandName}`}
              className="block text-xs font-medium text-slate-300 mb-1.5"
            >
              Phone / WhatsApp
            </label>
            <input
              id={`phone-${brandName}`}
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className="w-full rounded-lg border border-white/15 bg-[#060810] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-white/50 focus:outline-none min-h-[44px]"
            />
          </div>
          <div>
            <label
              htmlFor={`type-${brandName}`}
              className="block text-xs font-medium text-slate-300 mb-1.5"
            >
              Enquiry Category
            </label>
            <select
              id={`type-${brandName}`}
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className="w-full rounded-lg border border-white/15 bg-[#060810] px-3.5 py-2.5 text-sm text-white focus:border-white/50 focus:outline-none min-h-[44px]"
            >
              <option>Film / OTT / TV Production</option>
              <option>Brand Promotion &amp; Campaigns</option>
              <option>Live Event / Concert / Festival</option>
              <option>Advertising / PSA / Animation</option>
              <option>Production Services &amp; Distribution</option>
              <option>General Corporate Enquiry</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor={`msg-${brandName}`}
            className="block text-xs font-medium text-slate-300 mb-1.5"
          >
            Project Brief / Message *
          </label>
          <textarea
            id={`msg-${brandName}`}
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your show, brand promotion, event, or timeline..."
            className="w-full rounded-lg border border-white/15 bg-[#060810] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-white/50 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-[#06060A] transition-transform hover:scale-[1.01] cursor-pointer whitespace-nowrap min-h-[44px]"
            style={{ backgroundColor: accentColor }}
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Submit Enquiry</span>
          </button>
          <p className="text-xs text-slate-400">Responses within 1 business day · Mumbai IST</p>
        </div>

        {status === 'success' && (
          <p className="flex items-start gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-200">
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{feedback}</span>
          </p>
        )}
        {status === 'error' && (
          <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-200">
            {feedback}
          </p>
        )}
      </form>
    </div>
  );
}
