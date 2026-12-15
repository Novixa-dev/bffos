import type { SectionContent } from "./section-page";

const office = {
  address: "حي الضيافة، فوة، المكلا، حضرموت، بالقرب من مصلحة الهجرة والجوازات.",
  whatsapp: "https://wa.me/967736574020",
  source: "https://bffos.org/?p=9621",
};

export const sectionsContent = {
  about: {
    title: "عن المؤسسة",
    description: "بدأت مسيرة مؤسسة الصندوق الخيري للطلاب المتفوقين عام 1989 في الرياض، بهدف مساعدة الطلبة المتفوقين على مواصلة تعليمهم الجامعي.",
    image: { src: "/images/students-v2.webp", alt: "طالب وطالبة يعملان معًا في قاعة الدراسة", position: "center 47%" },
    heading: "رؤيتنا ورسالتنا وأهدافنا",
    cards: [
      { title: "رؤيتنا", description: "الريادة في العمل الخيري التعليمي، والإسهام في بناء مجتمع يقدّر المعرفة ويحتضن الموهبة.", icon: "trend" },
      { title: "رسالتنا", description: "دعم الطلاب والباحثين المتميزين وتمكينهم من إكمال مسيرتهم العلمية.", icon: "graduation" },
      { title: "أهدافنا", description: "مساندة المتفوقين في التعليم الجامعي والدراسات العليا، وتأهيل كفاءات تسهم في تنمية المجتمع.", icon: "award" },
    ],
    related: { title: "برامج المؤسسة", description: "تعرّف على مسارات الدعم والمشاريع التعليمية.", label: "تصفّح قطاعات العمل", href: "/work" },
  },
  governance: {
    title: "الحوكمة",
    description: "تعرّف على الجهات المشرفة على أعمال المؤسسة، واطّلع على ما تنشره عن اجتماعاتها وأنشطتها.",
    heading: "الإدارة والإشراف",
    cards: [
      { title: "مجلس الإدارة", description: "يتابع أعمال المؤسسة ويناقش أداء البرامج والإنجازات في اجتماعاته الدورية.", icon: "landmark", action: { label: "اطّلع على خبر اجتماع المجلس", href: "https://bffos.org/?p=9270" } },
      { title: "الإدارة التنفيذية", description: "تتابع تنفيذ البرامج وأنشطة المؤسسة وتنسّق العمل بين المركز الرئيسي والفروع.", icon: "building", action: { label: "اطّلع على خبر متابعة الفروع", href: "https://bffos.org/?p=7952" } },
      { title: "اللجنة العلمية", description: "تتابع شؤون الطلبة أكاديميًا وتشارك في مراجعة برامج المنح ومستويات المستفيدين.", icon: "graduation", action: { label: "تابع تقارير المؤسسة", href: "/media-center#media-reports" } },
    ],
    related: { title: "الاستفسار عن الوثائق", description: "للاستفسار عن السياسات والوثائق الرسمية، تواصل مع المؤسسة.", label: "قنوات التواصل", href: "/contact" },
  },
  branches: {
    title: "الفروع",
    description: "تعرّف على المركز الرئيسي وفروع المؤسسة في اليمن، وتواصل مع المركز للتأكد من بيانات الزيارة.",
    heading: "المركز والفروع",
    cards: [
      { title: "المكلا", description: office.address, icon: "landmark", action: { label: "تواصل مع المركز الرئيسي", href: "/contact" } },
      { title: "سيئون", description: "فرع حضرموت الوادي والصحراء في مدينة سيئون.", icon: "pin", action: { label: "أخبار فرع سيئون", href: "https://bffos.org/?p=9555" } },
      { title: "عدن", description: "فرع المؤسسة في محافظة عدن.", icon: "pin", action: { label: "نبذة عن فرع عدن", href: "https://bffos.org/?p=4197" } },
      { title: "المهرة", description: "فرع المؤسسة في محافظة المهرة.", icon: "pin", action: { label: "نبذة عن فرع المهرة", href: "https://bffos.org/?p=5510" } },
    ],
  },
  contact: {
    title: "تواصل معنا",
    description: "تواصل مع المؤسسة للاستفسار عن المنح والبرامج التعليمية أو فرص الدعم والشراكة.",
    heading: "قنوات التواصل",
    cards: [
      { title: "المحادثة عبر واتساب", description: "راسل المؤسسة مباشرة عبر قناة التواصل المنشورة على موقعها الرسمي.", icon: "people", action: { label: "افتح المحادثة", href: office.whatsapp } },
      { title: "المركز الرئيسي", description: office.address, icon: "pin", action: { label: "عرض بيانات المكتب", href: office.source } },
      { title: "منصات المؤسسة", description: "تابع الإعلانات والفعاليات والفرص الجديدة عبر قناة المؤسسة في تيليجرام.", icon: "globe", action: { label: "افتح قناة تيليجرام", href: "https://t.me/bffos1989" } },
    ],
    related: { title: "تبحث عن أحد الفروع؟", description: "اطّلع على المواقع الواردة في أخبار المؤسسة المنشورة.", label: "عرض الفروع", href: "/branches" },
  },
} satisfies Record<string, SectionContent>;
