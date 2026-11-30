import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import ArticleSchema from "@/components/ArticleSchema";
import SEOSchema from "@/components/SEOSchema";
import ArticleLayout from "@/components/ArticleLayout";
import BreadcrumbNavigation from "@/components/BreadcrumbNavigation";
import FAQSection from "@/components/FAQSection";
import RelatedArticles from "@/components/RelatedArticles";
import PricingInfo from "@/components/PricingInfo";
import articleImage from "@/assets/women-urinary-infection-article.jpg";
import maleUTIImage from "@/assets/male-uti-article.jpg";
import urologyImage from "@/assets/urology-ultrasound-home.jpg";
import abdominalImage from "@/assets/abdominal-ultrasound-home.jpg";

const faqs = [
  { question: "آیا سوزش ادرار همیشه نشانه عفونت ادراری است؟", answer: "خیر؛ التهاب و تحریک موضعی، عفونت‌های واژینال یا آمیزشی و سنگ هم می‌توانند سوزش ایجاد کنند. شرح حال، معاینه و در صورت نیاز آزمایش ادرار به تشخیص کمک می‌کند؛ فقط بر اساس سوزش آنتی‌بیوتیک مصرف نکنید." },
  { question: "برای آزمایش و کشت ادرار باید ناشتا باشم؟", answer: "برای آزمایش ادرار به‌تنهایی معمولاً ناشتا بودن لازم نیست. اگر آزمایش خون دیگری هم تجویز شده، دستور همان آزمایش را رعایت کنید. نمونه را طبق راهنمای آزمایشگاه در ظرف استریل جمع‌آوری و در زمان تعیین‌شده تحویل دهید." },
  { question: "آیا عفونت ادراری با آب خوردن یا دمنوش درمان می‌شود؟", answer: "نوشیدن مایعات کافی ممکن است به کاهش ناراحتی کمک کند، اما جایگزین درمان عفونت باکتریایی نیست. دمنوش‌ها و مکمل‌ها درمان قطعی عفونت فعال محسوب نمی‌شوند. مقدار مایعات در بیماری قلبی یا کلیوی باید با نظر پزشک باشد." },
  { question: "آیا عفونت ادراری در بارداری نیاز به مراجعه دارد؟", answer: "بله؛ در بارداری، سوزش و تکرر ادرار یا نتیجه غیرطبیعی آزمایش باید سریع با پزشک مطرح شود. انتخاب دارو باید با توجه به بارداری انجام شود و مصرف خودسرانه آنتی‌بیوتیک مناسب نیست." },
  { question: "چه زمانی نباید منتظر ویزیت در منزل بمانم؟", answer: "تب و لرز، درد پهلو، استفراغ یا بدتر شدن حال عمومی نیازمند ارزیابی سریع هستند. در صورت گیجی شدید، کاهش سطح هوشیاری، تنگی نفس یا ناتوانی در دفع ادرار، فوراً از خدمات اورژانس کمک بگیرید و منتظر نمونه‌گیری یا ویزیت خانگی نمانید." },
  { question: "آیا می‌توان نمونه ادرار را در خانه تحویل داد؟", answer: "با خدمات آزمایش در منزل می‌توان برای دریافت ظرف مناسب و تحویل نمونه هماهنگ کرد. شرایط نگهداری، زمان انتقال و آزمایش‌های قابل انجام را پیش از جمع‌آوری نمونه از مجموعه بپرسید." },
];

const relatedArticles = [
  { title: "عفونت ادراری در مردان؛ علائم و ضرورت بررسی", description: "تفاوت علائم و نقش مشکلات پروستات در عفونت ادراری مردان", image: maleUTIImage, link: "/articles/male-uti", category: "سلامت عمومی" },
  { title: "مشکلات ادراری و پروستات؛ سونوگرافی ارولوژی در منزل", description: "بررسی سنگ، انسداد و باقی‌مانده ادرار با نظر پزشک", image: urologyImage, link: "/articles/urology-ultrasound-home", category: "سلامت عمومی" },
  { title: "دردهای شکمی در سالمندان و سونوگرافی در منزل", description: "بررسی علت درد شکم و نقش تصویربرداری در تشخیص", image: abdominalImage, link: "/articles/abdominal-ultrasound-home", category: "سلامت عمومی" },
];

export default function WomenUrinaryInfectionPage() {
  return (
    <ArticleLayout>
      <SEOHead title="عفونت ادراری در زنان؛ علائم و آزمایش در منزل | نوید زندگی" description="سوزش و تکرر ادرار در زنان؛ علائم خطر عفونت کلیه، کشت ادرار، نمونه‌گیری صحیح و زمان مراجعه به پزشک. راهنمای آزمایش و ویزیت در منزل تهران." keywords="عفونت ادراری در زنان, علائم عفونت ادراری, سوزش ادرار, کشت ادرار در منزل, عفونت ادراری در بارداری" canonical="https://navidzendegi.com/articles/women-urinary-infection" ogType="article" />
      <ArticleSchema title="عفونت ادراری در زنان؛ علائم، درمان و آزمایش در منزل" description="راهنمای سوزش و تکرر ادرار، علائم خطر و بررسی عفونت ادراری زنان" publishedTime="2026-11-30T07:40:00Z" modifiedTime="2026-11-30T07:40:00Z" author="تحریریه نوید زندگی" image={articleImage} />
      <SEOSchema type="faq" faqs={faqs} />
      <main className="bg-background text-foreground">
        <article className="container mx-auto max-w-4xl px-4 py-8" dir="rtl">
          <BreadcrumbNavigation items={[{ name: "خانه", url: "/" }, { name: "مقالات", url: "/articles" }, { name: "عفونت ادراری در زنان", url: "/articles/women-urinary-infection" }]} />
          <header className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold leading-relaxed mb-4 text-primary">عفونت ادراری در زنان؛ علائم، درمان و آزمایش در منزل</h1>
            <p className="text-muted-foreground">تاریخ انتشار: ۹ آذر ۱۴۰۵</p>
          </header>
          <img src={articleImage} alt="ظرف استریل و تجهیزات جمع‌آوری و انتقال نمونه ادرار در منزل" width={1536} height={1024} className="w-full h-auto rounded-lg mb-8" fetchPriority="high" />
          <div className="space-y-8 text-base md:text-lg leading-loose">
            <p><strong>سوزش هنگام ادرار، تکرر ادرار با حجم کم و درد پایین شکم</strong> می‌توانند نشانه عفونت مثانه باشند، اما هر سوزشی عفونت نیست. اگر تب، لرز یا درد پهلو هم دارید، احتمال درگیری کلیه مطرح است و باید سریع ارزیابی شوید. در این راهنما تفاوت علائم، نقش آزمایش و مرز بین مراقبت در خانه و مراجعه فوری را توضیح می‌دهیم.</p>
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">عفونت ادراری چیست و چرا در زنان شایع‌تر است؟</h2>
              <p>عفونت ادراری معمولاً بر اثر ورود باکتری به دستگاه ادراری ایجاد می‌شود. درگیری مثانه را «سیستیت» و درگیری کلیه را «پیلونفریت» می‌نامند. کوتاه‌تر بودن مجرای ادرار در زنان، رسیدن باکتری به مثانه را آسان‌تر می‌کند. سابقه عفونت، تغییرات پس از یائسگی و بعضی مشکلات تخلیه مثانه می‌توانند احتمال تکرار را بیشتر کنند؛ ابتلا به عفونت الزاماً نشانه رعایت نکردن بهداشت نیست.</p>
            </section>
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">علائم عفونت ادراری در زنان</h2>
              <ul className="list-disc pr-6 space-y-2"><li>سوزش یا درد هنگام دفع ادرار</li><li>نیاز مکرر یا ناگهانی به ادرار کردن، حتی با حجم کم</li><li>درد یا احساس فشار در پایین شکم</li><li>ادرار کدر یا وجود خون در ادرار</li></ul>
              <p>بوی ادرار به‌تنهایی برای تشخیص عفونت کافی نیست. کم‌آبی، غذاها و بعضی داروها هم بو یا رنگ ادرار را تغییر می‌دهند. اگر سوزش همراه با خارش، ترشح یا درد هنگام رابطه است، علت‌های دیگری مانند التهاب یا عفونت واژینال باید بررسی شوند.</p>
            </section>
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">چه علائمی به مراجعه سریع نیاز دارند؟</h2>
              <p>تب و لرز، درد پشت یا پهلو، تهوع و استفراغ یا بدتر شدن حال عمومی می‌توانند نشانه عفونت کلیه باشند. برای این علائم همان روز ارزیابی پزشکی بگیرید. بارداری، دیابت، بیماری کلیوی و ضعف ایمنی هم اهمیت پیگیری زودهنگام را بیشتر می‌کنند.</p>
              <p className="font-semibold text-destructive">در صورت گیجی شدید، کاهش هوشیاری، تنگی نفس یا ناتوانی در دفع ادرار، از اورژانس کمک بگیرید؛ خدمات در منزل جایگزین رسیدگی اورژانسی نیستند.</p>
              <p>در سالمندان، گیجی تازه نیازمند بررسی علت‌های مختلف است و نباید فقط به عفونت ادراری نسبت داده شود. نتیجه مثبت آزمایش بدون علائم نیز همیشه به معنی نیاز به آنتی‌بیوتیک نیست؛ تصمیم با پزشک است.</p>
            </section>
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">آزمایش ادرار و کشت ادرار چه تفاوتی دارند؟</h2>
              <p>آزمایش کامل ادرار می‌تواند نشانه‌هایی مانند گلبول سفید یا خون را نشان دهد. کشت ادرار برای شناسایی باکتری و کمک به انتخاب درمان استفاده می‌شود و نتیجه آن معمولاً چند روز زمان می‌برد. پزشک با توجه به علائم، سابقه، بارداری یا عفونت‌های تکرارشونده تعیین می‌کند کدام بررسی لازم است؛ همه بیماران به همه آزمایش‌ها نیاز ندارند.</p>
              <p>اگر کشت تجویز شده، در صورت امکان نمونه پیش از شروع آنتی‌بیوتیک گرفته می‌شود؛ اما درمان فوری را برای نمونه‌گیری عقب نیندازید. داروی مصرف‌شده را به پزشک و آزمایشگاه اطلاع دهید و داروی تجویزشده را خودسرانه قطع نکنید.</p>
            </section>
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">نمونه ادرار را در خانه چگونه جمع‌آوری کنیم؟</h2>
              <ol className="list-decimal pr-6 space-y-2"><li>ظرف استریل مخصوص آزمایشگاه بگیرید؛ از ظرف خانگی استفاده نکنید.</li><li>دست‌ها را بشویید و پاک‌سازی موضع را طبق دستور آزمایشگاه انجام دهید.</li><li>ابتدای ادرار را در توالت دفع کنید و بخش میانی را بدون تماس داخل ظرف یا درِ آن با پوست جمع کنید.</li><li>درِ ظرف را ببندید، زمان نمونه‌گیری را ثبت کنید و درباره قاعدگی یا داروی مصرفی اطلاع دهید.</li><li>نمونه را طبق دستور آزمایشگاه سریع تحویل دهید؛ اگر انتقال به تأخیر می‌افتد، شرایط نگهداری را همان زمان بپرسید.</li></ol>
              <p>برای ادرار به‌تنهایی معمولاً ناشتا بودن لازم نیست. برای کودکان و افراد دارای سوند، روش جمع‌آوری متفاوت است و باید با راهنمایی فرد آموزش‌دیده انجام شود.</p>
            </section>
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">درمان عفونت ادراری؛ چرا نسخه یکسان برای همه مناسب نیست؟</h2>
              <p>در عفونت باکتریایی، پزشک ممکن است آنتی‌بیوتیک تجویز کند. نوع و مدت درمان به محل عفونت، حساسیت دارویی، بارداری، عملکرد کلیه و نتیجه کشت بستگی دارد. نسخه فرد دیگر یا داروی باقی‌مانده از قبل انتخاب امنی نیست. دارو را دقیقاً طبق نسخه مصرف کنید و در صورت بدتر شدن علائم یا بهبود نیافتن طبق زمان پیگیری تعیین‌شده، دوباره ارزیابی شوید.</p>
              <p>مایعات کافی و استراحت می‌توانند به راحتی بیمار کمک کنند، اما آب، دمنوش یا مکمل جایگزین درمان عفونت فعال نیست. اگر نارسایی قلبی یا کلیوی و محدودیت مایعات دارید، مقدار آب را خودسرانه زیاد نکنید. درباره تداخل داروها و بیماری‌های زمینه‌ای به پزشک اطلاع دهید.</p>
            </section>
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">بارداری و عفونت‌های تکرارشونده</h2>
              <p>در بارداری، علائم ادراری و آزمایش غیرطبیعی را سریع با پزشک مطرح کنید؛ بعضی موارد بدون علامت نیز با تصمیم پزشک نیاز به درمان دارند. برای عفونت‌های تکرارشونده، بررسی سابقه کشت، عوامل زمینه‌ای و در موارد منتخب تصویربرداری کمک‌کننده است. دارو یا درمان پیشگیرانه نباید بدون ارزیابی شروع شود.</p>
              <p>نگه نداشتن طولانی ادرار، دریافت مایعات متناسب با وضعیت سلامت و پرهیز از محصولات معطر تحریک‌کننده اقدامات ساده‌ای هستند. استفاده خودسرانه از شست‌وشوی داخلی یا داروهای گیاهی ممکن است مشکل را بیشتر کند.</p>
            </section>
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">آزمایش و ویزیت در منزل تهران چه کمکی می‌کند؟</h2>
              <p>اگر حال عمومی پایدار است، می‌توانید برای <Link className="text-primary underline" to="/services/laboratory">آزمایش در منزل</Link> و تحویل نمونه هماهنگ کنید. <Link className="text-primary underline" to="/services/internal">ویزیت متخصص داخلی در منزل</Link> به بررسی علائم، داروها و تفسیر نتیجه کمک می‌کند. در عفونت‌های مکرر، سنگ یا مشکل تخلیه، <Link className="text-primary underline" to="/services/urology">متخصص اورولوژی</Link> می‌تواند بررسی تکمیلی را تعیین کند.</p>
              <p>سونوگرافی برای هر عفونت ساده لازم نیست؛ اگر پزشک به انسداد یا سنگ شک کند، ممکن است <Link className="text-primary underline" to="/articles/urology-ultrasound-home">سونوگرافی دستگاه ادراری در منزل</Link> پیشنهاد دهد. زمان اعزام، آزمایش قابل انجام و هزینه را پیش از هماهنگی بپرسید.</p>
            </section>
            <p className="border-r-4 border-destructive pr-4"><strong>هشدار پزشکی:</strong> این مطلب آموزشی است و جای تشخیص و نسخه پزشک را نمی‌گیرد. از خوددرمانی و مصرف خودسرانه آنتی‌بیوتیک، مسکن یا داروی گیاهی خودداری کنید؛ پنهان شدن علائم ممکن است رسیدگی به عفونت کلیه را به تأخیر بیندازد.</p>
            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-primary">منابع پزشکی</h2>
              <ul className="list-disc pr-6 space-y-2 text-base">
                <li><a className="text-primary underline" href="https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-infection-uti-in-adults/symptoms-causes" target="_blank" rel="noopener noreferrer">NIDDK: علائم و علت‌های عفونت مثانه</a></li>
                <li><a className="text-primary underline" href="https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-infection-uti-in-adults/diagnosis" target="_blank" rel="noopener noreferrer">NIDDK: تشخیص، آزمایش و کشت ادرار</a></li>
                <li><a className="text-primary underline" href="https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-infection-uti-in-adults/treatment" target="_blank" rel="noopener noreferrer">NIDDK: درمان عفونت مثانه و مراقبت در خانه</a></li>
              </ul>
            </section>
            <section className="bg-primary/10 rounded-lg p-6 space-y-4 text-center">
              <h2 className="text-2xl font-bold text-primary">هماهنگی آزمایش ادرار و ویزیت در منزل</h2>
              <p>برای اطلاع از شرایط تحویل نمونه و هماهنگی ویزیت با نوید زندگی تماس بگیرید؛ در صورت علائم خطر، مراجعه فوری را به تماس با مجموعه موکول نکنید.</p>
              <Button asChild size="lg"><a href="tel:09386117912"><Phone className="ml-2 h-5 w-5" />تماس: ۰۹۳۸۶۱۱۷۹۱۲</a></Button>
            </section>
          </div>
          <FAQSection faqs={faqs} />
          <RelatedArticles articles={relatedArticles} />
          <PricingInfo />
        </article>
      </main>
    </ArticleLayout>
  );
}