export type TenantId = 'hub' | 'zen' | 'event' | 'ad' | 'promotion' | 'services';

export interface TenantConfig {
  id: TenantId;
  path: string;
  name: string;
  shortName: string;
  artOfWord: string;
  oneLiner: string;
  oneLinerMr: string;
  description: string;
  status: 'live' | 'coming-soon';
  accentPrimary: string;
  accentSecondary: string;
  bgHex: string;
  surfaceHex: string;
  seoTitle: string;
  seoDescription: string;
  comingSoonHeadline?: string;
  comingSoonLead?: string;
  plannedCapabilities?: string[];
}

export const DIVISION_IDS: Exclude<TenantId, 'hub'>[] = [
  'zen',
  'event',
  'ad',
  'promotion',
  'services',
];

export const TENANTS: Record<TenantId, TenantConfig> = {
  hub: {
    id: 'hub',
    path: '/',
    name: 'Ashwika Group',
    shortName: 'Ashwika Hub',
    artOfWord: 'Creating',
    oneLiner:
      'Parent corporate house uniting entertainment, live events, advertising, promotion, and production services.',
    oneLinerMr:
      'मनोरंजन, लाईव्ह इव्हेंट्स, जाहिरात, प्रमोशन आणि प्रॉडक्शन सेवा एकत्र आणणारा कॉर्पोरेट समूह.',
    description:
      'Ashwika Interlink (OPC) Pvt. Ltd. — Parent hub for Zen Entertainment and specialist creative divisions.',
    status: 'live',
    accentPrimary: '#0B93D8',
    accentSecondary: '#F58A3A',
    bgHex: '#050914',
    surfaceHex: '#0A1122',
    seoTitle: 'Ashwika Group & Zen Entertainment | Creating Stories. Powering Experiences.',
    seoDescription:
      'Ashwika Interlink (OPC) Pvt. Ltd. and Zen Entertainment — Ashwika Showreel, Paaneri showcase, film, television, OTT, music, theatre, live events, advertising, promotion, and production services in Mumbai.',
  },
  zen: {
    id: 'zen',
    path: '/zen',
    name: 'Zen Entertainment',
    shortName: 'Zen Entertainment',
    artOfWord: 'Entertaining',
    oneLiner:
      'Flagship entertainment production house for films, television, OTT non-fiction, music, theatre, animation, and live shows.',
    oneLinerMr:
      'चित्रपट, टेलिव्हिजन, ओटीटी नॉन-फिक्शन, संगीत, नाट्य, अॅनिमेशन आणि लाईव्ह शो निर्मिती करणारी प्रमुख संस्था.',
    description:
      'Ashwika Interlink (OPC) Pvt. Ltd., Marketed by Zen Entertainment — full-service film, TV, OTT, music, theatre, and live production house.',
    status: 'live',
    accentPrimary: '#E8B04A',
    accentSecondary: '#E0357F',
    bgHex: '#06060A',
    surfaceHex: '#0B0B12',
    seoTitle: 'Zen Entertainment | Marketed by Ashwika Group — Film, TV, OTT & Live Productions',
    seoDescription:
      'Zen Entertainment — feature films, Sun Marathi & Planet Marathi shows, Marathi theatre productions, live concerts, and digital content from Mumbai.',
  },
  event: {
    id: 'event',
    path: '/event',
    name: 'Ashwika Event',
    shortName: 'Event',
    artOfWord: 'Celebrating',
    oneLiner:
      'Concerts, cultural festivals, award nights, stage direction, and turnkey live experiences.',
    oneLinerMr:
      'संगीत मैफिली, सांस्कृतिक महोत्सव, पुरस्कार सोहळे आणि लाईव्ह इव्हेंट व्यवस्थापन.',
    description:
      'Turnkey live shows, cultural festivals, stage production, and audience experiences.',
    status: 'coming-soon',
    accentPrimary: '#F58A3A',
    accentSecondary: '#E8403A',
    bgHex: '#070910',
    surfaceHex: '#101420',
    seoTitle: 'Ashwika Event | Art of Celebrating — Coming Soon',
    seoDescription:
      'Ashwika Event — Concerts, cultural festivals, theatrical spectacles, and live corporate experiences. Launching soon; enquiries open.',
    comingSoonHeadline: 'Art of Celebrating',
    comingSoonLead:
      'From curated cultural festivals and live musical concerts to large-format stage spectacles, our dedicated live-events division is preparing its full digital showcase.',
    plannedCapabilities: [
      'Live Musical Concerts & Cultural Festivals',
      'Award Ceremonies & Corporate Galas',
      'Stage Technicals, Sound, Lighting & Set Coordination',
      'Artist & Performing Arts Management',
    ],
  },
  ad: {
    id: 'ad',
    path: '/ad',
    name: 'Ashwika Ad',
    shortName: 'Ad',
    artOfWord: 'Persuading',
    oneLiner:
      'We produce digital content, including web series, viral videos, and social media campaigns that connect with online audiences. Our expertise in digital storytelling helps brands and individuals make a meaningful impact in the digital space.',
    oneLinerMr:
      'वेब सिरीज, व्हायरल व्हिडिओ आणि सोशल मीडिया कॅम्पेन्ससह डिजिटल कंटेंट, जनहित जाहिराती आणि कार्टून बीजीएम व एडिटिंग.',
    description:
      'Digital content campaigns, Public Service Announcements (Celebrating Indian Constitution Day, 26 November), and cartoon BGM & edit work.',
    status: 'coming-soon',
    accentPrimary: '#0B93D8',
    accentSecondary: '#3A3F9A',
    bgHex: '#060A14',
    surfaceHex: '#0D1528',
    seoTitle: 'Ashwika Ad | Art of Persuading — Coming Soon',
    seoDescription:
      'Ashwika Ad — Digital content, Public Service Announcements, and cartoon BGM & edit work by Ashwika Group.',
    comingSoonHeadline: 'Art of Persuading',
    comingSoonLead:
      'We produce digital content, including web series, viral videos, and social media campaigns that connect with online audiences. Our expertise in digital storytelling helps brands and individuals make a meaningful impact in the digital space.',
    plannedCapabilities: [
      'Public Service Announcement: Celebrating Indian Constitution Day (26 November)',
      'Cartoon BGM & Edit: Mou in Friends',
      'Cartoon BGM & Edit: Jurassic Genius',
      'Web Series, Viral Videos & Social Media Campaigns',
    ],
  },
  promotion: {
    id: 'promotion',
    path: '/promotion',
    name: 'Ashwika Promotion',
    shortName: 'Promotion',
    artOfWord: 'Reaching',
    oneLiner:
      'Promotions executed for Society Tea, Sun Marathi, Planet Marathi, Paaneri, Tender Guru, Chhatrapati Shivaji Maharaj Park Art Festival, Chaurang, Advait Theatre, and मुंबई बँक.',
    oneLinerMr:
      'सोसायटी टी, सन मराठी, प्लॅनेट मराठी, पनेरी, टेंडर गुरू, छत्रपती शिवाजी महाराज पार्क आर्ट फेस्टिव्हल, चौरंग, अद्वैत थिएटर आणि मुंबई बँक यांच्यासाठी प्रमोशन.',
    description:
      'Dedicated brand, broadcast, theatre, hospitality, and cultural festival promotions.',
    status: 'coming-soon',
    accentPrimary: '#E0357F',
    accentSecondary: '#7B5CFF',
    bgHex: '#090611',
    surfaceHex: '#130E22',
    seoTitle: 'Ashwika Promotion | Art of Reaching — Coming Soon',
    seoDescription:
      'Ashwika Promotion — Clients promoted across broadcast, OTT, theatre, retail, dining, and cultural festivals.',
    comingSoonHeadline: 'Art of Reaching',
    comingSoonLead:
      'Helping broadcast channels, OTT platforms, theatre productions, festivals, and consumer brands reach audiences with clarity and cultural resonance.',
    plannedCapabilities: [
      'Society Tea & Paaneri (Sarees & Bridal Wear)',
      'Sun Marathi & Planet Marathi',
      'Chhatrapati Shivaji Maharaj Park Art Festival & Advait Theatre',
      'Tender Guru, Chaurang (Fine & Dine Restaurant) & मुंबई बँक',
    ],
  },
  services: {
    id: 'services',
    path: '/services',
    name: 'Ashwika Services',
    shortName: 'Services',
    artOfWord: 'Delivering',
    oneLiner:
      'Line production, budgeting, compliance, post-production, voice-over, and distribution support.',
    oneLinerMr:
      'लाईन प्रॉडक्शन, बजेट नियंत्रण, पोस्ट-प्रॉडक्शन, व्हॉइस-ओव्हर आणि वितरण सहाय्य.',
    description:
      'End-to-end production operations, finance & compliance workflows, post-production, and licensing.',
    status: 'coming-soon',
    accentPrimary: '#38BDF8',
    accentSecondary: '#E8B04A',
    bgHex: '#060B10',
    surfaceHex: '#0D1722',
    seoTitle: 'Ashwika Services | Art of Delivering — Coming Soon',
    seoDescription:
      'Ashwika Services — Production operations, line production, post-production, BGM, and distribution licensing. Launching soon; enquiries open.',
    comingSoonHeadline: 'Art of Delivering',
    comingSoonLead:
      'Operational backbone for entertainment and media projects: SOP-driven production management, budget control, post-production, and distribution workflows.',
    plannedCapabilities: [
      'Line Production & On-Ground Crew Management',
      'Budget Control, Vendor & Compliance Workflows',
      'Editing, Sound Design, BGM & Voice-Over Services',
      'Distribution & Content Licensing Coordination',
    ],
  },
};

export function isValidTenant(value?: string): value is TenantId {
  return Boolean(value && value in TENANTS);
}

export function getTenantPath(tenant: TenantId, hashOrPath = ''): string {
  const base = TENANTS[tenant].path;
  if (!hashOrPath) return base;
  if (hashOrPath.startsWith('#')) {
    return `${base}${hashOrPath}`;
  }
  if (hashOrPath.startsWith('/')) {
    return hashOrPath;
  }
  return `${base}#${hashOrPath}`;
}
