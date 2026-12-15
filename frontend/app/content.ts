/** Edit the homepage copy and asset paths here. Set a destination to enable its link. */
export const homeContent = {
  brand: {
    image: { src: "/images/fund-mark.svg", alt: "شعار مؤسسة الصندوق الخيري للطلاب المتفوقين" },
    lines: ["مؤسسة الصندوق الخيري", "للطلاب المتفوقين"],
    english: "Charitable Fund for Outstanding Students",
    href: "/",
  },
  navigationLabel: "التنقل الرئيسي",
  menuLabel: "القائمة الرئيسية",
  navigation: [
    { label: "الرئيسية", href: "/" },
    { label: "عن المؤسسة", href: "/about" },
    { label: "الحوكمة", href: "/governance" },
    { label: "المركز الإعلامي", href: "/media-center" },
    { label: "قطاعات العمل", href: "/work" },
    { label: "الفروع", href: "/branches" },
    { label: "تواصل معنا", href: "/contact" },
  ],
  tools: {
    donate: { label: "فرص التبرع", href: "/#donations" },
    search: { label: "البحث", href: "" },
    language: { label: "اللغة", href: "" },
  },
  hero: {
    title: ["نستثمر في طموح المتفوقين..", "لنصنع قادة الغد"],
    description:
      "مؤسسة الصندوق الخيري للطلاب المتفوقين — ريادة في رعاية الموهوبين، دعم التعليم الجامعي، وبناء الكفاءات الوطنية المتميزة",
    programs: { label: "اكتشف برامجنا", href: "" },
    stories: { label: "قصص النجاح", href: "" },
    graduates: {
      src: "/images/graduates-v2.webp",
      alt: "خريجون وخريجات بقبعات التخرج أمام مبنى جامعي",
    },
    students: {
      src: "/images/students-v2.webp",
      alt: "طالب بالثوب والشماغ وطالبة بحجاب أسود يعملان أمام حاسوب محمول",
    },
  },
  statisticsLabel: "إحصائيات المؤسسة",
  statistics: [
    { value: 41, label: "مشروع", icon: "building" },
    { value: 51, label: "برنامج", icon: "award" },
    { value: 51, label: "خريج", icon: "graduation" },
    { value: 541, label: "مستفيد", icon: "people" },
  ],
  donationAppeal: {
    title: "كن سندًا لطالب متفوق",
    description: "ساهم في تغطية تكاليف الدراسة والسكن الجامعي، وامنح الطلاب المتفوقين فرصة لمواصلة تعليمهم.",
    action: { label: "استكشف فرص التبرع", href: "#donations" },
    photos: [
      { src: "/images/students.webp", alt: "طالب وطالبة يدرسان معًا أمام حاسوب محمول", position: "center 45%" },
      { src: "/images/graduates.webp", alt: "خريجون بقبعات التخرج في الحرم الجامعي", position: "center 40%" },
    ],
  },
  footer: {
    description: "ندعم التعليم الجامعي ونرعى الموهوبين والمتفوقين.",
    navigationLabel: "روابط تذييل الصفحة",
    links: [
      { label: "قطاعات العمل", href: "/work" },
      { label: "المشاريع", href: "/work#projects" },
      { label: "الأخبار والفعاليات", href: "/media-center#media-news" },
    ],
    backToTop: "العودة للأعلى",
    copyright: "جميع الحقوق محفوظة لمؤسسة الصندوق الخيري للطلاب المتفوقين",
  },
} as const;
