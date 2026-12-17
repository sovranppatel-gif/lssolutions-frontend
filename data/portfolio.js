export const PORTFOLIO_CATEGORIES = [
  "All",
  "Digital Marketing",
  "Political Campaigns",
  "Outdoor Branding",
  "Print Media",
  "Creative Design",
  "Video Production",
  "Brand Identity",
  "Advertising",
];

/**
 * Portfolio items strictly derived from verified company profile snapshots
 * and genuine service capability frameworks. No fabricated client projects
 * or unverified metrics are included.
 */
export const PORTFOLIO_ITEMS = [
  {
    id: "exotik-plants-decor",
    title: "Exotik — Plants & Decor",
    client: "Exotik — Plants & Decor (Nurseries & Gardening Store)",
    category: "Digital Marketing",
    secondaryCategories: ["Creative Design", "Brand Identity"],
    itemType: "Company Profile Snapshot",
    image: "/images/service-digital.jpg",
    summary:
      "Instagram growth, visual consistency, and product promotion strategy documented in the LS Solutions Company Profile.",
    scope: [
      "Social Media Management (Instagram)",
      "Branding & Creative Design",
      "Engagement Strategy",
    ],
    outcomes: [
      "Improved online brand visibility & aesthetic consistency",
      "Increased engagement on product promotions",
    ],
    profileContext:
      "Featured in LS Solutions Company Profile for Pan-India indoor/outdoor plant & designer pot promotions (@exotik_plantsdecor).",
    year: "Verified Profile Case",
  },
  {
    id: "bluenature-camping-resort",
    title: "BlueNature Camping & Resort",
    client: "BlueNature Camping & Resort (Travel & Adventure)",
    category: "Brand Identity",
    secondaryCategories: ["Digital Marketing", "Advertising"],
    itemType: "Company Profile Snapshot",
    image: "/images/company-intro.jpg",
    summary:
      "Social media setup, local awareness campaigns, and brand positioning for an adventure camping destination.",
    scope: [
      "Social Media Setup & Post Management",
      "Local Awareness Campaigns",
      "Brand Positioning & Content Creation",
    ],
    outcomes: [
      "Strengthened brand identity and location visibility",
      "Established organic presence in local travel niche",
    ],
    profileContext:
      "Featured in LS Solutions Company Profile highlighting travel, camping, bonfire, and adventure positioning (@bluenatureresort).",
    year: "Verified Profile Case",
  },
  {
    id: "cap-political-campaign-architecture",
    title: "Constituency & Election Campaign Framework",
    client: "Political Leadership & Public Affairs Practice",
    category: "Political Campaigns",
    secondaryCategories: ["Outdoor Branding", "Digital Marketing"],
    itemType: "Capability Showcase",
    image: "/images/service-political.jpg",
    summary:
      "End-to-end election communication architecture uniting ground activation, voter surveys, war-room monitoring, and multi-channel branding.",
    scope: [
      "Constituency Strategy & Ground Activation",
      "Election War Room Monitoring",
      "Public Outreach & Narrative Alignment",
    ],
    outcomes: [
      "Coordinated field and digital communication cadence",
      "Centralized media monitoring and daily leadership reporting",
    ],
    profileContext:
      "Core LS Solutions practice supporting political organizations and leadership campaigns across India.",
    year: "Service Capability",
  },
  {
    id: "cap-outdoor-hoarding-transit",
    title: "Urban Hoardings, Billboards & Transit Visibility",
    client: "Outdoor & On-Ground Media Network",
    category: "Outdoor Branding",
    secondaryCategories: ["Advertising", "Brand Identity"],
    itemType: "Capability Showcase",
    image: "/images/service-outdoor.jpg",
    summary:
      "High-impact billboards, arterial hoardings, e-rickshaw branding, and promotional van deployments built for regional market dominance.",
    scope: [
      "Prime Hoarding & Billboard Placements",
      "E-Rickshaw & Mobile Van Branding",
      "Fabrication & Site Verification",
    ],
    outcomes: [
      "Sustained physical recall across high-traffic corridors",
      "Hyper-local market penetration through mobile transit media",
    ],
    profileContext:
      "Full-cycle OOH media planning, artwork adaptation, and field execution across Chhattisgarh and pan-India routes.",
    year: "Service Capability",
  },
  {
    id: "cap-print-cinema-pr",
    title: "Print Media, Cinema & PR Coverage Suite",
    client: "Integrated Media & Public Relations Desk",
    category: "Print Media",
    secondaryCategories: ["Advertising"],
    itemType: "Capability Showcase",
    image: "/images/service-media-pr.jpg",
    summary:
      "Authoritative newspaper layouts, multiplex cinema spots, and strategic press releases crafted to elevate institutional trust.",
    scope: [
      "Print Media Planning & Ad Design",
      "Cinema Screen & Foyer Advertising",
      "PR & News Coverage Coordination",
    ],
    outcomes: [
      "High-credibility exposure across regional and national press",
      "Captive audience reach inside cinema environments",
    ],
    profileContext:
      "Cross-media buying and public relations coordination managed from Raipur with pan-India media relationships.",
    year: "Service Capability",
  },
  {
    id: "cap-creative-film-reels",
    title: "Commercial Ad Films, Reels & Visual Systems",
    client: "LS Solutions Creative Studio",
    category: "Video Production",
    secondaryCategories: ["Creative Design", "Brand Identity"],
    itemType: "Capability Showcase",
    image: "/images/service-creative.jpg",
    summary:
      "Concept-to-edit promotional films, vertical social reels, posters, and brand identity systems engineered for visual authority.",
    scope: [
      "Promotional Videos & Campaign Films",
      "Instagram Reels & Motion Graphics",
      "Posters, Banners & Brand Identity",
    ],
    outcomes: [
      "Cohesive visual language across digital, print, and outdoor",
      "High-retention video assets tailored per platform",
    ],
    profileContext:
      "In-house creative direction, graphic design, scripting, and post-production capability.",
    year: "Service Capability",
  },
  {
    id: "cap-performance-ad-campaigns",
    title: "Multi-Platform Performance & Lead Generation",
    client: "Growth & Performance Media Practice",
    category: "Advertising",
    secondaryCategories: ["Digital Marketing"],
    itemType: "Capability Showcase",
    image: "/images/service-trending.jpg",
    summary:
      "Data-informed Meta Ads, Google Search & YouTube campaigns paired with coordinated social media trending and hashtag drives.",
    scope: [
      "Meta & Google Ads Management",
      "Lead Generation Funnels",
      "Social Media Trend & Hashtag Campaigns",
    ],
    outcomes: [
      "Structured audience segmentation and budget efficiency",
      "Transparent campaign tracking and conversion reporting",
    ],
    profileContext:
      "Performance marketing and social momentum workflows tailored to commercial and institutional goals.",
    year: "Service Capability",
  },
  {
    id: "cap-creative-design-system",
    title: "Editorial Campaign Collateral & Print Systems",
    client: "Brand & Communication Design Desk",
    category: "Creative Design",
    secondaryCategories: ["Print Media", "Brand Identity"],
    itemType: "Capability Showcase",
    image: "/images/service-analytics.jpg",
    summary:
      "Structured visual collateral spanning institutional brochures, campaign posters, social kits, and executive reporting decks.",
    scope: [
      "Campaign Posters & Large-Format Banners",
      "Social Media Creative Kits",
      "Corporate & Institutional Collateral",
    ],
    outcomes: [
      "Consistent typography and brand recognition at every touchpoint",
      "Print-ready and digital-ready asset delivery",
    ],
    profileContext:
      "Designed for clarity, rapid comprehension, and premium brand perception across industries.",
    year: "Service Capability",
  },
];
