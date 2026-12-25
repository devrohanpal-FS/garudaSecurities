export const BLOG_CATEGORIES = [
  {
    key: 'cctv-camera-installation',
    name: 'CCTV Camera Installation',
    shortName: 'CCTV Surveillance',
    description:
      'Buying guides, camera placement tips, IP vs analog comparisons, 4K setups, troubleshooting, and AMC checklists for Delhi NCR.',
    servicePath: '/cctv-installation/',
    serviceLabel: 'CCTV Camera Installation Services',
    ctaLabel: 'Get a Free CCTV Installation Consultation',
    ctaService: 'CCTV Camera Installation',
  },
  {
    key: 'audio-video-door-phones',
    name: 'Audio & Video Door Phones',
    shortName: 'Door Phones',
    description:
      'Home and builder-floor VDP guides, audio vs video comparisons, smart doorbells, apartment intercoms, and remote gate unlock wiring.',
    servicePath: '/audio-video-door-phones/',
    serviceLabel: 'Audio & Video Door Phone Services',
    ctaLabel: 'Book a Video Door Phone Installation',
    ctaService: 'Video Door Phone',
  },
  {
    key: 'smart-home-integration',
    name: 'Smart Home Integration',
    shortName: 'Smart Home',
    description:
      'Smart home automation fundamentals, digital door locks, Alexa & Google Home integration, mobile security apps, and villa setups.',
    servicePath: '/smart-home-integration/',
    serviceLabel: 'Smart Home Integration Services',
    ctaLabel: 'Request a Smart Home Automation Quote',
    ctaService: 'Other Available Services',
  },
  {
    key: 'biometric-attendance-systems',
    name: 'Biometric Attendance Systems',
    shortName: 'Biometrics & Access',
    description:
      'Office and factory attendance machines, fingerprint vs face recognition, touchless terminals, HR payroll sync, and door access control.',
    servicePath: '/biometric-attendance-systems/',
    serviceLabel: 'Biometric Attendance Systems',
    ctaLabel: 'Get a Biometric Attendance System Consultation',
    ctaService: 'Biometric Attendance',
  },
];

export const getCategoryMeta = (categoryKeyOrName) =>
  BLOG_CATEGORIES.find(
    (c) => c.key === categoryKeyOrName || c.name === categoryKeyOrName
  ) || BLOG_CATEGORIES[0];

export const BLOG_IMAGES = {
  cctvHome: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1000&q=80&fm=webp',
  cctvVilla: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80&fm=webp',
  cctvOffice: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80&fm=webp',
  cctvWarehouse: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1000&q=80&fm=webp',
  cctvRepair: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1000&q=80&fm=webp',
  cctvAmc: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80&fm=webp',
  cctvSociety: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80&fm=webp',
  doorPhone: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1000&q=80&fm=webp',
  smartHome: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80&fm=webp',
  biometric: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80&fm=webp',
  serverRack: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80&fm=webp',
  factory: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80&fm=webp',
};
