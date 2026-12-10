import { useRef, useState, type MutableRefObject } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Film,
  Pause,
  Play,
  Tv,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  ASHWIKA_SHOWREEL_VIDEOS,
  PAANERI_VIDEO_ITEM,
  SUN_MARATHI_VIDEO_URL,
  type VideoReelItem,
} from '../data/content';
import { ClientBadge } from './SharedSections';
import { assetUrl } from '../utils/assets';

export function isInstagramUrl(url: string): boolean {
  try {
    const host = new URL(url.trim()).hostname.toLowerCase();
    return host.includes('instagram.com');
  } catch {
    return false;
  }
}

export function getVideoPlatformLabel(url: string): 'Instagram' | 'YouTube' {
  return isInstagramUrl(url) ? 'Instagram' : 'YouTube';
}

export function extractYouTubeId(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    if (host.includes('youtu.be')) {
      return parsed.pathname.replace(/^\/+/, '').split('/')[0] || null;
    }
    if (parsed.pathname.startsWith('/embed/') || parsed.pathname.startsWith('/shorts/')) {
      return parsed.pathname.split('/')[2] || null;
    }
    if (host.includes('youtube.com')) {
      return parsed.searchParams.get('v') || null;
    }
  } catch {
    return null;
  }
  return null;
}

export function getYouTubeEmbedUrl(url: string, autoplay = true): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();

    if (host.includes('instagram.com')) {
      const parts = parsed.pathname.split('/').filter(Boolean);
      if ((parts[0] === 'reel' || parts[0] === 'p' || parts[0] === 'tv') && parts[1]) {
        return `https://www.instagram.com/${parts[0]}/${parts[1]}/embed/`;
      }
      return null;
    }

    const videoId = extractYouTubeId(trimmed);
    if (videoId) {
      const params = new URLSearchParams({
        autoplay: autoplay ? '1' : '0',
        mute: autoplay ? '1' : '0',
        playsinline: '1',
        rel: '0',
        modestbranding: '1',
      });
      return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
    }
  } catch {
    return null;
  }
  return trimmed;
}

interface CleanPlayerHandle {
  playWithSound: () => void;
}

interface CleanShowreelPlayerProps {
  videoUrl: string;
  title: string;
  subtitleText?: string;
  poster: string;
  accentColor: string;
  isLogoPoster?: boolean;
  playLabel?: string;
  initialPlaying?: boolean;
  controlRef?: MutableRefObject<CleanPlayerHandle | null>;
  compact?: boolean;
}

function CleanShowreelPlayer({
  videoUrl,
  title,
  subtitleText = 'Ashwika Interlink (OPC) Pvt. Ltd. · Zen Entertainment',
  poster,
  accentColor,
  isLogoPoster = false,
  playLabel = 'Play Ashwika Showreel',
  initialPlaying = true,
  controlRef,
  compact = false,
}: CleanShowreelPlayerProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [hasStarted, setHasStarted] = useState(initialPlaying);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const videoId = extractYouTubeId(videoUrl);

  const sendCommand = (func: string, args: unknown[] = []) => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      'https://www.youtube.com',
    );
  };

  if (controlRef) {
    controlRef.current = {
      playWithSound: () => {
        if (!hasStarted) {
          setIframeLoaded(false);
          setHasStarted(true);
          setIsPaused(false);
          setIsMuted(true);
          return;
        }
        sendCommand('unMute');
        sendCommand('setVolume', [100]);
        sendCommand('playVideo');
        setIsMuted(false);
        setIsPaused(false);
      },
    };
  }

  if (!videoId) return null;

  const params = new URLSearchParams({
    autoplay: '1',
    mute: '1',
    loop: '1',
    playlist: videoId,
    controls: '0',
    modestbranding: '1',
    rel: '0',
    iv_load_policy: '3',
    fs: '0',
    disablekb: '1',
    playsinline: '1',
    enablejsapi: '1',
  });
  if (typeof window !== 'undefined' && window.location.origin.startsWith('http')) {
    params.set('origin', window.location.origin);
  }
  const embedSrc = `https://www.youtube.com/embed/${videoId}?${params.toString()}`;

  const handleTogglePlayPause = () => {
    if (isPaused) {
      sendCommand('playVideo');
      setIsPaused(false);
    } else {
      sendCommand('pauseVideo');
      setIsPaused(true);
    }
  };

  const handleToggleMute = () => {
    if (isMuted) {
      sendCommand('unMute');
      sendCommand('setVolume', [100]);
      sendCommand('playVideo');
      setIsMuted(false);
      setIsPaused(false);
    } else {
      sendCommand('mute');
      setIsMuted(true);
    }
  };

  const buttonTextColor = accentColor.toUpperCase() === '#E8B04A' ? '#06060A' : '#FFFFFF';

  return (
    <div className="relative w-full aspect-video rounded-xl bg-[#050812] overflow-hidden border border-white/10">
      {/* Persistent YouTube Embed — starts muted (100% browser-safe autoplay) and clips channel bar off-frame */}
      {hasStarted && (
        <iframe
          ref={iframeRef}
          key={videoId}
          src={embedSrc}
          title={title}
          onLoad={() => {
            setIframeLoaded(true);
            iframeRef.current?.contentWindow?.postMessage(
              JSON.stringify({ event: 'listening' }),
              'https://www.youtube.com',
            );
          }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          className="pointer-events-none absolute -top-[68px] left-0 w-full h-[calc(100%+136px)] border-0"
        />
      )}

      {/* Clean Studio / Brand Poster shown before start or while iframe initializes */}
      {(!hasStarted || !iframeLoaded) && (
        <div
          className={`absolute inset-0 z-10 flex flex-col items-center justify-center ${
            isLogoPoster ? 'bg-[#F7F8FA] p-8 sm:p-10' : 'bg-[#050812]'
          }`}
        >
          <img
            src={assetUrl(poster)}
            alt={title}
            referrerPolicy="no-referrer"
            className={
              isLogoPoster
                ? compact
                  ? 'max-h-24 w-auto max-w-full object-contain block'
                  : 'max-h-40 w-auto max-w-full object-contain block'
                : 'h-full w-full object-cover opacity-55'
            }
          />
          <div
            className={`absolute inset-0 ${
              isLogoPoster
                ? 'bg-black/25'
                : 'bg-gradient-to-t from-black/85 via-black/40 to-black/25'
            }`}
          />
          {!hasStarted && (
            <button
              type="button"
              onClick={() => {
                setIframeLoaded(false);
                setIsPaused(false);
                setIsMuted(true);
                setHasStarted(true);
              }}
              aria-label={`Play ${title}`}
              className="group absolute inset-0 flex flex-col items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-none"
            >
              <span
                className={`flex items-center justify-center rounded-full shadow-2xl transition-transform duration-200 group-hover:scale-105 ${
                  compact ? 'h-12 w-12' : 'h-16 w-16 sm:h-20 sm:w-20'
                }`}
                style={{
                  backgroundColor: accentColor,
                  color: buttonTextColor,
                }}
              >
                <Play
                  className={
                    compact
                      ? 'h-5 w-5 fill-current ml-0.5'
                      : 'h-7 w-7 sm:h-8 sm:w-8 fill-current ml-1'
                  }
                  aria-hidden="true"
                />
              </span>
              {!compact && (
                <span className="rounded-md bg-black/75 px-3 py-1 text-xs sm:text-sm font-semibold text-white tracking-wide">
                  {playLabel}
                </span>
              )}
            </button>
          )}
        </div>
      )}

      {/* Subtle Bottom Cinema Control Bar — Zero YouTube Channel Branding */}
      {hasStarted && (
        <>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 sm:h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-20 p-2.5 sm:p-4 flex flex-wrap items-end justify-between gap-2.5">
            {!compact ? (
              <div className="pointer-events-none">
                <p className="text-sm sm:text-base font-semibold text-white leading-snug">
                  {title}
                </p>
                <p className="text-xs text-slate-300 hidden sm:block">{subtitleText}</p>
              </div>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlayPause}
                aria-label={isPaused ? 'Play video' : 'Pause video'}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-black/75 backdrop-blur-md px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs font-semibold text-white hover:bg-black/95 transition-colors cursor-pointer whitespace-nowrap"
              >
                {isPaused ? (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>Play</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: accentColor,
                  color: buttonTextColor,
                }}
              >
                {isMuted ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Unmute</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sound On</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

interface AshwikaTopShowreelProps {
  accentColor?: string;
  kickerText?: string;
}

/**
 * Dominant Ashwika Showreel cinema player placed right at the TOP of the homepage.
 */
export function AshwikaTopShowreel({
  accentColor = '#0B93D8',
  kickerText = 'Ashwika Showreel',
}: AshwikaTopShowreelProps) {
  const [activeId, setActiveId] = useState(ASHWIKA_SHOWREEL_VIDEOS[0]?.id ?? '');
  const [isPlaying, setIsPlaying] = useState(true);
  const [shouldAutoplay, setShouldAutoplay] = useState(true);

  const active =
    ASHWIKA_SHOWREEL_VIDEOS.find((v) => v.id === activeId) ?? ASHWIKA_SHOWREEL_VIDEOS[0];

  if (!active) return null;

  const isCleanBrandVideo = Boolean(active.hideChannelBranding);
  const embedUrl = getYouTubeEmbedUrl(active.videoUrl, shouldAutoplay);

  const handleSelect = (item: VideoReelItem) => {
    setActiveId(item.id);
    setIsPlaying(true);
    setShouldAutoplay(!isInstagramUrl(item.videoUrl));
  };

  return (
    <div className="rounded-2xl border border-white/15 bg-[#080F20] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs font-semibold text-[#38BDF8]">
          <Film className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{kickerText}</span>
          <span className="text-slate-600" aria-hidden="true">
            ·
          </span>
          <span className="text-slate-300 font-medium">{active.category}</span>
        </div>

        <div className="flex items-center gap-3">
          {active.clientId ? (
            <ClientBadge clientId={active.clientId} compact />
          ) : active.badgeText ? (
            <span className="text-xs font-medium text-slate-300">{active.badgeText}</span>
          ) : null}
          {!isCleanBrandVideo && (
            <a
              href={active.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#38BDF8] hover:text-white transition-colors whitespace-nowrap"
            >
              <span>{getVideoPlatformLabel(active.videoUrl)}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Main Widescreen Cinema Viewport */}
      {isCleanBrandVideo ? (
        <CleanShowreelPlayer
          videoUrl={active.videoUrl}
          title={active.title}
          poster={active.poster}
          accentColor={accentColor}
          isLogoPoster={active.isLogoPoster}
        />
      ) : isPlaying && embedUrl ? (
        isInstagramUrl(active.videoUrl) ? (
          <div className="relative w-full rounded-xl bg-[#050812] border border-white/10 py-4 px-3 flex flex-col items-center justify-center gap-3">
            <div className="w-full max-w-[380px] h-[540px] rounded-xl overflow-hidden bg-white">
              <iframe
                key={active.id}
                src={embedUrl}
                title={active.title}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
            <a
              href={active.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#38BDF8] hover:text-white transition-colors"
            >
              <span>Open Reel on Instagram</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <div className="relative w-full aspect-video rounded-xl bg-black overflow-hidden border border-white/10">
            <iframe
              key={active.id}
              src={embedUrl}
              title={active.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        )
      ) : (
        <button
          type="button"
          onClick={() => {
            setShouldAutoplay(true);
            setIsPlaying(true);
          }}
          aria-label={`Play ${active.title} in Ashwika Showreel`}
          className="group relative block w-full aspect-video rounded-xl bg-[#050812] border border-white/10 overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
        >
          <div
            className={`h-full w-full flex items-center justify-center ${
              active.isLogoPoster ? 'bg-[#F7F8FA] p-10' : 'bg-[#050812] p-2'
            }`}
          >
            <img
              src={assetUrl(active.poster)}
              alt={active.title}
              referrerPolicy="no-referrer"
              className={`${
                active.isLogoPoster
                  ? 'max-h-44 w-auto max-w-full'
                  : 'h-full w-full object-contain'
              } block mx-auto rounded-lg`}
            />
          </div>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/15 group-hover:from-black/85 group-hover:via-black/40 transition-colors" />

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 px-4">
            <span
              className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full text-white shadow-2xl transition-transform duration-200 group-hover:scale-105"
              style={{ backgroundColor: accentColor }}
            >
              <Play className="h-7 w-7 sm:h-8 sm:w-8 fill-current ml-1" aria-hidden="true" />
            </span>
            <span className="text-xs sm:text-sm font-semibold text-white tracking-wide">
              Play Showreel
            </span>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5 text-left">
            <p className="text-base sm:text-lg font-semibold text-white leading-snug">
              {active.title}
            </p>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-200/90 line-clamp-1">
              {active.subtitle}
            </p>
          </div>
        </button>
      )}

      {/* Showreel Chapter Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        {ASHWIKA_SHOWREEL_VIDEOS.map((item, idx) => {
          const isActive = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item)}
              className={`text-left rounded-xl border px-3 py-2.5 transition-colors cursor-pointer ${
                isActive
                  ? 'border-[#38BDF8] bg-[#0B93D8]/15 text-white'
                  : 'border-white/10 bg-[#050914] text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              <p className="text-[11px] font-medium text-[#38BDF8] tabular-nums">
                0{idx + 1} · {item.category}
              </p>
              <p className="mt-1 text-xs font-semibold leading-snug line-clamp-2">
                {item.title}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface PaaneriShowcaseSectionProps {
  title: string;
  subtitle: string;
}

/**
 * Dedicated Paaneri — Sarees & Bridal Wear section placed below on the homepage.
 * Plays via CleanShowreelPlayer with zero YouTube channel branding or outbound YouTube link.
 */
export function PaaneriShowcaseSection({ title, subtitle }: PaaneriShowcaseSectionProps) {
  const playerControlRef = useRef<CleanPlayerHandle | null>(null);

  return (
    <section
      id="paaneri"
      aria-label="Paaneri Sarees and Bridal Wear Showcase"
      className="border-y border-white/10 bg-[#080915] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Narrative & Brand Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-center gap-3 text-xs font-semibold text-[#E8B04A]">
                <span>Featured Client Promotion</span>
                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-300 font-medium">Ashwika Promotion</span>
              </div>

              <div className="inline-flex items-center rounded-xl bg-[#F7F8FA] px-5 py-3.5 border border-white/15">
                <img
                  src={assetUrl('/clients/paaneri.png')}
                  alt="Paaneri — Sarees & Bridal Wear"
                  referrerPolicy="no-referrer"
                  className="h-12 sm:h-14 w-auto object-contain block"
                />
              </div>

              <div className="space-y-3">
                <h2 className="font-hub-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                  {title}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {subtitle}
                </p>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Paaneri represents timeless Indian handloom sarees and bridal couture.
                  Ashwika Group partnered with Paaneri to craft high-impact brand promotion
                  and visual storytelling connecting heritage craftsmanship with modern
                  bridal audiences.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/10 text-xs">
                <div>
                  <p className="text-slate-400">Category</p>
                  <p className="mt-1 font-semibold text-white">Sarees &amp; Bridal Wear</p>
                </div>
                <div>
                  <p className="text-slate-400">Division</p>
                  <p className="mt-1 font-semibold text-white">Ashwika Promotion</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => playerControlRef.current?.playWithSound()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#E8B04A] px-5 py-3 text-sm font-semibold text-[#06060A] hover:bg-[#f2be5c] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Play Paaneri Film with Sound</span>
              </button>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <span>Promote Your Brand</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Playable Video Stage — Auto-plays live muted & unmutes synchronously, zero YouTube channel branding */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 rounded-2xl border border-white/12 bg-[#0D1020] p-4 flex flex-col justify-between gap-4">
              <CleanShowreelPlayer
                videoUrl={PAANERI_VIDEO_ITEM.videoUrl}
                title={PAANERI_VIDEO_ITEM.title}
                subtitleText="Paaneri — Sarees & Bridal Wear · Ashwika Promotion"
                poster={PAANERI_VIDEO_ITEM.poster}
                accentColor="#E8B04A"
                isLogoPoster
                playLabel="Click to Watch Paaneri Showcase"
                initialPlaying
                controlRef={playerControlRef}
              />

              <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {PAANERI_VIDEO_ITEM.title}
                  </h3>
                  <p className="text-xs text-slate-400">{PAANERI_VIDEO_ITEM.subtitle}</p>
                </div>
                <span className="text-xs font-medium text-[#E8B04A] whitespace-nowrap">
                  Verified Client Showcase
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface VideoHighlightGridProps {
  videos: VideoReelItem[];
  accentColor?: string;
  cardBgClass?: string;
}

export function VideoHighlightGrid({
  videos,
  accentColor = '#0B93D8',
  cardBgClass = 'bg-[#0A1122]',
}: VideoHighlightGridProps) {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
      {videos.map((video) => {
        const isPlaying = playingId === video.id;
        const embedUrl = getYouTubeEmbedUrl(video.videoUrl);

        return (
          <article
            key={video.id}
            className={`rounded-2xl border border-white/12 ${cardBgClass} p-3.5 space-y-3.5 flex flex-col hover:border-white/25 transition-colors`}
          >
            {video.hideChannelBranding ? (
              <CleanShowreelPlayer
                videoUrl={video.videoUrl}
                title={video.title}
                poster={video.poster}
                accentColor={accentColor}
                isLogoPoster={video.isLogoPoster}
                initialPlaying={false}
                compact
              />
            ) : isPlaying && embedUrl ? (
              isInstagramUrl(video.videoUrl) ? (
                <div className="relative w-full h-[460px] rounded-xl bg-white overflow-hidden">
                  <iframe
                    src={embedUrl}
                    title={video.title}
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              ) : (
                <div className="relative w-full aspect-video rounded-xl bg-black overflow-hidden">
                  <iframe
                    src={embedUrl}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              )
            ) : (
              <button
                type="button"
                onClick={() => setPlayingId(video.id)}
                aria-label={`Play ${video.title}`}
                className="group relative block w-full rounded-xl bg-[#050812] border border-white/10 overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <div
                  className={`w-full aspect-video flex items-center justify-center ${
                    video.isLogoPoster ? 'bg-[#F7F8FA] py-8 px-6' : 'p-2'
                  }`}
                >
                  <img
                    src={assetUrl(video.poster)}
                    alt={video.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`${
                      video.isLogoPoster
                        ? 'max-h-24 w-auto max-w-full'
                        : 'h-full w-full object-contain'
                    } block mx-auto rounded-lg`}
                  />
                </div>
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/40 transition-colors">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow-xl transition-transform group-hover:scale-105"
                    style={{ backgroundColor: accentColor }}
                  >
                    <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </span>
              </button>
            )}

            <div className="px-1 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                <span className="font-medium text-slate-300">{video.category}</span>
                {video.clientId ? (
                  <ClientBadge clientId={video.clientId} compact />
                ) : video.badgeText ? (
                  <span className="text-slate-300">{video.badgeText}</span>
                ) : null}
              </div>
              <h3 className="text-base font-semibold text-white leading-snug">{video.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {video.subtitle}
              </p>
              {!video.hideChannelBranding && (
                <a
                  href={video.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-[#38BDF8] hover:text-white transition-colors"
                >
                  <span>Open on {getVideoPlatformLabel(video.videoUrl)}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

interface SunMarathiFeaturedPlayerProps {
  className?: string;
}

export function SunMarathiFeaturedPlayer({ className = '' }: SunMarathiFeaturedPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const embedUrl = getYouTubeEmbedUrl(SUN_MARATHI_VIDEO_URL);

  return (
    <div
      className={`rounded-2xl border border-white/12 bg-[#0B0B12] p-4 sm:p-5 space-y-4 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#E8B04A]">
            <Tv className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Featured Broadcast Show</span>
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-white">
            Hou De Charcha — Sun Marathi
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">
            Non-fiction television talk show produced for Sun Marathi.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <ClientBadge clientId="sun-marathi" />
          <a
            href={SUN_MARATHI_VIDEO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8B04A] hover:text-white transition-colors whitespace-nowrap"
          >
            <span>Open on YouTube</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {isPlaying && embedUrl ? (
        <div className="relative w-full aspect-video rounded-xl bg-black overflow-hidden">
          <iframe
            src={embedUrl}
            title="Hou De Charcha — Sun Marathi"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label="Play Hou De Charcha on Sun Marathi"
          className="group relative block w-full rounded-xl bg-[#050812] border border-white/10 overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B04A]"
        >
          <img
            src={assetUrl('/tv-ott/sun-marathi-hou-de-charcha.png')}
            alt="Hou De Charcha — Sun Marathi"
            referrerPolicy="no-referrer"
            className="w-full max-h-[360px] object-contain block mx-auto p-2"
          />
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/45 transition-colors">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E8B04A] text-[#06060A] shadow-xl transition-transform group-hover:scale-105">
              <Play className="h-6 w-6 fill-current ml-0.5" aria-hidden="true" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
