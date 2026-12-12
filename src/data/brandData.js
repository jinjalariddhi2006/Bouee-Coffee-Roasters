// Authentic brand, location, roastery origin, and experiential storytelling data
// Sourced strictly from Bouée Coffee Roasters & Café's verified Instagram (@boueecoffeeroasters)
// and official storefront (boueecoffeeroasters.com).

export const brandInfo = {
  name: 'Bouée Coffee Roasters & Café',
  shortName: 'Bouée',
  pronunciation: 'Boh-AY · French for buoy',
  tagline: 'A Little More Than Just Coffee.',
  subTagline: 'Rooted in origin. Defined by the journey.',
  city: 'Surat, Gujarat, India',
  neighborhood: 'Piplod, Surat',
  address:
    'Ground Floor, Rawalvasya Estate, Maharana Pratap Road (Vesu Main Road), near Lalbhai Contractor Stadium & Rajoo India, Piplod, Surat, Gujarat 395007',
  shortAddress: 'Rawalvasya Estate, Maharana Pratap Rd, Piplod, Surat 395007',
  coordinates: {
    lat: 21.1538,
    lng: 72.7712,
  },
  googleMapsUrl:
    'https://www.google.com/maps/place/Bouee+Coffee+Roasters/data=!4m2!3m1!1s0x3be04d30b47eb435:0xf6d6c2923cc3e446',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Bouee+Coffee+Roasters+Rawalvasya+Estate+Piplod+Surat+395007&t=&z=16&ie=UTF8&iwloc=&output=embed',
  instagramHandle: '@boueecoffeeroasters',
  instagramUrl: 'https://www.instagram.com/boueecoffeeroasters/',
  websiteUrl: 'https://boueecoffeeroasters.com/',
  websiteLabel: 'boueecoffeeroasters.com',
  hours: {
    breakfastLabel: 'Rise & Tide Breakfast',
    breakfastHours: 'Daily · 8:00 AM – 11:00 AM',
    breakfastNote: 'Verified on @boueecoffeeroasters',
    cafeHours: '8:00 AM – 12:30 AM (Daily)',
    cafeHoursNote:
      'Breakfast begins at 8:00 AM daily; late-evening hours per local Surat listing — check @boueecoffeeroasters for holiday updates.',
  },
  contactNote:
    'Direct café reservations, retail bean inquiries, and B2B coffee sourcing are handled through boueecoffeeroasters.com and @boueecoffeeroasters.',
  openingDate: 'October 2, 2025',
  roaster: 'Probat Drum Roaster (In-House, Piplod)',
  espressoBar: 'La Marzocco Espresso Station & 9-Hour Dutch Coffee Tower',
};

export const philosophyPillars = [
  {
    number: '01',
    title: 'Rooted in Origin',
    eyebrow: '1,200+ Metres Above Sea Level',
    description:
      'Good coffee never begins in a machine. It begins on steep shaded slopes across Chikmagalur, Tamil Nadu, Ethiopia, and Uganda—where farmers handpick only the ripest cherries between January and February.',
    image: '/assets/ambience/chikmagalur-farmer.jpg',
    caption: 'Chikmagalur harvest guardians, 1,200 m.a.s.l.',
  },
  {
    number: '02',
    title: 'Small-Batch Roasted in Surat',
    eyebrow: 'In-House Probat Roastery',
    description:
      'Roasted coffee peaks within roughly thirty days before aromatics fade. By roasting small batches in-house on our Probat drum roaster, what lands in your cup was likely roasted right here this week.',
    image: '/assets/coffee/probat-roaster-hero.jpg',
    caption: 'Probat Roaster at Rawalvasya Estate, Piplod',
  },
  {
    number: '03',
    title: 'Slow Time, Honest Craft',
    eyebrow: '9-Hour Dutch & 20-Hour Cold Brew',
    description:
      'No shortcuts. Our Dutch Coffee drips drop by drop over nine hours; our cold brews steep for twenty unhurried hours in chilled water so natural sugars and clarity bloom without heat.',
    image: '/assets/coffee/dutch-coffee-tower.jpg',
    caption: 'Nine-hour slow ice-drip tower',
  },
  {
    number: '04',
    title: 'Four Families, One Lifeline',
    eyebrow: 'Removing the Guessing Game',
    description:
      'Named after the French word for buoy, Bouée was built by four families with one shared purpose: making specialty coffee intentional, welcoming, and deeply human.',
    image: '/assets/ambience/cupping-session-bar.jpg',
    caption: 'Community cupping & dialogue at the bar',
  },
];

export const originPartners = [
  {
    estate: 'Ratnagiri Estate',
    region: 'Chikmagalur, Karnataka · 4,300–4,429 ft+',
    mentor: 'With Mr. Ashok Patre',
    varietals: 'Catuai, Caturra, Catimor, SLN 6',
    processes: 'Mosto Washed · Inoculated Naturals · Thermal Shock · Honey Sundried · Dark Room',
    story:
      'More than a supplier, Ratnagiri Estate has mentored Bouée from day one—collaborating on micro-lots, experimental fermentations, and Surat’s favourite single-origin pours.',
    image: '/assets/ambience/ratnagiri-founders.jpg',
  },
  {
    estate: 'Chamundi Curing Works',
    region: 'Chikmagalur, Karnataka',
    mentor: 'Green Bean Selection & Milling',
    varietals: '100% Specialty Arabica Lots',
    processes: 'Greenhouse Raised-Bed Drying · Hand Sorting · Density Curing',
    story:
      'Before green beans ever enter our Piplod roaster, our founders visit the curing floor to observe moisture curves, screen sizes, and meticulous hand sorting.',
    image: '/assets/ambience/chamundi-green-bean-bags.jpg',
  },
  {
    estate: 'Ammikulavi Estate',
    region: 'Pulneys, Tamil Nadu · 1,700–1,800 MASL',
    mentor: 'Single-Origin Expression',
    varietals: '100% Arabica',
    processes: 'Pichia Yeast Anaerobic Natural',
    story:
      'An expressive southern Indian micro-lot bursting with ripe mango, exotic berries, and black dates—crafted for curious filter drinkers.',
    image: '/assets/coffee/ammikulavi-pichia-bags.jpg',
  },
  {
    estate: 'Sidama & Jinja Origins',
    region: 'Ethiopia (2,400 MASL) & Uganda (1,800 MASL)',
    mentor: 'International Micro-Lots',
    varietals: '74110 & 74158 Varietals · Carbonic Maceration',
    processes: 'Extended Fermentation & Natural Drying',
    story:
      'From Ethiopia’s birthplace of coffee cherries to Surat’s first Ugandan single-origin release, our Origins bar brings high-elevation terroir straight to Piplod.',
    image: '/assets/ambience/misty-coffee-hills.jpg',
  },
];

export const storyChapters = [
  {
    id: 'name',
    eyebrow: '01 · THE NAME',
    title: 'Why “Bouée”?',
    quote: '“Coffee isn’t just a drink. It’s the lifeline you reach for when the day overwhelms you.”',
    body: [
      'Pronounced “Boh-AY,” bouée is the French word for buoy—a steady anchor and lifeline at sea. Before our doors opened in Piplod in October 2025, our founders set out on a simple voyage: to bring honest, unhurried specialty coffee to Surat’s shore.',
      'Behind Bouée stand four families united by one shared mission: removing the guessing game from specialty coffee and turning every table into a place that feels grounding.',
    ],
    image: '/assets/ambience/booth-conversations.jpg',
    imageAlt: 'Guests talking over coffee at a Bouée booth',
  },
  {
    id: 'origin',
    eyebrow: '02 · THE FARMS',
    title: 'From 1,200+ Metres Above Sea Level',
    quote: '“Good coffee doesn’t start in cafés. It starts on farms, with families, with tradition.”',
    body: [
      'Long before a bean touches steel, it grows inside a cherry at high elevation where cool mountain mist slows ripening and concentrates complex fruit sugars. Every harvest season between January and February, farmers walk steep slopes in Chikmagalur to handpick only crimson-ripe cherries.',
      'Working alongside mentors like Mr. Ashok Patre of Ratnagiri Estate and visiting curing mills such as Chamundi Curing Works keeps every cup transparent—honouring the hands that pluck, wash, turn on raised beds, and hand-sort every lot.',
    ],
    image: '/assets/ambience/cherry-sorting-farmers.jpg',
    imageAlt: 'Coffee estate farmers hand-sorting ripe coffee cherries',
  },
  {
    id: 'roastery',
    eyebrow: '03 · THE EXPERIENTIAL ROASTERY',
    title: 'Small-Batch Roasted on Our Probat',
    quote: '“Ex·pe·ri·en·tial Ro·as·ter·y: where you can see it roasted, smell it fresh, and taste it right away.”',
    body: [
      'Most cafés receive bags roasted weeks or months earlier, long after peak aromatics have faded. Inside our Piplod roastery, every green lot is profiled and roasted in-house in small batches on our Probat drum roaster.',
      'Whether it is our chocolatey Ratnagiri House Blend, floral Dark Room Naturals, whiskey-barrel Gold Label Reserve, or bright Mosto Washed pour-overs, you experience coffee within days of the crack.',
    ],
    image: '/assets/coffee/fresh-roasted-beans-drop.jpg',
    imageAlt: 'Freshly roasted coffee beans cascading from the roaster',
  },
  {
    id: 'hospitality',
    eyebrow: '04 · KITCHEN & COMMUNITY',
    title: 'A Little More Than Just Coffee',
    quote: '“From opening blinds at 8 AM to late-evening tables—every detail is made for lingering.”',
    body: [
      'Morning begins with our Rise & Tide breakfast service from 8:00 AM to 11:00 AM: laminated croissants, berry smoothie bowls, burrata sourdough, and freshly pressed juices. By afternoon and evening, our open kitchen fires up Truffle Pizza, slow-cooked Caramelised Onion Pasta, Pillow Tacos, and Bombay-style Soya Kheema Pav.',
      'And around the espresso bar, public cupping sessions, matcha mornings, and unhurried conversations turn strangers into regulars.',
    ],
    image: '/assets/ambience/table-service-sunlight.jpg',
    imageAlt: 'Freshly plated food being carried across the sunlit Bouée dining room',
  },
];

export const communityMoments = [
  {
    id: 'cm-1',
    quote: '“Tried 3 times, same taste, same vibe, absolutely delicious.”',
    author: '@dipenp_14',
    context: 'On the Southwest Bowl',
    sourceUrl: 'https://www.instagram.com/p/DeliRq2BBV0/',
  },
  {
    id: 'cm-2',
    quote: '“I can vouch for this brew! Nine hours, hundreds of drips, one perfect cup.”',
    author: '@srirajvora',
    context: 'On the Dutch Coffee Tower',
    sourceUrl: 'https://www.instagram.com/p/DPyinzfDjcY/',
  },
  {
    id: 'cm-3',
    quote: '“One of my favourite dishes from @boueecoffeeroasters — simple, soulful Bombay-style Soya Kheema Pav.”',
    author: '@ketal.modi.5',
    context: 'On Soya Kheema Pav',
    sourceUrl: 'https://www.instagram.com/p/De1IMTWgwe8/',
  },
  {
    id: 'cm-4',
    quote: '“Heard so much about the Surat coffee community! Can’t wait to make a trip soon.”',
    author: '@agastyacoffee',
    context: 'On Dark Room by Ratnagiri Estate',
    sourceUrl: 'https://www.instagram.com/p/DVBTOOBDC9L/',
  },
];
