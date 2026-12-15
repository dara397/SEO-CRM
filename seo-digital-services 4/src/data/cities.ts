/**
 * City pages for South and Central Orange County.
 *
 * Each page is short on purpose, but the intro, local paragraph and FAQs are
 * written for that city alone. Google treats a set of city pages that only swap
 * the city name as doorway pages, so keep each one specific when editing.
 *
 * Nothing here claims a client, review, result or address in the city.
 */

export const CITY_SLUGS = [
  'laguna-niguel',
  'dana-point',
  'laguna-beach',
  'san-juan-capistrano',
  'mission-viejo',
  'laguna-hills',
  'aliso-viejo',
  'san-clemente',
  'ladera-ranch',
  'rancho-mission-viejo',
  'rancho-santa-margarita',
  'lake-forest',
  'irvine',
  'newport-beach',
  'costa-mesa',
  'tustin',
] as const;

export type CitySlug = (typeof CITY_SLUGS)[number];

export interface CityPageData {
  slug: CitySlug;
  city: string;
  /** Under ~60 characters. */
  title: string;
  /** Under ~160 characters. */
  description: string;
  h1: string;
  intro: string;
  /** One or two sentences that only make sense for this city. */
  local: string;
  faqs: { q: string; a: string }[];
  nearby: CitySlug[];
}

export const cityPath = (slug: CitySlug) => `/${slug}-seo`;

export const CITY_PAGES: Record<CitySlug, CityPageData> = {
  'laguna-niguel': {
    slug: 'laguna-niguel',
    city: 'Laguna Niguel',
    title: 'Laguna Niguel SEO Company & Web Design | PGBlueprint',
    description:
      'PGBlueprint is a local SEO company based in Laguna Niguel, CA 92677. Google Business Profile, Google Maps rankings and websites for local businesses.',
    h1: 'SEO Company in Laguna Niguel, CA',
    intro:
      'Laguna Niguel is home base. We help businesses here rank on Google and Google Maps for the searches their customers make, and we build websites made to bring in calls.',
    local:
      'Most searches here are "near me" searches from people on the Crown Valley Parkway and Alicia Parkway corridors, so a Google Business Profile set up for the right service area matters more than a big website.',
    faqs: [
      {
        q: 'Where is PGBlueprint based?',
        a: 'We are based in Laguna Niguel, CA 92677, and work with businesses across South and Central Orange County.',
      },
      {
        q: 'How much do SEO services cost?',
        a: 'Starter is $997/month with a $1,000 setup fee, and Growth is $1,497/month with a $1,500 setup fee. Both have a 6-month minimum. Full details are on the pricing page.',
      },
    ],
    nearby: ['dana-point', 'aliso-viejo', 'mission-viejo'],
  },
  'dana-point': {
    slug: 'dana-point',
    city: 'Dana Point',
    title: 'Dana Point SEO Services & Web Design | PGBlueprint',
    description:
      'SEO services in Dana Point, CA for harbor, restaurant and home service businesses: local SEO, Google Business Profile and fast websites. (949) 878-1316.',
    h1: 'SEO Services in Dana Point, CA',
    intro:
      'We help Dana Point businesses show up on Google and Google Maps, for locals and for the visitors searching on their phones.',
    local:
      'Around Dana Point Harbor and Doheny State Beach, many searches come from people who are already nearby and ready to book, eat or call. Your listing, photos and hours need to be right the moment they look.',
    faqs: [
      {
        q: 'Can you help a Dana Point business rank for visitors as well as locals?',
        a: 'Yes. We set up your Google Business Profile, categories and website pages for the searches both groups make, such as "near me" searches and searches that name the harbor or the city.',
      },
      {
        q: 'Do I need a new website to rank in Dana Point?',
        a: 'Not always. We start with a free audit of your current site and Google Business Profile, and only suggest a rebuild if the site is slow, hard to use on a phone or missing key pages.',
      },
    ],
    nearby: ['laguna-niguel', 'san-juan-capistrano', 'san-clemente'],
  },
  'laguna-beach': {
    slug: 'laguna-beach',
    city: 'Laguna Beach',
    title: 'Laguna Beach SEO & Website Design | PGBlueprint',
    description:
      'Local SEO and website design in Laguna Beach, CA for galleries, restaurants, boutiques and home services. Rank on Google Maps. Call (949) 878-1316.',
    h1: 'Local SEO and Web Design in Laguna Beach',
    intro:
      'Laguna Beach businesses compete for attention from residents and a steady flow of visitors. We help you get found first on Google, Google Maps and AI search.',
    local:
      'Galleries, restaurants and shops along Pacific Coast Highway and in the village get searched by name, by category and by "near me". Hillside homes also keep local contractors and home service businesses busy, and those searches are won on Google Maps.',
    faqs: [
      {
        q: 'Do you work with small shops and galleries in Laguna Beach?',
        a: 'Yes. Most of the work for a small storefront is a well-run Google Business Profile, good photos, steady reviews and a fast site, which is what our Starter plan covers.',
      },
      {
        q: 'How long does local SEO take to work?',
        a: 'Most businesses see measurable movement on Google Maps within 60 to 90 days. Busier categories can take longer, and we tell you what to expect after the free audit.',
      },
    ],
    nearby: ['laguna-niguel', 'aliso-viejo', 'newport-beach'],
  },
  'san-juan-capistrano': {
    slug: 'san-juan-capistrano',
    city: 'San Juan Capistrano',
    title: 'San Juan Capistrano SEO Company | PGBlueprint',
    description:
      'SEO company for San Juan Capistrano businesses: local SEO, Google Business Profile optimization and websites built to rank. Based next door in Laguna Niguel.',
    h1: 'SEO Company in San Juan Capistrano, CA',
    intro:
      'We help San Juan Capistrano businesses rank in Google search and the Google Maps 3-pack, and we build the websites that turn those searches into calls.',
    local:
      'Downtown near the Mission and the Los Rios district draws visitors who search for places to eat and shop, while ranch properties and newer neighborhoods to the east bring steady searches for home and property services.',
    faqs: [
      {
        q: 'Are you close to San Juan Capistrano?',
        a: 'Yes. We are based in Laguna Niguel, right next door, and San Juan Capistrano is one of the core cities we serve.',
      },
      {
        q: 'Do you build websites for San Juan Capistrano businesses?',
        a: 'Yes. We build fast, mobile-first websites with service pages, city pages and tap-to-call, set up for local SEO from day one.',
      },
    ],
    nearby: ['dana-point', 'rancho-mission-viejo', 'ladera-ranch'],
  },
  'mission-viejo': {
    slug: 'mission-viejo',
    city: 'Mission Viejo',
    title: 'Mission Viejo SEO Services & Web Design | PGBlueprint',
    description:
      'SEO services in Mission Viejo, CA: Google Maps rankings, Google Business Profile management and websites for home service, medical and local businesses.',
    h1: 'SEO Services in Mission Viejo, CA',
    intro:
      'We help Mission Viejo businesses get found on Google, Google Maps and AI search, and turn that attention into booked jobs and appointments.',
    local:
      'Mission Viejo is mostly established neighborhoods around Lake Mission Viejo, so plumbers, roofers, landscapers, dentists and other local services compete hard for the same map results.',
    faqs: [
      {
        q: 'Which Mission Viejo businesses benefit most from local SEO?',
        a: 'Home services, medical and dental offices, and any business where customers search "near me" and call. Those searches are decided on Google Maps.',
      },
      {
        q: 'Do you report on calls, not just rankings?',
        a: 'Yes. We set up call and form tracking so you can see which searches turned into customers.',
      },
    ],
    nearby: ['laguna-hills', 'lake-forest', 'rancho-santa-margarita'],
  },
  'laguna-hills': {
    slug: 'laguna-hills',
    city: 'Laguna Hills',
    title: 'Laguna Hills SEO Company & Local SEO | PGBlueprint',
    description:
      'Laguna Hills SEO company for medical, dental and local service businesses: Google Business Profile, local SEO and websites. Call (949) 878-1316.',
    h1: 'Local SEO Company in Laguna Hills, CA',
    intro:
      'We help Laguna Hills businesses rank on Google and Google Maps for the services they offer and the neighborhoods they serve.',
    local:
      'With MemorialCare Saddleback Medical Center in town, Laguna Hills has a dense cluster of medical, dental and wellness offices. Practices that keep their Google Business Profile and reviews current tend to win the map results.',
    faqs: [
      {
        q: 'Do you work with medical and dental practices?',
        a: 'Yes. We handle Google Business Profile management, review replies, practice and service pages, and Google Maps rank tracking for practices.',
      },
      {
        q: 'What does the Starter plan include?',
        a: 'Google Business Profile management and review replies, Google Maps rank scans, city and service pages, and a daily site and ranking check. See the pricing page for the full list.',
      },
    ],
    nearby: ['mission-viejo', 'aliso-viejo', 'laguna-niguel'],
  },
  'aliso-viejo': {
    slug: 'aliso-viejo',
    city: 'Aliso Viejo',
    title: 'Aliso Viejo SEO Services & Web Design | PGBlueprint',
    description:
      'SEO services and website design in Aliso Viejo, CA for offices, clinics and local businesses. Local SEO and Google Business Profile done for you.',
    h1: 'SEO Services in Aliso Viejo, CA',
    intro:
      'We help Aliso Viejo businesses rank in Google search, Google Maps and AI answers, with websites built to load fast on a phone.',
    local:
      'Aliso Viejo has a lot of office parks next to its neighborhoods, so professional services, clinics and offices compete with home service companies for the same local searches.',
    faqs: [
      {
        q: 'Do you work with professional service firms in Aliso Viejo?',
        a: 'Yes. Accountants, insurance agents, law offices and clinics need the same basics: a strong Google Business Profile, clear service pages and reviews.',
      },
      {
        q: 'Can you show how AI search describes my business?',
        a: 'Yes. We check how ChatGPT, Gemini and Google AI Overviews describe your business and fix the sources they rely on.',
      },
    ],
    nearby: ['laguna-niguel', 'laguna-hills', 'laguna-beach'],
  },
  'san-clemente': {
    slug: 'san-clemente',
    city: 'San Clemente',
    title: 'San Clemente SEO Company & Web Design | PGBlueprint',
    description:
      'SEO company for San Clemente, CA businesses: local SEO, Google Maps rankings, Google Business Profile and fast websites. Serving South Orange County.',
    h1: 'SEO Company in San Clemente, CA',
    intro:
      'We help San Clemente businesses show up on Google and Google Maps when nearby customers search, and we build sites that make calling easy.',
    local:
      'From the shops and restaurants near the pier to surf brands and the contractors who serve hillside neighborhoods, San Clemente businesses mostly win customers through local searches on a phone.',
    faqs: [
      {
        q: 'Do you serve San Clemente?',
        a: 'Yes. San Clemente is part of our core South Orange County service area.',
      },
      {
        q: 'Do I need an office in San Clemente to rank there?',
        a: 'Service-area businesses can rank without a storefront by setting the right service area on their Google Business Profile. We set this up correctly during onboarding.',
      },
    ],
    nearby: ['dana-point', 'san-juan-capistrano', 'rancho-mission-viejo'],
  },
  'ladera-ranch': {
    slug: 'ladera-ranch',
    city: 'Ladera Ranch',
    title: 'Ladera Ranch SEO & Local Marketing | PGBlueprint',
    description:
      'Local SEO for businesses serving Ladera Ranch, CA: Google Maps rankings, Google Business Profile and websites for home services and family businesses.',
    h1: 'Local SEO for Ladera Ranch Businesses',
    intro:
      'We help businesses that serve Ladera Ranch get found on Google Maps and in local search, and we build websites that convert those searches into calls.',
    local:
      'Ladera Ranch is a planned community of mostly family homes, so searches lean toward home services, tutoring, fitness, pet care and kids activities. Many providers serve it from nearby cities, which makes the service-area setup important.',
    faqs: [
      {
        q: 'Can I rank in Ladera Ranch if my business is based in another city?',
        a: 'Often, yes. Service-area businesses can list Ladera Ranch as a service area and support it with a city page and reviews from local customers.',
      },
      {
        q: 'What is included in setup?',
        a: 'Setup covers the audit, Google Business Profile setup and fixes, tracking, and the first city and service pages. It is $1,000 on Starter and $1,500 on Growth.',
      },
    ],
    nearby: ['rancho-mission-viejo', 'mission-viejo', 'san-juan-capistrano'],
  },
  'rancho-mission-viejo': {
    slug: 'rancho-mission-viejo',
    city: 'Rancho Mission Viejo',
    title: 'Rancho Mission Viejo SEO & Web Design | PGBlueprint',
    description:
      'Local SEO and web design for businesses serving Rancho Mission Viejo, CA. Get found on Google Maps by new homeowners. Call (949) 878-1316.',
    h1: 'Local SEO and Web Design for Rancho Mission Viejo',
    intro:
      'We help businesses that serve Rancho Mission Viejo rank on Google and Google Maps as the community grows.',
    local:
      'Rancho Mission Viejo is one of the newest communities in South Orange County. New homeowners search for landscapers, solar, security, cleaning and other home services, and they often choose from the first few Google Maps results.',
    faqs: [
      {
        q: 'Is it worth targeting a newer community like Rancho Mission Viejo?',
        a: 'For home service businesses, yes. New neighborhoods bring steady first-time searches, and fewer competitors have pages built for them yet.',
      },
      {
        q: 'How do you track results?',
        a: 'We track Google Maps rankings across the areas you serve and set up call and form tracking so you can see where leads came from.',
      },
    ],
    nearby: ['ladera-ranch', 'san-juan-capistrano', 'san-clemente'],
  },
  'rancho-santa-margarita': {
    slug: 'rancho-santa-margarita',
    city: 'Rancho Santa Margarita',
    title: 'Rancho Santa Margarita SEO Services | PGBlueprint',
    description:
      'SEO services in Rancho Santa Margarita, CA: local SEO, Google Business Profile and websites for home service and local businesses in the foothills.',
    h1: 'SEO Services in Rancho Santa Margarita',
    intro:
      'We help Rancho Santa Margarita businesses rank on Google Maps and in local search, with websites that make it easy to call or book.',
    local:
      'Rancho Santa Margarita sits in the foothills at the edge of the Santa Ana Mountains, and customers there often search for providers who will make the drive. Clear service areas and city pages help you show up for them.',
    faqs: [
      {
        q: 'Do you serve the foothill communities?',
        a: 'Yes. We work with businesses in Rancho Santa Margarita and nearby areas such as Coto de Caza, Trabuco Canyon and Dove Canyon.',
      },
      {
        q: 'Is there a long-term contract?',
        a: 'Both plans have a 6-month minimum, because local SEO takes a few months to build. After that it is month to month.',
      },
    ],
    nearby: ['mission-viejo', 'lake-forest', 'ladera-ranch'],
  },
  'lake-forest': {
    slug: 'lake-forest',
    city: 'Lake Forest',
    title: 'Lake Forest SEO Company & Web Design | PGBlueprint',
    description:
      'Lake Forest, CA SEO company for contractors, trades and local businesses: Google Maps rankings, Google Business Profile and websites that bring calls.',
    h1: 'SEO Company in Lake Forest, CA',
    intro:
      'We help Lake Forest businesses rank on Google and Google Maps, and we build fast websites that turn searches into calls and quote requests.',
    local:
      'Lake Forest and Foothill Ranch have many business parks, so contractors, auto shops, trades and suppliers are based here and serve customers across Orange County. Ranking beyond your own zip code is often the goal.',
    faqs: [
      {
        q: 'Can you help me rank in cities outside Lake Forest?',
        a: 'Yes. We use service-area settings, city pages and Google Maps rank tracking to grow your visibility in the other cities you serve.',
      },
      {
        q: 'Do you work with contractors and trades?',
        a: 'Yes. Most of our work is with local service businesses that get jobs by phone, such as contractors, towing and auto services.',
      },
    ],
    nearby: ['mission-viejo', 'irvine', 'rancho-santa-margarita'],
  },
  irvine: {
    slug: 'irvine',
    city: 'Irvine',
    title: 'Irvine SEO Company & Web Design | PGBlueprint',
    description:
      'Irvine SEO company: local SEO, Google Business Profile, technical SEO and websites for businesses competing in one of Orange County\'s busiest markets.',
    h1: 'SEO Company in Irvine, CA',
    intro:
      'Irvine is one of the most competitive search markets in Orange County. We help local businesses here rank on Google, Google Maps and AI search, and back it with a fast website.',
    local:
      'Between the Irvine Spectrum area, UC Irvine and large business districts, more businesses compete for the same searches here than in most of South County. Technical SEO, reviews and strong service pages make the difference.',
    faqs: [
      {
        q: 'Is SEO harder in Irvine?',
        a: 'Usually, yes. More businesses compete for the same searches, so results can take longer than in smaller cities. We set expectations after the free audit.',
      },
      {
        q: 'Which plan fits a competitive market like Irvine?',
        a: 'Growth is usually the better fit, since it adds citations, a review generation funnel, monthly content and backlinks on top of Starter.',
      },
    ],
    nearby: ['tustin', 'lake-forest', 'newport-beach'],
  },
  'newport-beach': {
    slug: 'newport-beach',
    city: 'Newport Beach',
    title: 'Newport Beach SEO Services & Web Design | PGBlueprint',
    description:
      'SEO services in Newport Beach, CA for med spas, real estate, boutiques and service businesses: local SEO, Google Business Profile and websites.',
    h1: 'SEO Services in Newport Beach, CA',
    intro:
      'We help Newport Beach businesses get found on Google, Google Maps and AI search by the customers who are ready to book.',
    local:
      'From Fashion Island to the shops around the harbor, Newport Beach businesses such as med spas, salons, real estate teams and boutiques compete on reputation. Reviews, photos and a polished website matter as much as rankings.',
    faqs: [
      {
        q: 'Do you help with reviews?',
        a: 'Yes. Every plan includes review replies, and Growth adds a review generation funnel to bring in steady new reviews.',
      },
      {
        q: 'Can you redesign my website as part of SEO?',
        a: 'Yes. We build fast, mobile-first websites with the pages and schema local SEO needs. Ask about it in your free audit.',
      },
    ],
    nearby: ['costa-mesa', 'irvine', 'laguna-beach'],
  },
  'costa-mesa': {
    slug: 'costa-mesa',
    city: 'Costa Mesa',
    title: 'Costa Mesa SEO Company & Web Design | PGBlueprint',
    description:
      'Costa Mesa SEO company for restaurants, retail, auto and service businesses: Google Maps rankings, local SEO and websites that bring in customers.',
    h1: 'SEO Company in Costa Mesa, CA',
    intro:
      'We help Costa Mesa businesses rank on Google and Google Maps and turn more of those searches into calls, visits and orders.',
    local:
      'With South Coast Plaza and busy retail corridors, Costa Mesa has a lot of restaurants, shops and auto businesses competing for "near me" searches. Accurate hours, categories and photos on your Google Business Profile carry a lot of weight.',
    faqs: [
      {
        q: 'Do you work with restaurants and retail?',
        a: 'Yes. For storefronts, the Google Business Profile, photos, reviews and menu or product pages usually make the biggest difference.',
      },
      {
        q: 'How do I get started?',
        a: 'Call (949) 878-1316 or send the form for a free search visibility audit. We review your Google Business Profile, website and rankings first.',
      },
    ],
    nearby: ['newport-beach', 'tustin', 'irvine'],
  },
  tustin: {
    slug: 'tustin',
    city: 'Tustin',
    title: 'Tustin SEO Services & Web Design | PGBlueprint',
    description:
      'SEO services in Tustin, CA: local SEO, Google Business Profile management and websites for home service, auto and local businesses.',
    h1: 'SEO Services in Tustin, CA',
    intro:
      'We help Tustin businesses show up on Google and Google Maps for the services they offer, and build websites that make the next step easy.',
    local:
      'Tustin mixes the older neighborhoods around Old Town with newer areas like Tustin Legacy, so home service, auto and family businesses here need to rank across very different parts of the city.',
    faqs: [
      {
        q: 'Can you help me rank across all of Tustin?',
        a: 'Yes. We track Google Maps rankings on a grid across the city so you can see where you show up and where you do not, then work on the gaps.',
      },
      {
        q: 'Do you also serve nearby cities?',
        a: 'Yes. We work across South and Central Orange County, including Irvine, Costa Mesa and Lake Forest.',
      },
    ],
    nearby: ['irvine', 'costa-mesa', 'lake-forest'],
  },
};

export const CITY_LIST: CityPageData[] = CITY_SLUGS.map((slug) => CITY_PAGES[slug]);
