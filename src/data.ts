import { NavItem, CSRBox, ServiceBox, OfficialCard, JourneyStat, Contributor, TalukInfo } from './types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', labelTa: 'முகப்பு' },
  { id: 'about', label: 'About Us', labelTa: 'எங்களைப் பற்றி' },
  { id: 'join', label: 'Join Us', labelTa: 'இணையுங்கள்' },
  { id: 'projects', label: 'Projects', labelTa: 'திட்டங்கள்' },
  { id: 'contributors', label: 'Our Contributors', labelTa: 'பங்களிப்பாளர்கள்' },
  { id: 'gallery', label: 'Gallery', labelTa: 'புகைப்படங்கள்' },
  { id: 'contact', label: 'Contact Us', labelTa: 'தொடர்புக்கு' },
];

export const ABOUT_SOCIETY = {
  title: 'About Our Society',
  titleTa: 'நமது சங்கத்தைப் பற்றி',
  paragraphs: [
    'Thoothukudi District Welfare Society (TDWS) was established as a premier non-profit organization under district administration patronage. We act as a critical bridging catalyst, channeling Corporate Social Responsibility (CSR) funds, private philanthropy, and government initiatives directly into impactful grassroot community development projects across Thoothukudi.',
    'Our core mission revolves around modernizing rural infrastructure, boosting educational standards for underprivileged children, elevating local public health amenities, and promoting sustainable agriculture. Through absolute transparency, systematic execution, and professional coordination, we ensure that every community contribution transforms lives and seeds permanent regional progress.',
    'With the leadership of the District Collector and actively supported by administrative heads and corporate citizens, the society serves as a unified platform. We focus on empowering vulnerable coastal groups, salt pan laborers, and dryland farming communities, leading Thoothukudi toward a modern, equitable, and sustainable future.'
  ],
  paragraphsTa: [
    'தூத்துக்குடி மாவட்ட நலச் சங்கம் (TDWS) மாவட்ட நிர்வாகத்தின் கீழ் செயல்படும் ஒரு முதன்மையான இலாப நோக்கற்ற அமைப்பாகும். கார்ப்பரேட் சமூகப் பொறுப்பு (CSR) நிதி, தனியார் அறக்கொடைகள் மற்றும் அரசு திட்டங்களை ஒருங்கிணைத்து தூத்துக்குடி மாவட்டம் முழுவதும் உள்ள அடித்தட்டு மக்களின் வளர்ச்சித் திட்டங்களுக்கு கொண்டு சேர்ப்பதில் முக்கியப் பங்கு வகிக்கிறோம்.',
    'கிராமப்புற உள்கட்டமைப்பை நவீனப்படுத்துதல், பின்தங்கிய குழந்தைகளின் கல்வித் தரத்தை உயர்த்துதல், பொது சுகாதார வசதிகளை மேம்படுத்துதல் மற்றும் நிலையான விவசாயத்தை ஊக்குவிப்பது எங்களின் முக்கிய நோக்கமாகும். முழுமையான வெளிப்படைத்தன்மை மற்றும் முறையான செயலாக்கத்துடன், பங்களிப்பாளர்களின் ஒவ்வொரு ரூபாயும் தகுதியான மக்களைச் சென்றடைவதை உறுதி செய்கிறோம்.',
    'மாவட்ட ஆட்சியரின் தலைமையில், அரசு அதிகாரிகள் மற்றும் முன்னணி நிறுவனங்களின் கூட்டுப் பங்களிப்புடன் இந்த சங்கம் இயங்குகிறது. கடலோரப் பகுதிகள், உப்புளத் தொழிலாளர்கள் மற்றும் விவசாயக் குடும்பங்களின் வாழ்வாதாரத்தை மேம்படுத்தி, தூத்துக்குடி மாவட்டத்தை ஒரு முன்மாதிரி மாவட்டமாக மாற்றுவதே எங்கள் லட்சியம்.'
  ]
};

export const CSR_INTRO = {
  title: 'What is CSR?',
  titleTa: 'கார்ப்பரேட் சமூகப் பொறுப்பு (CSR) என்றால் என்ன?',
  description: 'India is one of the first countries to mandate Corporate Social Responsibility (CSR) by law, promoting inclusive growth and responsible corporate participation in national development.',
  descriptionTa: 'இந்தியாவில் கார்ப்பரேட் சமூகப் பொறுப்பு (CSR) சட்டம் மூலம் கட்டாயமாக்கப்பட்டுள்ளது. இது உள்ளடக்கிய வளர்ச்சி மற்றும் தேசிய முன்னேற்றத்தில் நிறுவனங்களின் பொறுப்பான பங்களிப்பை ஊக்குவிக்கிறது.'
};

export const CSR_BOXES: CSRBox[] = [
  {
    title: 'Legal Framework',
    titleTa: 'சட்ட கட்டமைப்பு',
    description: 'CSR in India is governed by the Companies Act, 2013 under Section 135.',
    descriptionTa: 'இந்தியாவில் CSR செயல்பாடுகள் 2013-ஆம் ஆண்டின் நிறுவனங்கள் சட்டத்தின் 135-வது பிரிவின் கீழ் நிர்வகிக்கப்படுகின்றன.',
    details: [
      'CSR provisions apply to companies meeting any one of these criteria in the preceding financial year:',
      'Net worth of ₹500 crore or more',
      'Turnover of ₹1,000 crore or more',
      'Net profit of ₹5 crore or more',
      'Eligible companies must form a dedicated CSR Committee to oversee activities.'
    ]
  },
  {
    title: 'CSR Spending Requirement',
    titleTa: 'CSR நிதி ஒதுக்கீடு',
    description: 'Eligible companies must spend at least 2% of their average net profits.',
    descriptionTa: 'தகுதியான நிறுவனங்கள் தங்களது கடந்த மூன்று நிதியாண்டுகளின் சராசரி நிகர லாபத்தில் குறைந்தது 2%-ஐ ஒதுக்க வேண்டும்.',
    details: [
      'Calculated based on the net profits of the previous three financial years.',
      'If the required amount is not spent, the company must specify detailed reasons in its Board Report.',
      'Unspent amounts, in certain cases, must be transferred to government-prescribed funds within specified timelines as per the Act.'
    ]
  },
  {
    title: 'Areas of CSR Activities',
    titleTa: 'பங்களிப்புத் துறைகள்',
    description: 'CSR activities must fall under Schedule VII of the Companies Act.',
    descriptionTa: 'CSR பணிகள் நிறுவனங்கள் சட்டத்தின் அட்டவணை VII-இன் கீழ் பட்டியலிடப்பட்டுள்ள துறைகளைச் சார்ந்திருக்க வேண்டும்:',
    details: [
      'Education and skill development initiatives',
      'Healthcare, sanitation, and clean drinking water',
      'Environmental sustainability and ecological balance',
      'Rural development and community infrastructure',
      'Women empowerment and promoting gender equality',
      'Poverty alleviation and disaster relief support'
    ]
  }
];

export const SERVICES_INTRO = {
  title: 'Services',
  titleTa: 'சேவைகள்',
  quote: 'Providing Humanist services to all people is what we do',
  quoteTa: 'அனைத்து மக்களுக்கும் மனிதநேய சேவைகளை வழங்குவதே எங்களின் உன்னத பணி'
};

export const SERVICES_BOXES: ServiceBox[] = [
  {
    id: 'education',
    title: 'Education',
    titleTa: 'கல்விப் பணி',
    description: 'Creating awareness and improvement. We build smart classrooms, distribute essential learning materials, and offer special scholarships to underprivileged children to drive positive, high-quality educational changes in the district.',
    descriptionTa: 'விழிப்புணர்வு மற்றும் முன்னேற்றம் ஏற்படுத்துதல். பின்தங்கிய மாணவர்களுக்கு ஸ்மார்ட் வகுப்பறைகள், கல்வி உபகரணங்கள் மற்றும் கல்வி உதவித்தொகை வழங்கி கல்வித் தரத்தை உயர்த்துகிறோம்.',
    iconName: 'GraduationCap'
  },
  {
    id: 'health',
    title: 'Public Health and Hospital',
    titleTa: 'பொது சுகாதாரம் மற்றும் மருத்துவமனை',
    description: 'Creating awareness and improvement. We conduct rural medical camps, supply advanced equipment to government hospitals, and organize awareness campaigns to ensure high-quality and affordable health resources for all.',
    descriptionTa: 'விழிப்புணர்வு மற்றும் மருத்துவ முகாம்கள். கிராமப்புற மருத்துவ முகாம்கள் நடத்துதல், அரசு மருத்துவமனைகளுக்கு உபகரணங்கள் வழங்குதல் மற்றும் சுகாதார விழிப்புணர்வை ஏற்படுத்துதல்.',
    iconName: 'HeartPulse'
  },
  {
    id: 'agriculture',
    title: 'Agriculture and rural development',
    titleTa: 'விவசாயம் மற்றும் கிராமப்புற மேம்பாடு',
    description: 'Creating awareness and improvement. We introduce sustainable farming technologies, construct check-dams, restore rural ponds, and run educational programs to elevate crop yields and secure regional farming livelihoods.',
    descriptionTa: 'நிலையான விவசாயம் மற்றும் நீர் மேலாண்மை. நவீன விவசாய தொழில்நுட்பங்கள், தடுப்பணைகள் கட்டுதல் மற்றும் நீர்நிலைகளைப் புதுப்பித்து கிராமப்புற வாழ்வாதாரத்தை மேம்படுத்துதல்.',
    iconName: 'Sprout'
  }
];

export const DISTRICT_PROFILE = {
  title: 'District Profile',
  titleTa: 'மாவட்ட சுயவிவரம்',
  paragraphs: [
    'Thoothukudi, also known as Tuticorin, is a historic coastal city in southern Tamil Nadu, globally renowned as the "Pearl City" due to its centuries-old history of traditional pearl fishing. Situated along the Gulf of Mannar, the district serves as an industrial powerhouse, hosting a vibrant, major deep-sea VOC Port, massive thermal power projects, chemical industries, and salt production pans that account for over 70% of Tamil Nadu\'s salt output. It is a vital commercial gateway connecting international shipping lanes to the Indian mainland.',
    'Beyond industrial dominance, Thoothukudi boasts a rich cultural and agricultural heritage. The district is nurtured by the holy Thamirabarani River, feeding fertile agricultural zones, and is decorated by famous historical monuments like the Tiruchendur Murugan Temple and Ettayapuram (the birthplace of the legendary poet Subramania Bharati). Its industrious people, unique coastal ecology, and strategic geographic location combine to make Thoothukudi a highly dynamic district with boundless potential for inclusive social development.'
  ],
  paragraphsTa: [
    'முத்துநகரம் என்று அழைக்கப்படும் தூத்துக்குடி, தென் தமிழகத்தின் வரலாற்றுச் சிறப்புமிக்க கடலோர மாவட்டமாகும். பல நூற்றாண்டுகால பாரம்பரிய முத்து குளிக்கும் வரலாற்றின் காரணமாக இப்பெயர் பெற்றது. மன்னார் வளைகுடாவில் அமைந்துள்ள இந்நகரம், நாட்டின் முக்கிய கடல்வழி நுழைவாயிலான வ.உ.சிதம்பரனார் துறைமுகம், அனல் மின் திட்டங்கள், இரசாயனத் தொழிற்சாலைகள் மற்றும் தமிழகத்தின் 70% உப்பு தேவையைப் பூர்த்தி செய்யும் உப்புளங்களைக் கொண்ட ஒரு பெரும் தொழில்துறை மையமாகத் திகழ்கிறது.',
    'தொழில்துறைக்கு இணையாக, தூத்துக்குடி ஆன்மீகம், கலாச்சாரம் மற்றும் விவசாயத்திலும் செழித்தோங்குகிறது. தாமிரபரணி ஆற்றின் பாசனத்தால் வளம்பெறும் விவசாய நிலங்களையும், திருச்செந்தூர் முருகன் கோவில், மகாகவி பாரதியார் பிறந்த எட்டயபுரம் போன்ற வரலாற்றுச் சிறப்புமிக்க இடங்களையும் கொண்டுள்ளது. உழைப்பால் உயர்ந்த மக்கள், தனித்துவமான கடலோரப் பகுதி மற்றும் புவியியல் அமைப்பு தூத்துக்குடியை சமூக மற்றும் பொருளாதார வளர்ச்சியில் தொடர்ந்து முன்னிலைப்படுத்துகிறது.'
  ]
};

export const PRESIDENT_MESSAGE = {
  title: 'President\'s Message',
  titleTa: 'தலைவரின் செய்தி',
  designation: 'District Collector of Thoothukudi & President of TDWS',
  designationTa: 'தூத்துக்குடி மாவட்ட ஆட்சியர் மற்றும் தலைவா், TDWS',
  message: [
    'As the President of the Thoothukudi District Welfare Society, it is my privilege to lead an organization dedicated to the holistic advancement of our district. Our primary goal is to establish a seamless, credible framework that bridges corporate social intent with actual, pressing grassroots requirements. We are working diligently to channel corporate resources into structural rural development, educational empowerment, high-grade public healthcare, and sustainable agriculture.',
    'Through the active support of administrative officers, local bodies, and responsible corporate citizens like SPIC, VOC Port Authority, and major IT partners, we have successfully implemented crucial projects that benefit thousands. We invite all corporate entities, social contributors, and citizens to join hands with us as we transparently build a happier, healthier, and highly prosperous Thoothukudi.'
  ],
  messageTa: [
    'தூத்துக்குடி மாவட்ட நலச் சங்கத்தின் தலைவர் என்ற முறையில், நமது மாவட்டத்தின் ஒட்டுமொத்த வளர்ச்சிக்காக அர்ப்பணிக்கப்பட்ட இந்த அமைப்பை வழிநடத்துவதில் பெருமகிழ்ச்சி அடைகிறேன். எங்களின் முதன்மை நோக்கம் கார்ப்பரேட் நிறுவனங்களின் சமூக பங்களிப்பு நிதியை (CSR) தகுதியான, மிகவும் தேவைப்படும் அடித்தட்டு மக்களின் கிராமப்புற மேம்பாடு, கல்வி, சுகாதாரம் மற்றும் விவசாயத் திட்டங்களுக்கு வெளிப்படைத்தன்மையுடன் கொண்டு சேர்ப்பதே ஆகும்.',
    'அரசு அதிகாரிகள், உள்ளாட்சி அமைப்புகள் மற்றும் SPIC, வ.உ.சி துறைமுகம் போன்ற பொறுப்புள்ள கார்ப்பரேட் நிறுவனங்களின் துணையோடு, ஆயிரக்கணக்கான மக்கள் பயனடையும் முக்கியத் திட்டங்களை நாங்கள் செயல்படுத்தியுள்ளோம். தூத்துக்குடி மாவட்டத்தை வளம்மிக்கதாக மாற்ற அனைத்து நிறுவனங்களையும், சமூக ஆர்வலர்களையும் எங்களோடு கைகோர்க்க அன்புடன் அழைக்கிறேன்.'
  ]
};

export const OFFICIALS: OfficialCard[] = [
  {
    name: 'Shri. Vishu Mahajan, IAS',
    nameTa: 'திரு. விசு மகாஜன், இ.ஆ.ப.',
    role: 'President',
    roleTa: 'தலைவர்',
    designation: 'District Collector, Thoothukudi',
    designationTa: 'மாவட்ட ஆட்சியர், தூத்துக்குடி'
  },
  {
    name: 'Shri. K. Karthikeyan',
    nameTa: 'திரு. கோ. கார்த்திகேயன்',
    role: 'Vice President',
    roleTa: 'துணைத் தலைவர்',
    designation: 'District Revenue Officer, Thoothukudi',
    designationTa: 'மாவட்ட வருவாய் அலுவலர், தூத்துக்குடி'
  },
  {
    name: 'Smt. K. Sangamithra',
    nameTa: 'திருமதி. கே. சங்கமித்ரா',
    role: 'Secretary',
    roleTa: 'செயலாளர்',
    designation: 'Project Director, DRDA Tiruppur',
    designationTa: 'திட்ட இயக்குநர், DRDA திருப்பூர்'
  },
  {
    name: 'Shri. D.S. Duraimurugan',
    nameTa: 'திரு. து.செ. துரைமுருகன்',
    role: 'Treasurer',
    roleTa: 'பொருளாளர்',
    designation: 'Personal Assistant (General), Thoothukudi',
    designationTa: 'நேர்முக உதவியாளர் (பொது), தூத்துக்குடி'
  }
];

export const JOURNEY_STATS: JourneyStat[] = [
  {
    label: 'Total Projects',
    labelTa: 'மொத்த திட்டங்கள்',
    value: '3+',
    subtext: 'Completed & Active',
    color: 'from-blue-600 to-indigo-600'
  },
  {
    label: 'Ongoing Projects',
    labelTa: 'நடப்பு திட்டங்கள்',
    value: '2+',
    subtext: 'Under execution',
    color: 'from-teal-600 to-emerald-600'
  },
  {
    label: 'Completed Projects',
    labelTa: 'முடிவடைந்த திட்டங்கள்',
    value: '1',
    subtext: 'Successfully delivered',
    color: 'from-amber-600 to-orange-600'
  },
  {
    label: 'Total Project Value',
    labelTa: 'மொத்த திட்ட மதிப்பு',
    value: '₹1,28,16,838',
    subtext: 'CSR Funds deployed',
    color: 'from-rose-600 to-red-600'
  }
];

export const CONTRIBUTORS: Contributor[] = [
  { name: 'SPIC', logoType: 'spic', color: '#1B4D3E' },
  { name: 'VOC Port Trust', logoType: 'vocport', color: '#005A9C' },
  { name: 'TCS', logoType: 'tcs', color: '#003366' },
  { name: 'HCL', logoType: 'hcl', color: '#002C77' },
  { name: 'Wipro', logoType: 'wipro', color: '#4B0082' },
  { name: 'Thoothukudi Thermal Power Station', logoType: 'ttps', color: '#D97706' }
];

export const DISTRICT_LINKS = [
  { label: 'Thoothukudi District Administration', url: 'https://thoothukudi.nic.in/', desc: 'Official government portal' },
  { label: 'V.O. Chidambaranar Port Authority', url: 'https://www.vocport.gov.in/', desc: 'Major port portal' },
  { label: 'Tamil Nadu Government Portal', url: 'https://www.tn.gov.in/', desc: 'State official portal' },
  { label: 'District Rural Development Agency (DRDA)', url: 'https://thoothukudi.nic.in/departments/', desc: 'Rural infrastructure developments' }
];

export const DISTRICT_TALUKS: TalukInfo[] = [
  {
    id: 'thoothukudi',
    name: 'Thoothukudi',
    nameTa: 'தூத்துக்குடி',
    description: 'The administrative headquarters of the district, featuring the VOC Port, salt pans, and seafood industries.',
    descriptionTa: 'வ.உ.சி துறைமுகம், உப்புளங்கள் மற்றும் கடல்சார் தொழில்களைக் கொண்ட மாவட்டத்தின் தலைநகரம்.',
    projectsCount: 2,
    highlight: 'Coastal Welfare & Port Development'
  },
  {
    id: 'tiruchendur',
    name: 'Tiruchendur',
    nameTa: 'திருச்செந்தூர்',
    description: 'Famous coastal town housing the historic Subramanya Swamy temple, with thriving tourism and traditional fishing.',
    descriptionTa: 'புகழ்பெற்ற சுப்பிரமணிய சுவாமி திருக்கோவில் மற்றும் மீன்பிடித் தொழில் சார்ந்த கடலோரப் பகுதி.',
    projectsCount: 1,
    highlight: 'Pilgrim Services & Coastal Health'
  },
  {
    id: 'kovilpatti',
    name: 'Kovilpatti',
    nameTa: 'கோவில்பட்டி',
    description: 'Famous industrial hub known for matches, safety crackers, spinning mills, and the legendary Kovilpatti peanut candy (Kadalai Mittai).',
    descriptionTa: 'தீப்பெட்டித் தொழில், நூற்பு ஆலைகள் மற்றும் கோவில்பட்டி கடலை மிட்டாய்க்குப் புகழ்பெற்ற தொழில்துறை நகரம்.',
    projectsCount: 1,
    highlight: 'Rural Education & Safety Reforms'
  },
  {
    id: 'vilathikulam',
    name: 'Vilathikulam',
    nameTa: 'விளாத்திகுளம்',
    description: 'An agricultural region famous for high-yield dryland farming, red chili production (Mundu Chili), and local weavers.',
    descriptionTa: 'வறண்ட நில விவசாயம் மற்றும் குண்டு மிளகாய் உற்பத்திக்குப் புகழ்பெற்ற முக்கியமான விவசாயப் பகுதி.',
    projectsCount: 1,
    highlight: 'Dryland Farming & Water Harvesting'
  },
  {
    id: 'srivaikuntam',
    name: 'Srivaikuntam',
    nameTa: 'ஸ்ரீவைகுண்டம்',
    description: 'A fertile agricultural zone irrigated by the Thamirabarani river, rich in paddy fields, banana plantations, and temples.',
    descriptionTa: 'தாமிரபரணி ஆற்றின் பாசனத்தால் செழிப்பான நெல் மற்றும் வாழை விவசாயம் நடைபெறும் பகுதி.',
    projectsCount: 1,
    highlight: 'River Canal Restoration & Agro-welfare'
  },
  {
    id: 'ottapidaram',
    name: 'Ottapidaram',
    nameTa: 'ஒட்டப்பிடாரம்',
    description: 'Birthplace of freedom fighter V.O. Chidambaranar. Primarily dependent on rain-fed agriculture and cattle rearing.',
    descriptionTa: 'சுதந்திரப் போராட்ட வீரர் வ.உ.சிதம்பரனார் பிறந்த வரலாற்றுச் சிறப்புமிக்க விவசாயப் பகுதி.',
    projectsCount: 0,
    highlight: 'Historical Tourism & Cattle Breeding'
  },
  {
    id: 'ettayapuram',
    name: 'Ettayapuram',
    nameTa: 'எட்டயபுரம்',
    description: 'Birthplace of National Poet Subramania Bharati. Renowned for rich literary history, textile handlooms, and black soil cotton crops.',
    descriptionTa: 'தேசியக் கவி மகாகவி பாரதியார் பிறந்த வரலாற்று இலக்கிய பூமி; பருத்தி விவசாயம் மற்றும் கைத்தறி நெசவு நிறைந்த பகுதி.',
    projectsCount: 0,
    highlight: 'Literary Heritage & Handloom Support'
  },
  {
    id: 'sathankulam',
    name: 'Sathankulam',
    nameTa: 'சாத்தான்குளம்',
    description: 'Known for palmyra industry, jaggery production, and rich rural trading centers supporting outer villages.',
    descriptionTa: 'பனைத் தொழில், கருப்பட்டி தயாரிப்பு மற்றும் கிராமப்புற வர்த்தக மையங்களுக்குப் புகழ்பெற்ற பகுதி.',
    projectsCount: 0,
    highlight: 'Palmyra Products & Rural Enterprises'
  }
];
