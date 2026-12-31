export interface ProjectItem {
  id: string
  title: string
  shortDescription: string
  image: string
  category: 'Forests' | 'Ocean' | 'Wildlife' | 'Community'
  location: string
  volunteers: number
}

export interface DonationCampaign {
  slug: string
  title: string
  shortDescription: string
  image: string
  heroImage?: string
  raised: number
  goal: number
  supporters: number
  challenge: string
  ourWork: string
  highlights: string[]
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string[]
  date: string
  category: 'Articles' | 'News' | 'Resources'
  image: string
  author: string
  readTime: string
  featured?: boolean
}

export interface TeamMember {
  name: string
  role: string
  image: string
  bio: string
}

export interface FaqItem {
  question: string
  answer: string
}

export const projects: ProjectItem[] = [
  {
    id: 'forest-restoration',
    title: 'Forest Restoration and Rehabilitation',
    shortDescription:
      'Rebuilding native canopies and revitalizing degraded woodland habitats alongside local stewards.',
    image: '/images/forest-canopy.png',
    category: 'Forests',
    location: 'Amazon Basin, Brazil',
    volunteers: 412,
  },
  {
    id: 'clean-up-team',
    title: 'The Clean-Up Team',
    shortDescription:
      'Removing single-use plastics and marine debris from vulnerable shorelines every weekend.',
    image: '/images/beach-cleanup-man.png',
    category: 'Ocean',
    location: 'Pacific Coast, CA',
    volunteers: 628,
  },
  {
    id: 'panda-conservation',
    title: 'Panda Conservation: Promoting Protection',
    shortDescription:
      'Safeguarding mountain bamboo corridors and supporting community-led wildlife monitoring.',
    image: '/images/panda-bamboo.png',
    category: 'Wildlife',
    location: 'Sichuan Highlands',
    volunteers: 215,
  },
  {
    id: 'helping-hands-land',
    title: 'Helping Hands for the Land',
    shortDescription:
      'Restoring soil health through regenerative agriculture, composting, and native seed banks.',
    image: '/images/hands-soil.png',
    category: 'Community',
    location: 'Midwest Plains, US',
    volunteers: 340,
  },
  {
    id: 'community-scientists',
    title: 'Volunteers: Community Scientists',
    shortDescription:
      'Empowering everyday explorers to log biodiversity, track pollinators, and map plant health.',
    image: '/images/scientist-greenhouse.png',
    category: 'Forests',
    location: 'Global Network',
    volunteers: 890,
  },
  {
    id: 'dolphin-care',
    title: 'Providing Care for Injured or Stranded Dolphins',
    shortDescription:
      'Operating rapid-response coastal rescue teams and marine rehabilitation sanctuaries.',
    image: '/images/dolphins-pair.png',
    category: 'Ocean',
    location: 'Florida Gulf Coast',
    volunteers: 174,
  },
]

export const initialCampaigns: DonationCampaign[] = [
  {
    slug: 'amazon-forest',
    title: 'Amazon Forest',
    shortDescription:
      'Protect old-growth rainforest corridors and empower indigenous forest guardians on the frontlines.',
    image: '/images/forest-canopy.png',
    heroImage: '/images/forest-canopy.png',
    raised: 86812,
    goal: 100000,
    supporters: 8123,
    challenge:
      'The Amazon rainforest is not only one of the most biodiverse regions on Earth but also plays a crucial role in regulating the global climate. However, it faces numerous challenges including illegal clearing, prolonged drought, and habitat fragmentation that threaten its existence. Protecting the Amazon requires a collective effort from governments, local stewards, and individuals worldwide.',
    ourWork:
      'Protecting the Amazon forest requires collective action, and we partner directly with indigenous communities to monitor tree cover, restore native flora, and build sustainable livelihoods. By funding rapid-response ranger teams, satellite mapping, and community tree nurseries, every contribution helps preserve this irreplaceable ecosystem.',
    highlights: [
      '42,000 hectares under community-led monitoring',
      '180,000 native saplings planted in the past year',
      '100% transparent quarterly field reporting',
    ],
  },
  {
    slug: 'dolphin-rescue',
    title: 'Dolphin Rescue and Rehabilitation',
    shortDescription:
      'Fund marine veterinarians, rescue vessels, and safe rehabilitation lagoons for injured dolphins.',
    image: '/images/dolphin-rescue.png',
    heroImage: '/images/dolphins-pair.png',
    raised: 3112,
    goal: 10000,
    supporters: 1234,
    challenge:
      'Coastal dolphins increasingly face entanglement in ghost fishing gear, vessel strikes, and shifting ocean temperatures that reduce prey availability. Stranded marine mammals require immediate expert stabilization within hours to survive and safely return to their pods.',
    ourWork:
      'Our mobile marine response team stays on call 24/7 with specialized transport slings, diagnostic gear, and licensed veterinarians. Gifts sustain life-saving medicine, acoustic tracking tags, and post-release observation across critical coastal bays.',
    highlights: [
      '24/7 coastal stranding hotline and boat crew',
      '64 dolphins safely treated and released',
      'Free fisherman gear-exchange education workshops',
    ],
  },
  {
    slug: 'habitat-conservation-turtles',
    title: 'Habitat Conservation for Turtles',
    shortDescription:
      'Safeguard nesting beaches, reduce light pollution, and protect sea turtle hatchlings at sea.',
    image: '/images/sea-turtle-beach.png',
    heroImage: '/images/sea-turtle-underwater.png',
    raised: 1490,
    goal: 10000,
    supporters: 2234,
    challenge:
      'Sea turtles rely on quiet, dark sandy beaches to lay their eggs, yet coastal development, erosion, and plastic pollution have dramatically reduced safe nesting sites. Only a small fraction of hatchlings reach adulthood without active protection.',
    ourWork:
      'Volunteers patrol key shorelines nightly during nesting season, shielding nests from predators, relocating eggs threatened by high tides, and installing wildlife-safe amber coastal lighting so hatchlings find the ocean safely.',
    highlights: [
      '1,400+ protected sea turtle nests this season',
      '18 coastal towns adopting turtle-friendly lighting',
      'Community hatchling release education events',
    ],
  },
  {
    slug: 'beach-cleanups',
    title: 'Beach Cleanups',
    shortDescription:
      'Equip community volunteers with reusable collection kits to keep coastlines clean and trash-free.',
    image: '/images/beach-cleanup-team.png',
    heroImage: '/images/beach-cleanup-team.png',
    raised: 4902,
    goal: 10000,
    supporters: 2234,
    challenge:
      'Millions of tons of plastic enter our oceans every year, breaking down into microplastics that threaten seabirds, fish, and coastal food webs. Once debris reaches open water, recovery becomes nearly impossible.',
    ourWork:
      'We organize monthly neighborhood shoreline cleanups, sort and weigh collected waste to inform local policy, and partner with recycling collectives to turn recovered coastal plastics into durable community infrastructure.',
    highlights: [
      '38 tons of shoreline debris removed annually',
      'Over 5,000 youth and family volunteers engaged',
      'Reusable gloves, bags, and sorting tools provided',
    ],
  },
]

export const blogPosts: BlogPost[] = [
  {
    slug: 'why-are-forests-so-important-for-earth',
    title: 'Why are forest so important for Earth?',
    excerpt:
      'From purifying the air we breathe to anchoring rainfall cycles across continents, intact forests remain our planet’s most resilient climate ally.',
    date: '31/06/2023',
    category: 'Articles',
    image: '/images/forest-path.png',
    author: 'Sarah Allen',
    readTime: '5 min read',
    featured: true,
    content: [
      'Forests cover nearly one-third of Earth’s land surface and shelter more than 80% of terrestrial biodiversity. Beyond their quiet beauty, these living networks perform essential planetary services every second of the day.',
      'Through photosynthesis, mature canopies absorb billions of metric tons of carbon dioxide annually and store it in trunks, leaves, and deep fungal root systems. When healthy forests remain intact, they act as natural buffers against rising global temperatures.',
      'Forests also generate atmospheric rivers of moisture that sustain regional rainfall and cool neighboring farmlands. Protecting remaining old-growth trees while restoring degraded corridors is one of the highest-impact actions communities can take together.',
    ],
  },
  {
    slug: 'getting-kids-outside',
    title: 'Getting kids outside: one of the best things a parent can do',
    excerpt:
      'Unstructured time beneath trees and along trails nurtures curiosity, emotional resilience, and a lifelong instinct to care for the living world.',
    date: '26/06/2023',
    category: 'Articles',
    image: '/images/kid-outdoors.png',
    author: 'Maria Gomez',
    readTime: '4 min read',
    content: [
      'Children who explore parks, creeks, and backyard gardens early in life develop sharper observational skills and stronger physical well-being. Nature offers an unmatched sensory classroom with no batteries required.',
      'Simple habits like weekend trail walks, leaf sketching journals, or tending a small windowsill herb box help kids feel connected to seasonal rhythms and local ecosystems.',
      'When young people experience the joy of spotting a ladybug or listening to birdsong firsthand, environmental stewardship stops feeling like an abstract rule and becomes something they genuinely love protecting.',
    ],
  },
  {
    slug: 'understanding-people-key-to-protecting-nature',
    title: 'Why understanding people is key to protecting nature',
    excerpt:
      'Lasting conservation succeeds when science listens to human stories, cultural heritage, and the practical needs of nearby communities.',
    date: '24/06/2023',
    category: 'News',
    image: '/images/yellow-jacket-mountain.png',
    author: 'Diego Jimenez',
    readTime: '6 min read',
    content: [
      'Early conservation strategies often treated people and wilderness as separate worlds. Decades of field experience have proven the exact opposite: ecosystems thrive best when neighboring communities are active partners.',
      'By co-designing stewardship programs with farmers, fishers, and indigenous elders, conservation teams uncover practical knowledge passed down across generations and ensure economic security grows alongside healthy habitats.',
      'Empathy, trust, and shared ownership turn short-term grants into enduring protection that outlasts any single project cycle.',
    ],
  },
  {
    slug: 'protecting-sea-turtles-pacific',
    title: 'Protecting sea turtles across the Pacific',
    excerpt:
      'How coastal volunteer patrols and smarter lighting policies are helping endangered green sea turtles rebound on critical nesting shores.',
    date: '18/06/2023',
    category: 'News',
    image: '/images/sea-turtle-beach.png',
    author: 'Nicole Davis',
    readTime: '5 min read',
    content: [
      'Every summer, female green sea turtles return to the exact stretches of sand where they were born decades earlier. Protecting those narrow ribbons of coastline safeguards entire ocean populations.',
      'Over the past twelve months, partner communities along the Pacific coast installed low-glow amber fixtures and cleared fishing debris from 14 miles of shoreline—doubling successful hatchling dispatches to the sea.',
    ],
  },
  {
    slug: 'conservation-trailblazers',
    title: 'Conservation Trailblazers',
    excerpt:
      'Meet the field botanists, drone mappers, and neighborhood organizers leading practical habitat restoration across seven countries.',
    date: '15/05/2023',
    category: 'Resources',
    image: '/images/sunlight-oak-tree.png',
    author: 'Sarah Allen',
    readTime: '7 min read',
    content: [
      'Restoration starts with careful listening and grounded ecology. In this field resource guide, we share lessons from seven local leaders who turned degraded lots and eroded riverbanks back into flourishing wildlife corridors.',
      'Each case study includes native planting calendars, volunteer onboarding checklists, and community funding templates your neighborhood group can adapt right away.',
    ],
  },
  {
    slug: 'beach-cleanups-mobilizing-communities',
    title: 'Beach Cleanups: Mobilizing Communities to Keep Coastlines Trash-Free',
    excerpt:
      'A practical starter playbook for turning a Saturday morning coastal cleanup into measurable waste data and lasting local action.',
    date: '06/05/2023',
    category: 'Resources',
    image: '/images/beach-cleanup-team.png',
    author: 'Diego Jimenez',
    readTime: '4 min read',
    content: [
      'Organizing your first beach cleanup takes less than a week when you start with clear safety guidelines, reusable sorting buckets, and a friendly rallying point.',
      'Logging the top five items collected helps cities spot recurring litter sources and introduce smarter refill stations and bin placement along busy waterfronts.',
    ],
  },
]

export const teamMembers: TeamMember[] = [
  {
    name: 'Sarah Allen',
    role: 'Founder',
    image: '/images/team-1.png',
    bio: 'Environmental ecologist with 14 years leading reforestation partnerships across the Americas.',
  },
  {
    name: 'Diego Jimenez',
    role: 'Manager',
    image: '/images/team-2.png',
    bio: 'Coordinates field operations, regional ranger networks, and community stewardship grants.',
  },
  {
    name: 'Maria Gomez',
    role: 'Lead Marketing',
    image: '/images/team-3.png',
    bio: 'Connects global supporters with field stories, impact reports, and seasonal volunteer drives.',
  },
  {
    name: 'Nicole Davis',
    role: 'Planning',
    image: '/images/team-4.png',
    bio: 'Leads biodiversity mapping, long-term habitat strategy, and educational outreach programs.',
  },
]

export const faqs: FaqItem[] = [
  {
    question: 'Can I direct my donation to a particular area or project?',
    answer:
      "To designate your donation to a specific area or project, send us a note with your donation by mail or select the campaign page directly online. We'll allocate it accordingly and send you an acknowledgment. Online donations directly support the selected program unless marked for general conservation.",
  },
  {
    question: 'How do I volunteer with The Nature Guardians?',
    answer:
      'Visit our Programs page and click "Join us" on any active initiative. You can also send a message through our Contact page with your location and interests, and our volunteer coordinator will match you with upcoming tree plantings, beach cleanups, or citizen science surveys.',
  },
  {
    question: 'How can I learn more about giving through my workplace and employer matches for donations?',
    answer:
      'Many employers double or triple charitable gifts made by employees. Check with your HR department for your company matching gift form, then submit your receipt from The Nature Guardians to multiply your impact at no extra cost.',
  },
  {
    question: 'Are donations to The Nature Guardians tax-deductible?',
    answer:
      'Yes. We issue an instant digital receipt by email for every online contribution, containing our organization details and gift summary for your annual tax records.',
  },
  {
    question: 'How do I unsubscribe from Nature News?',
    answer:
      'You can unsubscribe at any time by clicking the "Unsubscribe" link located at the bottom of any newsletter email, or by reaching out to thenatureguardians@gmail.com and we will update your preferences right away.',
  },
]

export const aboutPillars = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    description:
      'Dedicated to Global Conservation: Advancing Lasting Impact in 70+ Countries',
  },
  {
    id: 'how-to-help',
    title: 'How to help',
    description:
      'Take Action: Volunteer, Reduce, Donate for a Greener Planet',
  },
  {
    id: 'what-we-do',
    title: 'What we do',
    description:
      'Driving Impact: Innovating, Empowering, and Influencing for Climate and Biodiversity',
  },
  {
    id: 'where-we-work',
    title: 'Where we work',
    description:
      'Varied Environments, Varied Approaches: Diverse Strategies for Rainforests, Coral Reefs, and Urban Centers',
  },
]

export const focusThemes = [
  {
    id: 'forests',
    label: 'Forests',
    image: '/images/cat-forests.png',
    caption: 'Protecting old-growth rainforests and restoring native woodland canopies.',
    videoPoster: '/images/forest-canopy.png',
  },
  {
    id: 'ocean',
    label: 'Ocean',
    image: '/images/cat-ocean.png',
    caption: 'Safeguarding coral reefs, coastlines, and marine wildlife across major basins.',
    videoPoster: '/images/sea-turtle-underwater.png',
  },
  {
    id: 'animal',
    label: 'Animal',
    image: '/images/cat-animal.png',
    caption: 'Defending threatened habitats so birds, mammals, and pollinators thrive.',
    videoPoster: '/images/panda-bamboo.png',
  },
]

export const howItWorksSteps = [
  {
    step: '01',
    title: 'Choose a Living Cause',
    description: 'Explore forests, marine sanctuaries, or endangered species campaigns aligned with what matters most to you.',
    cta: 'Browse programs',
    to: '/programs',
  },
  {
    step: '02',
    title: 'Contribute or Volunteer',
    description: 'Fund urgent field rangers, equip coastal cleanup teams, or join a weekend restoration drive in person.',
    cta: 'Start giving',
    to: '/donate',
  },
  {
    step: '03',
    title: 'Watch Habitats Thrive',
    description: 'Receive transparent quarterly updates, satellite tree-cover snapshots, and real stories from local partners.',
    cta: 'Read updates',
    to: '/blog',
  },
]

export const ecoRegions = [
  {
    id: 'amazon',
    name: 'Amazon Rainforest',
    region: 'South America',
    stat: '42,000 ha protected',
    species: 'Jaguar, Harpy Eagle, Macaw',
    summary:
      'Partnering with 26 indigenous steward communities to defend primary rainforest corridors, monitor illegal clearing, and operate native seedling nurseries.',
    image: '/images/forest-canopy.png',
    to: '/donate/amazon-forest',
  },
  {
    id: 'pacific-reefs',
    name: 'Pacific Coral Reefs',
    region: 'Indo-Pacific',
    stat: '18 coastal towns active',
    species: 'Green Sea Turtle, Manta Ray',
    summary:
      'Reducing ocean plastic inflows, restoring coral nurseries, and adopting wildlife-safe shoreline lighting so hatchlings and reefs recover naturally.',
    image: '/images/cat-ocean.png',
    to: '/donate/habitat-conservation-turtles',
  },
  {
    id: 'sichuan',
    name: 'Bamboo Highlands',
    region: 'East Asia',
    stat: '1,200+ acres linked',
    species: 'Giant Panda, Red Panda',
    summary:
      'Reconnecting fragmented mountain bamboo forests through ecological corridors that allow wild populations to forage and migrate safely.',
    image: '/images/panda-bamboo.png',
    to: '/programs#panda-conservation',
  },
  {
    id: 'gulf-coast',
    name: 'Coastal Bays & Wetlands',
    region: 'North America',
    stat: '38 tons debris cleared',
    species: 'Bottlenose Dolphin, Osprey',
    summary:
      'Operating 24/7 rapid marine mammal rescue boats while mobilizing neighborhood volunteers for monthly trash-free shoreline cleanups.',
    image: '/images/dolphin-rescue.png',
    to: '/donate/dolphin-rescue',
  },
]

export const testimonials = [
  {
    quote:
      'Joining the coastal cleanup crew changed how my entire family sees the ocean. Seeing the beaches transform in a single morning was unforgettable.',
    author: 'Maya Pratama',
    role: 'Coastal Volunteer, Bali',
    avatar: '/images/team-3.png',
  },
  {
    quote:
      'What sets The Nature Guardians apart is transparency. Every quarter we see exact planting coordinates, survival rates, and the communities leading the work.',
    author: 'Daniel Brooks',
    role: 'Monthly Supporter since 2021',
    avatar: '/images/team-2.png',
  },
  {
    quote:
      'Together with local rangers, we restored over 14 kilometers of riverbank habitat in three seasons. Real partnership always outlasts short-term aid.',
    author: 'Elena Morales',
    role: 'Field Botanist, Manaus Hub',
    avatar: '/images/team-1.png',
  },
]

export const partnerOrgs = [
  { name: 'Canopy Coalition', tagline: 'FOREST ALLIANCE' },
  { name: 'BlueOcean Trust', tagline: 'MARINE NETWORK' },
  { name: 'WildEarth Fund', tagline: 'HABITAT GRANTS' },
  { name: 'TerraLab Research', tagline: 'CLIMATE SCIENCE' },
  { name: 'GreenPath Civic', tagline: 'LOCAL ACTION' },
  { name: 'EcoWatch Global', tagline: 'OPEN AUDITS' },
]

export const impactMilestones = [
  {
    year: '2018',
    title: 'First Seedlings Planted',
    metric: '5,000 trees',
    description: 'Founded by a small team of ecologists and community volunteers restoring degraded riverbanks.',
  },
  {
    year: '2020',
    title: 'Coastal Rescue Network',
    metric: '12 shoreline hubs',
    description: 'Launched weekend beach cleanups and rapid-response stranding support for dolphins and sea turtles.',
  },
  {
    year: '2023',
    title: 'Global Stewardship Expansion',
    metric: '45+ countries',
    description: 'Partnered with indigenous forest guardians across South America, Southeast Asia, and East Africa.',
  },
  {
    year: '2026',
    title: '128K+ Trees & Counting',
    metric: '42,000 ha safe',
    description: 'Scaling transparent satellite-verified conservation backed by over 24,500 active guardians worldwide.',
  },
]

export const coreValues = [
  {
    title: 'Science-Led Decisions',
    description: 'Every corridor, seed mix, and rescue protocol is guided by peer-reviewed ecology and continuous field data.',
  },
  {
    title: 'Community First',
    description: 'Lasting protection happens when local families, elders, and youth co-own the future of their landscapes.',
  },
  {
    title: 'Radical Transparency',
    description: '82% of every gift goes directly to field conservation, backed by open annual impact audits.',
  },
]

export const upcomingEvents = [
  {
    id: 'evt-mangrove',
    day: '18',
    month: 'JAN',
    title: 'Coastal Mangrove Planting Day',
    location: 'Denpasar Wetlands, Indonesia',
    spotsLeft: 14,
    category: 'Forests',
  },
  {
    id: 'evt-beach',
    day: '25',
    month: 'JAN',
    title: 'Sunrise Plastic-Free Beach Sweep',
    location: 'Santa Monica Pier, CA',
    spotsLeft: 28,
    category: 'Ocean',
  },
  {
    id: 'evt-birds',
    day: '08',
    month: 'FEB',
    title: 'Pollinator & Bird Count Walk',
    location: 'Eagle Creek Park, Indianapolis',
    spotsLeft: 9,
    category: 'Wildlife',
  },
  {
    id: 'evt-seed',
    day: '22',
    month: 'FEB',
    title: 'Community Native Seed Workshop',
    location: 'Manaus Field Nursery, Brazil',
    spotsLeft: 19,
    category: 'Community',
  },
]

export const donationTiers = [
  {
    amount: 25,
    title: 'Canopy Supporter',
    impact: 'Plants 5 native saplings & funds 6 months of seedling care.',
    perks: ['Digital impact certificate', 'Quarterly field newsletter'],
  },
  {
    amount: 50,
    title: 'Habitat Protector',
    impact: 'Shields 1 endangered sea turtle nesting plot during peak season.',
    perks: ['Named nest update', 'Annual audit report', 'Volunteer priority invite'],
    featured: true,
  },
  {
    amount: 100,
    title: 'Ranger Ally',
    impact: 'Equips a local forest guardian team with GPS mapping & safety gear.',
    perks: ['Satellite corridor map', 'Direct field briefing video', 'Recognition on Honor Roll'],
  },
]

export const initialRecentSupporters = [
  { name: 'Raka Santoso', amount: 50, campaign: 'amazon-forest', time: '12 min ago', note: 'For future generations!' },
  { name: 'Claire Bennett', amount: 100, campaign: 'amazon-forest', time: '1 hour ago', note: 'Keep protecting the lungs of Earth.' },
  { name: 'Kenji Takahashi', amount: 25, campaign: 'amazon-forest', time: '3 hours ago', note: 'Grateful for the ranger teams.' },
  { name: 'Sofia Navarro', amount: 50, campaign: 'dolphin-rescue', time: '40 min ago', note: 'Wishing the rescued pods well!' },
  { name: 'Liam O’Connor', amount: 25, campaign: 'habitat-conservation-turtles', time: '2 hours ago', note: 'Save the hatchlings!' },
  { name: 'Nadia Putri', amount: 100, campaign: 'beach-cleanups', time: '55 min ago', note: 'Clean oceans for everyone.' },
]

export const blogTopics = [
  { name: 'Articles', label: 'Forests & Climate', count: '18 stories', image: '/images/forest-canopy.png' },
  { name: 'News', label: 'Ocean & Wildlife', count: '12 stories', image: '/images/cat-ocean.png' },
  { name: 'Resources', label: 'Field Guides', count: '9 toolkits', image: '/images/seedlings-tray.png' },
  { name: 'All', label: 'Community Stories', count: '24 stories', image: '/images/beach-cleanup-team.png' },
]

export const fieldGallery = [
  { image: '/images/sunlight-oak-tree.png', title: 'Ancient Oak Corridor', location: 'Morning canopy survey', tag: 'Forests' },
  { image: '/images/nature-waterfall.jpg', title: 'Emerald Forest Falls', location: 'Protected watershed basin', tag: 'Freshwater' },
  { image: '/images/nature-butterfly.jpg', title: 'Kingfisher in Focus', location: 'Riparian wetland reserve', tag: 'Wildlife' },
  { image: '/images/nature-ocean-wave.jpg', title: 'Turquoise Shoreline', location: 'Plastic-free coastal zone', tag: 'Ocean' },
  { image: '/images/nature-deer.jpg', title: 'Golden Hour Stag', location: 'Northern meadow sanctuary', tag: 'Wildlife' },
  { image: '/images/nature-bamboo-path.jpg', title: 'Sunlit Pine Canopy', location: 'Reforestation trail', tag: 'Forests' },
  { image: '/images/nature-coral-fish.jpg', title: 'Living Coral Garden', location: 'Reef recovery plot', tag: 'Ocean' },
  { image: '/images/nature-meadow.jpg', title: 'Native Wildflowers', location: 'Pollinator corridor', tag: 'Habitat' },
]

export const homeNatureGallery = [
  { image: '/images/nature-waterfall.jpg', title: 'Emerald Forest Waterfall', location: 'Pacific Northwest Watershed', tag: 'Freshwater' },
  { image: '/images/nature-deer.jpg', title: 'Wild Stag at Dusk', location: 'Protected Grassland Corridor', tag: 'Wildlife' },
  { image: '/images/nature-whale.jpg', title: 'Humpback Whale Breaching', location: 'Open Ocean Sanctuary', tag: 'Ocean' },
  { image: '/images/nature-butterfly.jpg', title: 'Kingfisher by the Creek', location: 'Wetland Biodiversity Zone', tag: 'Birds' },
  { image: '/images/nature-forest-fog.jpg', title: 'Misty Pine Valley', location: 'Old-Growth Carbon Sink', tag: 'Forests' },
  { image: '/images/nature-lake-reflection.jpg', title: 'Alpine Glacial Lake', location: 'Mountain Headwaters Reserve', tag: 'Alpine' },
]

export const aboutNatureGallery = [
  { image: '/images/nature-mangrove.jpg', title: 'New Life in Our Hands', location: 'Community nursery planting', tag: 'Mission' },
  { image: '/images/nature-misty-mountains.jpg', title: 'Highland Valley at Dawn', location: 'Protected ridge corridor', tag: 'Landscapes' },
  { image: '/images/nature-moss-stream.jpg', title: 'Sunbeams in Old Growth', location: 'Deep forest ecology study', tag: 'Science' },
  { image: '/images/nature-eagle.jpg', title: 'Red Fox in Winter Dusk', location: 'Wildlife corridor monitoring', tag: 'Wildlife' },
]

export const programsNatureGallery = [
  { image: '/images/nature-aerial-river.jpg', title: 'Ridge-to-Valley Survey', location: 'Field team expedition', tag: 'Mapping' },
  { image: '/images/nature-coral-fish.jpg', title: 'Reef Health Check', location: 'Indo-Pacific diving unit', tag: 'Ocean' },
  { image: '/images/nature-bamboo-path.jpg', title: 'Replanted Pine Stand', location: 'Year 4 canopy recovery', tag: 'Reforestation' },
  { image: '/images/nature-ocean-wave.jpg', title: 'Clean Coast Initiative', location: 'Monthly sweep shoreline', tag: 'Coastlines' },
  { image: '/images/nature-meadow.jpg', title: 'Pollinator Bloom Patch', location: 'Native seed bank trial', tag: 'Biodiversity' },
  { image: '/images/nature-autumn-woods.jpg', title: 'Granite Valley Basin', location: 'Watershed conservation area', tag: 'Habitats' },
]

export const donateNatureGallery = [
  { image: '/images/nature-forest-fog.jpg', title: 'Old-Growth Carbon Reserves', location: '42,000 ha protected', tag: 'Forests' },
  { image: '/images/nature-whale.jpg', title: 'Marine Migration Lanes', location: 'Safe ocean corridors', tag: 'Marine' },
  { image: '/images/nature-lake-reflection.jpg', title: 'Clean Freshwater Lakes', location: 'Watershed stewardship', tag: 'Water' },
  { image: '/images/nature-mangrove.jpg', title: 'Saplings Funded by You', location: '128,400+ planted', tag: 'Impact' },
]

export const contactNatureGallery = [
  { image: '/images/nature-autumn-woods.jpg', title: 'Quiet Valley at Sunrise', location: 'North America Partner Region', tag: 'Hub' },
  { image: '/images/nature-aerial-river.jpg', title: 'Highland Field Outpost', location: 'Ranger briefing point', tag: 'Field' },
  { image: '/images/nature-misty-mountains.jpg', title: 'Northern Mist Trail', location: 'Research hike route', tag: 'Explore' },
  { image: '/images/nature-ocean-wave.jpg', title: 'Sanur Coastal Lab Shore', location: 'Denpasar, Indonesia', tag: 'Lab' },
]

export const regionalOffices = [
  {
    city: 'Indianapolis, USA',
    label: 'Global Headquarters',
    address: '1777 West Street, IN 46225',
    hours: 'Mon – Fri · 09:00 – 17:00 EST',
    image: '/images/contact-team.png',
  },
  {
    city: 'Manaus, Brazil',
    label: 'Amazon Field Station',
    address: 'Av. Darcy Vargas 412, AM',
    hours: 'Mon – Sat · 07:30 – 16:30 AMT',
    image: '/images/forest-path.png',
  },
  {
    city: 'Denpasar, Indonesia',
    label: 'Coastal & Reef Lab',
    address: 'Jl. Pantai Sanur No. 88, Bali',
    hours: 'Mon – Sat · 08:00 – 17:00 WITA',
    image: '/images/beach-cleanup-team.png',
  },
]
