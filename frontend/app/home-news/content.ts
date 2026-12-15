import { mediaContent } from "../media-center/content";
import { workContent } from "../work/content";

const categories = [
  { id: "events", label: "فعاليات ومحاضرات" },
  { id: "meetings", label: "اجتماعات" },
  { id: "seminars", label: "ندوات علمية" },
  { id: "reports", label: "تقارير" },
] as const;

export type Category = (typeof categories)[number]["id"];

export type HomeNewsItem = {
  id: string;
  title: string;
  description: string;
  date: string | null;
  paragraphs: readonly string[];
  source: string;
  location: string;
  organization: string;
  badge: string;
  tone: "green" | "purple" | "gold";
  categories: readonly Category[];
  minutes: number;
  image: { src: string; alt: string; position: string };
  href: string;
};

const featured = [
  { id: "genetic-programming-lecture", badge: "محاضرة علمية", tone: "green", categories: ["events", "seminars"], location: "كلية الطب — المكلا", organization: "إعلام المؤسسة", minutes: 3 },
  { id: "housing-meeting", badge: "اجتماع طلابي", tone: "purple", categories: ["meetings"], location: "سكن الطالبات — المكلا", organization: "إدارة السكن", minutes: 2 },
] as const;

const selectedNews: HomeNewsItem[] = featured.flatMap(({ id, ...presentation }) => {
  const article = mediaContent.news.find((item) => item.id === id);
  return article ? [{ ...article, ...presentation }] : [];
});

const newNews: HomeNewsItem[] = [
  {
    id: "committee-meeting",
    title: "اللجنة العلمية تبحث المنح والتدريب وخدمات سكن الطالبات",
    description: "ترأست الدكتورة نجلاء الكسادي اجتماع اللجنة العلمية في يناير 2026 لمراجعة ملفات المنح وقضايا الطلاب.",
    date: "2026-01-20",
    location: "مقر المؤسسة — المكلا",
    organization: "اللجنة العلمية",
    badge: "اجتماع اللجنة",
    tone: "gold",
    categories: ["meetings", "reports"],
    minutes: 4,
    image: { src: "/images/media-center/committee-meeting.webp", alt: "اجتماع أعضاء اللجنة العلمية حول طاولة في مقر المؤسسة", position: "50% 52%" },
    paragraphs: [
      "ناقشت اللجنة مقترحات لدورات تساعد الطلاب على تطوير مهاراتهم المهنية، وراجعت ملفات المتقدمين لمنح الماجستير والدكتوراه للتحقق من استيفاء الشروط.",
      "كما تطرقت إلى خدمات سكن الطالبات والصعوبات الدراسية التي يواجهها الطلاب، وبحثت سبل متابعة المخرجات المتفق عليها.",
    ],
    source: "https://bffos.org/?p=9585",
    href: "",
  },
  {
    id: "virtual-seminar",
    title: "بالتعاون مع مؤسسة الطلاب المتفوقين، التعليم الطبي المستمر يدشّن نشاطه بندوة عن الرعاية التلطيفية في اليمن",
    description: "افتتح برنامج التعليم الطبي المستمر بجامعة العرب نشاطه لعام 2025 بندوة عن الرعاية التلطيفية بالتعاون مع المؤسسة.",
    date: "2025-01-03",
    location: "عبر الاتصال المرئي",
    organization: "التعليم الطبي",
    badge: "ندوة افتراضية",
    tone: "green",
    categories: ["seminars", "events"],
    minutes: 3,
    image: { src: "/images/media-center/virtual-seminar.webp", alt: "أربعة محاضرين يشاركون في ندوة طبية عن بعد", position: "50% 50%" },
    paragraphs: [
      "جمع اللقاء مشاركين حضوريًا وعبر الاتصال المرئي. وقدّم الباحث لطفي فؤاد السوماني عرضًا لدراسته حول تصورات طلاب التمريض في جامعة حضرموت عن الرعاية التلطيفية.",
      "وناقش المشاركون دور التدريب الصحي في رفع الوعي بالرعاية التلطيفية، واحتياجات التأهيل في هذا المجال داخل اليمن.",
    ],
    source: "https://bffos.org/?p=9405",
    href: "",
  },
];

const additionalNews: HomeNewsItem[] = workContent.news.items.map(({ date, ...item }) => ({
  ...item,
  date: date.value,
  location: "المكلا",
  organization: "إعلام المؤسسة",
  tone: "green",
  categories: item.id === "academic-agreement" ? ["reports"] : ["events"],
  minutes: 0,
}));

export const homeNewsContent = {
  title: "الأخبار والفعاليات",
  countLabel: "خبر وفعالية",
  categoriesLabel: "تصنيفات الأخبار والفعاليات",
  allLabel: "الكل",
  browseLabel: "تصفح جميع الأخبار",
  previousLabel: "البطاقات السابقة",
  nextLabel: "البطاقات التالية",
  detailsLabel: "اقرأ التفاصيل",
  emptyLabel: "لا توجد أخبار ضمن هذا التصنيف.",
  categories,
  news: [...selectedNews, ...newNews, ...additionalNews],
};

const archiveEntries: HomeNewsItem[] = [
  {
    id: "education-facilities",
    title: "تدشين مشروع تجهيز المرافق التعليمية في حضرموت",
    description: "دشنت المؤسسة مشروع تأثيث وتجهيز مرافق تعليمية ضمن برنامج تحسين البيئة التعليمية لعام 2025.",
    date: "2025-04-21",
    location: "المكلا",
    organization: "إعلام المؤسسة",
    badge: "دعم التعليم",
    tone: "gold",
    categories: ["reports"],
    minutes: 0,
    image: workContent.projects.items[0].image,
    paragraphs: [
      "جاء التدشين برعاية محافظ حضرموت ضمن جهود دعم مرافق التعليم في المحافظة وتحسين الوسائل المتاحة للمدارس والمؤسسات التعليمية.",
      "وأشار ممثل مكتب الشؤون الاجتماعية والعمل بساحل حضرموت في التدشين إلى دور الشراكات مع مؤسسات المجتمع المدني في سد بعض احتياجات قطاع التعليم.",
    ],
    source: "https://bffos.org/?p=9534",
    href: "",
  },
  {
    id: "medical-forum-partnership",
    title: "منتدى نبض التفوق الطبي يوقّع مذكرة تفاهم مع مبادرة نفس",
    description: "وقّع المنتدى التابع للمؤسسة مذكرة للعمل المشترك مع مبادرة نفس في التوعية والتدريب الصحي.",
    date: "2026-12-05",
    location: "",
    organization: "إعلام المؤسسة",
    badge: "شراكات مجتمعية",
    tone: "green",
    categories: ["reports"],
    minutes: 0,
    image: workContent.news.items[2].image,
    paragraphs: [
      "تم التوقيع في الأول من ديسمبر 2026. ومثّل المنتدى الدكتور سليمان باغريب، فيما مثّلت المبادرة الدكتورة آمنة بن حريز.",
      "تضع المذكرة إطارًا لتنظيم أنشطة مشتركة وتبادل الخبرات والموارد، بما يدعم تدريب الطلاب والمتطوعين ومشاركتهم في خدمة المجتمع.",
    ],
    source: "https://bffos.org/?p=9615",
    href: "",
  },
];

export const newsArchive = [
  ...homeNewsContent.news,
  ...archiveEntries,
  ...mediaContent.news
    .filter(({ id }) => !homeNewsContent.news.some((item) => item.id === id))
    .map((item): HomeNewsItem => ({
      ...item,
      location: mediaContent.highlights.events.location,
      badge: "ندوة علمية",
      tone: "green",
      categories: ["events", "seminars"],
      minutes: 0,
    })),
].sort((first, second) => (second.date ?? "").localeCompare(first.date ?? ""));
