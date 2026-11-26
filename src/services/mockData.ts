import {
  SiteSettings,
  Project,
  Skill,
  Education,
  Achievement,
  BlogPost,
  GalleryItem,
  UserProfile,
  Message,
  NotificationItem,
  ActivityLog
} from '../types';

export const initialSiteSettings: SiteSettings = {
  websiteTitle: 'Amir Hamza — Portfolio & Dashboard',
  websiteTitleBn: 'আমির হামজা — পোর্টফোলিও ও ড্যাশবোর্ড',
  professionEn: 'Computer Science & Engineering Student',
  professionBn: 'কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং শিক্ষার্থী',
  ownerNameEn: 'Amir Hamza',
  ownerNameBn: 'আমির হামজা',
  heroTaglineEn: 'Aspiring Software Architect, Full-Stack Developer & Problem Solver building high-performance modern web systems and accessible software.',
  heroTaglineBn: 'উচ্চ পারফরম্যান্স সম্পন্ন আধুনিক ওয়েব সিস্টেম এবং জনকল্যাণমূলক সফটওয়্যার নির্মাণে নিবেদিতপ্রাণ শিক্ষার্থী ও সফটওয়্যার ডেভেলপার।',
  aboutTextEn: `I am Amir Hamza, an undergraduate student pursuing a degree in Computer Science and Engineering. I have a deep curiosity for modern web architectures, distributed systems, and real-time database management.

Throughout my academic journey, I have focused on writing clean, maintainable, and type-safe code using React, TypeScript, Node.js, and cloud platforms like Google Cloud and Firebase. When I am not solving competitive programming challenges or attending hackathons, I enjoy researching scalable web services, contributing to open-source software, and mentoring fellow students in web development.`,
  aboutTextBn: `আমি আমির হামজা, কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং বিভাগের একজন স্নাতক পর্যায়ের শিক্ষার্থী। আধুনিক ওয়েব আর্কিটেকচার, ডিস্ট্রিবিউটেড সিস্টেম এবং রিয়েল-টাইম ডেটাবেস সিস্টেম নিয়ে গবেষণা ও কাজ করতে আমি গভীরভাবে আগ্রহী।

আমার শিক্ষাজীবনে আমি সবসময় পরিচ্ছন্ন, রক্ষণাবেক্ষণযোগ্য এবং টাইপ-নিরাপদ কোড লেখার উপর জোর দিয়েছি—বিশেষ করে রিঅ্যাক্ট, টাইপস্ক্রিপ্ট, নোড.জেএস এবং গুগল ক্লাউড/ফায়ারবেসের মতো প্ল্যাটফর্মে। প্রতিযোগিতামূলক প্রোগ্রামিং কিংবা হ্যাকাথনে অংশ নেওয়ার পাশাপাশি আমি সহপাঠীদের প্রোগ্রামিং শেখাতে এবং উন্মুক্ত সোর্স প্রকল্পে কাজ করতে আনন্দ পাই।`,
  profilePhotoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
  resumeUrl: '#',
  contactEmail: 'amir.hamza@student.portfolio',
  contactPhone: '+880 1700-000000',
  contactLocationEn: 'Dhaka, Bangladesh',
  contactLocationBn: 'ঢাকা, বাংলাদেশ',
  socialGithub: 'https://github.com',
  socialLinkedin: 'https://linkedin.com',
  socialTwitter: 'https://twitter.com',
  socialFacebook: 'https://facebook.com',
  seoTitle: 'Amir Hamza — Computer Science Student & Software Engineer',
  seoDescription: 'Official portfolio and project showcase of Amir Hamza. Exploring web architectures, TypeScript, and modern cloud technologies.',
  maintenanceMode: false,
  accentColor: '#10b981',
  updatedAt: new Date().toISOString()
};

export const initialProjects: Project[] = [
  {
    id: 'proj-1',
    titleEn: 'MediConnect — Telemedicine & Health Portal',
    titleBn: 'মেডিকানেক্ট — টেলিমেডিসিন ও স্বাস্থ্যসেবা পোর্টাল',
    descriptionEn: 'A full-stack bilingual healthcare consultation platform connecting rural patients with licensed physicians. Features real-time appointment booking, video consultations, and digital prescription tracking with end-to-end security.',
    descriptionBn: 'গ্রামীণ রোগীদের সাথে চিকিৎসকদের সহজে যুক্ত করার একটি দ্বিভাষিক ডিজিটাল স্বাস্থ্যসেবা পোর্টাল। এতে রয়েছে রিয়েল-টাইম বুকিং, ভিডিও পরামর্শ এবং নিরাপদ ডিজিটাল প্রেসক্রিপশন ব্যবস্থাপনা।',
    tags: ['React', 'TypeScript', 'Node.js', 'Firebase', 'Tailwind CSS', 'WebRTC'],
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80',
    demoUrl: 'https://example.com/mediconnect',
    githubUrl: 'https://github.com/amirhamza/mediconnect',
    featured: true,
    published: true,
    order: 1,
    createdAt: '2024-08-15'
  },
  {
    id: 'proj-2',
    titleEn: 'BanglaLex NLP — Bengali Sentiment Analyzer',
    titleBn: 'বাংলালেক্স — বাংলা সেন্টিমেন্ট অ্যানালাইজার',
    descriptionEn: 'An open-source natural language processing toolkit and web dashboard for classifying sentiment, toxic comments, and emotion trends in Bengali social media posts and product reviews.',
    descriptionBn: 'সামাজিক যোগাযোগমাধ্যম ও পণ্যের রিভিউতে বাংলা মন্তব্যের অনুভূতি ও ভাব বিশ্লেষণ করার জন্য একটি ওপেন-সোর্স ন্যাচারাল ল্যাঙ্গুয়েজ প্রসেসিং ড্যাশবোর্ড ও এপিআই।',
    tags: ['Python', 'FastAPI', 'React', 'PyTorch', 'Bangla NLP', 'Tailwind'],
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
    demoUrl: 'https://example.com/banglalex',
    githubUrl: 'https://github.com/amirhamza/bangla-sentiment',
    featured: true,
    published: true,
    order: 2,
    createdAt: '2024-05-10'
  },
  {
    id: 'proj-3',
    titleEn: 'EduPulse — Campus Student Engagement Suite',
    titleBn: 'এডুপালস — ক্যাম্পাস শিক্ষার্থী ব্যবস্থাপনা প্ল্যাটফর্ম',
    descriptionEn: 'A high-concurrency educational platform for university departments featuring automated quiz grading, lecture schedule tracking, student forum discussions, and attendance analytics.',
    descriptionBn: 'বিশ্ববিদ্যালয় বিভাগের জন্য উচ্চ ক্ষমতাসম্পন্ন ম্যানেজমেন্ট সফটওয়্যার; স্বয়ংক্রিয় কুইজ মূল্যায়ন, ক্লাস রুটিন ট্র্যাকিং, ফোরাম আলোচনা ও উপস্থিতি বিশ্লেষণ সুবিধা।',
    tags: ['React', 'TypeScript', 'PostgreSQL', 'Express', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80',
    demoUrl: 'https://example.com/edupulse',
    githubUrl: 'https://github.com/amirhamza/edupulse',
    featured: true,
    published: true,
    order: 3,
    createdAt: '2024-02-20'
  },
  {
    id: 'proj-4',
    titleEn: 'RaktoBondhu — Emergency Blood Donor Network',
    titleBn: 'রক্তবন্ধু — জরুরি রক্তদাতা খোঁজার উন্মুক্ত নেটওয়ার্ক',
    descriptionEn: 'A geolocated humanitarian application helping hospital patients quickly locate compatible blood donors across all 64 districts in Bangladesh during emergency surgical situations.',
    descriptionBn: 'জরুরি পরিস্থিতিতে বাংলাদেশের ৬৪টি জেলার হাসপাতাল ও রোগীদের নিকটস্থ রক্তদাতাদের দ্রুত খুঁজে পেতে সাহায্য করার একটি মানবিক ভূ-অবস্থানভিত্তিক প্ল্যাটফর্ম।',
    tags: ['React', 'Firebase', 'Google Maps API', 'Tailwind CSS', 'PWA'],
    imageUrl: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1000&q=80',
    demoUrl: 'https://example.com/raktobondhu',
    githubUrl: 'https://github.com/amirhamza/raktobondhu',
    featured: false,
    published: true,
    order: 4,
    createdAt: '2023-11-05'
  },
  {
    id: 'proj-5',
    titleEn: 'AlgoVisual — Interactive Algorithm Animator',
    titleBn: 'অ্যালগোভিস্যুয়াল — ইন্টারেক্টিভ অ্যালগরিদম অ্যানিমেটর',
    descriptionEn: 'Interactive web simulator explaining graph traversals (Dijkstra, A*, BFS, DFS), sorting algorithms, and dynamic programming tree branches visually with step-by-step playback.',
    descriptionBn: 'গ্রাফ ট্রাভার্সাল (ডিজকস্ট্রা, এ*, বিএফএস), সর্টিং অ্যালগরিদম এবং ডাইনামিক প্রোগ্রামিং শেখার জন্য একটি অ্যানিমেটেড ও ইন্টারেক্টিভ ওয়েব সিমুলেটর।',
    tags: ['TypeScript', 'Canvas API', 'React', 'Data Structures', 'Tailwind'],
    imageUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1000&q=80',
    demoUrl: 'https://example.com/algovisual',
    githubUrl: 'https://github.com/amirhamza/algorithm-visualizer',
    featured: false,
    published: true,
    order: 5,
    createdAt: '2023-09-12'
  },
  {
    id: 'proj-6',
    titleEn: 'EcoTrack — Campus Green Energy Monitor',
    titleBn: 'ইকোট্র্যাক — সবুজ শক্তি ও বিদ্যুৎ পর্যবেক্ষণ সিস্টেম',
    descriptionEn: 'IoT sensor dashboard monitoring laboratory electricity consumption, solar power generation, and carbon footprint reduction on campus with real-time anomaly alerts.',
    descriptionBn: 'ক্যাম্পাস ল্যাবরেটরির বিদ্যুৎ খরচ, সৌরশক্তি উৎপাদন এবং কার্বন নিঃসরণ হ্রাসের ডেটা পর্যবেক্ষণ ও এলার্ট প্রদানের জন্য আইওটি ড্যাশবোর্ড।',
    tags: ['React', 'Chart.js', 'Firebase Realtime', 'TypeScript', 'Tailwind'],
    imageUrl: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1000&q=80',
    demoUrl: 'https://example.com/ecotrack',
    githubUrl: 'https://github.com/amirhamza/ecotrack',
    featured: false,
    published: true,
    order: 6,
    createdAt: '2023-06-18'
  }
];

export const initialSkills: Skill[] = [
  { id: 's-1', name: 'React & React 19', category: 'Frontend', proficiency: 92, featured: true, order: 1 },
  { id: 's-2', name: 'TypeScript', category: 'Frontend', proficiency: 90, featured: true, order: 2 },
  { id: 's-3', name: 'Tailwind CSS', category: 'Frontend', proficiency: 95, featured: true, order: 3 },
  { id: 's-4', name: 'Next.js', category: 'Frontend', proficiency: 82, featured: false, order: 4 },
  { id: 's-5', name: 'Node.js & Express', category: 'Backend', proficiency: 88, featured: true, order: 5 },
  { id: 's-6', name: 'Python & FastAPI', category: 'Backend', proficiency: 85, featured: true, order: 6 },
  { id: 's-7', name: 'REST APIs & GraphQL', category: 'Backend', proficiency: 86, featured: false, order: 7 },
  { id: 's-8', name: 'Cloud Firestore & Firebase', category: 'Database', proficiency: 92, featured: true, order: 8 },
  { id: 's-9', name: 'PostgreSQL & SQL', category: 'Database', proficiency: 84, featured: true, order: 9 },
  { id: 's-10', name: 'Redis Caching', category: 'Database', proficiency: 75, featured: false, order: 10 },
  { id: 's-11', name: 'Docker & Containers', category: 'DevOps', proficiency: 78, featured: false, order: 11 },
  { id: 's-12', name: 'Git & GitHub CI/CD', category: 'DevOps', proficiency: 90, featured: true, order: 12 },
  { id: 's-13', name: 'Linux / Bash Scripting', category: 'Tools', proficiency: 82, featured: false, order: 13 },
  { id: 's-14', name: 'C / C++ (Algorithms)', category: 'Language', proficiency: 88, featured: true, order: 14 },
  { id: 's-15', name: 'Bengali (Native)', category: 'Language', proficiency: 100, featured: true, order: 15 },
  { id: 's-16', name: 'English (Professional)', category: 'Language', proficiency: 90, featured: true, order: 16 },
  { id: 's-17', name: 'Team Collaboration & Mentoring', category: 'Soft Skills', proficiency: 92, featured: false, order: 17 },
  { id: 's-18', name: 'Problem Solving & Critical Thinking', category: 'Soft Skills', proficiency: 95, featured: true, order: 18 }
];

export const initialEducation: Education[] = [
  {
    id: 'edu-1',
    degreeEn: 'Bachelor of Science in Computer Science & Engineering (B.Sc. CSE)',
    degreeBn: 'ব্যাচেলর অব সায়েন্স ইন কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং',
    institutionEn: 'Department of Computer Science & Engineering, Premier University',
    institutionBn: 'কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং বিভাগ, প্রিমিয়ার বিশ্ববিদ্যালয়',
    year: '2022 — Present (Final Year)',
    grade: 'CGPA 3.88 / 4.00',
    descriptionEn: 'Specializing in Software Systems, Artificial Intelligence, and Computer Networks. Conducting undergraduate thesis on Bengali natural language processing and scalable cloud backends.',
    descriptionBn: 'সফটওয়্যার সিস্টেমস, কৃত্রিম বুদ্ধিমত্তা এবং কম্পিউটার নেটওয়ার্ক্সে বিশেষায়িত অধ্যয়ন। স্নাতক থিসিসে বাংলা ভাষা প্রক্রিয়াকরণ ও ক্লাউড সিস্টেম নিয়ে গবেষণা চলমান।',
    current: true,
    order: 1
  },
  {
    id: 'edu-2',
    degreeEn: 'Higher Secondary Certificate (HSC) — Science',
    degreeBn: 'উচ্চ মাধ্যমিক সার্টিফিকেট (এইচএসসি) — বিজ্ঞান বিভাগ',
    institutionEn: 'Dhaka Residential Model College',
    institutionBn: 'ঢাকা রেসিডেনসিয়াল মডেল কলেজ',
    year: '2019 — 2021',
    grade: 'GPA 5.00 / 5.00 (Golden A+)',
    descriptionEn: 'Graduated with highest honors in Mathematics, Physics, Chemistry, and Information & Communication Technology (ICT). Active member of the Science and Debating Clubs.',
    descriptionBn: 'গণিত, পদার্থবিজ্ঞান, রসায়ন এবং আইসিটিতে সর্বোচ্চ ফলাফল অর্জন। কলেজ বিজ্ঞান ক্লাব এবং বিতর্ক ক্লাবের সক্রিয় সদস্য।',
    current: false,
    order: 2
  },
  {
    id: 'edu-3',
    degreeEn: 'Secondary School Certificate (SSC) — Science',
    degreeBn: 'মাধ্যমিক স্কুল সার্টিফিকেট (এসএসসি) — বিজ্ঞান বিভাগ',
    institutionEn: 'Ideal School and College',
    institutionBn: 'আইডিয়াল স্কুল অ্যান্ড কলেজ',
    year: '2017 — 2019',
    grade: 'GPA 5.00 / 5.00',
    descriptionEn: 'Achieved outstanding academic results with distinction in Computer Studies and Mathematics. Initiated programming interest through basic C and HTML projects.',
    descriptionBn: 'কম্পিউটার শিক্ষা এবং গণিতে ডিস্টিংকশনসহ মেধা তালিকায় স্থান অর্জন। সি প্রোগ্রামিং ও ওয়েব ডিজাইনের হাতেখড়ি।',
    current: false,
    order: 3
  }
];

export const initialAchievements: Achievement[] = [
  {
    id: 'ach-1',
    titleEn: '1st Runner-Up — National Smart Bangladesh Hackathon 2024',
    titleBn: '১ম রানার-আপ — জাতীয় স্মার্ট বাংলাদেশ হ্যাকাথন ২০২৪',
    issuerEn: 'ICT Division, Government of Bangladesh',
    issuerBn: 'তথ্য ও যোগাযোগ প্রযুক্তি বিভাগ, বাংলাদেশ সরকার',
    date: 'May 2024',
    descriptionEn: 'Designed and deployed an automated disaster relief coordination system with offline sync and SMS alerts for flood-affected river delta communities.',
    descriptionBn: 'বন্যাদুর্গত এলাকার জন্য অফলাইন সিঙ্ক এবং এসএমএস সুবিধা সংবলিত স্বয়ংক্রিয় ত্রাণ বণ্টন প্ল্যাটফর্ম তৈরি করে জাতীয় পর্যায়ে প্রথম রানার-আপ অর্জন।',
    badge: 'National Finalist'
  },
  {
    id: 'ach-2',
    titleEn: 'ICPC Asia Dhaka Regional Contestant',
    titleBn: 'আইসিপিসি এশিয়া ঢাকা আঞ্চলিক প্রতিযোগী',
    issuerEn: 'International Collegiate Programming Contest',
    issuerBn: 'আন্তর্জাতিক কলেজিয়েট প্রোগ্রামিং প্রতিযোগিতা',
    date: 'November 2023',
    descriptionEn: 'Represented the university among the top 150 competitive programming teams across South Asia, solving rigorous algorithmic challenges in graph theory and dynamic programming.',
    descriptionBn: 'দক্ষিণ এশিয়ার শীর্ষ ১৫০টি টিমের মধ্যে বিশ্ববিদ্যালয়ের প্রতিনিধিত্ব এবং জটিল অ্যালগরিদম ও ডেটা স্ট্রাকচার সমস্যার সমাধান।',
    badge: 'Competitive Programming'
  },
  {
    id: 'ach-3',
    titleEn: "Dean's Academic Excellence Honor Roll (3 Consecutive Semesters)",
    titleBn: 'ডিনস অ্যাওয়ার্ড — ধারাবাহিক ৩ সেমিস্টার সেরা ফলাফল',
    issuerEn: 'Faculty of Engineering & Computer Science',
    issuerBn: 'ইঞ্জিনিয়ারিং অনুষদ',
    date: '2023 — 2024',
    descriptionEn: 'Awarded for maintaining a stellar term GPA above 3.85 while actively contributing to student research and department laboratory projects.',
    descriptionBn: 'টানা তিন সেমিস্টারে ৩.৮৫-এর অধিক সিজিপিএ বজায় রাখা ও ল্যাবরেটরি গবেষণায় অবদানের জন্য ডিন সম্মাননা পদক লাভ।',
    badge: 'Academic Distinction'
  },
  {
    id: 'ach-4',
    titleEn: 'Google Cloud Certified: Cloud Digital Leader',
    titleBn: 'গুগল ক্লাউড সার্টিফাইড: ক্লাউড ডিজিটাল লিডার',
    issuerEn: 'Google Cloud Platform',
    issuerBn: 'গুগল ক্লাউড প্ল্যাটফর্ম',
    date: 'February 2024',
    descriptionEn: 'Validated expertise in cloud infrastructure, Firestore security, IAM role boundaries, Google Kubernetes Engine, and serverless architectures.',
    descriptionBn: 'ক্লাউড অবকাঠামো, ফায়ারবেস সিকিউরিটি রুলস, ক্লাউড আর্কিটেকচার ও আইএএম নিয়ন্ত্রণে পেশাদার দক্ষতা অর্জন।',
    badge: 'Cloud Engineering'
  }
];

export const initialGallery: GalleryItem[] = [
  {
    id: 'gal-1',
    captionEn: 'Amir Hamza presenting research poster at the Annual Tech Symposium 2024',
    captionBn: 'বার্ষিক প্রযুক্তি সিম্পোজিয়াম ২০২৪-এ গবেষণা পোস্টার উপস্থাপন করছেন আমির হামজা',
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80',
    category: 'Symposium',
    date: 'October 2024',
    order: 1
  },
  {
    id: 'gal-2',
    captionEn: 'Brainstorming with the project team during 36-hour National Hackathon sprint',
    captionBn: '৩৬ ঘণ্টার জাতীয় হ্যাকাথনে প্রজেক্ট দলের সাথে প্রযুক্তিগত পরিকল্পনা',
    imageUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1000&q=80',
    category: 'Hackathon',
    date: 'May 2024',
    order: 2
  },
  {
    id: 'gal-3',
    captionEn: 'Conducting a hands-on React & TypeScript workshop for sophomore CS students',
    captionBn: 'দ্বিতীয় বর্ষের শিক্ষার্থীদের জন্য রিঅ্যাক্ট ও টাইপস্ক্রিপ্ট বিষয়ক প্রশিক্ষণ কর্মশালা পরিচালনা',
    imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80',
    category: 'Workshop',
    date: 'January 2024',
    order: 3
  },
  {
    id: 'gal-4',
    captionEn: 'Receiving the 1st Runner-Up Trophy from the State Minister of ICT',
    captionBn: 'তথ্য ও যোগাযোগ প্রযুক্তি বিভাগের মাননীয় প্রতিমন্ত্রীর হাত থেকে ট্রফি গ্রহণ',
    imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=80',
    category: 'Award Ceremony',
    date: 'June 2024',
    order: 4
  },
  {
    id: 'gal-5',
    captionEn: 'Collaborative coding and algorithm analysis in the university software laboratory',
    captionBn: 'বিশ্ববিদ্যালয় সফটওয়্যার ল্যাবে দলগত কোডিং ও অ্যালগরিদম বিশ্লেষণ',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80',
    category: 'Campus Life',
    date: 'March 2024',
    order: 5
  },
  {
    id: 'gal-6',
    captionEn: 'Field testing IoT environmental monitoring sensors with faculty supervisors',
    captionBn: 'শিক্ষকদের সাথে মাঠপর্যায়ে আইওটি পরিবেশ পর্যবেক্ষণ সেন্সর পরীক্ষা',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
    category: 'Field Research',
    date: 'August 2023',
    order: 6
  }
];

export const initialBlogPosts: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'building-secure-scalable-firebase-apps',
    titleEn: 'Architecting Production-Ready Applications with Firebase & TypeScript',
    titleBn: 'ফায়ারবেস এবং টাইপস্ক্রিপ্ট দিয়ে নিরাপদ ও পরিমাপযোগ্য সফটওয়্যার নির্মাণ',
    summaryEn: 'A deep dive into Firestore security rules, client-side caching, avoiding N+1 queries, and building modular role-based authorization for real-world web systems.',
    summaryBn: 'ফায়ারস্টোর সিকিউরিটি রুলসের ৮টি স্তম্ভ, ক্লায়েন্ট-সাইড ক্যাশিং কৌশল, রোল-বেসড এক্সেস কন্ট্রোল এবং ব্যবহারিক ওয়েব আর্কিটেকচারের বিশদ বিশ্লেষণ।',
    contentEn: `When architecting a production web application, security and scalability must be fundamental foundations rather than afterthoughts. In modern full-stack development, leveraging Firebase Firestore with TypeScript provides an exceptional developer velocity, but requires strict adherence to security boundaries.

### 1. The Eight Pillars of Hardened Security Rules
Never rely on client-side role validation or trust unvalidated form inputs. In Firestore:
- Always enforce strict schemas with maximum string length and type checks.
- Prevent privilege escalation by validating that \`request.resource.data.role == resource.data.role\`.
- Keep private user data isolated under scoped collections such as \`/users/{uid}\`.

### 2. Eliminating Unnecessary Reads
Firestore pricing scales with document reads. Using composite indices, intelligent optimistic updates, and localized state persistence prevents unnecessary quota consumption.

### 3. Conclusion
With disciplined schema definitions and typed interfaces, Firebase can serve as a dependable backbone for modern digital products.`,
    contentBn: `একটি প্রডাকশন-গ্রেড ওয়েব অ্যাপ্লিকেশন নির্মাণের সময় নিরাপত্তা এবং স্কেলেবিলিটিকে প্রথম দিন থেকেই সর্বোচ্চ গুরুত্ব দিতে হয়। টাইপস্ক্রিপ্ট এবং ফায়ারস্টোর সমন্বয়ে দ্রুত ডেভেলপমেন্ট সম্ভব হলেও কিছু মৌলিক সুরক্ষা নীতিমালা মানা জরুরি।

### ১. ফায়ারস্টোর সিকিউরিটি রুলসের সুরক্ষা
কখনই ক্লায়েন্ট সাইড বা লোকাল স্টোরেজের রোল তথ্যের উপর ভরসা করবেন না:
- প্রতিটি ডকুমেন্টের ডেটা টাইপ এবং স্ট্রিং দৈর্ঘ্য সুনির্দিষ্ট করে দিন।
- ইউজাররা যাতে নিজের রোল বা স্ট্যাটাস পরিবর্তন করতে না পারে সেজন্য ভ্যালিডেশন নিশ্চিত করুন।
- ব্যক্তিগত তথ্য সর্বদা \`/users/{uid}\` এর অধীনে সুরক্ষিত রাখুন।

### ২. অতিরিক্ত রিড অপারেশন হ্রাস করা
কম্পোজিট ইনডেক্স এবং অপটিমিস্টিক ইউআই প্যাটার্ন ব্যবহার করে ডেটাবেস কোটা সাশ্রয় করা সম্ভব।`,
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80',
    tags: ['Firebase', 'TypeScript', 'Web Architecture', 'Security'],
    published: true,
    views: 1420,
    readTime: '6 min',
    createdAt: '2024-09-02'
  },
  {
    id: 'blog-2',
    slug: 'my-journey-in-competitive-programming',
    titleEn: 'Lessons Learned from 500+ Competitive Programming Problems',
    titleBn: '৫০০+ অ্যালগরিদম সমস্যা সমাধান থেকে যা শিখলাম: একজন শিক্ষার্থীর অভিজ্ঞতা',
    summaryEn: 'How daily algorithmic practice sharpened my problem-solving ability, debugging speed, and structural thinking when building real-world software applications.',
    summaryBn: 'নিয়মিত অ্যালগরিদম চর্চা কীভাবে আমার সমস্যা সমাধানের দক্ষতা, বাগ খোঁজার গতি এবং রিয়েল-লাইফ সফটওয়্যার নির্মাণে ভূমিকা রেখেছে।',
    contentEn: `Competitive programming was the catalyst that transformed how I perceive computers and software engineering. Beyond ratings on Codeforces or LeetCode, algorithmic problem-solving instills profound cognitive discipline.

### The Power of Invariants
In dynamic programming and graph theory, determining problem invariants is essential. This translates directly to designing reliable state machines in frontend frameworks and designing ACID transactions in backend databases.

### Writing Bug-Free Code Under Time Pressure
When debugging during an ICPC regional contest, you learn to trace edge cases methodically instead of shooting in the dark. Every software engineer benefits immensely from mastering these foundational principles.`,
    contentBn: `কম্পিউটার সায়েন্সের ছাত্র হিসেবে কোডিং প্রতিযোগিতায় অংশগ্রহণ আমার চিন্তা প্রক্রিয়ায় এক আমূল পরিবর্তন এনে দিয়েছে। শুধু রেটিং বৃদ্ধি নয়, বরং জটিল সমস্যাগুলোকে ছোট ছোট অংশে ভাগ করে সমাধান করার মানসিকতা তৈরি করে।

### ইনভেরিয়েন্ট বা অপরিবর্তনীয় বৈশিষ্ট্যের গুরুত্ব
ডাইনামিক প্রোগ্রামিং ও গ্রাফ থিওরি চর্চা সফটওয়্যারের স্টেট ম্যানেজমেন্ট এবং ডেটাবেস ট্রানজ্যাকশনকে ত্রুটিমুক্ত করতে সরাসরি সহায়তা করে।

### সময় সীমার মধ্যে নির্ভুল কোড লেখা
প্রতিযোগিতায় প্রতিটি সেকেন্ড মূল্যবান। সেখানে বাউন্ডারি কেসগুলো সতর্কতার সাথে বিবেচনা করার যে অভ্যাস তৈরি হয়, তা প্রডাকশন কোডিংয়ে বাগ দূর করতে অমূল্য অবদান রাখে।`,
    coverImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80',
    tags: ['Competitive Programming', 'Algorithms', 'C++', 'Student Life'],
    published: true,
    views: 980,
    readTime: '5 min',
    createdAt: '2024-07-14'
  },
  {
    id: 'blog-3',
    slug: 'bilingual-web-development-bangla-english',
    titleEn: 'Designing Accessible Bilingual Web Experiences for Bangladesh',
    titleBn: 'বাংলাদেশের প্রেক্ষাপটে দ্বিভাষিক ওয়েব অভিজ্ঞতা নকশা করার আধুনিক কৌশল',
    summaryEn: 'Technical best practices for rendering Bengali typography cleanly, handling font fallbacks, RTL/LTR styling, and creating persistent language switchers.',
    summaryBn: 'বাংলা ফন্টের স্বচ্ছ রেন্ডারিং, ফলব্যাক ফন্ট কনফিগারেশন এবং সাবলীল দ্বিভাষিক ইন্টারফেস তৈরির প্রযুক্তিগত নির্দেশিকা।',
    contentEn: `Bangladesh is experiencing a massive digital transformation, yet many native web portals suffer from poor Bengali typographic hierarchy and broken localization.

### Key Considerations:
1. **Typography & Line Heights**: Bengali script has upper and lower ascenders/descenders (হ্রস্ব-ই কার, দীর্ঘ-উ কার), necessitating relaxed line heights (\`leading-relaxed\`) to prevent clipping.
2. **Centralized Key Management**: Avoid scattered translations by creating typed translation dictionaries.
3. **Dual Content Models**: For CMS applications, store separate fields for English and Bengali rather than machine-translating at runtime, ensuring genuine tone and cultural nuance.`,
    contentBn: `বাংলাদেশে ডিজিটালাইজেশনের যুগে সঠিক বাংলা ফন্ট রেন্ডারিং এবং মানসম্মত ইউএক্স ডিজাইন নিশ্চিত করা অত্যন্ত জরুরি।

### গুরুত্বপূর্ণ বিষয়সমূহ:
১. **ফন্ট ও লাইন হাইট**: বাংলা যুক্তবর্ণ ও কারচিহ্নের জন্য উপযুক্ত লাইন হাইট নির্বাচন করা জরুরি যাতে লেখা কেটে না যায়।
২. **সেন্ট্রালাইজড ডিকশনারি**: প্রতিটি টেক্সট কী-ভিত্তিক ম্যাপিংয়ের মাধ্যমে পরিচালনা করা উচিত।
৩. **দ্বিভাষিক কন্টেন্ট মডেল**: স্বয়ংক্রিয় অনুবাদের বদলে বাংলা এবং ইংরেজি উভয়ের জন্য আলাদা ডেটাবেস ফিল্ড সংরক্ষণ করলে কন্টেন্টের মান চমৎকার থাকে।`,
    coverImage: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=1000&q=80',
    tags: ['Localization', 'Bengali UI', 'Typography', 'Frontend Design'],
    published: true,
    views: 750,
    readTime: '4 min',
    createdAt: '2024-04-28'
  }
];

export const initialUsers: UserProfile[] = [
  {
    uid: 'admin-amir-hamza',
    email: 'amir.hamza@student.portfolio',
    displayName: 'Amir Hamza (Owner / Admin)',
    photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    role: 'admin',
    status: 'active',
    bio: 'Owner and administrator of the personal website. Undergraduate CS student & software engineer.',
    phone: '+880 1700-000000',
    location: 'Dhaka, Bangladesh',
    emailVerified: true,
    createdAt: '2023-01-01T00:00:00.000Z',
    lastLoginAt: new Date().toISOString()
  },
  {
    uid: 'user-sarah-rahman',
    email: 'sarah.rahman@example.com',
    displayName: 'Sarah Rahman',
    photoURL: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    role: 'user',
    status: 'active',
    bio: 'Software engineer & tech enthusiast interested in open-source projects.',
    phone: '+880 1812-345678',
    location: 'Chittagong, Bangladesh',
    emailVerified: true,
    createdAt: '2024-03-12T10:15:00.000Z',
    lastLoginAt: '2024-11-20T14:30:00.000Z'
  },
  {
    uid: 'user-tanvir-ahmed',
    email: 'tanvir.ahmed@example.com',
    displayName: 'Tanvir Ahmed',
    photoURL: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    role: 'user',
    status: 'active',
    bio: 'Student at Dhaka University exploring cloud architectures and machine learning.',
    phone: '+880 1923-456789',
    location: 'Dhaka, Bangladesh',
    emailVerified: true,
    createdAt: '2024-06-05T08:20:00.000Z',
    lastLoginAt: '2024-11-22T09:10:00.000Z'
  },
  {
    uid: 'user-suspended-test',
    email: 'suspended.test@example.com',
    displayName: 'Suspended Test User',
    photoURL: '',
    role: 'user',
    status: 'suspended',
    bio: 'Account locked for testing admin block/unblock capabilities.',
    phone: '',
    location: 'Sylhet, Bangladesh',
    emailVerified: false,
    createdAt: '2024-07-10T12:00:00.000Z',
    lastLoginAt: '2024-07-10T12:05:00.000Z'
  }
];

export const initialMessages: Message[] = [
  {
    id: 'msg-1',
    name: 'Dr. Mahmudul Hasan',
    email: 'm.hasan@university.edu',
    subject: 'Research collaboration on Bengali NLP Sentiment Corpus',
    message: 'Dear Amir, I reviewed your work on the BanglaLex NLP project. We are looking for talented undergraduate researchers to co-author a paper on low-resource language processing. Are you open to discussing this?',
    read: false,
    archived: false,
    replied: false,
    replyNotes: '',
    createdAt: '2024-11-24T14:22:00.000Z'
  },
  {
    id: 'msg-2',
    name: 'Karim Ullah',
    email: 'karim@technext.io',
    subject: 'Frontend Internship / Junior Developer Opportunity',
    message: 'Hello Amir, We were impressed by your EduPulse and MediConnect applications. We have an exciting position open in our React/TypeScript product team. Let us know if you would like to connect for a casual interview.',
    read: true,
    archived: false,
    replied: true,
    replyNotes: 'Replied with portfolio link and current academic availability schedule.',
    createdAt: '2024-11-18T09:40:00.000Z'
  },
  {
    id: 'msg-3',
    name: 'Sarah Rahman',
    email: 'sarah.rahman@example.com',
    subject: 'Question regarding MediConnect WebRTC setup',
    message: 'Hi Amir, great project! I am trying to implement something similar for my final year thesis and wanted to ask about your signaling server architecture with Firebase.',
    read: true,
    archived: false,
    replied: false,
    userId: 'user-sarah-rahman',
    createdAt: '2024-11-10T16:05:00.000Z'
  }
];

export const initialNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    userId: 'admin-amir-hamza',
    titleEn: 'New Research Inquiry Received',
    titleBn: 'নতুন গবেষণা সংক্রান্ত অনুসন্ধান বার্তা এসেছে',
    messageEn: 'Dr. Mahmudul Hasan sent a collaboration message regarding BanglaLex NLP.',
    messageBn: 'ড. মাহমুদুল হাসান বাংলালেক্স এনএলপি বিষয়ে একটি গবেষণা বার্তা পাঠিয়েছেন।',
    type: 'message',
    read: false,
    createdAt: '2024-11-24T14:22:00.000Z'
  },
  {
    id: 'notif-2',
    userId: 'admin-amir-hamza',
    titleEn: 'System Security Verification Passed',
    titleBn: 'সিস্টেম নিরাপত্তা যাচাইকরণ সফল',
    messageEn: 'Firestore role-based access rules and validation schema verified successfully.',
    messageBn: 'ফায়ারস্টোর রোল-বেসড এক্সেস রুলস এবং ভ্যালিডেশন স্কিমা সফলভাবে সক্রিয় হয়েছে।',
    type: 'system',
    read: true,
    createdAt: '2024-11-20T08:00:00.000Z'
  },
  {
    id: 'notif-3',
    userId: 'user-sarah-rahman',
    titleEn: 'Welcome to Amir Hamza Portal',
    titleBn: 'আমির হামজা পোর্টালে স্বাগতম',
    messageEn: 'Your account is active. You can now track your sent messages and view profile updates.',
    messageBn: 'আপনার অ্যাকাউন্টটি সক্রিয় হয়েছে। এখন আপনি বার্তা এবং আপডেট দেখতে পারবেন।',
    type: 'account',
    read: false,
    createdAt: '2024-03-12T10:15:00.000Z'
  }
];

export const initialActivityLogs: ActivityLog[] = [
  {
    id: 'log-1',
    adminId: 'admin-amir-hamza',
    adminEmail: 'amir.hamza@student.portfolio',
    action: 'SITE_INITIALIZED',
    details: 'Initial bilingual portfolio content, skills, and academic profile bootstrap deployed.',
    timestamp: '2024-11-01T00:00:00.000Z',
    ip: '127.0.0.1'
  },
  {
    id: 'log-2',
    adminId: 'admin-amir-hamza',
    adminEmail: 'amir.hamza@student.portfolio',
    action: 'PROJECT_PUBLISHED',
    details: 'Published project "MediConnect — Telemedicine & Health Portal" with live demo link.',
    recordId: 'proj-1',
    timestamp: '2024-11-05T11:30:00.000Z',
    ip: '127.0.0.1'
  },
  {
    id: 'log-3',
    adminId: 'admin-amir-hamza',
    adminEmail: 'amir.hamza@student.portfolio',
    action: 'USER_SUSPENDED',
    details: 'Account "Suspended Test User" suspended for security rule verification testing.',
    recordId: 'user-suspended-test',
    timestamp: '2024-11-15T16:45:00.000Z',
    ip: '127.0.0.1'
  }
];
