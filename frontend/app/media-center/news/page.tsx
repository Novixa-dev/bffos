import { HomeNews } from "../../home-news/home-news";
import { SectionPage } from "../../section-page";

const title = "جميع الأخبار";
const description = "تصفّح أخبار المؤسسة وفعالياتها وتقاريرها حسب التصنيف.";

export const metadata = { title, description };

export default function NewsArchivePage() {
  return <SectionPage title={title} description={description}><HomeNews archive /></SectionPage>;
}
