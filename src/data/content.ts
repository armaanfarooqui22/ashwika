import type { TenantId } from './tenants';

export const SUN_MARATHI_VIDEO_URL = 'https://www.youtube.com/watch?v=NF7sanZdsKM';

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/zen.entertainment_official/',
  whatsapp: 'https://wa.me/919930831798',
};

export const COMPANY_META = {
  legalName: 'ASHWIKA INTERLINK (OPC) PVT. LTD.',
  cin: 'U90009MH2025OPC463314',
  brandMark: 'ASHWIKA',
  subMark: 'Interlink (OPC) Pvt. Ltd.',
  zenTag: 'Marketed by Zen Entertainment',
};

export const CONTACT_INFO = {
  email: 'ashwika.interlink@gmail.com',
  phones: ['9930831798', '9820627819'],
  whatsappNumber: '919930831798',
  whatsappDisplay: '+91 99308 31798',
  instagramHandle: '@zen.entertainment_official',
  instagramUrl: SOCIAL_LINKS.instagram,
  address:
    'Jyoti Sadan, A Wing, Ground Floor, Room No. 1, Shitla Devi Temple, Mahim West, Mumbai – 400016',
};

export const COMPANY_OVERVIEW =
  'ASHWIKA INTERLINK (OPC) PVT. LTD. Marketed by Zen Entertainment is a dynamic and innovative entertainment production company dedicated to creating high-quality content for a global audience. With a passion for storytelling, cutting-edge technology, and creative talent, we specialize in producing a wide range of entertainment content, including films, television shows, web series, documentaries, animations, and digital media projects.';

export const MISSION_STATEMENT =
  'To inspire, entertain, and connect people through compelling stories and exceptional visual experiences. We strive to push the boundaries of creativity and provide our audiences with unparalleled entertainment that leaves a lasting impact, while maintaining a commitment to artistic integrity, social responsibility, and business ethics.';

export const MISSION_PILLARS = [
  {
    num: '01',
    title: 'Inspire & Entertain',
    text: 'Produce entertainment content that inspires, educates, and entertains.',
  },
  {
    num: '02',
    title: 'Meaningful Collaboration',
    text: 'Collaborate with talented individuals and organizations to create impactful and meaningful stories.',
  },
  {
    num: '03',
    title: 'Creative Technology',
    text: 'Embrace technological advancements and creative trends to enhance the audience experience.',
  },
  {
    num: '04',
    title: 'Inclusive Culture',
    text: 'Foster a positive and inclusive work environment that nurtures talent and encourages innovation.',
  },
];

export const DIGITAL_CONTENT_COPY =
  'We produce digital content, including web series, viral videos, and social media campaigns that connect with online audiences. Our expertise in digital storytelling helps brands and individuals make a meaningful impact in the digital space.';

export interface ServiceVertical {
  id: string;
  title: string;
  description: string;
  image: string;
  clientIds?: string[];
}

export const SERVICE_VERTICALS: ServiceVertical[] = [
  {
    id: 'film-production',
    title: 'Film Production',
    description:
      'We produce feature films, documentaries, and short films that resonate with audiences on an emotional and intellectual level. Our experienced team handles everything from script development and casting to shooting, editing, and post-production.',
    image: '/backdrops/reel-1.png',
  },
  {
    id: 'television-production',
    title: 'Television Production',
    description:
      'We create captivating television series, including dramas, comedies, reality shows, and more. Our team excels in crafting engaging storylines and delivering high-quality production values for both broadcast and streaming platforms.',
    image: '/tv-ott/sun-marathi-set-of-show.png',
    clientIds: ['sun-marathi', 'planet-marathi'],
  },
  {
    id: 'digital-content',
    title: 'Digital Content',
    description: DIGITAL_CONTENT_COPY,
    image: '/youtube/lights-camera-women.png',
  },
  {
    id: 'music-production',
    title: 'Music Production',
    description:
      'We offer music production services, from recording and mixing to music video production. Our talented musicians and producers work collaboratively to create memorable and original music content.',
    image: '/concerts/gazaliyat.png',
  },
  {
    id: 'event-production',
    title: 'Event Production',
    description:
      'We specialize in event production, handling everything from concept development to execution. We organize and produce live events, including concerts, award shows, theatrical performances, and experiential marketing events, ensuring seamless execution and entertainment excellence. Our events leave a lasting impression, combining creativity with flawless execution.',
    image: '/festival-csmpaf/csmpaf-crowd.png',
    clientIds: ['csmpaf', 'advait-theatre'],
  },
  {
    id: 'animation-production',
    title: 'Animation Production',
    description:
      'Our animation department crafts visually stunning and creatively rich animated films, series, and advertisements, catering to audiences of all ages.',
    image: '/animation/jurassic-genius.png',
  },
];

export const DISTRIBUTION_COPY =
  'We have established relationships with distribution partners and can help bring your content to a global audience. Our licensing services enable us to maximize the reach and revenue potential of our content.';

export const WHY_CHOOSE_US = [
  {
    num: '01',
    title: 'Creative Excellence',
    summary: 'We are committed to delivering exceptional storytelling and production quality.',
  },
  {
    num: '02',
    title: 'Experienced Team',
    summary:
      'Our team consists of industry veterans and emerging talents who bring a wealth of knowledge and fresh perspectives.',
  },
  {
    num: '03',
    title: 'Innovation',
    summary: 'We embrace new technologies and trends to stay ahead in a rapidly evolving industry.',
  },
  {
    num: '04',
    title: 'Diverse Portfolio',
    summary:
      'Our wide range of services allows us to cater to various entertainment needs, from films and television to digital media and live events.',
  },
  {
    num: '05',
    title: 'Collaborative Approach',
    summary:
      'We value collaboration and work closely with our clients and partners to bring their visions to life.',
  },
  {
    num: '06',
    title: 'Social Responsibility',
    summary:
      'We strive to create content that promotes positive social change, diversity, and inclusion.',
  },
];

export interface ClientItem {
  id: string;
  name: string;
  subtitle?: string;
  logo: string;
}

export const CLIENTS: ClientItem[] = [
  { id: 'society-tea', name: 'Society Tea', logo: '/clients/society-tea.png' },
  { id: 'sun-marathi', name: 'Sun Marathi', logo: '/clients/sun-marathi.png' },
  { id: 'planet-marathi', name: 'Planet Marathi', logo: '/clients/planet-marathi.png' },
  {
    id: 'paaneri',
    name: 'Paaneri',
    subtitle: 'Sarees & Bridal Wear',
    logo: '/clients/paaneri.png',
  },
  { id: 'tender-guru', name: 'Tender Guru', logo: '/clients/tender-guru.png' },
  {
    id: 'csmpaf',
    name: 'Chhatrapati Shivaji Maharaj Park Art Festival',
    logo: '/clients/csmpaf.png',
  },
  {
    id: 'chaurang',
    name: 'Chaurang',
    subtitle: 'Fine & Dine Restaurant',
    logo: '/clients/chaurang.png',
  },
  { id: 'advait-theatre', name: 'Advait Theatre', logo: '/clients/advait-theatre.png' },
  {
    id: 'red-round-logo-client',
    name: 'मुंबई बँक',
    logo: '/clients/red-round-logo-client.png',
  },
];

export const CLIENT_MAP: Record<string, ClientItem> = CLIENTS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, ClientItem>,
);

export interface VideoReelItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  videoUrl: string;
  poster: string;
  clientId?: string;
  isLogoPoster?: boolean;
  badgeText?: string;
}

/**
 * Ashwika Showreel items showcased at the VERY TOP of the Homepage.
 * Paaneri is presented in its own dedicated Paaneri section below on the homepage.
 */
export const ASHWIKA_SHOWREEL_VIDEOS: VideoReelItem[] = [
  {
    id: 'vid-ashwika-showreel',
    title: 'Ashwika Group — Official Showreel',
    subtitle:
      'Official showreel showcasing Ashwika Group & Zen Entertainment across film, TV, OTT, live events, and brand campaigns.',
    category: 'Official Showreel',
    videoUrl: 'https://youtu.be/5G70uYXqFjc',
    poster: '/backdrops/studio-lens.png',
    badgeText: 'Ashwika Group',
  },
  {
    id: 'vid-sun-marathi',
    title: 'Hou De Charcha — Sun Marathi',
    subtitle: 'Official broadcast show promo produced for Sun Marathi.',
    category: 'Broadcast TV',
    videoUrl: SUN_MARATHI_VIDEO_URL,
    poster: '/tv-ott/sun-marathi-hou-de-charcha.png',
    clientId: 'sun-marathi',
  },
  {
    id: 'vid-planet-marathi',
    title: 'Ubhya Ubhya — Stand-Up Comedy Show',
    subtitle: 'Non-fiction Marathi celebrity stand-up comedy on Planet Marathi OTT.',
    category: 'OTT Non-Fiction',
    videoUrl: 'https://www.youtube.com/watch?v=0eJj60QCdGE',
    poster: '/tv-ott/planet-marathi-standup-comedy-show.png',
    clientId: 'planet-marathi',
  },
  {
    id: 'vid-advait-theatre',
    title: 'Albatya Galbatya — Advait Theatre',
    subtitle: 'Iconic live Marathi stage production milestone with Advait Theatre.',
    category: 'Managed Live Show',
    videoUrl: 'https://www.youtube.com/watch?v=z57G2wuB1Wc',
    poster: '/live-shows/albatya-galbatya.png',
    clientId: 'advait-theatre',
  },
  {
    id: 'vid-albatya-bal-natya',
    title: 'Albatya Galbatya — Marathi Bal Natya',
    subtitle: 'Zee Marathi & Advait Theatre official Marathi Bal Natya stage promo.',
    category: 'Marathi Bal Natya',
    videoUrl: 'https://youtu.be/TciUbb-83oE?si=sWwFwRs2jSBwOynZ',
    poster: '/live-shows/albatya-galbatya-bal-natya.jpg',
    clientId: 'advait-theatre',
  },
  {
    id: 'vid-csmpaf',
    title: 'Chhatrapati Shivaji Maharaj Park Art Festival',
    subtitle: 'Cultural performing arts, exhibitions, and live stage showcase at Shivaji Park.',
    category: 'Cultural Festival',
    videoUrl: 'https://www.youtube.com/watch?v=reLiCRv5yhU',
    poster: '/festival-csmpaf/csmpaf-stage.png',
    clientId: 'csmpaf',
  },
  {
    id: 'vid-society-tea',
    title: 'Society Tea — Official Masala Chai TVC',
    subtitle: 'Promoted client brand film showcase for Society Tea.',
    category: 'Client Brand Film',
    videoUrl: 'https://www.youtube.com/watch?v=iE5RMrT4MWw',
    poster: '/clients/society-tea.png',
    clientId: 'society-tea',
    isLogoPoster: true,
  },
  {
    id: 'vid-instagram-reel',
    title: 'Zen Entertainment — Featured Instagram Reel',
    subtitle: 'Official showcase reel from @zen.entertainment_official on Instagram.',
    category: 'Instagram Reel',
    videoUrl: 'https://www.instagram.com/reel/C_uT-7DtbrW/?avpt=MW1yb2F5dDNmYWltaA==',
    poster: '/backdrops/reel-1.png',
    badgeText: '@zen.entertainment_official',
  },
  {
    id: 'vid-lokmat-sakhi',
    title: 'Selfmade Ashwini Kamble — Lokmat Sakhi',
    subtitle: 'Lokmat Sakhi YouTube feature interview with Founder Ashwini Jalindar Kamble.',
    category: 'Media Feature',
    videoUrl: 'https://www.youtube.com/watch?v=kb7VmZC4WZw',
    poster: '/press/press-12-lokmat-sakhi-feminism.png',
    badgeText: 'Lokmat Sakhi',
  },
];

export const PAANERI_VIDEO_ITEM: VideoReelItem = {
  id: 'vid-paaneri',
  title: 'Paaneri — Sarees & Bridal Wear Showcase',
  subtitle:
    'Promoted client heritage sarees & bridal wear video feature curated by Ashwika Group & Ashwika Promotion.',
  category: 'Client Showcase',
  videoUrl: 'https://www.youtube.com/watch?v=7hqIkZY1ITg',
  poster: '/clients/paaneri.png',
  clientId: 'paaneri',
  isLogoPoster: true,
};

export const ALL_VIDEO_HIGHLIGHTS: VideoReelItem[] = [
  ...ASHWIKA_SHOWREEL_VIDEOS.slice(1, 8),
  PAANERI_VIDEO_ITEM,
  ASHWIKA_SHOWREEL_VIDEOS[8],
];

export const AD_SHOWCASE = {
  digitalServiceTitle: 'Digital Content',
  digitalServiceText: DIGITAL_CONTENT_COPY,
  works: [
    {
      id: 'ad-psa-constitution-day',
      label: 'Public Service Announcement',
      title: 'Celebrating Indian Constitution Day, 26 November',
      image: '/psa/constitution-day.png',
      note: 'Public Service Announcement celebrating Indian Constitution Day on 26 November.',
    },
    {
      id: 'ad-cartoon-mou-in-friends',
      label: 'Cartoon BGM & Edit',
      title: 'Mou in Friends',
      image: '/animation/mou-in-friends.png',
      note: 'Background music (BGM) and edit work for cartoon series Mou in Friends.',
    },
    {
      id: 'ad-cartoon-jurassic-genius',
      label: 'Cartoon BGM & Edit',
      title: 'Jurassic Genius',
      image: '/animation/jurassic-genius.png',
      note: 'Background music (BGM) and edit work for cartoon series Jurassic Genius.',
    },
  ],
};

export const TEAM_INTRO =
  'A team of passionate and talented professionals, from experienced filmmakers and writers to skilled technicians and creative artists, collaborating in an inclusive environment where creativity thrives.';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  shortRole: string;
  image: string;
  clientIds?: string[];
  bioPoints: string[];
  bio: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'ashwini-kamble',
    name: 'Ashwini Jalindar Kamble',
    role: 'Director of Ashwika Interlink · Producer & Founder of Zen Entertainment',
    shortRole: 'Director · Producer & Founder',
    image: '/team/ashwini-jalindar-kamble.png',
    clientIds: ['advait-theatre', 'csmpaf'],
    bioPoints: [
      'Worked as a Reporter & Producer (Entertainment) at Zee24taas from 2014 to 2016.',
      'Produced and hosted the television programme "Smart Women".',
      'Served as Production Head for major Marathi theatre productions — Karun Gelo Gav, Shodha Akbar, Bombay 17, Statue of Liberty, Albatya Galbatya, Aaranyak, Nimma Shimma Rakshas, and Iblis — in collaboration with Advait Theatre, Zee Marathi, and BookMyShow.',
      'Core committee member of Chhatrapati Shivaji Maharaj Park Art Festival.',
      'Strong relations across events, technical and creative teams, PR, marketing, ad agencies, Marathi cinema, daily soaps, theatre, and Bollywood.',
    ],
    bio: 'Worked as Reporter & Producer (Entertainment) at Zee24taas (2014–2016); produced and hosted Smart Women; Production Head for theatre shows Karun Gelo Gav, Shodha Akbar, Bombay 17, Statue of Liberty, Albatya Galbatya, Aaranyak, Nimma Shimma Rakshas, and Iblis with Advait Theatre, Zee Marathi, and BookMyShow; core committee member of Chhatrapati Shivaji Maharaj Park Art Festival; strong relations across events, technical and creative teams, PR, marketing, ad agencies, Marathi cinema, daily soaps, theatre, and Bollywood.',
  },
  {
    id: 'sneha-paradkar',
    name: 'Sneha Paradkar',
    role: 'Head, Production & Finance (Operations)',
    shortRole: 'Head, Production & Finance (Operations)',
    image: '/team/sneha-paradkar.png',
    bioPoints: [
      'Oversees daily production and operational workflows, finance execution, and reporting.',
      'Leads cost and budget control, compliance coordination (GST, invoices, records), vendor and team coordination, and SOP-based process improvement.',
      'Voice Over artist at Zee Marathi (Essel Vision) from 2018 to 2020, and voice for the SSPM Lifetime Hospital documentary.',
      'Earlier experience includes Sales & Marketing Head at Pavitravivah.com, Hashtrend Finserv, Trending Properties, Sahyadri Channel (artist), and Production Head at G-Corp Media.',
    ],
    bio: 'Leads daily production and operational workflows, finance execution, and reporting, cost and budget control, compliance coordination (GST, invoices, records), vendor and team coordination, and SOP-based process improvement. Voice Over artist at Zee Marathi (Essel Vision) 2018–2020 and voice for SSPM Lifetime Hospital documentary.',
  },
  {
    id: 'pooja-bhandare',
    name: 'Pooja Bhandare',
    role: 'Creative Head',
    shortRole: 'Creative Head',
    image: '/team/pooja-bhandare.png',
    bioPoints: [
      'FM Gold RJ, sound editor, and announcer at All India Radio Mumbai.',
      'Costume designer for Shivaji Underground in Bhim Nagar Mohalla, Ekada Pahav Na Karun, and Statue of Liberty (Best Costume Nomination, Zee Natya Gaurav).',
      'Visharad in Bharatanatyam and Sangeet.',
      'Assistant Director with Nandu Madhav; actress in Thasht (Sanjay Pawar) and with IPTA.',
      'Pursuing PhD in Folk Art.',
    ],
    bio: 'FM Gold RJ, sound editor, and announcer at All India Radio Mumbai; costume designer for Shivaji Underground in Bhim Nagar Mohalla, Ekada Pahav Na Karun, and Statue of Liberty (Best Costume Nomination, Zee Natya Gaurav); Visharad in Bharatanatyam and Sangeet; Assistant Director (Nandu Madhav); actress in Thasht (Sanjay Pawar) and with IPTA; pursuing PhD in Folk Art.',
  },
];

export interface ShowItem {
  id: string;
  title: string;
  category: string;
  image: string;
  note: string;
  clientIds?: string[];
  isSunMarathiVideo?: boolean;
  videoUrl?: string;
}

export const SHOWS_CATALOG: ShowItem[] = [
  {
    id: 'planet-marathi-standup',
    title: 'Celebrity Stand-Up Comedy Show — Planet Marathi',
    category: 'TV & OTT',
    image: '/tv-ott/planet-marathi-standup-comedy-show.png',
    note: 'Non-fiction celebrity stand-up comedy show produced for OTT platform Planet Marathi.',
    clientIds: ['planet-marathi'],
    videoUrl: 'https://www.youtube.com/watch?v=0eJj60QCdGE',
  },
  {
    id: 'sun-marathi-hou-de-charcha',
    title: 'Hou De Charcha — Sun Marathi',
    category: 'TV & OTT',
    image: '/tv-ott/sun-marathi-hou-de-charcha.png',
    note: 'Non-fiction television talk show for Sun Marathi.',
    clientIds: ['sun-marathi'],
    isSunMarathiVideo: true,
    videoUrl: SUN_MARATHI_VIDEO_URL,
  },
  {
    id: 'sun-marathi-set-of-show',
    title: 'Set of Show — Sun Marathi',
    category: 'TV & OTT',
    image: '/tv-ott/sun-marathi-set-of-show.png',
    note: 'Studio set and non-fiction show execution for Sun Marathi.',
    clientIds: ['sun-marathi'],
  },
  {
    id: 'live-shodha-akbar',
    title: 'Shodha Akbar',
    category: 'Managed Live Shows',
    image: '/live-shows/shodha-akbar.png',
    note: 'Managed live theatrical show production with Advait Theatre.',
    clientIds: ['advait-theatre'],
  },
  {
    id: 'live-mehfil-e-ilahi',
    title: 'Mehfil-E-Ilahi',
    category: 'Managed Live Shows',
    image: '/live-shows/mehfil-e-ilahi.png',
    note: 'Managed live stage production.',
    clientIds: ['advait-theatre'],
  },
  {
    id: 'live-statue-of-liberty',
    title: 'Statue of Liberty',
    category: 'Managed Live Shows',
    image: '/live-shows/statue-of-liberty.png',
    note: 'Managed live theatrical production with Advait Theatre.',
    clientIds: ['advait-theatre'],
  },
  {
    id: 'live-albatya-galbatya',
    title: 'Albatya Galbatya',
    category: 'Managed Live Shows',
    image: '/live-shows/albatya-galbatya.png',
    note: 'Managed live theatrical production with Advait Theatre.',
    clientIds: ['advait-theatre'],
    videoUrl: 'https://www.youtube.com/watch?v=z57G2wuB1Wc',
  },
  {
    id: 'live-albatya-bal-natya',
    title: 'Albatya Galbatya — Marathi Bal Natya (Zee Marathi)',
    category: 'Managed Live Shows',
    image: '/live-shows/albatya-galbatya-bal-natya.jpg',
    note: 'Marathi Bal Natya stage production presented with Zee Marathi and Advait Theatre.',
    clientIds: ['advait-theatre'],
    videoUrl: 'https://youtu.be/TciUbb-83oE?si=sWwFwRs2jSBwOynZ',
  },
  {
    id: 'live-aaranyak',
    title: 'Aaranyak',
    category: 'Managed Live Shows',
    image: '/live-shows/aaranyak.png',
    note: 'Managed live theatrical production with Advait Theatre.',
    clientIds: ['advait-theatre'],
  },
  {
    id: 'live-nimma-shimma-rakshas',
    title: 'Nimma Shimma Rakshas',
    category: 'Managed Live Shows',
    image: '/live-shows/nimma-shimma-rakshas.png',
    note: 'Managed live theatrical production with Advait Theatre.',
    clientIds: ['advait-theatre'],
  },
  {
    id: 'live-iblis',
    title: 'Iblis',
    category: 'Managed Live Shows',
    image: '/live-shows/iblis.png',
    note: 'Managed live theatrical production with Advait Theatre.',
    clientIds: ['advait-theatre'],
  },
  {
    id: 'concert-gazaliyat',
    title: 'Gazaliyat — Live Musical Concert',
    category: 'Live Concerts',
    image: '/concerts/gazaliyat.png',
    note: 'Produced and organised live musical concert.',
  },
  {
    id: 'concert-swarangan',
    title: 'Swarangan — Live Musical Concert',
    category: 'Live Concerts',
    image: '/concerts/swarangan.png',
    note: 'Produced and organised live musical concert.',
  },
  {
    id: 'csmpaf-crowd',
    title: 'CSMPAF — Festival Gathering & Performing Arts',
    category: 'CSMPAF Festival',
    image: '/festival-csmpaf/csmpaf-crowd.png',
    note: 'Managed performing art, art & technical requirements for Chhatrapati Shivaji Maharaj Park Art Festival.',
    clientIds: ['csmpaf'],
  },
  {
    id: 'csmpaf-fort-exhibit',
    title: 'CSMPAF — Art & Heritage Fort Exhibit',
    category: 'CSMPAF Festival',
    image: '/festival-csmpaf/csmpaf-fort-exhibit.png',
    note: 'Art and curatorial execution at Chhatrapati Shivaji Maharaj Park Art Festival.',
    clientIds: ['csmpaf'],
  },
  {
    id: 'csmpaf-stage',
    title: 'CSMPAF — Live Cultural Stage & Technical Production',
    category: 'CSMPAF Festival',
    image: '/festival-csmpaf/csmpaf-stage.png',
    note: 'Stage and technical management for Chhatrapati Shivaji Maharaj Park Art Festival.',
    clientIds: ['csmpaf'],
    videoUrl: 'https://www.youtube.com/watch?v=reLiCRv5yhU',
  },
  {
    id: 'yt-lights-camera-women',
    title: 'Lights Camera Women',
    category: 'YouTube',
    image: '/youtube/lights-camera-women.png',
    note: 'Non-fiction show produced for YouTube.',
  },
  {
    id: 'yt-chavat-and-gossip',
    title: 'Chavat & Gossip',
    category: 'YouTube',
    image: '/youtube/chavat-and-gossip.png',
    note: 'Non-fiction show produced for YouTube.',
  },
  {
    id: 'psa-constitution-day',
    title: 'Public Service Announcement — Celebrating Indian Constitution Day, 26 November',
    category: 'PSA & Animation',
    image: '/psa/constitution-day.png',
    note: 'Public Service Announcement celebrating Indian Constitution Day on 26 November.',
  },
  {
    id: 'anim-jurassic-genius',
    title: 'Jurassic Genius — Cartoon BGM & Edit',
    category: 'PSA & Animation',
    image: '/animation/jurassic-genius.png',
    note: 'BGM and edit work for animated cartoon Jurassic Genius.',
  },
  {
    id: 'anim-mou-in-friends',
    title: 'Mou in Friends — Cartoon BGM & Edit',
    category: 'PSA & Animation',
    image: '/animation/mou-in-friends.png',
    note: 'BGM and edit work for animated cartoon Mou in Friends.',
  },
];

export const HUB_FEATURED_WORK_IDS = [
  'planet-marathi-standup',
  'sun-marathi-set-of-show',
  'live-aaranyak',
  'concert-gazaliyat',
  'csmpaf-crowd',
  'yt-lights-camera-women',
];

export interface PressItem {
  id: string;
  title: string;
  outlet: string;
  caption: string;
  image: string;
  clientIds?: string[];
  videoUrl?: string;
}

export const PRESS_CLIPPINGS: PressItem[] = [
  {
    id: 'press-01',
    title: 'Sakal — OTT & Production Feature',
    outlet: 'Sakal',
    caption: 'Print coverage in Sakal featuring Zen Entertainment’s OTT slate.',
    image: '/press/press-01-sakal-ott-1.png',
  },
  {
    id: 'press-02',
    title: 'Sakal — Entertainment Desk Coverage',
    outlet: 'Sakal',
    caption: 'Sakal print report covering upcoming productions.',
    image: '/press/press-02-sakal-ott-2.png',
  },
  {
    id: 'press-03',
    title: 'Mumbai Lakshadeep — Press Coverage',
    outlet: 'Mumbai Lakshadeep',
    caption: 'Press feature in Mumbai Lakshadeep.',
    image: '/press/press-03-mumbai-lakshadeep.png',
  },
  {
    id: 'press-04',
    title: 'Mumbai Choufer — Concert & Production News',
    outlet: 'Mumbai Choufer',
    caption: 'Print coverage in Mumbai Choufer.',
    image: '/press/press-04-mumbai-choufer-1.png',
  },
  {
    id: 'press-05',
    title: 'Saamana — Gazaliyat & Entertainment Feature',
    outlet: 'Saamana',
    caption: 'Press coverage in Saamana highlighting Gazaliyat live concert.',
    image: '/press/press-05-saamana.png',
  },
  {
    id: 'press-06',
    title: 'Sakal — Gazaliyat Live Concert Report',
    outlet: 'Sakal',
    caption: 'Sakal coverage of Gazaliyat musical concert.',
    image: '/press/press-06-sakal-gazal.png',
  },
  {
    id: 'press-07',
    title: 'Punya Nagari — Press Coverage',
    outlet: 'Punya Nagari',
    caption: 'Editorial feature in Punya Nagari.',
    image: '/press/press-07-punya-nagari.png',
  },
  {
    id: 'press-08',
    title: 'Navrashtra — Entertainment Press Report',
    outlet: 'Navrashtra',
    caption: 'Coverage in Navrashtra.',
    image: '/press/press-08-navrashtra.png',
  },
  {
    id: 'press-09',
    title: 'Mumbai Choufer — Production Feature',
    outlet: 'Mumbai Choufer',
    caption: 'Feature clipping in Mumbai Choufer.',
    image: '/press/press-09-mumbai-choufer-2.png',
  },
  {
    id: 'press-10',
    title: 'Sun Marathi — Hou De Charcha Press Clipping',
    outlet: 'Print Media · Sun Marathi',
    caption: 'Press announcement covering Sun Marathi’s Hou De Charcha.',
    image: '/press/press-10-sun-marathi-press.png',
    clientIds: ['sun-marathi'],
  },
  {
    id: 'press-11',
    title: 'Lokmat Office Visit & Media Feature',
    outlet: 'Lokmat',
    caption: 'At the Lokmat office for editorial media interaction.',
    image: '/press/press-11-lokmat-office.png',
  },
  {
    id: 'press-12',
    title: 'Lokmat Sakhi YouTube Feature — "Feminism" Talk',
    outlet: 'Lokmat Sakhi (YouTube)',
    caption: 'Lokmat Sakhi YouTube feature conversation with Founder Ashwini Jalindar Kamble.',
    image: '/press/press-12-lokmat-sakhi-feminism.png',
    videoUrl: 'https://www.youtube.com/watch?v=kb7VmZC4WZw',
  },
];

export const PROCESS_STEPS = [
  { step: '01', name: 'Concept', detail: 'Creative brief, narrative treatment, and format blueprint.' },
  { step: '02', name: 'Script', detail: 'Screenplay, dialogue, storyboard, and production breakdown.' },
  { step: '03', name: 'Casting', detail: 'Talent alignment, crew assembly, and rehearsal prep.' },
  { step: '04', name: 'Shoot', detail: 'Principal photography, stage capture, and set operations.' },
  { step: '05', name: 'Edit', detail: 'Picture edit, colour, sound design, BGM, and VFX.' },
  { step: '06', name: 'Distribution', detail: 'Mastering, licensing, and multi-platform release.' },
];

export const ECOSYSTEM_DISCIPLINES: { title: string; tenant: TenantId; summary: string }[] = [
  {
    title: 'Film & TV',
    tenant: 'zen',
    summary: 'Feature films, shorts, documentaries, and broadcast television.',
  },
  {
    title: 'OTT & Digital',
    tenant: 'zen',
    summary: 'Non-fiction OTT formats, web series, and digital channels.',
  },
  {
    title: 'Music',
    tenant: 'zen',
    summary: 'Original recording, mixing, BGM, and music videos.',
  },
  {
    title: 'Live Events',
    tenant: 'event',
    summary: 'Musical concerts, festivals, and curated stage experiences.',
  },
  {
    title: 'Theatre',
    tenant: 'zen',
    summary: 'Repertory stage production headship and technical execution.',
  },
  {
    title: 'Advertising & Digital Content',
    tenant: 'ad',
    summary:
      'Public Service Announcements, cartoon BGM & edit, and digital storytelling campaigns.',
  },
  {
    title: 'Promotion',
    tenant: 'promotion',
    summary: 'Brand, broadcast, theatre, restaurant, retail, and cultural festival promotion.',
  },
  {
    title: 'Production Services',
    tenant: 'services',
    summary: 'End-to-end production verticals, operations, and post workflows.',
  },
  {
    title: 'Distribution & Licensing',
    tenant: 'zen',
    summary: 'Global partner networks maximizing reach and content value.',
  },
];

export const HUB_METRICS = [
  {
    label: 'Core Production Verticals',
    value: '06',
    note: 'Film · TV · Digital · Music · Event · Animation',
  },
  {
    label: 'Group Divisions',
    value: '05',
    note: 'Zen · Event · Ad · Promotion · Services',
  },
  {
    label: 'Client & Festival Partners',
    value: '09',
    note: 'Broadcast, OTT, Theatre, Retail & Cultural Brands',
  },
  {
    label: 'Headquarters',
    value: 'Mumbai',
    note: 'Mahim West, Mumbai – 400016',
  },
];

export const HUB_COPY = {
  en: {
    showreelKicker: 'Ashwika Group Official Showreel',
    heroKicker: 'Ashwika Interlink (OPC) Pvt. Ltd.',
    heroHeadline: 'Creating Stories. Powering Experiences.',
    heroLead:
      'An integrated Indian media, entertainment, and experiential production group uniting broadcast storytelling, live cultural festivals, digital & advertising content, brand promotion, and turnkey production services.',
    heroCtaPrimary: 'Explore Zen Entertainment',
    heroCtaSecondary: 'Our Businesses',
    businessesTitle: 'Our Businesses',
    businessesSubtitle: 'Five focused creative divisions built on one operational backbone.',
    ecosystemTitle: 'Creative Ecosystem',
    ecosystemSubtitle: 'Nine disciplines spanning screen, stage, sound, and strategic delivery.',
    workTitle: 'Featured Work',
    paaneriTitle: 'Paaneri — Sarees & Bridal Wear',
    paaneriSubtitle:
      'Featured retail & heritage bridal promotion partner showcased under Ashwika Group & Ashwika Promotion.',
    clientsTitle: 'Clients & Partners',
    leadershipTitle: 'Group Leadership',
    pressTitle: 'News & Media',
    careersTitle: 'Careers & Collaborations',
    careersBody:
      'We welcome writers, directors, line producers, sound & edit artists, and operations coordinators who value craft and inclusive teamwork.',
    newsletterTitle: 'Stay Updated with Ashwika Group',
  },
  mr: {
    showreelKicker: 'अश्विका समूह अधिकृत शोरील',
    heroKicker: 'अश्विका इंटरलिंक (OPC) प्रा. लि.',
    heroHeadline: 'कथा घडवणारे. अनुभव सशक्त करणारे.',
    heroLead:
      'चित्रपट, टेलिव्हिजन, ओटीटी, नाट्य, लाईव्ह महोत्सव, डिजिटल व जाहिरात निर्मिती, ब्रँड प्रमोशन आणि प्रॉडक्शन सेवा एकत्र आणणारा एकसंध भारतीय मीडिया आणि मनोरंजन समूह.',
    heroCtaPrimary: 'झेन एंटरटेनमेंट पहा',
    heroCtaSecondary: 'आमचे उद्योग',
    businessesTitle: 'आमचे उद्योग',
    businessesSubtitle: 'एकाच मजबूत कार्यप्रणालीवर आधारित पाच विशेष क्रिएटिव्ह विभाग.',
    ecosystemTitle: 'क्रिएटिव्ह इकोसिस्टम',
    ecosystemSubtitle: 'पडदा, रंगमंच, संगीत आणि वितरणातील नऊ प्रमुख कार्यक्षेत्रे.',
    workTitle: 'निवडक कामे',
    paaneriTitle: 'पनेरी — साड्या आणि ब्रायडल वेअर',
    paaneriSubtitle:
      'अश्विका समूह आणि अश्विका प्रमोशन अंतर्गत प्रस्तुत केलेला विशेष ब्रँड प्रमोशन प्रकल्प.',
    clientsTitle: 'भागीदार आणि ग्राहक',
    leadershipTitle: 'नेतृत्व आणि टीम',
    pressTitle: 'बातम्या आणि मीडिया',
    careersTitle: 'करिअर आणि सहकार्य',
    careersBody:
      'लेखक, दिग्दर्शक, लाईन प्रोड्युसर्स, साउंड व एडिट कलाकार आणि ऑपरेशन्स समन्वयकांचे आम्ही स्वागत करतो.',
    newsletterTitle: 'अश्विका समूहाच्या घडामोडी जाणून घ्या',
  },
} as const;

export const ZEN_HERO_SLIDES = [
  {
    id: 'welcome',
    kicker: 'Ashwika Interlink (OPC) Pvt. Ltd.',
    headline: 'Welcome to the World of Entertainment',
    sub: 'Films, television, OTT non-fiction, music, animation, and live stage productions engineered in Mumbai for global audiences.',
    ctaLabel: 'Explore Shows & Films',
    ctaHref: '#shows-films',
    accent: '#E8B04A',
    image: '/tv-ott/planet-marathi-standup-comedy-show.png',
  },
  {
    id: 'creating',
    kicker: 'Film · Television · Animation',
    headline: 'Art of Creating',
    sub: 'From original script development and casting to principal photography, music, and post-production.',
    ctaLabel: 'Our Services',
    ctaHref: '#services',
    accent: '#E0357F',
    image: '/backdrops/reel-1.png',
  },
  {
    id: 'performing',
    kicker: 'Theatre · Concerts · Cultural Festivals',
    headline: 'Art of Performing',
    sub: 'Live musical concerts, performing arts festivals, and theatrical stage direction delivered end-to-end.',
    ctaLabel: 'Live & Stage Work',
    ctaHref: '#shows-films',
    accent: '#7B5CFF',
    image: '/festival-csmpaf/csmpaf-crowd.png',
  },
  {
    id: 'sharing',
    kicker: 'Broadcast · OTT · Global Licensing',
    headline: 'Art of Sharing',
    sub: 'Established distribution partnerships maximizing audience reach and content licensing value.',
    ctaLabel: 'Distribution & Licensing',
    ctaHref: '#distribution',
    accent: '#E8B04A',
    image: '/tv-ott/sun-marathi-set-of-show.png',
  },
  {
    id: 'reach-out',
    kicker: 'Mumbai Production Studio',
    headline: 'Reach Out to Us',
    sub: 'Have a story, series, concert, or brand campaign in mind? Collaborate with our production team.',
    ctaLabel: 'Connect With Us',
    ctaHref: '#connect',
    accent: '#E0357F',
    image: '/backdrops/studio-lens.png',
  },
];

export const SHOW_CATEGORIES = [
  'All',
  'TV & OTT',
  'Managed Live Shows',
  'Live Concerts',
  'CSMPAF Festival',
  'YouTube',
  'PSA & Animation',
];
