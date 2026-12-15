import type { Locale } from "./config";

export type SiteDictionary = {
  brand: {
    name: string;
    lines: [string, string];
    subtitle: string;
    logoAlt: string;
  };
  nav: {
    label: string;
    menuLabel: string;
    home: string;
    about: string;
    governance: string;
    mediaCenter: string;
    work: string;
    branches: string;
    contact: string;
  };
  tools: {
    donate: string;
    search: string;
    language: string;
    selectLanguage: string;
  };
  hero: {
    title: [string, string];
    description: string;
    programs: string;
    stories: string;
    statsLabel: string;
    stats: {
      building: string;
      award: string;
      graduation: string;
      people: string;
    };
  };
  work: {
    title: string;
    listTitle: string;
    description: string;
    detailsLabel: string;
    projectsTitle: string;
    allProjects: string;
    projectDetails: string;
    progressLabel: string;
    figuresNote: string;
    newsTitle: string;
    newsDetails: string;
    sectors: Record<
      "education" | "women-and-children" | "health" | "talent",
      { title: string; description: string; tag?: string }
    >;
    projects: Record<
      "local-scholarship" | "international-scholarship" | "student-housing",
      { title: string; description: string; badge: string; beneficiaryLabel: string; extraFact?: string }
    >;
  };
  homeNews: {
    title: string;
    countLabel: string;
    allLabel: string;
    categoriesLabel: string;
    browseLabel: string;
    previousLabel: string;
    nextLabel: string;
    detailsLabel: string;
    emptyLabel: string;
    minuteSingular: string;
    minutePlural: string;
    categories: Record<"events" | "meetings" | "seminars" | "reports", string>;
  };
  mediaCenter: {
    sectionTitle: string;
    title: string;
    description: string;
    newsHeading: string;
    categoryLabel: string;
    allLabel: string;
    searchLabel: string;
    filterLabel: string;
    detailsLabel: string;
    emptyLabel: string;
    eventsTitle: string;
    viewAll: string;
    eventDetails: string;
    reportsTitle: string;
    viewMore: string;
    progressLabel: string;
    multimediaTitle: string;
    categories: Record<"institution" | "events" | "reports" | "multimedia", string>;
  };
  donationAppeal: {
    title: string;
    description: string;
    action: string;
  };
  donations: {
    title: string;
    description: string;
    action: string;
    goalLabel: string;
    remainingLabel: string;
    currency: string;
    quickTitle: string;
    amountLabel: string;
    destinationLabel: string;
    general: string;
    missingAmount: string;
    preview: string;
    paymentLabel: string;
    bankTransfer: string;
    impactLabel: string;
    beneficiaries: string;
    projects: string;
    campaigns: Record<
      "housing" | "sponsor" | "talent" | "scholarships",
      { title: string; description: string }
    >;
  };
  sections: {
    about: {
      title: string;
      description: string;
      heading: string;
      cards: [
        { title: string; description: string },
        { title: string; description: string },
        { title: string; description: string },
      ];
      related: { title: string; description: string; label: string };
    };
    governance: {
      title: string;
      description: string;
      heading: string;
      cards: [
        { title: string; description: string; actionLabel: string },
        { title: string; description: string; actionLabel: string },
        { title: string; description: string; actionLabel: string },
      ];
      related: { title: string; description: string; label: string };
    };
    branches: {
      title: string;
      description: string;
      heading: string;
      cards: [
        { title: string; description: string; actionLabel: string },
        { title: string; description: string; actionLabel: string },
        { title: string; description: string; actionLabel: string },
        { title: string; description: string; actionLabel: string },
      ];
    };
    contact: {
      title: string;
      description: string;
      heading: string;
      cards: [
        { title: string; description: string; actionLabel: string },
        { title: string; description: string; actionLabel: string },
        { title: string; description: string; actionLabel: string },
      ];
      related: { title: string; description: string; label: string };
    };
  };
  detail: {
    breadcrumbLabel: string;
    newsArchiveTitle: string;
    newsArchiveDescription: string;
    newsHeading: string;
    projectHeading: string;
    sectorHeading: string;
    illustrativePhoto: string;
    sourceLink: string;
    allNews: string;
    featuredProjects: string;
    figuresSource: string;
    category: string;
    date: string;
    location: string;
    organization: string;
    field: string;
    beneficiaries: string;
    completion: string;
    extraInfo: string;
    workField: string;
  };
  footer: {
    description: string;
    navigationLabel: string;
    work: string;
    projects: string;
    news: string;
    backToTop: string;
    copyright: string;
  };
};

const ar: SiteDictionary = {
  brand: {
    name: "مؤسسة الصندوق الخيري للطلاب المتفوقين",
    lines: ["مؤسسة الصندوق الخيري", "للطلاب المتفوقين"],
    subtitle: "Charitable Fund for Outstanding Students",
    logoAlt: "شعار مؤسسة الصندوق الخيري للطلاب المتفوقين",
  },
  nav: {
    label: "التنقل الرئيسي",
    menuLabel: "القائمة الرئيسية",
    home: "الرئيسية",
    about: "عن المؤسسة",
    governance: "الحوكمة",
    mediaCenter: "المركز الإعلامي",
    work: "قطاعات العمل",
    branches: "الفروع",
    contact: "تواصل معنا",
  },
  tools: {
    donate: "فرص التبرع",
    search: "البحث",
    language: "اللغة",
    selectLanguage: "اختر اللغة",
  },
  hero: {
    title: ["نستثمر في طموح المتفوقين..", "لنصنع قادة الغد"],
    description:
      "مؤسسة الصندوق الخيري للطلاب المتفوقين — ريادة في رعاية الموهوبين، دعم التعليم الجامعي، وبناء الكفاءات الوطنية المتميزة",
    programs: "اكتشف برامجنا",
    stories: "المركز الإعلامي",
    statsLabel: "إحصائيات المؤسسة",
    stats: {
      building: "مشروع",
      award: "برنامج",
      graduation: "خريج",
      people: "مستفيد",
    },
  },
  work: {
    title: "قطاعات العمل",
    listTitle: "مجالات الدعم",
    description: "رؤيتنا المتكاملة لتمكين الأجيال وصناعة المستقبل",
    detailsLabel: "تفاصيل القطاع",
    projectsTitle: "أبرز المشاريع",
    allProjects: "عرض كل المشاريع",
    projectDetails: "تفاصيل المشروع",
    progressLabel: "مكتمل",
    figuresNote: "الأرقام المعروضة مأخوذة من بيانات الموقع الحالية وتنتظر اعتماد المؤسسة.",
    newsTitle: "آخر الأخبار",
    newsDetails: "تفاصيل الخبر",
    sectors: {
      education: {
        title: "دعم التعليم والتمكين",
        description: "دعم التعليم والتمكين بمجال التعليم العالي والمهني",
        tag: "التعليم العالي والمهني",
      },
      "women-and-children": {
        title: "المرأة والطفل",
        description: "تمكين المرأة والطفل والرعاية التعليمية والاجتماعية",
      },
      health: {
        title: "القطاع الصحي",
        description: "حملات صحية نوعية ومساندة تساعد الطلاب",
      },
      talent: {
        title: "الموهوبون والمتميزون",
        description: "ملتقيات الطلاب للإبداع وبرامج الابتكار",
      },
    },
    projects: {
      "local-scholarship": {
        title: "الابتعاث الداخلي",
        description: "يدعم الابتعاث الداخلي الطلاب المتفوقين لمواصلة دراستهم في مؤسسات التعليم داخل اليمن.",
        badge: "منح جامعية",
        beneficiaryLabel: "مستفيد",
      },
      "international-scholarship": {
        title: "الابتعاث الخارجي",
        description: "يتيح الابتعاث الخارجي للطلاب المتفوقين فرص مواصلة الدراسة الجامعية والدراسات العليا خارج اليمن.",
        badge: "دراسات عليا وبكالوريوس",
        beneficiaryLabel: "مستفيد",
      },
      "student-housing": {
        title: "سكن الطالبات",
        description: "يوفر المشروع سكنًا للطالبات لمساعدتهن على مواصلة دراستهن الجامعية بعيدًا عن أسرهن.",
        badge: "سكن طلابي",
        beneficiaryLabel: "طالبة",
      },
    },
  },
  homeNews: {
    title: "آخر الأخبار",
    countLabel: "أخبار",
    allLabel: "الكل",
    categoriesLabel: "تصنيفات الأخبار",
    browseLabel: "جميع الأخبار",
    previousLabel: "الخبر السابق",
    nextLabel: "الخبر التالي",
    detailsLabel: "اقرأ التفاصيل",
    emptyLabel: "لا توجد أخبار ضمن هذا التصنيف حاليًا.",
    minuteSingular: "دقيقة",
    minutePlural: "دقائق",
    categories: {
      events: "فعاليات ومحاضرات",
      meetings: "اجتماعات",
      seminars: "ندوات علمية",
      reports: "تقارير",
    },
  },
  mediaCenter: {
    sectionTitle: "المركز الإعلامي",
    title: "المركز الإعلامي — صوت العطاء والتميز",
    description: "تابع آخر أخبار المؤسسة، فعالياتها، وندواتها العلمية",
    newsHeading: "آخر الأخبار",
    categoryLabel: "تصنيفات الأخبار",
    allLabel: "الكل",
    searchLabel: "ابحث في الأخبار…",
    filterLabel: "تصفية الأخبار",
    detailsLabel: "اقرأ أكثر",
    emptyLabel: "لا توجد أخبار تطابق البحث أو التصنيف المحدد.",
    eventsTitle: "الفعاليات والندوات",
    viewAll: "عرض الكل",
    eventDetails: "تفاصيل الفعالية",
    reportsTitle: "تقارير وأنشطة",
    viewMore: "عرض المزيد",
    progressLabel: "إحصائيات العام الدراسي",
    multimediaTitle: "الوسائط المتعددة",
    categories: {
      institution: "أخبار المؤسسة",
      events: "الفعاليات والندوات",
      reports: "تقارير وأنشطة",
      multimedia: "الوسائط المتعددة",
    },
  },
  donationAppeal: {
    title: "كن سندًا لطالب متفوق",
    description: "ساهم في تغطية تكاليف الدراسة والسكن الجامعي، وامنح الطلاب المتفوقين فرصة لمواصلة تعليمهم.",
    action: "استكشف فرص التبرع",
  },
  donations: {
    title: "فرص التبرع — ساهم في تمكين قادة المستقبل",
    description: "تبرعك اليوم يفتح أبواب العلم لطلابنا المتفوقين ويبني مجتمع المعرفة",
    action: "تبرع الآن",
    goalLabel: "المطلوب",
    remainingLabel: "المتبقي",
    currency: "ر.س",
    quickTitle: "تبرع سريع",
    amountLabel: "المبلغ بالريال السعودي",
    destinationLabel: "اختر وجهة التبرع",
    general: "تبرع على إطلاقه",
    missingAmount: "اختر مبلغ التبرع أولًا.",
    preview: "الدفع الإلكتروني غير متاح حاليًا.",
    paymentLabel: "وسائل الدفع المعروضة",
    bankTransfer: "تحويل بنكي",
    impactLabel: "أثر تبرعك",
    beneficiaries: "مستفيد",
    projects: "مشروع مستمر",
    campaigns: {
      housing: {
        title: "دعم سكن الطالبات",
        description: "بيئة سكنية آمنة ومجهزة للطالبات المغتربات",
      },
      sponsor: {
        title: "كفالة طالب متفوق",
        description: "كفالة الرسوم ومستلزمات الطلاب المتفوقين",
      },
      talent: {
        title: "تأهيل وتدريب الموهوبين",
        description: "تدريب عملي وتوفير الأدوات اللازمة لتنمية مهارات الطلاب الموهوبين",
      },
      scholarships: {
        title: "صندوق الابتعاث والمنح",
        description: "تمويل المنح الدراسية والابتعاث للطلاب المتفوقين",
      },
    },
  },
  sections: {
    about: {
      title: "عن المؤسسة",
      description: "بدأت مسيرة مؤسسة الصندوق الخيري للطلاب المتفوقين عام 1989 في الرياض، بهدف مساعدة الطلبة المتفوقين على مواصلة تعليمهم الجامعي.",
      heading: "رؤيتنا ورسالتنا وأهدافنا",
      cards: [
        { title: "رؤيتنا", description: "الريادة في العمل الخيري التعليمي، والإسهام في بناء مجتمع يقدّر المعرفة ويحتضن الموهبة." },
        { title: "رسالتنا", description: "دعم الطلاب والباحثين المتميزين وتمكينهم من إكمال مسيرتهم العلمية." },
        { title: "أهدافنا", description: "مساندة المتفوقين في التعليم الجامعي والدراسات العليا، وتأهيل كفاءات تسهم في تنمية المجتمع." },
      ],
      related: { title: "برامج المؤسسة", description: "تعرّف على مسارات الدعم والمشاريع التعليمية.", label: "تصفّح قطاعات العمل" },
    },
    governance: {
      title: "الحوكمة",
      description: "تعرّف على الجهات المشرفة على أعمال المؤسسة، واطّلع على ما تنشره عن اجتماعاتها وأنشطتها.",
      heading: "الإدارة والإشراف",
      cards: [
        { title: "مجلس الإدارة", description: "يتابع أعمال المؤسسة ويناقش أداء البرامج والإنجازات في اجتماعاته الدورية.", actionLabel: "اطّلع على خبر اجتماع المجلس" },
        { title: "الإدارة التنفيذية", description: "تتابع تنفيذ البرامج وأنشطة المؤسسة وتنسّق العمل بين المركز الرئيسي والفروع.", actionLabel: "اطّلع على خبر متابعة الفروع" },
        { title: "اللجنة العلمية", description: "تتابع شؤون الطلبة أكاديميًا وتشارك في مراجعة برامج المنح ومستويات المستفيدين.", actionLabel: "تابع تقارير المؤسسة" },
      ],
      related: { title: "الاستفسار عن الوثائق", description: "للاستفسار عن السياسات والوثائق الرسمية، تواصل مع المؤسسة.", label: "قنوات التواصل" },
    },
    branches: {
      title: "الفروع",
      description: "تعرّف على المركز الرئيسي وفروع المؤسسة في اليمن، وتواصل مع المركز للتأكد من بيانات الزيارة.",
      heading: "المركز والفروع",
      cards: [
        { title: "المكلا", description: "حي الضيافة، فوة، المكلا، حضرموت، بالقرب من مصلحة الهجرة والجوازات.", actionLabel: "تواصل مع المركز الرئيسي" },
        { title: "سيئون", description: "فرع حضرموت الوادي والصحراء في مدينة سيئون.", actionLabel: "أخبار فرع سيئون" },
        { title: "عدن", description: "فرع المؤسسة في محافظة عدن.", actionLabel: "نبذة عن فرع عدن" },
        { title: "المهرة", description: "فرع المؤسسة في محافظة المهرة.", actionLabel: "نبذة عن فرع المهرة" },
      ],
    },
    contact: {
      title: "تواصل معنا",
      description: "تواصل مع المؤسسة للاستفسار عن المنح والبرامج التعليمية أو فرص الدعم والشراكة.",
      heading: "قنوات التواصل",
      cards: [
        { title: "المحادثة عبر واتساب", description: "راسل المؤسسة مباشرة عبر قناة التواصل المنشورة على موقعها الرسمي.", actionLabel: "افتح المحادثة" },
        { title: "المركز الرئيسي", description: "حي الضيافة، فوة، المكلا، حضرموت، بالقرب من مصلحة الهجرة والجوازات.", actionLabel: "عرض بيانات المكتب" },
        { title: "منصات المؤسسة", description: "تابع الإعلانات والفعاليات والفرص الجديدة عبر قناة المؤسسة في تيليجرام.", actionLabel: "افتح قناة تيليجرام" },
      ],
      related: { title: "تبحث عن أحد الفروع؟", description: "اطّلع على المواقع الواردة في أخبار المؤسسة المنشورة.", label: "عرض الفروع" },
    },
  },
  detail: {
    breadcrumbLabel: "مسار الصفحة",
    newsArchiveTitle: "جميع الأخبار",
    newsArchiveDescription: "تصفّح أخبار المؤسسة وفعالياتها وتقاريرها حسب التصنيف.",
    newsHeading: "تفاصيل الخبر",
    projectHeading: "عن المشروع",
    sectorHeading: "عن القطاع",
    illustrativePhoto: "صورة توضيحية",
    sourceLink: "اقرأ الخبر على موقع المؤسسة",
    allNews: "جميع الأخبار",
    featuredProjects: "أبرز المشاريع",
    figuresSource: "مصدر الأرقام",
    category: "التصنيف",
    date: "التاريخ",
    location: "المكان",
    organization: "الجهة",
    field: "المجال",
    beneficiaries: "المستفيدون",
    completion: "نسبة الإنجاز",
    extraInfo: "معلومات إضافية",
    workField: "مجال العمل",
  },
  footer: {
    description: "ندعم التعليم الجامعي ونرعى الموهوبين والمتفوقين.",
    navigationLabel: "روابط تذييل الصفحة",
    work: "قطاعات العمل",
    projects: "المشاريع",
    news: "الأخبار والفعاليات",
    backToTop: "العودة للأعلى",
    copyright: "جميع الحقوق محفوظة لمؤسسة الصندوق الخيري للطلاب المتفوقين",
  },
};

const en: SiteDictionary = {
  brand: {
    name: "Charitable Fund for Outstanding Students",
    lines: ["Charitable Fund for", "Outstanding Students"],
    subtitle: "مؤسسة الصندوق الخيري للطلاب المتفوقين",
    logoAlt: "Charitable Fund for Outstanding Students Logo",
  },
  nav: {
    label: "Main Navigation",
    menuLabel: "Main Menu",
    home: "Home",
    about: "About Us",
    governance: "Governance",
    mediaCenter: "Media Center",
    work: "Work Sectors",
    branches: "Branches",
    contact: "Contact Us",
  },
  tools: {
    donate: "Donate",
    search: "Search",
    language: "Language",
    selectLanguage: "Select language",
  },
  hero: {
    title: ["Investing in Outstanding Ambition..", "Shaping Tomorrow's Leaders"],
    description:
      "Charitable Fund for Outstanding Students — pioneering talent care, university education support, and building distinguished national competencies since 1989.",
    programs: "Explore Programs",
    stories: "Media Center",
    statsLabel: "Foundation Statistics",
    stats: {
      building: "Projects",
      award: "Programs",
      graduation: "Graduates",
      people: "Beneficiaries",
    },
  },
  work: {
    title: "Work Sectors",
    listTitle: "Areas of Support",
    description: "Our integrated vision to empower generations and shape the future",
    detailsLabel: "Sector Details",
    projectsTitle: "Featured Projects",
    allProjects: "View All Projects",
    projectDetails: "Project Details",
    progressLabel: "Completed",
    figuresNote: "Displayed figures are based on current website records awaiting official foundation verification.",
    newsTitle: "Latest News",
    newsDetails: "Read Details",
    sectors: {
      education: {
        title: "Education & Empowerment",
        description: "Supporting higher education, academic excellence, and vocational empowerment",
        tag: "Higher & Vocational Education",
      },
      "women-and-children": {
        title: "Women & Children",
        description: "Empowering women and children through educational and social care",
      },
      health: {
        title: "Health Sector",
        description: "Targeted health campaigns and medical support programs for students",
      },
      talent: {
        title: "Gifted & Talented",
        description: "Student creativity forums, innovation labs, and leadership programs",
      },
    },
    projects: {
      "local-scholarship": {
        title: "Local Scholarships",
        description: "Supporting outstanding students to pursue university education at institutions inside Yemen.",
        badge: "University Grants",
        beneficiaryLabel: "Beneficiaries",
      },
      "international-scholarship": {
        title: "International Scholarships",
        description: "Enabling distinguished students to pursue undergraduate and postgraduate studies abroad.",
        badge: "Bachelor's & Postgraduate",
        beneficiaryLabel: "Beneficiaries",
      },
      "student-housing": {
        title: "Female Student Housing",
        description: "Providing safe, well-equipped housing for female students studying away from home.",
        badge: "Student Housing",
        beneficiaryLabel: "Students",
      },
    },
  },
  homeNews: {
    title: "Latest News",
    countLabel: "articles",
    allLabel: "All",
    categoriesLabel: "News categories",
    browseLabel: "All News",
    previousLabel: "Previous article",
    nextLabel: "Next article",
    detailsLabel: "Read Details",
    emptyLabel: "No news articles match this category right now.",
    minuteSingular: "min read",
    minutePlural: "min read",
    categories: {
      events: "Events & Lectures",
      meetings: "Meetings",
      seminars: "Scientific Seminars",
      reports: "Reports",
    },
  },
  mediaCenter: {
    sectionTitle: "Media Center",
    title: "Media Center — Voice of Giving & Excellence",
    description: "Follow the foundation's latest news, events, and scientific seminars",
    newsHeading: "Latest News",
    categoryLabel: "News Categories",
    allLabel: "All",
    searchLabel: "Search news…",
    filterLabel: "Filter news",
    detailsLabel: "Read More",
    emptyLabel: "No news articles match your search or selected category.",
    eventsTitle: "Events & Seminars",
    viewAll: "View All",
    eventDetails: "Event Details",
    reportsTitle: "Reports & Activities",
    viewMore: "View More",
    progressLabel: "Academic Year Statistics",
    multimediaTitle: "Multimedia",
    categories: {
      institution: "Foundation News",
      events: "Events & Seminars",
      reports: "Reports & Activities",
      multimedia: "Multimedia",
    },
  },
  donationAppeal: {
    title: "Stand Behind an Outstanding Student",
    description: "Help cover university tuition and housing costs, and give outstanding students the opportunity to continue their education.",
    action: "Explore Donation Opportunities",
  },
  donations: {
    title: "Donation Opportunities — Empower Future Leaders",
    description: "Your contribution opens doors of knowledge for outstanding students and builds a thriving society",
    action: "Donate Now",
    goalLabel: "Goal",
    remainingLabel: "Remaining",
    currency: "SAR",
    quickTitle: "Quick Donation",
    amountLabel: "Amount in Saudi Riyals (SAR)",
    destinationLabel: "Choose donation cause",
    general: "General Charitable Fund",
    missingAmount: "Please select a donation amount first.",
    preview: "Online payment is currently unavailable.",
    paymentLabel: "Supported payment methods",
    bankTransfer: "Bank Transfer",
    impactLabel: "Your Impact",
    beneficiaries: "Beneficiaries",
    projects: "Ongoing Projects",
    campaigns: {
      housing: {
        title: "Female Student Housing Support",
        description: "A safe, well-equipped residential environment for female university students",
      },
      sponsor: {
        title: "Sponsor an Outstanding Student",
        description: "Covering tuition fees and academic essentials for high-achieving students",
      },
      talent: {
        title: "Gifted Student Training",
        description: "Hands-on workshops and tools to nurture gifted students' skills",
      },
      scholarships: {
        title: "Scholarships & Fellowships Fund",
        description: "Funding local and international university scholarships for top students",
      },
    },
  },
  sections: {
    about: {
      title: "About the Foundation",
      description: "Founded in 1989 in Riyadh, the Charitable Fund for Outstanding Students empowers gifted students to complete their higher education.",
      heading: "Our Vision, Mission & Goals",
      cards: [
        { title: "Our Vision", description: "Leadership in educational philanthropy, contributing to a knowledge-driven society that nurtures talent." },
        { title: "Our Mission", description: "Supporting distinguished students and researchers to achieve their academic ambitions." },
        { title: "Our Goals", description: "Assisting top students in undergraduate and postgraduate studies and developing community leaders." },
      ],
      related: { title: "Foundation Programs", description: "Discover our support tracks and educational projects.", label: "Browse Work Sectors" },
    },
    governance: {
      title: "Governance",
      description: "Learn about the governing bodies overseeing the foundation's programs, transparency, and periodic meetings.",
      heading: "Leadership & Oversight",
      cards: [
        { title: "Board of Directors", description: "Oversees strategic direction and reviews program performance in periodic meetings.", actionLabel: "View Board Meeting News" },
        { title: "Executive Management", description: "Leads day-to-day execution and coordinates operations between headquarters and branches.", actionLabel: "View Branch Updates" },
        { title: "Scientific Committee", description: "Follows up on academic progress and reviews scholarship eligibility and student performance.", actionLabel: "Follow Foundation Reports" },
      ],
      related: { title: "Document Inquiries", description: "For official policies and governance documents, please contact the foundation.", label: "Contact Channels" },
    },
    branches: {
      title: "Branches",
      description: "Explore the foundation's headquarters and regional branches across Yemen.",
      heading: "Headquarters & Branches",
      cards: [
        { title: "Al-Mukalla", description: "Al-Diyafah District, Fuwah, Al-Mukalla, Hadramout, near Immigration & Passports.", actionLabel: "Contact Headquarters" },
        { title: "Seiyun", description: "Hadramout Valley & Desert branch in Seiyun.", actionLabel: "Seiyun Branch News" },
        { title: "Aden", description: "Foundation branch in Aden Governorate.", actionLabel: "About Aden Branch" },
        { title: "Al-Mahrah", description: "Foundation branch in Al-Mahrah Governorate.", actionLabel: "About Al-Mahrah Branch" },
      ],
    },
    contact: {
      title: "Contact Us",
      description: "Reach out to inquire about scholarships, educational programs, partnerships, or support opportunities.",
      heading: "Contact Channels",
      cards: [
        { title: "WhatsApp Chat", description: "Message the foundation directly through its official WhatsApp support channel.", actionLabel: "Open Chat" },
        { title: "Headquarters", description: "Al-Diyafah District, Fuwah, Al-Mukalla, Hadramout, near Immigration & Passports.", actionLabel: "View Office Details" },
        { title: "Official Platforms", description: "Follow announcements, events, and scholarship calls on our Telegram channel.", actionLabel: "Open Telegram Channel" },
      ],
      related: { title: "Looking for a Branch?", description: "View regional branch locations published by the foundation.", label: "View Branches" },
    },
  },
  detail: {
    breadcrumbLabel: "Breadcrumb",
    newsArchiveTitle: "All News",
    newsArchiveDescription: "Browse foundation news, events, and reports by category.",
    newsHeading: "Article Details",
    projectHeading: "About the Project",
    sectorHeading: "About the Sector",
    illustrativePhoto: "Illustrative photo",
    sourceLink: "Read original article on foundation website",
    allNews: "All News",
    featuredProjects: "Featured Projects",
    figuresSource: "Data Source",
    category: "Category",
    date: "Date",
    location: "Location",
    organization: "Organization",
    field: "Field",
    beneficiaries: "Beneficiaries",
    completion: "Completion",
    extraInfo: "Additional Info",
    workField: "Focus Area",
  },
  footer: {
    description: "Supporting university education and nurturing gifted, outstanding students.",
    navigationLabel: "Footer navigation",
    work: "Work Sectors",
    projects: "Projects",
    news: "News & Events",
    backToTop: "Back to Top",
    copyright: "All rights reserved — Charitable Fund for Outstanding Students",
  },
};

const fr: SiteDictionary = {
  ...en,
  brand: {
    name: "Fonds Caritatif pour les Étudiants Excellents",
    lines: ["Fonds Caritatif pour", "les Étudiants Excellents"],
    subtitle: "Charitable Fund for Outstanding Students",
    logoAlt: "Logo du Fonds Caritatif pour les Étudiants Excellents",
  },
  nav: {
    label: "Navigation principale",
    menuLabel: "Menu principal",
    home: "Accueil",
    about: "À propos",
    governance: "Gouvernance",
    mediaCenter: "Centre média",
    work: "Secteurs",
    branches: "Antennes",
    contact: "Contact",
  },
  tools: {
    donate: "Faire un don",
    search: "Rechercher",
    language: "Langue",
    selectLanguage: "Choisir la langue",
  },
  hero: {
    title: ["Investir dans l'ambition des talents..", "Former les leaders de demain"],
    description:
      "Fonds Caritatif pour les Étudiants Excellents — pionnier dans le soutien universitaire, l'accompagnement des talents et le développement des compétences depuis 1989.",
    programs: "Découvrir nos programmes",
    stories: "Centre média",
    statsLabel: "Statistiques de la fondation",
    stats: {
      building: "Projets",
      award: "Programmes",
      graduation: "Diplômés",
      people: "Bénéficiaires",
    },
  },
  work: {
    ...en.work,
    title: "Secteurs d'action",
    listTitle: "Domaines de soutien",
    description: "Notre vision intégrée pour accompagner les générations futures",
    detailsLabel: "Détails du secteur",
    projectsTitle: "Projets phares",
    allProjects: "Voir tous les projets",
    projectDetails: "Détails du projet",
    progressLabel: "Réalisé",
    newsTitle: "Dernières actualités",
    newsDetails: "Lire les détails",
    sectors: {
      education: { title: "Éducation et autonomisation", description: "Soutien à l'enseignement supérieur et à la formation professionnelle", tag: "Enseignement supérieur" },
      "women-and-children": { title: "Femmes et enfants", description: "Accompagnement éducatif et social des étudiantes et des familles" },
      health: { title: "Secteur de la santé", description: "Campagnes sanitaires et soutien médical pour les étudiants" },
      talent: { title: "Talents et excellence", description: "Forums de créativité, innovation et leadership étudiant" },
    },
    projects: {
      "local-scholarship": { title: "Bourses nationales", description: "Soutien aux étudiants brillants dans les universités au Yémen.", badge: "Bourses universitaires", beneficiaryLabel: "Bénéficiaires" },
      "international-scholarship": { title: "Bourses internationales", description: "Opportunités d'études supérieures et de master/doctorat à l'étranger.", badge: "Licence & Master/Doctorat", beneficiaryLabel: "Bénéficiaires" },
      "student-housing": { title: "Résidence étudiante", description: "Logement sûr et équipé pour les étudiantes éloignées de leur famille.", badge: "Logement étudiant", beneficiaryLabel: "Étudiantes" },
    },
  },
  homeNews: {
    ...en.homeNews,
    title: "Dernières actualités",
    countLabel: "articles",
    allLabel: "Tous",
    browseLabel: "Toutes les actualités",
    detailsLabel: "Lire la suite",
    categories: { events: "Événements", meetings: "Réunions", seminars: "Séminaires", reports: "Rapports" },
  },
  mediaCenter: {
    ...en.mediaCenter,
    sectionTitle: "Centre média",
    title: "Centre média — Voix du don et de l'excellence",
    description: "Suivez les actualités, événements et séminaires scientifiques de la fondation",
    newsHeading: "Dernières actualités",
    allLabel: "Tous",
    searchLabel: "Rechercher dans les actualités…",
    detailsLabel: "Lire plus",
    eventsTitle: "Événements et séminaires",
    viewAll: "Tout voir",
    reportsTitle: "Rapports et activités",
    viewMore: "Voir plus",
    multimediaTitle: "Multimédia",
    categories: { institution: "Actualités", events: "Événements", reports: "Rapports", multimedia: "Multimédia" },
  },
  donationAppeal: {
    title: "Soutenez un étudiant brillant",
    description: "Contribuez aux frais de scolarité et d'hébergement universitaire des étudiants méritants.",
    action: "Découvrir les opportunités de don",
  },
  donations: {
    ...en.donations,
    title: "Opportunités de don — Soutenez les leaders de demain",
    description: "Votre don ouvre les portes du savoir aux étudiants brillants",
    action: "Faire un don",
    goalLabel: "Objectif",
    remainingLabel: "Restant",
    quickTitle: "Don rapide",
    general: "Don général",
    bankTransfer: "Virement bancaire",
    impactLabel: "Votre impact",
    beneficiaries: "Bénéficiaires",
    projects: "Projets actifs",
  },
  footer: {
    description: "Nous soutenons l'enseignement supérieur et accompagnons les étudiants brillants.",
    navigationLabel: "Navigation de pied de page",
    work: "Secteurs",
    projects: "Projets",
    news: "Actualités",
    backToTop: "Haut de page",
    copyright: "Tous droits réservés — Fonds Caritatif pour les Étudiants Excellents",
  },
};

const tr: SiteDictionary = {
  ...en,
  brand: {
    name: "Üstün Başarılı Öğrenciler Yardım Vakfı",
    lines: ["Üstün Başarılı Öğrenciler", "Yardım Vakfı"],
    subtitle: "Charitable Fund for Outstanding Students",
    logoAlt: "Üstün Başarılı Öğrenciler Yardım Vakfı Logosu",
  },
  nav: {
    label: "Ana Gezinme",
    menuLabel: "Ana Menü",
    home: "Ana Sayfa",
    about: "Hakkımızda",
    governance: "Yönetişim",
    mediaCenter: "Medya Merkezi",
    work: "Çalışma Alanları",
    branches: "Şubeler",
    contact: "İletişim",
  },
  tools: {
    donate: "Bağış Yap",
    search: "Ara",
    language: "Dil",
    selectLanguage: "Dil seçin",
  },
  hero: {
    title: ["Üstün Başarılı Gençlere Yatırım..", "Yarının Liderlerini Yetiştiriyoruz"],
    description:
      "Üstün Başarılı Öğrenciler Yardım Vakfı — 1989'dan beri yetenekli öğrencileri destekleyen, üniversite eğitimine öncülük eden hayır kurumu.",
    programs: "Programları Keşfet",
    stories: "Medya Merkezi",
    statsLabel: "Vakıf İstatistikleri",
    stats: {
      building: "Proje",
      award: "Program",
      graduation: "Mezun",
      people: "Faydalanıcı",
    },
  },
  work: {
    ...en.work,
    title: "Çalışma Alanları",
    listTitle: "Destek Alanları",
    description: "Gelecek nesilleri güçlendirmek için bütüncül vizyonumuz",
    detailsLabel: "Alan Detayları",
    projectsTitle: "Öne Çıkan Projeler",
    allProjects: "Tüm Projeleri Gör",
    projectDetails: "Proje Detayları",
    progressLabel: "Tamamlandı",
    newsTitle: "Son Haberler",
    newsDetails: "Detayları Oku",
    sectors: {
      education: { title: "Eğitim ve Güçlendirme", description: "Yükseköğretim ve mesleki eğitim alanında öğrenci destekleri", tag: "Yükseköğretim" },
      "women-and-children": { title: "Kadın ve Çocuk", description: "Kız öğrencilere ve ailelere yönelik eğitim ve sosyal destek" },
      health: { title: "Sağlık Sektörü", description: "Öğrencilere yönelik sağlık kampanyaları ve tıbbi destek" },
      talent: { title: "Yetenek ve İnovasyon", description: "Öğrenci yaratıcılık forumları ve liderlik programları" },
    },
    projects: {
      "local-scholarship": { title: "Yurt İçi Burslar", description: "Yemen içindeki üniversitelerde okuyan başarılı öğrencilere burs desteği.", badge: "Üniversite Bursları", beneficiaryLabel: "Faydalanıcı" },
      "international-scholarship": { title: "Yurt Dışı Burslar", description: "Lisans, yüksek lisans ve doktora düzeyinde uluslararası burs fırsatları.", badge: "Lisans ve Lisansüstü", beneficiaryLabel: "Faydalanıcı" },
      "student-housing": { title: "Kız Öğrenci Yurdu", description: "Ailesinden uzakta okuyan kız öğrenciler için güvenli barınma imkânı.", badge: "Öğrenci Yurdu", beneficiaryLabel: "Öğrenci" },
    },
  },
  homeNews: {
    ...en.homeNews,
    title: "Son Haberler",
    countLabel: "haber",
    allLabel: "Tümü",
    browseLabel: "Tüm Haberler",
    detailsLabel: "Detayları Oku",
    categories: { events: "Etkinlikler", meetings: "Toplantılar", seminars: "Seminerler", reports: "Raporlar" },
  },
  mediaCenter: {
    ...en.mediaCenter,
    sectionTitle: "Medya Merkezi",
    title: "Medya Merkezi — İyilik ve Mükemmeliyetin Sesi",
    description: "Vakfın en güncel haberlerini, etkinliklerini ve bilimsel seminerlerini takip edin",
    newsHeading: "Son Haberler",
    allLabel: "Tümü",
    searchLabel: "Haberlerde ara…",
    detailsLabel: "Devamını Oku",
    eventsTitle: "Etkinlikler ve Seminerler",
    viewAll: "Tümünü Gör",
    reportsTitle: "Raporlar ve Faaliyetler",
    viewMore: "Daha Fazla",
    multimediaTitle: "Multimedya",
    categories: { institution: "Vakıf Haberleri", events: "Etkinlikler", reports: "Raporlar", multimedia: "Multimedya" },
  },
  donationAppeal: {
    title: "Başarılı Bir Öğrenciye Destek Olun",
    description: "Üniversite harçları ve yurt giderlerine katkıda bulunarak gençlerin eğitimine umut olun.",
    action: "Bağış Fırsatlarını Keşfet",
  },
  donations: {
    ...en.donations,
    title: "Bağış Fırsatları — Geleceğin Liderlerini Destekleyin",
    description: "Bugünkü katkınız başarılı öğrencilere bilginin kapılarını açar",
    action: "Şimdi Bağış Yap",
    goalLabel: "Hedef",
    remainingLabel: "Kalan",
    quickTitle: "Hızlı Bağış",
    general: "Genel Bağış",
    bankTransfer: "Banka Havalesi",
    impactLabel: "Bağışınızın Etkisi",
    beneficiaries: "Faydalanıcı",
    projects: "Devam Eden Proje",
  },
  footer: {
    description: "Yükseköğretimi destekliyor, yetenekli ve başarılı öğrencileri yetiştiriyoruz.",
    navigationLabel: "Alt bilgi bağlantıları",
    work: "Çalışma Alanları",
    projects: "Projeler",
    news: "Haberler ve Etkinlikler",
    backToTop: "Yukarı Çık",
    copyright: "Tüm hakları saklıdır — Üstün Başarılı Öğrenciler Yardım Vakfı",
  },
};

const id: SiteDictionary = {
  ...en,
  brand: {
    name: "Yayasan Dana Amal Mahasiswa Berprestasi",
    lines: ["Yayasan Dana Amal", "Mahasiswa Berprestasi"],
    subtitle: "Charitable Fund for Outstanding Students",
    logoAlt: "Logo Yayasan Dana Amal Mahasiswa Berprestasi",
  },
  nav: {
    label: "Navigasi Utama",
    menuLabel: "Menu Utama",
    home: "Beranda",
    about: "Tentang Kami",
    governance: "Tata Kelola",
    mediaCenter: "Pusat Media",
    work: "Bidang Kerja",
    branches: "Cabang",
    contact: "Hubungi Kami",
  },
  tools: {
    donate: "Donasi",
    search: "Cari",
    language: "Bahasa",
    selectLanguage: "Pilih bahasa",
  },
  hero: {
    title: ["Berinvestasi pada Ambisi Berprestasi..", "Mencetak Pemimpin Masa Depan"],
    description:
      "Yayasan Dana Amal Mahasiswa Berprestasi — pelopor pembinaan bakat, dukungan pendidikan tinggi, dan pengembangan kompetensi sejak 1989.",
    programs: "Jelajahi Program",
    stories: "Pusat Media",
    statsLabel: "Statistik Yayasan",
    stats: {
      building: "Proyek",
      award: "Program",
      graduation: "Lulusan",
      people: "Penerima Manfaat",
    },
  },
  work: {
    ...en.work,
    title: "Bidang Kerja",
    listTitle: "Area Dukungan",
    description: "Visi terpadu kami untuk memberdayakan generasi penerus",
    detailsLabel: "Detail Bidang",
    projectsTitle: "Proyek Unggulan",
    allProjects: "Lihat Semua Proyek",
    projectDetails: "Detail Proyek",
    progressLabel: "Tercapai",
    newsTitle: "Berita Terbaru",
    newsDetails: "Baca Detail",
    sectors: {
      education: { title: "Pendidikan & Pemberdayaan", description: "Dukungan pendidikan tinggi dan vokasi bagi mahasiswa berprestasi", tag: "Pendidikan Tinggi" },
      "women-and-children": { title: "Perempuan & Anak", description: "Pemberdayaan pendidikan dan sosial bagi mahasiswi dan keluarga" },
      health: { title: "Sektor Kesehatan", description: "Kampanye kesehatan dan dukungan medis bagi mahasiswa" },
      talent: { title: "Bakat & Inovasi", description: "Forum kreativitas mahasiswa dan program kepemimpinan" },
    },
    projects: {
      "local-scholarship": { title: "Beasiswa Dalam Negeri", description: "Mendukung mahasiswa berprestasi melanjutkan studi di universitas dalam negeri.", badge: "Beasiswa Universitas", beneficiaryLabel: "Penerima" },
      "international-scholarship": { title: "Beasiswa Luar Negeri", description: "Kesempatan studi sarjana dan pascasarjana di universitas internasional.", badge: "Sarjana & Pascasarjana", beneficiaryLabel: "Penerima" },
      "student-housing": { title: "Asrama Mahasiswi", description: "Hunian aman dan nyaman bagi mahasiswi perantau.", badge: "Asrama Mahasiswa", beneficiaryLabel: "Mahasiswi" },
    },
  },
  homeNews: {
    ...en.homeNews,
    title: "Berita Terbaru",
    countLabel: "berita",
    allLabel: "Semua",
    browseLabel: "Semua Berita",
    detailsLabel: "Baca Selengkapnya",
    categories: { events: "Acara", meetings: "Pertemuan", seminars: "Seminar Ilmiah", reports: "Laporan" },
  },
  mediaCenter: {
    ...en.mediaCenter,
    sectionTitle: "Pusat Media",
    title: "Pusat Media — Suara Kebaikan & Prestasi",
    description: "Ikuti berita terbaru, acara, dan seminar ilmiah yayasan",
    newsHeading: "Berita Terbaru",
    allLabel: "Semua",
    searchLabel: "Cari berita…",
    detailsLabel: "Baca Lebih Lanjut",
    eventsTitle: "Acara & Seminar",
    viewAll: "Lihat Semua",
    reportsTitle: "Laporan & Kegiatan",
    viewMore: "Selengkapnya",
    multimediaTitle: "Multimedia",
    categories: { institution: "Berita Yayasan", events: "Acara", reports: "Laporan", multimedia: "Multimedia" },
  },
  donationAppeal: {
    title: "Dukung Mahasiswa Berprestasi",
    description: "Bantu biaya kuliah dan asrama agar mahasiswa berprestasi dapat terus menuntut ilmu.",
    action: "Lihat Peluang Donasi",
  },
  donations: {
    ...en.donations,
    title: "Peluang Donasi — Berdayakan Pemimpin Masa Depan",
    description: "Kontribusi Anda membuka pintu ilmu bagi mahasiswa berprestasi",
    action: "Donasi Sekarang",
    goalLabel: "Target",
    remainingLabel: "Tersisa",
    quickTitle: "Donasi Cepat",
    general: "Donasi Umum",
    bankTransfer: "Transfer Bank",
    impactLabel: "Dampak Donasi Anda",
    beneficiaries: "Penerima Manfaat",
    projects: "Proyek Berjalan",
  },
  footer: {
    description: "Mendukung pendidikan tinggi dan membina mahasiswa berprestasi.",
    navigationLabel: "Navigasi footer",
    work: "Bidang Kerja",
    projects: "Proyek",
    news: "Berita & Acara",
    backToTop: "Kembali ke Atas",
    copyright: "Hak cipta dilindungi — Yayasan Dana Amal Mahasiswa Berprestasi",
  },
};

const ur: SiteDictionary = {
  ...ar,
  brand: {
    name: "ممتاز طلبہ فلاحی فنڈ فاؤنڈیشن",
    lines: ["ممتاز طلبہ فلاحی فنڈ", "فاؤنڈیشن"],
    subtitle: "Charitable Fund for Outstanding Students",
    logoAlt: "ممتاز طلبہ فلاحی فنڈ فاؤنڈیشن کا لوگو",
  },
  nav: {
    label: "مرکزی نیویگیشن",
    menuLabel: "مین مینو",
    home: "سرورق",
    about: "تعارف",
    governance: "نظم و نسق",
    mediaCenter: "میڈیا سینٹر",
    work: "شعبہ جات",
    branches: "شاخیں",
    contact: "رابطہ کریں",
  },
  tools: {
    donate: "عطیات",
    search: "تلاش",
    language: "زبان",
    selectLanguage: "زبان منتخب کریں",
  },
  hero: {
    title: ["باصلاحیت طلبہ کے خوابوں میں سرمایہ کاری..", "کل کے رہنما تیار کرنے کے لیے"],
    description:
      "ممتاز طلبہ فلاحی فنڈ فاؤنڈیشن — 1989 سے ذہین طلبہ کی سرپرستی، اعلیٰ تعلیم کی معاونت اور قومی صلاحیتوں کی تعمیر میں پیش پیش۔",
    programs: "پروگرام دریافت کریں",
    stories: "میڈیا سینٹر",
    statsLabel: "فاؤنڈیشن کے اعداد و شمار",
    stats: {
      building: "منصوبے",
      award: "پروگرام",
      graduation: "فارغ التحصیل",
      people: "مستفید افراد",
    },
  },
  work: {
    ...ar.work,
    title: "شعبہ جاتِ عمل",
    listTitle: "معاونت کے میدان",
    description: "آنے والی نسلوں کو بااختیار بنانے کا جامع وژن",
    detailsLabel: "شعبے کی تفصیلات",
    projectsTitle: "نمایاں منصوبے",
    allProjects: "تمام منصوبے دیکھیں",
    projectDetails: "منصوبے کی تفصیلات",
    progressLabel: "مکمل",
    newsTitle: "تازہ ترین خبریں",
    newsDetails: "تفصیلات پڑھیں",
    sectors: {
      education: { title: "تعلیم اور بااختیاری", description: "اعلیٰ اور پیشہ ورانہ تعلیم میں طلبہ کی معاونت", tag: "اعلیٰ تعلیم" },
      "women-and-children": { title: "خواتین اور بچے", description: "طالبات اور خاندانوں کی تعلیمی و سماجی سرپرستی" },
      health: { title: "شعبہ صحت", description: "طلبہ کے لیے صحت کی مہمات اور طبی معاونت" },
      talent: { title: "ذہین اور ممتاز طلبہ", description: "تخلیقی فورمز، جدت اور قائدانہ تربیتی پروگرام" },
    },
    projects: {
      "local-scholarship": { title: "ملکی وظائف", description: "ملک کے اندر جامعات میں زیر تعلیم ممتاز طلبہ کے لیے تعلیمی وظائف۔", badge: "جامعاتی وظائف", beneficiaryLabel: "مستفید" },
      "international-scholarship": { title: "بین الاقوامی وظائف", description: "بیرون ملک انڈرگریجویٹ اور پوسٹ گریجویٹ تعلیم کے مواقع۔", badge: "بیچلرز و ماسٹرز", beneficiaryLabel: "مستفید" },
      "student-housing": { title: "طالبات ہاسٹل", description: "دور دراز سے آنے والی طالبات کے لیے محفوظ رہائشی ماحول۔", badge: "طلبہ رہائش", beneficiaryLabel: "طالبات" },
    },
  },
  homeNews: {
    ...ar.homeNews,
    title: "تازہ ترین خبریں",
    countLabel: "خبریں",
    allLabel: "سب",
    browseLabel: "تمام خبریں",
    detailsLabel: "تفصیلات پڑھیں",
    minuteSingular: "منٹ",
    minutePlural: "منٹ",
    categories: { events: "تقریبات", meetings: "اجلاس", seminars: "علمی سیمینارز", reports: "رپورٹس" },
  },
  mediaCenter: {
    ...ar.mediaCenter,
    sectionTitle: "میڈیا سینٹر",
    title: "میڈیا سینٹر — عطا اور امتیاز کی آواز",
    description: "فاؤنڈیشن کی تازہ ترین خبریں، تقریبات اور علمی سیمینارز",
    newsHeading: "تازہ ترین خبریں",
    allLabel: "سب",
    searchLabel: "خبروں میں تلاش کریں…",
    detailsLabel: "مزید پڑھیں",
    eventsTitle: "تقریبات اور سیمینارز",
    viewAll: "سب دیکھیں",
    reportsTitle: "رپورٹس اور سرگرمیاں",
    viewMore: "مزید دیکھیں",
    multimediaTitle: "ملٹی میڈیا",
    categories: { institution: "ادارے کی خبریں", events: "تقریبات", reports: "رپورٹس", multimedia: "ملٹی میڈیا" },
  },
  donationAppeal: {
    title: "کسی ممتاز طالب علم کا سہارا بنیں",
    description: "تعلیمی اخراجات اور ہاسٹل کی سہولت میں حصہ ڈالیں اور ذہین طلبہ کا مستقبل روشن کریں۔",
    action: "عطیات کے مواقع دیکھیں",
  },
  donations: {
    ...ar.donations,
    title: "عطیات کے مواقع — کل کے رہنماؤں کا ساتھ دیں",
    description: "آپ کا عطیہ ذہین طلبہ کے لیے علم کے دروازے کھولتا ہے",
    action: "ابھی عطیہ کریں",
    goalLabel: "ہدف",
    remainingLabel: "باقی",
    currency: "ریال",
    quickTitle: "فوری عطیہ",
    general: "عمومی عطیہ",
    bankTransfer: "بینک ٹرانسفر",
    impactLabel: "آپ کے عطیے کا اثر",
    beneficiaries: "مستفید افراد",
    projects: "جاری منصوبے",
  },
  footer: {
    description: "ہم اعلیٰ تعلیم کی معاونت اور ذہین و ممتاز طلبہ کی سرپرستی کرتے ہیں۔",
    navigationLabel: "فوٹر روابط",
    work: "شعبہ جات",
    projects: "منصوبے",
    news: "خبریں اور تقریبات",
    backToTop: "اوپر جائیں",
    copyright: "جملہ حقوق محفوظ ہیں — ممتاز طلبہ فلاحی فنڈ فاؤنڈیشن",
  },
};

export const DICTIONARIES: Record<Locale, SiteDictionary> = {
  ar,
  en,
  fr,
  tr,
  id,
  ur,
};

export function getDictionary(locale: Locale): SiteDictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES.ar;
}
