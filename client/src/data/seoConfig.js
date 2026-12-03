export const SITE_URL = 'https://garudasecurityservices.in';
export const SITE_NAME = 'Garuda Security Services';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets%20/images/logo.png`;

export const BUSINESS_INFO = {
  name: 'Garuda Security Services',
  alternateName: 'GarudaSecurities',
  url: SITE_URL,
  logo: `${SITE_URL}/assets%20/images/logo.png`,
  telephone: '+91 87662 69731',
  telephoneRaw: '+918766269731',
  whatsappNumber: '918766269731',
  whatsappDisplay: '+91 87662 69731',
  email: 'info@garudasecurityservices.in',
  fullAddress: 'E-70, DCM Colony, Nathupura, Delhi - 110084',
  address: {
    streetAddress: 'E-70, DCM Colony, Nathupura',
    addressLocality: 'Delhi',
    addressRegion: 'Delhi',
    postalCode: '110084',
    addressCountry: 'IN',
  },
  openingHours: 'Mo-Su 10:00-20:00',
  workingHoursDisplay: 'Mon - Sun: 10:00 AM - 8:00 PM',
  areasServed: [
    'Delhi',
    'Noida',
    'Greater Noida',
    'Ghaziabad',
    'Gurugram',
    'Faridabad',
  ],
};

export const HOMEPAGE_SEO = {
  path: '/',
  title: 'CCTV Installation in Delhi NCR | Garuda Security Services',
  description:
    'Professional CCTV camera installation, security systems, access control and maintenance services for homes and businesses across Delhi NCR. Contact Garuda Security Services for a site survey.',
  primaryKeyword: 'CCTV installation in Delhi NCR',
  secondaryKeywords: [
    'CCTV camera installation services Delhi NCR',
    'Security systems installation Delhi NCR',
    'Biometric access control and CCTV AMC Delhi NCR',
  ],
};

export const SEO_SERVICES = [
  {
    id: 'cctv-installation',
    slug: 'cctv-installation',
    path: '/services/cctv-installation',
    title: 'CCTV Installation',
    seoTitle: 'CCTV Camera Installation in Delhi | Home & Office Setup',
    seoDescription:
      'Professional CCTV camera installation in Delhi NCR for homes and offices. 4K IP, dome & bullet cameras with clean conduit cabling. Book a free site survey.',
    h1: 'CCTV Camera Installation in Delhi & NCR',
    primaryKeyword: 'CCTV camera installation in Delhi',
    secondaryKeywords: [
      'CCTV installation company Delhi',
      'CCTV installation services Delhi',
      'CCTV installation for home',
      'CCTV installation for office',
      'Security camera installation Delhi NCR',
    ],
    category: 'Surveillance & Cameras',
    image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'High-definition 4K CCTV camera mounted for home and office surveillance in Delhi NCR',
    intro:
      'As a dedicated CCTV installation company in Delhi, Garuda Security Services plans and installs IP, HD dome, and outdoor bullet camera systems tailored to residential homes, apartments, retail stores, and corporate offices across Delhi NCR.',
    highlights: [
      '4K Ultra HD & 1080p Full HD IP/HD cameras',
      '24/7 Color Night Vision & Infrared clarity',
      'Concealed PVC/metal conduit cabling & rack setup',
      'Android & iOS mobile live streaming configuration',
      'Surveillance-grade HDD sizing (15 to 90 days backup)',
      '1-year comprehensive on-site warranty support',
    ],
    useCases: [
      {
        heading: 'CCTV Installation for Home & Apartments',
        text: 'Cover main entrances, balconies, parking bays, and corridors with discreet dome cameras, wide dynamic range lighting, and instant mobile motion notifications.',
      },
      {
        heading: 'CCTV Installation for Office & Retail',
        text: 'Monitor reception desks, billing counters, server rooms, and entry gates using PoE IP camera networks with centralized NVR recording.',
      },
    ],
    relatedLocations: ['delhi', 'noida', 'gurugram', 'ghaziabad'],
    relatedServices: ['cctv-repair-services', 'cctv-amc-services', 'commercial-cctv-installation'],
  },
  {
    id: 'cctv-repair-services',
    slug: 'cctv-repair-services',
    path: '/services/cctv-repair-services',
    title: 'CCTV Repair & Maintenance',
    seoTitle: 'CCTV Repair Services Delhi | DVR, NVR & Camera Repair',
    seoDescription:
      'Fast CCTV repair services in Delhi NCR for no-signal cameras, blurry night vision, DVR repair, NVR repair, power supply faults and mobile app playback issues.',
    h1: 'CCTV Repair & Maintenance Services in Delhi NCR',
    primaryKeyword: 'CCTV repair services Delhi',
    secondaryKeywords: [
      'CCTV camera repair Delhi NCR',
      'CCTV maintenance services',
      'DVR repair services',
      'NVR repair services',
    ],
    category: 'Repair & Diagnostics',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Technician inspecting NVR network cabling and CCTV repair diagnostics',
    intro:
      'Downtime leaves blind spots across your premises. Our field technicians deliver prompt CCTV camera repair across Delhi NCR covering DVR repair services, NVR repair services, BNC/RJ45 connector faults, SMPS power replacements, and hard drive recovery.',
    highlights: [
      'No-signal, flickering & black-screen camera troubleshooting',
      'DVR & NVR motherboard, firmware & recording fault repair',
      'Surveillance hard drive (HDD) replacement & playback fix',
      'SMPS power supply & PoE switch diagnostics',
      'Broken coaxial / Cat6 cable tracing & re-termination',
      'Mobile app remote view & router port reconfiguration',
    ],
    useCases: [
      {
        heading: 'DVR Repair Services & NVR Troubleshooting',
        text: 'Resolve beeping storage alerts, corrupted recording partitions, fan overheating, and network disconnect errors across Hikvision, CP Plus, and Dahua recorders.',
      },
      {
        heading: 'On-Site CCTV Maintenance Services',
        text: 'Restore IR night vision clarity, realign shifted outdoor bullet cameras, and weatherproof exposed junction boxes against dust and rain.',
      },
    ],
    relatedLocations: ['delhi', 'noida', 'faridabad', 'ghaziabad'],
    relatedServices: ['cctv-amc-services', 'cctv-installation', 'commercial-cctv-installation'],
  },
  {
    id: 'cctv-amc-services',
    slug: 'cctv-amc-services',
    path: '/services/cctv-amc-services',
    title: 'CCTV AMC Services',
    seoTitle: 'CCTV AMC Services Delhi | Annual Maintenance Contract',
    seoDescription:
      'Reliable CCTV AMC services in Delhi NCR for offices, housing societies and warehouses. Preventive health checkups, lens cleaning and priority breakdown support.',
    h1: 'CCTV Annual Maintenance Contract (AMC) in Delhi NCR',
    primaryKeyword: 'CCTV AMC services Delhi',
    secondaryKeywords: [
      'CCTV annual maintenance contract',
      'CCTV AMC for offices',
      'CCTV AMC for housing societies',
      'CCTV AMC for warehouses',
    ],
    category: 'Annual Maintenance',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Scheduled CCTV annual maintenance contract inspection for commercial facility',
    intro:
      'Keep every camera recording reliably all year with a structured CCTV annual maintenance contract. We provide scheduled preventive checkups, lens and housing cleaning, storage audits, and standby unit support for offices, RWAs, and industrial sites.',
    highlights: [
      'Quarterly preventive system & HDD health audits',
      'Camera lens cleaning & angle realignment',
      'Priority breakdown visit support across Delhi NCR',
      'Standby camera/DVR support during hardware repair',
      'Cable dressing, conduit inspection & weather-seal checks',
      'Comprehensive & non-comprehensive AMC plans',
    ],
    useCases: [
      {
        heading: 'CCTV AMC for Offices & Housing Societies',
        text: 'Maintain continuous gate, lift, lobby, and parking surveillance for RWAs and corporate workplaces with zero surprise maintenance bills.',
      },
      {
        heading: 'CCTV AMC for Warehouses & Plants',
        text: 'Protect large multi-NVR fiber networks, perimeter PTZ domes, and loading dock cameras with predictable SLA response times.',
      },
    ],
    relatedLocations: ['noida', 'gurugram', 'delhi', 'greater-noida'],
    relatedServices: ['cctv-repair-services', 'commercial-cctv-installation', 'access-control-system'],
  },
  {
    id: 'access-control-system',
    slug: 'access-control-system',
    path: '/services/access-control-system',
    title: 'Access Control Systems',
    seoTitle: 'Access Control System Installation in Delhi | Biometric & RFID',
    seoDescription:
      'Door access control installation in Delhi NCR with biometric access control, fingerprint scanners, RFID card readers and electromagnetic locks for offices.',
    h1: 'Access Control System Installation in Delhi & NCR',
    primaryKeyword: 'Access control system installation Delhi',
    secondaryKeywords: [
      'Biometric access control system',
      'Fingerprint access control',
      'Door access control installation',
      'RFID access control system',
    ],
    category: 'Access & Door Control',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Biometric and RFID door access control terminal installed at office entrance',
    intro:
      'Restrict unauthorized entry into server rooms, corporate floors, clinics, and restricted labs with professional door access control installation. We deploy biometric access control systems, fingerprint access control terminals, RFID card readers, and fail-safe electromagnetic locks.',
    highlights: [
      'Biometric & fingerprint access control terminals',
      'RFID proximity card & PIN keypad door controllers',
      '600lbs electromagnetic (EM) & drop-bolt locks',
      'Glass, wooden & aluminum door bracket integration',
      'Fire alarm emergency auto-release wiring',
      'Entry/exit audit logs & controller networking',
    ],
    useCases: [
      {
        heading: 'Biometric & Fingerprint Access Control for Offices',
        text: 'Secure sensitive departments, finance rooms, and IT server racks with multi-factor fingerprint, face, and RFID verification.',
      },
      {
        heading: 'RFID Access Control System & Turnstile Integration',
        text: 'Manage high-footfall corporate lobbies, coworking spaces, and residential clubhouses smoothly with smart cards and push-to-exit switches.',
      },
    ],
    relatedLocations: ['gurugram', 'noida', 'delhi', 'faridabad'],
    relatedServices: ['biometric-services', 'commercial-cctv-installation', 'video-audio-door-phone'],
  },
  {
    id: 'commercial-cctv-installation',
    slug: 'commercial-cctv-installation',
    path: '/services/commercial-cctv-installation',
    title: 'Commercial & Industrial CCTV',
    seoTitle: 'Commercial CCTV Installation Delhi | Warehouse & Factory Setup',
    seoDescription:
      'Enterprise commercial CCTV installation in Delhi NCR for warehouses, factories and corporate offices. Fiber cabling, PTZ & NVR surveillance systems.',
    h1: 'Commercial, Warehouse & Factory CCTV Installation in Delhi NCR',
    primaryKeyword: 'Commercial CCTV installation Delhi',
    secondaryKeywords: [
      'Warehouse security camera installation',
      'Factory CCTV installation',
      'Office surveillance system',
      'Industrial CCTV installation',
    ],
    category: 'Commercial & Industrial',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Commercial and warehouse CCTV surveillance camera setup with rack cabling',
    intro:
      'Large commercial properties demand structured engineering. We design and execute commercial CCTV installation across Delhi NCR for corporate headquarters, warehouses, manufacturing plants, schools, hospitals, and retail chains.',
    highlights: [
      'Long-distance optical fiber & PoE Cat6 network backbones',
      'Loading-bay ANPR & perimeter PTZ zoom cameras',
      'IP67 dust- and heat-resistant industrial enclosures',
      'Multi-channel NVR server rack dressing & UPS backup',
      'Central security control room multi-screen video walls',
      'Integration with boom barriers, fire panels & biometrics',
    ],
    useCases: [
      {
        heading: 'Warehouse Security Camera Installation & Factory CCTV',
        text: 'Eliminate blind spots across dispatch bays, assembly lines, inventory aisles, and perimeter walls with long-range IR and PTZ optics.',
      },
      {
        heading: 'Enterprise Office Surveillance System',
        text: 'Deploy scalable 16 to 128+ channel IP surveillance architectures with structured cabling and role-based monitoring access.',
      },
    ],
    relatedLocations: ['noida', 'gurugram', 'greater-noida', 'faridabad'],
    relatedServices: ['cctv-amc-services', 'access-control-system', 'cctv-installation'],
  },
  {
    id: 'video-audio-door-phone',
    slug: 'video-audio-door-phone',
    path: '/services/video-audio-door-phone',
    title: 'Video & Audio Door Phone',
    seoTitle: 'Video & Audio Door Phone Installation in Delhi NCR',
    seoDescription:
      '7-inch HD video door phones and audio intercom systems with night vision, visitor snapshot capture and mobile door unlock across Delhi NCR.',
    h1: 'Video & Audio Door Phone Systems in Delhi NCR',
    primaryKeyword: 'Video door phone installation Delhi NCR',
    secondaryKeywords: [
      'Audio door phone intercom Delhi',
      'Smart video doorbell installation',
      'Apartment intercom security system',
    ],
    category: 'Access & Door Control',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Indoor HD touchscreen monitor for video door phone and visitor verification',
    intro:
      'Screen visitors before opening your door with 7-inch HD touchscreen video door phones and multi-flat audio intercom networks for independent villas, builder floors, and housing societies.',
    highlights: [
      '7-inch capacitive touchscreen indoor display',
      'Two-way clear audio talkback & night vision camera',
      'Automatic visitor photo/video snapshot capture',
      'Remote door unlock via smartphone app & electronic lock link',
    ],
    useCases: [
      {
        heading: 'Villa & Builder Floor Visitor Verification',
        text: 'Connect outdoor weatherproof call panels to multiple floor monitors and electronic rim or magnetic gate locks.',
      },
    ],
    relatedLocations: ['delhi', 'noida', 'ghaziabad', 'gurugram'],
    relatedServices: ['cctv-installation', 'smart-home-integration', 'access-control-system'],
  },
  {
    id: 'smart-home-integration',
    slug: 'smart-home-integration',
    path: '/services/smart-home-integration',
    title: 'Smart Home Integration',
    seoTitle: 'Smart Home Automation & Security Integration in Delhi NCR',
    seoDescription:
      'Smart home automation in Delhi NCR with electronic door locks, Alexa/Google voice control, smart lighting scenes and unified mobile app control.',
    h1: 'Smart Home Automation & Security Integration in Delhi NCR',
    primaryKeyword: 'Smart home automation Delhi NCR',
    secondaryKeywords: [
      'Smart electronic door lock installation',
      'Home automation integrator Delhi NCR',
      'Voice controlled security and lighting',
    ],
    category: 'Smart Automation',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Modern residence integrated with smart door locks, lighting and security controls',
    intro:
      'Unify home security and everyday convenience with smart digital door locks, automated curtain motors, scene lighting controllers, and Alexa/Google Home voice integration.',
    highlights: [
      'Fingerprint, PIN, RFID & app-enabled smart door locks',
      'Voice control with Alexa & Google Assistant',
      'Automated mood lighting & motorized curtain actuators',
      'Single smartphone dashboard for locks, lights & cameras',
    ],
    useCases: [
      {
        heading: 'Unified Smart Residence Automation',
        text: 'Trigger away-mode security scenes that lock main doors, turn off standby lighting, and activate perimeter camera alerts with one tap.',
      },
    ],
    relatedLocations: ['gurugram', 'delhi', 'noida', 'greater-noida'],
    relatedServices: ['video-audio-door-phone', 'cctv-installation', 'access-control-system'],
  },
  {
    id: 'biometric-services',
    slug: 'biometric-services',
    path: '/services/biometric-services',
    title: 'Biometric Attendance Services',
    seoTitle: 'Biometric Attendance & Face Recognition Systems in Delhi NCR',
    seoDescription:
      'Touchless 0.2s facial recognition and fingerprint attendance systems with HR payroll integration for offices, schools and factories in Delhi NCR.',
    h1: 'Biometric Attendance & Face Recognition Systems in Delhi NCR',
    primaryKeyword: 'Biometric attendance system Delhi NCR',
    secondaryKeywords: [
      'Touchless facial recognition attendance',
      'Fingerprint attendance machine Delhi NCR',
      'HR payroll biometric integration',
    ],
    category: 'Biometrics & Attendance',
    image: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Touchless facial recognition biometric attendance terminal installed at office gate',
    intro:
      'Eliminate buddy punching and manual attendance registers with high-speed 0.2s touchless facial recognition, anti-spoof fingerprint terminals, and automated HRMS/Excel attendance exports.',
    highlights: [
      '0.2s touchless 3D live face recognition terminals',
      'Anti-spoofing optical & capacitive fingerprint sensors',
      'Automated HR & payroll Excel/API attendance export',
      'Wi-Fi, TCP/IP & multi-branch cloud attendance sync',
    ],
    useCases: [
      {
        heading: 'Multi-Shift Office & Factory Workforce Tracking',
        text: 'Sync real-time punch logs across multiple offices or plant gates directly into payroll and shift-rostering workflows.',
      },
    ],
    relatedLocations: ['noida', 'gurugram', 'faridabad', 'delhi'],
    relatedServices: ['access-control-system', 'commercial-cctv-installation', 'cctv-amc-services'],
  },
];

export const SEO_LOCATIONS = [
  {
    id: 'delhi',
    slug: 'cctv-installation-in-delhi',
    path: '/cctv-installation-in-delhi',
    cityName: 'Delhi',
    seoTitle: 'CCTV Installation in Delhi | Home, Shop & Office Security',
    seoDescription:
      'Professional CCTV installation in Delhi across South Delhi, Dwarka, Rohini, Connaught Place and Janakpuri. 4K cameras, repair, AMC and access control.',
    h1: 'CCTV Installation in Delhi',
    primaryKeyword: 'CCTV installation in Delhi',
    secondaryKeywords: [
      'CCTV camera installation South Delhi',
      'CCTV service Dwarka Rohini Janakpuri',
      'CCTV repair and AMC Delhi',
    ],
    phone: '+91 87662 69731',
    hubs: ['South Delhi', 'Dwarka', 'Rohini', 'Connaught Place', 'Janakpuri', 'Lajpat Nagar', 'Pitampura', 'Vasant Kunj'],
    localIntro:
      'Garuda Security Services delivers structured CCTV installation in Delhi for independent kothis, builder floors, retail showrooms, clinics, and commercial offices across South, West, North, and Central Delhi.',
    requirements: [
      'Concealed white PVC conduit piping tailored for finished builder floors and heritage interiors',
      'Wide dynamic range (WDR) 4K cameras for shaded lanes, basement parking, and bright shopfronts',
      'IP67 weatherproof housings built to handle Delhi summer heat, dust storms, and monsoon rain',
      'Multi-floor video door phone intercoms and remote smartphone viewing for multi-generation families',
    ],
    localFaqs: [
      {
        q: 'Which areas of Delhi do your CCTV installation technicians cover?',
        a: 'Our field engineers serve residential and commercial sites across South Delhi, Dwarka, Rohini, Connaught Place, Janakpuri, Lajpat Nagar, Pitampura, Vasant Kunj, and nearby neighborhoods.',
      },
      {
        q: 'Can you install CCTV with concealed piping in already-occupied Delhi homes?',
        a: 'Yes. We route wiring neatly along cornice lines and inside ISI-grade PVC conduits so exposed loose wires are avoided.',
      },
      {
        q: 'Do you also handle DVR repair and CCTV AMC in Delhi?',
        a: 'Yes, we provide both one-time CCTV repair diagnostics and annual maintenance contracts (AMC) for homes, RWAs, shops, and offices in Delhi.',
      },
    ],
    matchingProjectIds: ['proj-1'],
    nearbyLocations: ['noida', 'gurugram', 'ghaziabad', 'faridabad'],
  },
  {
    id: 'noida',
    slug: 'cctv-installation-in-noida',
    path: '/cctv-installation-in-noida',
    cityName: 'Noida',
    seoTitle: 'CCTV Installation in Noida | Homes, IT Offices & Factories',
    seoDescription:
      'Trusted CCTV installation in Noida covering Sector 62, Sector 63, Sector 18, Sector 137 and Expressway. IP cameras, biometrics, access control & AMC.',
    h1: 'CCTV Installation in Noida',
    primaryKeyword: 'CCTV installation in Noida',
    secondaryKeywords: [
      'CCTV camera installation Noida Sector 62 63',
      'Office CCTV and biometric Noida',
      'Industrial CCTV Noida Expressway',
    ],
    phone: '+91 87662 69731',
    hubs: ['Sector 62', 'Sector 63', 'Sector 18', 'Sector 15', 'Sector 137', 'Sector 50', 'Noida Expressway'],
    localIntro:
      'From our Delhi headquarters, Garuda Security Services provides rapid on-site surveys and CCTV installation in Noida for high-rise apartments, IT/ITES offices, industrial units, and retail complexes.',
    requirements: [
      'PoE Cat6 & optical fiber networks for multi-floor IT offices in Sector 62, Sector 63, and Expressway parks',
      'Touchless face recognition & RFID door access control integrated with HR attendance systems',
      'High-zoom perimeter and loading-bay IP cameras for manufacturing & warehousing units',
      'Lift, lobby, and main-gate CCTV + video door phone coverage for gated Noida residential sectors',
    ],
    localFaqs: [
      {
        q: 'Do you install commercial CCTV and biometric access control in Noida Sector 62 and 63?',
        a: 'Yes. Our Delhi headquarters and Noida field engineering team provide fast site surveys and structured installations for IT offices, warehouses, and factories across Noida.',
      },
      {
        q: 'Can existing non-working Noida society or office cameras be repaired or upgraded?',
        a: 'Yes, we audit existing cabling, repair or replace faulty DVRs/NVRs and power supplies, and upgrade select blind-spot zones to 4K IP cameras.',
      },
      {
        q: 'What warranty is included on Noida installations?',
        a: 'Every new installation includes our 1-year comprehensive on-site warranty alongside optional annual maintenance contracts (AMC).',
      },
    ],
    matchingProjectIds: ['proj-3'],
    nearbyLocations: ['greater-noida', 'delhi', 'ghaziabad', 'faridabad'],
  },
  {
    id: 'greater-noida',
    slug: 'cctv-installation-in-greater-noida',
    path: '/cctv-installation-in-greater-noida',
    cityName: 'Greater Noida',
    seoTitle: 'CCTV Installation in Greater Noida | Societies & Campuses',
    seoDescription:
      'Complete CCTV installation in Greater Noida & Noida Extension (Greater Noida West), Pari Chowk, Knowledge Park and Alpha/Omega sectors.',
    h1: 'CCTV Installation in Greater Noida',
    primaryKeyword: 'CCTV installation in Greater Noida',
    secondaryKeywords: [
      'CCTV installation Greater Noida West',
      'CCTV camera Noida Extension',
      'School and industrial CCTV Greater Noida',
    ],
    phone: '+91 87662 69731',
    hubs: ['Greater Noida West (Noida Extension)', 'Pari Chowk', 'Omega 1', 'Alpha 2', 'Knowledge Park'],
    localIntro:
      'From high-rise residential towers in Greater Noida West (Noida Extension) to university campuses in Knowledge Park and industrial plots near Pari Chowk, we design scalable CCTV and security networks built for wide campuses.',
    requirements: [
      'Long-distance fiber optic cabling connecting perimeter gates, towers, and central guard rooms',
      'Indoor 360-degree & video door phone setups for newly handed-over apartments in Noida Extension',
      'Centralized 32- and 64-channel NVR video walls for educational institutions and hostels',
      'Weather-sealed outdoor bullet cameras with infrared night vision across wide open roads',
    ],
    localFaqs: [
      {
        q: 'Do you provide home CCTV and video door phone setup in Greater Noida West flats?',
        a: 'Yes, we regularly install indoor Wi-Fi/wired cameras, smart door locks, and 7-inch video door phones across Greater Noida West residential societies.',
      },
      {
        q: 'Can you deploy 64-channel CCTV systems for schools and warehouses in Greater Noida?',
        a: 'Yes, we engineer multi-NVR optical fiber surveillance networks with central monitoring consoles for campuses and industrial parks.',
      },
    ],
    matchingProjectIds: ['proj-5'],
    nearbyLocations: ['noida', 'ghaziabad', 'delhi', 'faridabad'],
  },
  {
    id: 'ghaziabad',
    slug: 'cctv-installation-in-ghaziabad',
    path: '/cctv-installation-in-ghaziabad',
    cityName: 'Ghaziabad',
    seoTitle: 'CCTV Installation in Ghaziabad | Indirapuram & Vaishali',
    seoDescription:
      'Expert CCTV installation in Ghaziabad across Indirapuram, Vaishali, Vasundhara, Raj Nagar Extension and Crossings Republik. Book a free survey.',
    h1: 'CCTV Installation in Ghaziabad',
    primaryKeyword: 'CCTV installation in Ghaziabad',
    secondaryKeywords: [
      'CCTV camera Indirapuram Vaishali',
      'CCTV installation Raj Nagar Extension',
      'Society CCTV AMC Ghaziabad',
    ],
    phone: '+91 87662 69731',
    hubs: ['Indirapuram', 'Vaishali', 'Vasundhara', 'Raj Nagar Extension', 'Crossings Republik'],
    localIntro:
      'Garuda Security Services provides fast, clean CCTV installation in Ghaziabad for residential societies, independent houses, clinics, and commercial hubs in Indirapuram, Vaishali, Vasundhara, Raj Nagar Extension, and Crossings Republik.',
    requirements: [
      'Main-gate, stilt-parking, and lift lobby CCTV coverage for Ghaziabad RWAs and builder floors',
      'Clinic & hospital corridor dome surveillance paired with fire alarm integration',
      'UPS power-backup integration for uninterrupted recording during local voltage fluctuations',
      'Mobile app live view setup for working professionals and shop owners',
    ],
    localFaqs: [
      {
        q: 'Do you cover Indirapuram, Vaishali, and Raj Nagar Extension for same-day CCTV visits?',
        a: 'Yes, our NCR technicians cover all major residential and commercial pockets of Ghaziabad including Indirapuram, Vaishali, Vasundhara, Raj Nagar Extension, and Crossings Republik.',
      },
      {
        q: 'Do you offer CCTV AMC for residential housing societies in Ghaziabad?',
        a: 'Yes, we provide scheduled preventive maintenance, lens cleaning, and priority breakdown support for housing societies and RWAs.',
      },
    ],
    matchingProjectIds: ['proj-4'],
    nearbyLocations: ['noida', 'delhi', 'greater-noida', 'faridabad'],
  },
  {
    id: 'gurugram',
    slug: 'cctv-installation-in-gurugram',
    path: '/cctv-installation-in-gurugram',
    cityName: 'Gurugram',
    seoTitle: 'CCTV Installation in Gurugram | Corporate & Home Security',
    seoDescription:
      'Enterprise CCTV installation in Gurugram (Gurgaon) across Cyber City, DLF Phase 1-5, Golf Course Road, Sohna Road and Udyog Vihar.',
    h1: 'CCTV Installation in Gurugram (Gurgaon)',
    primaryKeyword: 'CCTV installation in Gurugram',
    secondaryKeywords: [
      'CCTV installation in Gurgaon',
      'Corporate CCTV Cyber City Udyog Vihar',
      'Access control and biometrics Gurugram',
    ],
    phone: '+91 87662 69731',
    hubs: ['Cyber City', 'Golf Course Road', 'DLF Phase 1-5', 'Sohna Road', 'Udyog Vihar', 'MG Road'],
    localIntro:
      'From corporate offices in Cyber City and manufacturing hubs in Udyog Vihar to luxury residences on Golf Course Road and Sohna Road, Garuda Security Services delivers engineered CCTV installation in Gurugram with structured networking and access control.',
    requirements: [
      'Enterprise PoE NVR architectures, server rack cable management, and multi-floor IP coverage',
      'Touchless facial recognition attendance and RFID/EM lock door access control for corporate teams',
      'Discreet 4K villa perimeter cameras and smart home lock automation for DLF & Golf Course Road homes',
      'Automatic boom barrier and loading-bay surveillance for Udyog Vihar & Manesar facilities',
    ],
    localFaqs: [
      {
        q: 'Do you handle both Cyber City corporate offices and DLF residential homes in Gurugram?',
        a: 'Yes, we deliver enterprise IP CCTV & biometric access control for offices as well as discreet 4K home security and smart door phones for Gurugram residences.',
      },
      {
        q: 'Can you integrate CCTV with existing corporate HR attendance and door access systems?',
        a: 'Yes, we install biometric & RFID door access control terminals with HRMS attendance export alongside IP camera surveillance.',
      },
    ],
    matchingProjectIds: ['proj-2'],
    nearbyLocations: ['delhi', 'faridabad', 'noida', 'greater-noida'],
  },
  {
    id: 'faridabad',
    slug: 'cctv-installation-in-faridabad',
    path: '/cctv-installation-in-faridabad',
    cityName: 'Faridabad',
    seoTitle: 'CCTV Installation in Faridabad | Factory, Shop & Home Setup',
    seoDescription:
      'Reliable CCTV installation in Faridabad covering Sector 15, Sector 16, NIT Faridabad, Greater Faridabad Sector 81 and industrial areas.',
    h1: 'CCTV Installation in Faridabad',
    primaryKeyword: 'CCTV installation in Faridabad',
    secondaryKeywords: [
      'Factory CCTV installation Faridabad',
      'CCTV camera Sector 15 NIT Faridabad',
      'Commercial CCTV Greater Faridabad',
    ],
    phone: '+91 87662 69731',
    hubs: ['Sector 15', 'Sector 16', 'NIT Faridabad', 'Greater Faridabad Sector 81', 'Greenfield'],
    localIntro:
      'Garuda Security Services serves industrial plants, retail markets, schools, and residential colonies with dependable CCTV installation in Faridabad across NIT Faridabad, Sectors 15–16, Greenfield, and Greater Faridabad.',
    requirements: [
      'Heavy-duty IP67 dust-proof cameras and conduit cabling for Faridabad manufacturing units',
      'Audio-enabled 4K billing counter cameras and burglar alarms for retail stores and showrooms',
      'Biometric worker attendance machines with shift export for factories and workshops',
      'Home and gated society surveillance with reliable night vision and UPS backup',
    ],
    localFaqs: [
      {
        q: 'Do you provide factory and industrial CCTV installation in Faridabad?',
        a: 'Yes, we install heavy-duty outdoor IP67 cameras, long-range perimeter PTZ systems, and factory biometric attendance terminals across Faridabad.',
      },
      {
        q: 'Can I book a site survey in NIT Faridabad or Greater Faridabad Sector 81?',
        a: 'Yes, call our Faridabad line or submit the site survey form to schedule an on-site camera placement inspection.',
      },
    ],
    matchingProjectIds: ['proj-6'],
    nearbyLocations: ['delhi', 'gurugram', 'noida', 'ghaziabad'],
  },
];

export const STATIC_PAGES_SEO = {
  servicesIndex: {
    path: '/services',
    title: 'Security & CCTV Services in Delhi NCR | Garuda Security Services',
    description:
      'Explore CCTV installation, repair, AMC, biometric access control, video door phones, home alarms and smart home automation across Delhi NCR.',
  },
  products: {
    path: '/products',
    title: 'CCTV Cameras, NVR, Biometrics & Security Hardware | Garuda Security',
    description:
      'Browse genuine Hikvision, CP Plus, Dahua, Godrej, Honeywell and Bosch 4K cameras, PoE NVRs, video door phones and biometric access locks.',
  },
  projects: {
    path: '/projects',
    title: 'Completed CCTV & Security Projects in Delhi NCR | Garuda Security',
    description:
      'Inspect completed residential, corporate, warehouse, hospital, school and retail CCTV installations across Delhi, Noida, Gurugram, Ghaziabad and Faridabad.',
  },
  blogIndex: {
    path: '/blog',
    title: 'CCTV & Security System Buying Guides | Garuda Security Services',
    description:
      'Read expert buying guides on 4K IP vs HD cameras, touchless biometric attendance and commercial fire safety compliance in India.',
  },
  contact: {
    path: '/contact',
    title: 'Contact Garuda Security Services | Book a Free CCTV Site Survey',
    description:
      'Contact Garuda Security Services at E-70, DCM Colony, Nathupura, Delhi - 110084 for CCTV installation, repair, AMC and access control site surveys across Delhi NCR.',
  },
  privacyPolicy: {
    path: '/privacy-policy',
    title: 'Privacy Policy | Garuda Security Services',
    description: 'Privacy policy describing how Garuda Security Services collects and handles site survey and enquiry details.',
  },
  termsOfService: {
    path: '/terms-of-service',
    title: 'Terms of Service | Garuda Security Services',
    description: 'Terms of service for CCTV installation, hardware supply, warranty and maintenance enquiries with Garuda Security Services.',
  },
};
