const civilScope = [
  'Complete civil construction and structural works',
  'RCC framework, masonry, and finishing',
  'Electrical, sanitary, and plumbing installations',
  'Quality supervision and timely handover',
];

const interiorScopeBanquet = [
  'Complete flooring',
  'High-quality woodwork for panels',
  'False ceiling with gypsum board at multiple levels',
  'Structural glazing',
  'Complete electrical and air-conditioning work',
];

const interiorScopeHotel = [
  'Complete flooring',
  'High-quality woodwork for panels including loose furniture',
  'False ceiling with gypsum board at multiple levels',
  'Paint, PU polish, and wallpaper finishes',
];

const interiorScopeCorporate = [
  'Complete flooring',
  'Modular partitions with furniture',
  'False ceiling with grid system',
  'Paint, PU polish, and wallpaper',
  'Complete electrical installation',
];

const interiorScopePremium = [
  'Complete flooring',
  'Modular and site-fabricated furniture',
  'False ceiling with gypsum board',
  'Wooden panels and partitions with American veneer',
  'Paint, PU polish, and wallpaper',
  'Complete electrical installation',
];

export const projects = {
  residential: {
    label: 'Residential & Hospitality',
    icon: 'Building2',
    image: '/images/page4_Image44_13.jpg',
    items: [
      {
        slug: 'helpage-cghs-27-flats',
        name: '27 Flats – Helpage CGHS',
        location: 'Plot No. 5, Sector-2, Faridabad, Haryana',
        year: 2008,
        image: '/images/page4_Image44_13.jpg',
        images: ['/images/page4_Image44_13.jpg', '/images/page4_Image46_14.jpg', '/images/page4_Image47_15.jpg'],
        description: 'Turnkey construction of 27 residential flats for Helpage CGHS cooperative housing society, including complete civil structure, services, and finishing works delivered to client specifications.',
        scope: [...civilScope, 'Multi-storey residential block construction', 'Common area development and external works'],
      },
      {
        slug: 'om-apartments-cghs-20-flats',
        name: '20 Flats – Om Apartments CGHS',
        location: 'Plot No. 49, Sector-2, Faridabad, Haryana',
        year: 2008,
        image: '/images/page4_Image46_14.jpg',
        images: ['/images/page4_Image46_14.jpg', '/images/page4_Image44_13.jpg'],
        description: 'Complete construction of 20 flats for Om Apartments CGHS, executed as a turnkey civil project with integrated MEP services and quality-controlled handover.',
        scope: [...civilScope, 'Residential flat construction', 'Internal and external finishing'],
      },
      {
        slug: 'railway-staff-quarters-rewari',
        name: '48 Staff Quarters – Railway Double Line',
        location: 'Rewari to Mahnehru Railway Project',
        year: 2014,
        image: '/images/page5_Image62_19.jpg',
        images: ['/images/page5_Image62_19.jpg', '/images/page5_Image63_20.jpg', '/images/page5_Image65_21.jpg'],
        description: 'Construction of 48 staff quarters for the Rewari to Mahnehru double-line railway project, providing durable housing units for railway personnel.',
        scope: [...civilScope, 'Staff quarter blocks', 'Site development and compound works'],
      },
      {
        slug: 'railway-staff-quarters-punjab',
        name: 'Railway Staff Quarters',
        location: 'Sarai Banjara, Punjab',
        year: 2013,
        image: '/images/page5_Image63_20.jpg',
        images: ['/images/page5_Image63_20.jpg', '/images/page5_Image62_19.jpg'],
        description: 'Railway staff quarters at Sarai Banjara executed with complete civil construction and services for government railway infrastructure.',
        scope: [...civilScope, 'Railway housing units', 'External development works'],
      },
      {
        slug: 'railway-officers-guest-house',
        name: "Railway Officer's Guest House",
        location: 'Jhansi, U.P.',
        year: 2014,
        image: '/images/page5_Image65_21.jpg',
        images: ['/images/page5_Image65_21.jpg', '/images/page5_Image63_20.jpg'],
        description: "Guest house facility for railway officers at Jhansi, built with turnkey civil, electrical, and finishing works to institutional standards.",
        scope: [...civilScope, 'Guest house building construction', 'Interior and exterior finishing'],
      },
      {
        slug: 'day-resort-murad-nagar',
        name: 'Day Resort',
        location: 'Murad Nagar, Ghaziabad',
        year: 2017,
        image: '/images/page4_Image47_15.jpg',
        images: ['/images/page4_Image47_15.jpg', '/images/page4_Image44_13.jpg'],
        description: 'Day resort facility at Murad Nagar comprising civil construction and hospitality-oriented finishing for leisure and event use.',
        scope: [...civilScope, 'Resort building construction', 'Landscaping and external amenities'],
      },
    ],
  },
  factory: {
    label: 'Factory Buildings',
    icon: 'Factory',
    image: '/images/page6_Image68_25.jpg',
    items: [
      {
        slug: 'tuv-sud-testing-lab',
        name: 'Testing Lab – TUV-SUD Germany',
        location: 'Mundka, Delhi',
        year: 2012,
        image: '/images/page6_Image68_25.jpg',
        images: ['/images/page6_Image68_25.jpg', '/images/page6_Image69_26.jpg', '/images/page6_Image70_27.jpg', '/images/page6_Image71_30.jpg'],
        description: 'Factory-scale testing laboratory for TUV-SUD Germany at Mundka, Delhi — a precision industrial facility with structural steel, civil works, and MEP installations.',
        scope: [...civilScope, 'Industrial factory building', 'Structural steel fabrication and erection', 'Testing lab fit-out infrastructure'],
      },
      {
        slug: 'reynolds-factory-haridwar',
        name: 'Factory Building – Reynolds India Pvt. Ltd',
        location: 'Shidcul, Haridwar',
        year: 2019,
        image: '/images/page6_Image69_26.jpg',
        images: ['/images/page6_Image69_26.jpg', '/images/page6_Image70_27.jpg', '/images/page6_Image68_25.jpg'],
        description: 'Complete factory building for Reynolds India Pvt. Ltd at Shidcul industrial area, Haridwar, delivered as a turnkey industrial construction project.',
        scope: [...civilScope, 'Factory building construction', 'Industrial flooring and services', 'Structural steel works'],
      },
    ],
  },
  institutional: {
    label: 'Institutional Buildings',
    icon: 'GraduationCap',
    image: '/images/page7_Image74_32.jpg',
    items: [
      {
        slug: 'raisina-bengali-school',
        name: 'Raisina Bengali Sr. Secondary School',
        location: 'Chittaranjan Park, New Delhi',
        year: 1996,
        image: '/images/page7_Image74_32.jpg',
        images: ['/images/page7_Image74_32.jpg', '/images/page7_Image75_33.jpg'],
        description: 'One of the earliest landmark institutional projects — complete school building construction at Chittaranjan Park, New Delhi.',
        scope: [...civilScope, 'School building construction', 'Classroom blocks and common facilities'],
      },
      {
        slug: 'garment-center-nitra',
        name: 'Garment Center – Nitra',
        location: 'Ghaziabad, U.P.',
        year: 2004,
        image: '/images/page7_Image75_33.jpg',
        images: ['/images/page7_Image75_33.jpg', '/images/page7_Image76_34.jpg'],
        description: 'Garment center building for Nitra at Ghaziabad, designed and constructed for industrial garment processing operations.',
        scope: [...civilScope, 'Industrial institutional building', 'Production floor infrastructure'],
      },
      {
        slug: 'st-columbus-school',
        name: 'St. Columbus School',
        location: 'Ashoka Place, New Delhi',
        year: 2009,
        image: '/images/page7_Image76_34.jpg',
        images: ['/images/page7_Image76_34.jpg', '/images/page7_Image77_37.jpg'],
        description: 'School building project at Ashoka Place, New Delhi with complete civil construction and institutional-grade finishing.',
        scope: [...civilScope, 'Educational campus construction', 'Structural and finishing works'],
      },
      {
        slug: 'vidya-prabhat-school',
        name: 'Vidya Prabhat School – Educom Solutions',
        location: 'Nuh, Mewad, Haryana',
        year: 2009,
        image: '/images/page7_Image77_37.jpg',
        images: ['/images/page7_Image77_37.jpg', '/images/page7_Image74_32.jpg'],
        description: 'School building for Educom Solutions Ltd at Nuh, Mewad — turnkey institutional construction in Haryana.',
        scope: [...civilScope, 'School infrastructure', 'Campus development'],
      },
      {
        slug: 'modern-school-noida',
        name: 'Modern School',
        location: 'Sec-11, Noida, U.P.',
        year: 2013,
        image: '/images/page8_Image80_39.jpg',
        images: ['/images/page8_Image80_39.jpg', '/images/page8_Image81_40.jpg', '/images/page8_Image82_43.jpg', '/images/page8_Image83_44.jpg'],
        description: 'Modern School campus at Sector-11, Noida — comprehensive institutional building with civil, structural, and finishing works.',
        scope: [...civilScope, 'Multi-storey school building', 'Campus infrastructure and development'],
      },
      {
        slug: 'modern-school-facelift-noida',
        name: 'Face Lift – Modern School',
        location: 'Sec-11, Noida, U.P.',
        year: 2021,
        image: '/images/page8_Image81_40.jpg',
        images: ['/images/page8_Image81_40.jpg', '/images/page8_Image80_39.jpg', '/images/page8_Image82_43.jpg'],
        description: 'Facade and campus face-lift for Modern School, Noida — renovation, structural repairs, and aesthetic upgrading of existing institutional premises.',
        scope: ['Facade renovation and repair', 'Structural restoration works', 'External finishing and painting', 'Campus aesthetic upgrading'],
      },
      {
        slug: 'modern-school-facelift-vaishali',
        name: 'Face Lift – Modern School',
        location: 'Sec-1 Vaishali, Ghaziabad, UP',
        year: 2022,
        image: '/images/page8_Image82_43.jpg',
        images: ['/images/page8_Image82_43.jpg', '/images/page8_Image83_44.jpg', '/images/page8_Image81_40.jpg'],
        description: 'Campus face-lift and renovation for Modern School at Vaishali, Ghaziabad — upgrading the institutional building envelope and finishes.',
        scope: ['Building face-lift and renovation', 'External civil repairs', 'Finishing and aesthetic upgrades', 'Site improvement works'],
      },
    ],
  },
  infrastructure: {
    label: 'Infrastructure',
    icon: 'TrainFront',
    image: '/images/page9_Image86_46.jpg',
    items: [
      {
        slug: 'rcc-sushant-city',
        name: 'RCC Roads – Sushant City',
        location: 'Panipath, Haryana',
        year: 2019,
        image: '/images/page9_Image88_48.jpg',
        images: ['/images/page9_Image88_48.jpg', '/images/page9_Image89_49.jpg'],
        description: 'RCC road infrastructure for Sushant City township at Panipath, Haryana — durable road network construction for residential development.',
        scope: ['RCC road construction', 'Drainage and kerb works', 'Earthwork and compaction', 'Quality testing and handover'],
      },
      {
        slug: 'psi-building-core',
        name: 'PSI Building – CORE Project',
        location: 'Garhi Hasru, Haryana',
        year: 2018,
        image: '/images/page9_Image89_49.jpg',
        images: ['/images/page9_Image89_49.jpg', '/images/page9_Image88_48.jpg'],
        description: 'PSI building for CORE project at Garhi Hasru, Haryana — government infrastructure facility with complete civil and MEP execution.',
        scope: [...civilScope, 'Government infrastructure building', 'CORE project compliance'],
      },
      {
        slug: 'ssp-shahabad',
        name: 'SSP – CORE Project',
        location: 'Shahabad, Delhi',
        year: 2018,
        image: '/images/page9_Image87_47.jpg',
        images: ['/images/page9_Image87_47.jpg', '/images/page9_Image89_49.jpg'],
        description: 'SSP facility for CORE project at Shahabad, Delhi — turnkey civil construction for telecom and government utility infrastructure.',
        scope: [...civilScope, 'SSP building construction', 'Utility infrastructure works'],
      },
      {
        slug: 't3-transformer-meerut',
        name: 'T-3 Transformer & Firewall Package',
        location: 'Meerut',
        year: 2011,
        image: '/images/page10_Image92_53.jpg',
        images: ['/images/page10_Image92_53.jpg', '/images/page10_Image93_54.jpg'],
        description: 'T-3 transformer and firewall package at Meerut — specialized electrical infrastructure construction for power distribution.',
        scope: ['Transformer yard construction', 'Firewall and compound works', 'Electrical civil infrastructure', 'RCC and structural works'],
      },
      {
        slug: 'tss-sarguja-rail',
        name: 'TSS – Sarguja Rail Corridor',
        location: 'Chattisgarh',
        year: 2017,
        image: '/images/page10_Image93_54.jpg',
        images: ['/images/page10_Image93_54.jpg', '/images/page10_Image92_53.jpg'],
        description: 'Traction sub-station (TSS) for Sarguja Rail Corridor in Chattisgarh — railway electrical infrastructure delivered to corridor specifications.',
        scope: ['TSS building construction', 'Railway electrical civil works', 'Compound and access infrastructure'],
      },
      {
        slug: 'edfcc-sone-nagar',
        name: 'Station Building – EDFCC',
        location: 'Sone Nagar, Bihar',
        year: 2020,
        image: '/images/page9_Image86_46.jpg',
        images: ['/images/page9_Image86_46.jpg', '/images/page10_Image94_55.jpg', '/images/page10_Image95_56.jpg'],
        description: 'Station building for the Eastern Dedicated Freight Corridor (EDFCC) at Sone Nagar, Bihar — a major railway infrastructure project on the national freight network.',
        scope: [...civilScope, 'Railway station building', 'EDFCC corridor compliance', 'Platform and ancillary structures'],
      },
      {
        slug: 'edfcc-meerut-cant',
        name: 'Station Building – EDFCC',
        location: 'Meerut Cant.',
        year: 2022,
        image: '/images/page10_Image94_55.jpg',
        images: ['/images/page10_Image94_55.jpg', '/images/page9_Image86_46.jpg', '/images/page10_Image95_56.jpg'],
        description: 'EDFCC station building at Meerut Cant. — modern railway station infrastructure for the dedicated freight corridor with full civil and services execution.',
        scope: [...civilScope, 'Freight corridor station building', 'Railway-grade construction standards', 'MEP and finishing works'],
      },
    ],
  },
  interior: {
    label: 'Interior Projects',
    icon: 'Sofa',
    image: '/images/page14_Image116_79.jpg',
    items: [
      {
        slug: 'banquet-hall-mayapuri',
        name: 'Banquet Hall',
        location: 'A-47 Mayapuri, New Delhi',
        year: 2005,
        image: '/images/page11_Image98_60.jpg',
        images: ['/images/page11_Image98_60.jpg', '/images/page11_Image99_61.jpg', '/images/page11_Image100_62.jpg', '/images/page11_Image101_63.jpg'],
        description: 'Premium banquet hall interior at Mayapuri, New Delhi — a complete hospitality fit-out with high-end finishes and services.',
        scope: interiorScopeBanquet,
      },
      {
        slug: 'park-hotel-kolkata',
        name: 'Park Hotel',
        location: 'Kolkata',
        year: 2007,
        image: '/images/page14_Image116_79.jpg',
        images: ['/images/page14_Image116_79.jpg', '/images/page14_Image117_80.jpg', '/images/page14_Image118_81.jpg', '/images/page14_Image119_82.jpg'],
        description: 'Luxury interior decoration and finishing for Park Hotel, Kolkata — one of the flagship hospitality interior projects executed by the team.',
        scope: interiorScopeHotel,
      },
      {
        slug: 'videocon-gurgaon',
        name: 'Corporate Interior – Videocon',
        location: 'Gurgaon',
        year: 2007,
        image: '/images/page15_Image122_86.jpg',
        images: ['/images/page15_Image122_86.jpg', '/images/page15_Image124_87.jpg', '/images/page15_Image125_88.jpg', '/images/page15_Image126_89.jpg'],
        description: 'Corporate office interior for Videocon at Gurgaon — modular workspace design with complete fit-out and electrical installations.',
        scope: interiorScopeCorporate,
      },
      {
        slug: 'lotus-herbal-noida',
        name: 'Corporate Interior – Lotus Herbal',
        location: 'Sec-52, Noida U.P.',
        year: 2005,
        image: '/images/page15_Image124_87.jpg',
        images: ['/images/page15_Image124_87.jpg', '/images/page15_Image125_88.jpg', '/images/page15_Image122_86.jpg'],
        description: 'Corporate interior fit-out for Lotus Herbal at Sector-52, Noida with premium woodwork, furniture, and finishing.',
        scope: interiorScopePremium,
      },
      {
        slug: 'balampuri-chini-mills',
        name: 'Balampuri Chini Mills Ltd.',
        location: 'Rectangular One, Saket, New Delhi',
        year: 2006,
        image: '/images/page15_Image125_88.jpg',
        images: ['/images/page15_Image125_88.jpg', '/images/page15_Image126_89.jpg', '/images/page15_Image124_87.jpg'],
        description: 'Corporate interior for Balampuri Chini Mills at Rectangular One, Saket — premium office fit-out with American veneer panels and custom furniture.',
        scope: interiorScopePremium,
      },
    ],
  },
  residential_int: {
    label: 'Residential Interiors',
    icon: 'Home',
    image: '/images/page18_Image148_116.jpg',
    items: [
      {
        slug: 'srm-apartment-ip-extension',
        name: 'SRM Apartment – Full Interior Fit-out',
        location: 'IP Extension, Delhi',
        year: 2023,
        image: '/images/page18_Image148_116.jpg',
        images: [
          '/images/page18_Image148_116.jpg',
          '/images/page18_Image147_115.jpg',
          '/images/page18_Image146_114.jpg',
          '/images/page18_Image145_113.jpg',
          '/images/page18_Image144_112.jpg',
          '/images/page1_Image6_2.jpg',
          '/images/page17_Image140_107.jpg',
          '/images/page17_Image139_106.jpg',
        ],
        description: 'Premium full interior fit-out for SRM Apartment at IP Extension, Delhi — the latest residential interior project showcasing modern design, custom woodwork, and high-end finishes.',
        scope: [
          'Complete interior design and execution',
          'Custom woodwork and built-in furniture',
          'False ceiling with integrated lighting',
          'Premium flooring and wall finishes',
          'Electrical and lighting installations',
          'Kitchen and bathroom fit-outs',
        ],
      },
    ],
  },
};

export const projectCategoryOrder = [
  'residential_int',
  'residential',
  'factory',
  'institutional',
  'infrastructure',
  'interior',
];

export const HERO_IMAGE = '/images/hero-cover.jpg';
export const LOGO = `${process.env.PUBLIC_URL}/logomain.png`;

export function getAllProjects() {
  return Object.entries(projects).flatMap(([categoryKey, cat]) =>
    cat.items.map((item) => ({
      ...item,
      categoryKey,
      categoryLabel: cat.label,
      categoryIcon: cat.icon,
    }))
  );
}

export function getProjectBySlug(slug) {
  return getAllProjects().find((p) => p.slug === slug) || null;
}

export const featuredProjects = [
  { slug: 'edfcc-meerut-cant', title: 'EDFCC Station Building', location: 'Meerut Cant.', year: 2022, image: '/images/page9_Image86_46.jpg', category: 'Infrastructure' },
  { slug: 'tuv-sud-testing-lab', title: 'TUV-SUD Testing Lab', location: 'Mundka, Delhi', year: 2012, image: '/images/page6_Image68_25.jpg', category: 'Factory' },
  { slug: 'modern-school-facelift-noida', title: 'Modern School Face Lift', location: 'Noida, U.P.', year: 2021, image: '/images/page8_Image80_39.jpg', category: 'Institutional' },
  { slug: 'park-hotel-kolkata', title: 'Park Hotel Interior', location: 'Kolkata', year: 2007, image: '/images/page14_Image116_79.jpg', category: 'Interior' },
  { slug: 'srm-apartment-ip-extension', title: 'SRM Apartment Fit-out', location: 'IP Extension, Delhi', year: 2023, image: '/images/page18_Image148_116.jpg', category: 'Residential' },
  { slug: 'helpage-cghs-27-flats', title: 'Helpage CGHS Flats', location: 'Faridabad, Haryana', year: 2008, image: '/images/page4_Image44_13.jpg', category: 'Residential' },
];

export const services = [
  { icon: 'Building2', title: 'Complete Construction', desc: 'Buildings, roads, and structures delivered end-to-end with engineering precision.' },
  { icon: 'Zap', title: 'Electrical & MEP', desc: 'Electrical, sanitary, piping, and mechanical services for integrated project delivery.' },
  { icon: 'HardHat', title: 'Structural Steel', desc: 'Fabrication and erection of structural steel work for industrial and commercial builds.' },
  { icon: 'Ruler', title: 'Architectural Design', desc: 'Comprehensive architectural design and planning across project types.' },
  { icon: 'ClipboardList', title: 'Project Management', desc: 'End-to-end execution, supervision, and quality-controlled project delivery.' },
  { icon: 'Paintbrush', title: 'Interior Fit-out', desc: 'Premium interiors for hotels, corporate offices, and residential spaces.' },
];

export const milestones = [
  { year: '1996', event: 'First institutional project – Raisina Bengali School, Delhi' },
  { year: '2007', event: 'Luxury interiors – Park Hotel Kolkata' },
  { year: '2012', event: 'Factory-scale build for TUV-SUD Germany' },
  { year: '2018', event: 'Eagle Solutions formally established' },
  { year: '2022', event: 'EDFCC Station Buildings – national freight corridor' },
  { year: '2023', event: 'Premium residential interiors, IP Extension, Delhi' },
];

export const stats = [
  { num: 28, suffix: '+', label: 'Years of Experience', sub: 'Through SLS Buildwell & Sigma Generator' },
  { num: 50, suffix: '+', label: 'Projects Delivered', sub: 'Across North India' },
  { num: 6, suffix: '', label: 'Sectors Served', sub: 'Residential, Industrial, Institutional & more' },
  { num: 3, suffix: '', label: 'GST Registrations', sub: 'Delhi, Haryana, and Bihar' },
];
