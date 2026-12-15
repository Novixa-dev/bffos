const categories = [
  { id: "institution", label: "أخبار المؤسسة" },
  { id: "events", label: "الفعاليات والندوات" },
  { id: "reports", label: "تقارير وأنشطة" },
  { id: "multimedia", label: "الوسائط المتعددة" },
] as const;

export type NewsCategory = (typeof categories)[number]["id"];
export type NewsItem = {
  id: string;
  title: string;
  description: string;
  date: string | null;
  paragraphs: readonly string[];
  source: string;
  organization: string;
  categories: NewsCategory[];
  image: { src: string; alt: string; position: string };
  href: string;
  featured: boolean;
};

/** Edit the news and controls here. Add a URL to enable an item's detail link. */
export const mediaContent = {
  sectionTitle: "المركز الإعلامي",
  newsHeading: "آخر الأخبار",
  title: "المركز الإعلامي — صوت العطاء والتميز",
  description: "تابع آخر أخبار المؤسسة، فعالياتها، وندواتها العلمية",
  categoryLabel: "تصنيفات الأخبار",
  allLabel: "الكل",
  searchLabel: "ابحث في الأخبار…",
  filterLabel: "تصفية الأخبار",
  detailsLabel: "اقرأ أكثر",
  emptyLabel: "لا توجد أخبار تطابق البحث أو التصنيف المحدد.",
  highlights: {
    events: {
      title: "الفعاليات والندوات",
      latest: "الأحدث",
      link: { label: "عرض الكل", href: "/media-center" },
      detailsLabel: "تفاصيل الفعالية",
      location: "المكلا",
      organization: "إعلام المؤسسة",
      items: [
        { id: "lung-cancer-lecture", badge: "ندوة علمية" },
        { id: "genetic-programming-lecture", badge: "محاضرة علمية" },
      ],
    },
    reports: {
      title: "تقارير وأنشطة",
      flipLabel: "قلب بطاقة التقرير",
      link: { label: "عرض المزيد", href: "/work#projects" },
      progressLabel: "إحصائيات العام الدراسي",
      items: [
        { id: "local-scholarship", badge: "محلي", icon: "graduation", extraIcon: null },
        { id: "international-scholarship", badge: "دولي", icon: "globe", extraIcon: "globe" },
        { id: "student-housing", badge: "سكن طلابي", icon: "familySector", extraIcon: "check" },
      ],
    },
    gallery: { title: "الوسائط المتعددة", items: ["graduate-awards", "career-training", "academic-agreement"] },
  } as const,
  categories,
  news: [
    {
      id: "lung-cancer-lecture",
      title: "التعليم الطبي المستمر ينظم المحاضرة الثانية بعنوان دور العلاج المناعي في علاج سرطان الرئة",
      description: "قدّم أستاذ الأورام أحمد محمد باذيب محاضرة إلكترونية ضمن برنامج التعليم الطبي المستمر بجامعة العرب، بالتعاون مع مؤسسة الصندوق الخيري للطلاب المتفوقين.",
      date: null,
      organization: "كلية الطب والعلوم الصحية بجامعة العرب",
      categories: ["institution", "events"],
      image: { src: "/images/media-center/medical-lecture.webp", alt: "محاضر يعرض رسمًا للرئتين أمام جمهور في قاعة محاضرات", position: "50% 52%" },
      paragraphs: [
        "ناقش المحاضر التطورات البحثية في العلاج المناعي لسرطان الرئة المتقدم، وتناول دور الفحص الجيني في النقاش حول اختيار العلاج لكل حالة.",
        "واختتم اللقاء بمقارنة تكاليف عدد من البروتوكولات، في سياق النقاش العلمي حول إتاحة الفحص الجيني في مراكز الأورام في اليمن.",
      ],
      source: "https://bffos.org/?p=9409",
      href: "",
      featured: true,
    },
    {
      id: "housing-meeting",
      title: "اجتماع نصف سنوي لطالبات سكن مؤسسة الصندوق الخيري للطلاب المتفوقين بالمكلا",
      description: "عقدت المؤسسة في المكلا لقاءها نصف السنوي مع طالبات السكن لمناقشة ظروف الإقامة والخدمات والأنشطة التدريبية.",
      date: "2025-01-25",
      organization: "إعلام المؤسسة — المكلا",
      categories: ["events", "multimedia"],
      image: { src: "/images/media-center/student-meeting.webp", alt: "طالبات يجتمعن حول طاولة في قاعة السكن", position: "50% 52%" },
      paragraphs: [
        "استعرضت الطالبات أبرز التحديات اليومية داخل السكن، وبحث الحاضرون مقترحات لتحسين الخدمات وتطوير الأنشطة التي تدعم المهارات الأكاديمية والشخصية.",
        "وشدد رئيس مجلس الإدارة أحمد باحشوان على أهمية استمرار التواصل مع إدارة السكن. واختتم اللقاء بتوصيات لمتابعتها بالتعاون بين الطالبات والمؤسسة.",
      ],
      source: "https://bffos.org/?p=9351",
      href: "",
      featured: false,
    },
    {
      id: "genetic-programming-lecture",
      title: "محاضرة عن البرمجة الجنينية وعلاقتها بصحة الإنسان في جامعة حضرموت",
      description: "نظم مركز جامعة حضرموت لتدريب الطلاب بالتعاون مع كلية الطب والعلوم الصحية محاضرة قدّمتها الدكتورة نبراس سعيد باعنتر، عضوة اللجنة العلمية في المؤسسة.",
      date: "2025-01-22",
      organization: "إعلام المؤسسة — المكلا",
      categories: ["institution", "reports"],
      image: { src: "/images/media-center/medical-lecture.webp", alt: "الحضور يتابعون محاضرة طبية في قاعة جامعية", position: "62% 57%" },
      paragraphs: [
        "تناولت المحاضرة مفهوم البرمجة قبل الولادة، وكيف تُدرس العلاقة بين بيئة نمو الجنين داخل الرحم والمسارات الصحية في مراحل عمرية لاحقة.",
        "أقيمت المحاضرة في الحرم الجامعي بفلك، وحضرها أكثر من مئتي طالب وطالبة بحسب الخبر المنشور للمؤسسة.",
      ],
      source: "https://bffos.org/?p=9383",
      href: "",
      featured: false,
    },
  ] satisfies NewsItem[],
};
