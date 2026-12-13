// All site content lives here. Edit this file to update the website.

export const profile = {
  name: 'Sabbir H. Mitul',
  fullName: 'Engr. Md. Sabbir Hosen',
  title: 'Environmental Researcher | Climate Action Lead',
  tagline:
    'I use environmental chemistry, materials science and machine learning to solve water, air and waste problems in Bangladesh.',
  photo: '/img/sabbir.webp',
  email: 'sabbirhmitul@gmail.com',
  location: 'Dhaka, Bangladesh',
  whatsapp: '+8801742299472',
  bannerTitle: 'Researcher, Influencer',
  bannerAreas: [
    'Environmental Chemistry',
    'Computational analysis',
    'Lab to industrial & business implementation',
  ],
  cv: '',
  videoId: 'NXdZgvn117g', // YouTube video shown in the About section
  goal:
    'My goal is to develop capacity for solving environmental issues for a better economic, green and healthy future. Because of my activities, I attended a National Press Conference as a Youth Leader of Bangladesh.', // add a link to your CV PDF here, e.g. '/cv/CV-Sabbir.pdf'
  about: [
    'I am a Research Assistant in the Fiber & Polymer Division at the Bangladesh Council of Scientific and Industrial Research (BCSIR). I also founded RISY Lab, a youth research team, and co-founded FILTER Bangladesh.',
    'My work connects lab experiments with data. I develop adsorbents and biocomposites from industrial and agricultural waste, assess heavy metal and water quality risks, and build machine learning and GIS models for water quality and PM2.5 exposure.',
    'I am now seeking PhD and research assistant opportunities in environmental engineering, water quality, air pollution and sustainable materials.',
  ],
  stats: [
    { value: '9+', label: 'Publications' },
    { value: '90+', label: 'Citations' },
    { value: '5+', label: 'Conference papers' },
  ],
};

export const links = {
  scholar: 'https://scholar.google.com/citations?user=dD2T9xMAAAAJ&hl=en',
  researchgate: 'https://www.researchgate.net/profile/Engr-Md-Sabbir-Hosen',
  linkedin: 'https://www.linkedin.com/in/sabbirhmitul/',
  github: 'https://github.com/sabbirHmitul',
  youtube: 'https://www.youtube.com/@sabbirhmitul',
  facebook: 'https://www.facebook.com/sabbirhmitul',
  twitter: 'https://twitter.com/sabbirHmitul',
  risy: 'https://risy-lab.vercel.app/',
};

// Card pictures: 3:2 shape, upload at 1200 x 800 px into public/img/cards/
export const interests: { title: string; text: string; icon: string; skills?: string[]; image?: string; link?: { label: string; url: string } }[] = [
  {
    title: 'Machine Learning Models for Water Quality Assessment',
    text: '',
    skills: ['Regression ML', 'Data analysis', 'Water chemical analysis', 'ICP-MS'],
    icon: 'droplets',
    image: '/img/cards/ml-water-quality.webp',
  },
  {
    title: 'Waste to Bio-materials',
    text: '',
    skills: ['Polymer synthesis', 'Chemical wet lab', 'Material performance analysis', 'Result interpretation'],
    icon: 'recycle',
    image: '/img/cards/waste-to-biomaterials.webp',
  },
  {
    title: 'RECP Expert for Plastic Manufacturing Industries',
    text: '',
    skills: ['Process optimization', 'LCA', 'Carbon calculation', 'Energy savings'],
    icon: 'factory',
    image: '/img/cards/recp-expert.webp',
    link: { label: 'Department of Environment, Bangladesh report', url: 'https://www.plasticpath.org/page/national-expert-recp.html' },
  },
  {
    title: 'Polymers & Recycling',
    text: '',
    skills: ['Solvent', 'LCA', 'Testing equipment'],
    icon: 'layers',
    image: '/img/cards/polymers-recycling.webp',
  },
];

// "Challenges taken" cards
export const challenges: { title: string; icon: string; url?: string; skills?: string[] }[] = [
  {
    title: 'Live monitoring of water quality for smart fish farming',
    icon: 'fish',
    skills: ['Machine learning', 'Water sensors', 'Agriculture', 'App development', 'UI/UX'],
  },
  {
    title: 'Tannery waste to biofuel & piloting',
    icon: 'fuel',
    skills: ['Tannery waste', 'Hydrothermal liquefaction', 'LCA', 'TA', 'ASPEN process simulation'],
  },
  { title: 'Developing RISY Lab as an independent research organization', icon: 'lab', url: 'https://risy-lab.vercel.app/' },
];

export type Publication = {
  title: string;
  venue: string;
  year?: number;
  url: string;
  doi?: string;
  role?: string;
  tag?: string;
  image?: string;
};

export const publications: Publication[] = [
  {
    title:
      'Water Quality Index, Pollution, and Ecological Risk Assessment of the Meghna River, Bangladesh: A Machine Learning-Based Predictive Approach',
    venue: 'Journal of Environmental Chemical Engineering',
    year: 2026,
    url: 'https://doi.org/10.1016/j.jece.2026.125777',
    doi: '10.1016/j.jece.2026.125777',
    role: 'Second author',
    tag: 'New',
    image: '/img/pubs/wqi-machine-learning.webp',
  },
  {
    title:
      'Tannery shaving dust based charcoal blended adsorbent for efficient heavy metal remediation: an experimental and machine learning approach',
    venue: 'Case Studies in Chemical and Environmental Engineering',
    year: 2025,
    url: 'https://doi.org/10.1016/j.cscee.2025.101256',
    doi: '10.1016/j.cscee.2025.101256',
    role: 'First author',
    tag: 'Q1',
    image: '/img/pubs/adsorbent-heavy-metal.webp',
  },
  {
    title:
      'Fabrication of tannic acid-functionalized sugarcane fiber reinforced chitosan based biocomposite sheet: a sustainable antibacterial solution for shoe insoles',
    venue: 'Bioresource Technology Reports',
    year: 2025,
    url: 'https://doi.org/10.1016/j.biteb.2025.102422',
    doi: '10.1016/j.biteb.2025.102422',
    role: 'First author',
    tag: 'Q1',
    image: '/img/pubs/biocomposite-shoe-insoles.webp',
  },
  {
    title:
      'Multi-compartmental risk assessment of heavy metal contamination in soil, plants, and wastewater: a model from Industrial Gazipur, Bangladesh',
    venue: 'Environmental Monitoring and Assessment',
    year: 2025,
    url: 'https://doi.org/10.1007/s10661-025-13818-9',
    doi: '10.1007/s10661-025-13818-9',
    role: 'Co-author',
    tag: 'Q2',
    image: '/img/pubs/heavy-metal-gazipur.webp',
  },
  {
    title: 'Chitosan-Based Antimicrobial Films for Plastic Packaging',
    venue: 'Cleaner Chemical Engineering',
    year: 2025,
    url: 'https://doi.org/10.1016/j.clce.2025.100157',
    doi: '10.1016/j.clce.2025.100157',
    role: 'Co-author',
    image: '/img/pubs/chitosan-antimicrobial-films.webp',
  },
  {
    title: 'Chitosan-Based Hydrogel for Potential Biomedical Applications',
    venue: 'Dhaka University Journal of Science',
    year: 2025,
    url: 'https://doi.org/10.3329/dujs.v73i1.81284',
    doi: '10.3329/dujs.v73i1.81284',
    image: '/img/pubs/chitosan-hydrogel.webp',
  },
  {
    title: 'Recovery of polyvinyl chloride from single-use waste banner: a cleaner recycling strategy',
    venue: 'Bangladesh Journal of Scientific and Industrial Research',
    url: 'https://doi.org/10.3329/bjsir.v61i2.88247',
    doi: '10.3329/bjsir.v61i2.88247',
    role: 'First author',
    image: '/img/pubs/pvc-waste-banner.webp',
  },
  {
    title:
      'Sustainable and Eco-Friendly Development of Tannery Solid Waste Based Chitosan/Egg Shell Antibacterial Composite Sheets',
    venue: 'Sustainable Design and Construction, ICACE 2024 (Springer Nature)',
    url: 'https://doi.org/10.1007/978-981-95-1630-8_16',
    doi: '10.1007/978-981-95-1630-8_16',
    image: '/img/pubs/chitosan-eggshell-composite.webp',
  },
  {
    title: 'Biodegradable and Flexible Composite Sheet from Tannery Solid Wastes',
    venue: 'Polymer Composites (Wiley)',
    year: 2023,
    url: 'https://doi.org/10.1002/pc.27644',
    doi: '10.1002/pc.27644',
    image: '/img/pubs/tannery-composite-sheet.webp',
  },
];

export const conferences = [
  {
    title:
      'Machine Learning-Based PM2.5 Prediction and Spatial Downscaling for Health-Risk Prioritization in SME Industrial Areas',
    venue: 'ICChE International Conference, BUET',
    year: 2026,
  },
  {
    title:
      'Impact of LULC Changes on Land Surface Temperature (LST) Using Remote Sensing and GIS in Tongi, Bangladesh',
    venue: 'ICCE International Conference, BUET',
    year: 2026,
  },
  {
    title: 'Conversion and Characterization of Bio-Diesel from Tannery Solid Waste',
    venue: 'ICTSE 2024, BUTEX',
    year: 2024,
    url: 'https://www.researchgate.net/publication/381096428_Conversion_and_Characterization_of_Bio-Diesel_from_Tannery_Solid_Waste',
  },
  {
    title:
      'Biodegradable and Antibacterial Chitosan Based Tannic Acid Coated Cellulosic Composite Film for Wound Dressing',
    venue: 'ICME 2023, BUET',
    year: 2023,
    url: 'https://www.researchgate.net/publication/376787503_Biodegradable_and_Antibacterial_Chitosan_Based_Tannic_Acid_Coated_Cellulosic_Composite_Film_for_Wound_Dressing',
  },
  {
    title:
      'Fabrication and Performance Analysis of Composite from Tannery Solid Waste and Sugarcane Fibre: An Approach for Toxic Dye Removal',
    venue: 'BCSIR Congress 2023',
    year: 2023,
    url: 'https://www.researchgate.net/publication/381162881_Fabrication_and_Performance_Analysis_of_Composite_from_Tannery_Solid_Waste_and_Sugarcane_Fibre_An_Approach_for_Toxic_Dye_Removal',
  },
];

export const experience: { role: string; org: string; url?: string; period?: string; text: string }[] = [
  {
    role: 'Research Assistant',
    org: 'Fiber & Polymer Division, BCSIR',
    url: 'https://bcsir.gov.bd/',
    period: 'Jun 2024 to present',
    text: '(SRG-243323) Ministry of Science and Technology, Bangladesh funded project: polymer recovery, PVC recycling from waste banners, water chemistry and analytical equipment.',
  },
  {
    role: 'Founder & Research Lead',
    org: 'RISY Lab',
    url: 'https://risy-lab.vercel.app/',
    period: 'Jan 2023 to present',
    text: 'Leads the research and innovation team for youth development, building the capacity to create a clean and healthy future.',
  },
  {
    role: 'Co-founder',
    org: 'FILTER Bangladesh',
    url: 'https://www.filterbangladesh.com/',
    period: 'Dec 2025 to present',
    text: 'Youth innovation work on plastic waste and environmental solutions.',
  },
  {
    role: 'RECP Trainer',
    org: 'Awarded by UNIDO and the Department of Environment (DoE), Bangladesh',
    period: '2026',
    text: 'Resource Efficient and Cleaner Production training. Took part in Bangladesh EPR plastics policy work.',
  },
  {
    role: 'Research Assistant (Laboratory of Environmental Health and Ecotoxicology)',
    org: 'Department of Environmental Sciences, Jahangirnagar University, Bangladesh',
    period: 'Jun 2023 to Jun 2024',
    text: 'Water and risk analysis, data modeling, antimicrobial resistance testing and microbiology lab work.',
  },
  {
    role: 'Management Trainee Officer',
    org: 'Edison Footwear Ltd',
    period: 'Apr 2022 to Apr 2023',
    text: 'Footwear production and materials.',
  },
];

export const education: { degree: string; school: string; note?: string; noteUrl?: string }[] = [
  {
    degree: 'M.Sc. in Environmental Science',
    school: 'Jahangirnagar University (JU)',
    note: 'Thesis: Fabricating an adsorbent for wastewater treatment (WWT) and machine learning models to predict unknown new samples.',
    noteUrl: 'https://doi.org/10.1016/j.cscee.2025.101256',
  },
  {
    degree: 'B.Sc. in Engineering',
    school: 'Khulna University of Engineering & Technology (KUET)',
    note: 'Thesis: Fabricating chitosan based antibacterial biomaterials for footwear applications.',
    noteUrl: 'https://doi.org/10.1016/j.biteb.2025.102422',
  },
];

export const memberships = [
  'Young Water Professional, International Water Association (IWA)',
  'Permanent Member, Bangladesh Red Crescent Society',
  'Former Vice President, Leather Engineering Association (KUET)',
];

export const skills = [
  'Machine learning (Python)',
  'GIS & remote sensing',
  'Google Earth Engine',
  'ASPEN process simulation',
  'AAS & FTIR analysis',
  'Adsorption studies',
  'Biocomposite fabrication',
  'Risk assessment',
  'AutoCAD',
  'Adobe Illustrator & Photoshop',
];

// Banner slider. Add your banner images to public/img/banners/ and list them here.
// Best size: 1920 x 640 px (3:1). Slides change every 5 seconds.
export const banners = [
  { src: '/img/banners/banner-1.webp', alt: 'Sabbir H Mitul banner' },
  { src: '/img/banners/banner-2.webp', alt: 'Sabbir H Mitul banner 2' }, // solid colour placeholder, replace with a photo
];

// 2 x 2 photo grid on the right of the banner (PC and tablet). Leave '' to show a placeholder tile.
// Best size: 800 x 600 px (4:3). Put files in public/img/banners/grid/
export const bannerPhotos: { src: string; alt: string }[] = [
  { src: '/img/banners/grid/photo-1.webp', alt: 'Sabbir H Mitul at the national RECP expert programme' },
  { src: '/img/banners/grid/photo-2.webp', alt: 'UNYSA Bangladesh team' },
  { src: '', alt: 'Photo 3' },
  { src: '/img/banners/grid/photo-4.webp', alt: 'Sabbir H Mitul doing a titration in the chemistry lab' },
];
