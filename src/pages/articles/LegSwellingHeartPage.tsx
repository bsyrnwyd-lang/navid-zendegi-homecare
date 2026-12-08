import { Link } from "react-router-dom";
import { Phone, MessageCircle, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import FAQSection from "@/components/FAQSection";
import RelatedArticles from "@/components/RelatedArticles";
import PricingInfo from "@/components/PricingInfo";
import ArticleSchema from "@/components/ArticleSchema";
import ArticleLayout from "@/components/ArticleLayout";
import BreadcrumbNavigation from "@/components/BreadcrumbNavigation";

import legSwellingImage from "@/assets/leg-swelling-heart-article.jpg";
import pulmonaryEdemaImage from "@/assets/pulmonary-edema.jpg";
import dopplerDVTImage from "@/assets/doppler-ultrasound-dvt.jpg";
import varicoseVeinsImage from "@/assets/varicose-veins-article.jpg";

const linkCls = "text-primary hover:underline font-semibold";

const LegSwellingHeartPage = () => {
  const handleCall = () => {
    window.location.href = "tel:09386117912";
  };
  const handleWhatsApp = () => {
    window.open("https://wa.me/989386117912", "_blank");
  };

  const breadcrumbItems = [
    { name: "صفحه اصلی", url: "/" },
    { name: "مقالات", url: "/articles" },
    { name: "ورم پا و قلب", url: "/articles/leg-swelling-heart" }
  ];

  const relatedArticles = [
    {
      title: "آب آوردن ریه (ادم ریوی)",
      description: "وقتی تنگی نفس به یک وضعیت اورژانسی تبدیل می‌شود",
      image: pulmonaryEdemaImage,
      link: "/articles/pulmonary-edema",
      category: "قلب و عروق"
    },
    {
      title: "ورم پا و لخته خون (DVT)",
      description: "تشخیص فوری لخته خون با سونوگرافی داپلر در منزل",
      image: dopplerDVTImage,
      link: "/articles/doppler-dvt",
      category: "قلب و عروق"
    },
    {
      title: "واریس پا",
      description: "علائم، عوارض و راه‌های درمان واریس",
      image: varicoseVeinsImage,
      link: "/articles/varicose-veins",
      category: "قلب و عروق"
    }
  ];

  const faqItems = [
    {
      question: "از کجا بفهمم ورم پای من قلبی است؟",
      answer: "ورم قلبی معمولاً در هر دو پا و قرینه است، عصرها بیشتر می‌شود، با فشار انگشت جای گود باقی می‌گذارد و اغلب با تنگی نفس هنگام راه رفتن یا دراز کشیدن، خستگی و افزایش سریع وزن همراه است. تشخیص قطعی با معاینه پزشک، اکوکاردیوگرافی و آزمایش خون است."
    },
    {
      question: "ورم یک پا خطرناک‌تر است یا هر دو پا؟",
      answer: "ورم ناگهانی، دردناک و گرم در یک پا می‌تواند نشانه لخته خون (DVT) باشد و باید همان روز با سونوگرافی داپلر بررسی شود. ورم هر دو پا بیشتر به قلب، کلیه، کبد یا داروها مربوط است."
    },
    {
      question: "آیا می‌توانم خودم قرص ادرارآور بخورم تا ورمم بخوابد؟",
      answer: "خیر. مصرف خودسرانه داروهای ادرارآور مثل فوروزماید می‌تواند پتاسیم و سدیم خون را به‌شدت پایین بیاورد، باعث افت فشار، آسیب کلیه و آریتمی قلبی شود و علت اصلی را پنهان کند. دارو فقط با تجویز پزشک."
    },
    {
      question: "چه آزمایش‌هایی برای علت ورم پا لازم است؟",
      answer: "معمولاً آزمایش خون (عملکرد کلیه و کبد، آلبومین، تیروئید، BNP)، آزمایش ادرار، نوار قلب، اکوکاردیوگرافی و در ورم یک‌طرفه سونوگرافی داپلر. همه این‌ها در منزل در تهران قابل انجام است."
    },
    {
      question: "چه زمانی باید فوری اقدام کنم؟",
      answer: "اگر ورم با تنگی نفس شدید، درد قفسه سینه، سرفه با خلط کف‌آلود، غش یا ورم ناگهانی و دردناک یک پا همراه بود، فوراً با اورژانس ۱۱۵ تماس بگیرید."
    }
  ];

  return (
    <ArticleLayout>
      <SEOHead
        title="ورم پا و قلب؛ کی ورم پا نشانه نارسایی قلب است؟ | نوید زندگی"
        description="ورم پا کی قلبی است؟ تفاوت ورم قلبی با کلیوی، وریدی و دارویی، علائم هشدار، اکو و آزمایش در منزل تهران و هشدار مصرف خودسرانه ادرارآور."
        keywords="ورم پا, ورم پا و قلب, ورم مچ پا, علت ورم پا, نارسایی قلب, ادم پا, اکو در منزل, پزشک در منزل تهران"
        canonical="https://navidzendegi.com/articles/leg-swelling-heart"
        ogType="article"
      />

      <ArticleSchema
        title="ورم پا و قلب؛ کی ورم پا نشانه نارسایی قلب است؟"
        description="راهنمای ورم پا، علت‌های قلبی و غیرقلبی و بررسی با اکو و آزمایش در منزل"
        publishedTime="2026-12-08"
        modifiedTime="2026-12-08"
        author="تیم پزشکی نوید زندگی"
        image={legSwellingImage}
      />

      <main className="min-h-screen bg-background">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <BreadcrumbNavigation items={breadcrumbItems} />

          <header className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 leading-relaxed">
              ورم پا و قلب؛ کی ورم پا نشانه نارسایی قلب است؟
            </h1>
            <p className="text-muted-foreground">تاریخ انتشار: ۱۷ آذر ۱۴۰۵</p>
          </header>

          <img
            src={legSwellingImage}
            alt="دستگاه اکو، فشارسنج و گوشی پزشکی برای بررسی ورم پا و قلب در منزل"
            className="w-full h-auto rounded-lg mb-8"
            width={1536}
            height={1024}
            loading="lazy"
          />

          <div className="prose prose-lg max-w-none text-foreground leading-relaxed space-y-6">
            <p className="text-lg">
              «عصرها جوراب روی مچ پایم جا می‌اندازد»، «کفش‌هایم تنگ شده»؛ ورم پا از شکایت‌های بسیار رایج است، به‌ویژه در سالمندان. گاهی علت آن ساده است، مثل ایستادن طولانی یا گرمای هوا؛ اما گاهی ورم پا اولین نشانه خستگی قلب و <strong>نارسایی قلبی</strong> است. شناختن تفاوت این دو می‌تواند جان بیمار را نجات دهد.
            </p>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">چرا قلب ضعیف باعث ورم پا می‌شود؟</h2>
              <p>
                وقتی قلب نتواند خون را با قدرت کافی پمپ کند، خون در سیاهرگ‌ها عقب می‌ماند و فشار درون آن‌ها بالا می‌رود. مایع از رگ‌ها به بافت‌ها نشت می‌کند و به دلیل جاذبه، بیش از همه در مچ و ساق پا جمع می‌شود. کلیه‌ها هم در این وضعیت نمک و آب بیشتری نگه می‌دارند و ورم بیشتر می‌شود. اگر همین مایع در ریه جمع شود، <Link to="/articles/pulmonary-edema" className={linkCls}>ادم ریوی</Link> رخ می‌دهد که اورژانسی است.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">نشانه‌هایی که می‌گوید ورم پا قلبی است</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>ورم در هر دو پا که عصرها بیشتر و صبح‌ها کمتر است.</li>
                <li>با فشار انگشت روی ساق، جای گودی چند ثانیه باقی می‌ماند.</li>
                <li>تنگی نفس هنگام بالا رفتن از پله یا هنگام دراز کشیدن؛ نیاز به چند بالش برای خوابیدن.</li>
                <li>بیدار شدن شبانه با احساس خفگی.</li>
                <li>افزایش وزن سریع، مثلاً بیش از ۲ کیلو در سه روز.</li>
                <li>خستگی زودرس، سرفه شبانه و کاهش ادرار در طول روز.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">علت‌های غیرقلبی ورم پا</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li><strong>نارسایی وریدی و واریس:</strong> ورم همراه با سنگینی پا و رگ‌های برجسته؛ مقاله <Link to="/articles/varicose-veins" className={linkCls}>واریس پا</Link> را بخوانید.</li>
                <li><strong>لخته خون (DVT):</strong> ورم ناگهانی، دردناک و معمولاً یک‌طرفه؛ درباره <Link to="/articles/doppler-dvt" className={linkCls}>سونوگرافی داپلر در منزل</Link> بیشتر بدانید.</li>
                <li><strong>بیماری کلیه و کبد:</strong> کاهش پروتئین خون یا احتباس آب.</li>
                <li><strong>کم‌کاری تیروئید:</strong> ورم سفت که با فشار گود نمی‌شود؛ مقاله <Link to="/articles/hypothyroidism-heart" className={linkCls}>کم‌کاری تیروئید و قلب</Link>.</li>
                <li><strong>داروها:</strong> برخی داروهای فشار خون مانند آملودیپین، داروهای ضدالتهاب و کورتون‌ها.</li>
                <li><strong>بارداری، گرما، ایستادن یا نشستن طولانی.</strong></li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">بررسی ورم پا در منزل</h2>
              <p>
                برای بیمار سالمند یا کم‌توان که رفت‌وآمد برایش سخت است، بیشتر بررسی‌ها در خانه انجام می‌شود:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li><strong>ویزیت پزشک:</strong> معاینه قلب، ریه و پاها؛ <Link to="/services/internal" className={linkCls}>ویزیت متخصص داخلی در منزل</Link>.</li>
                <li><strong>اکوکاردیوگرافی:</strong> قدرت پمپاژ قلب و وضعیت دریچه‌ها را نشان می‌دهد؛ <Link to="/articles/echo-home" className={linkCls}>اکو قلب در منزل</Link>.</li>
                <li><strong>نوار قلب:</strong> بررسی ریتم و نشانه‌های بیماری قلبی؛ <Link to="/articles/ecg-home" className={linkCls}>نوار قلب در منزل</Link>.</li>
                <li><strong>آزمایش خون و ادرار در منزل:</strong> عملکرد کلیه و کبد، آلبومین، تیروئید و BNP.</li>
                <li><strong>سونوگرافی داپلر:</strong> در ورم یک‌طرفه برای رد لخته خون.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">چه کارهایی در خانه کمک می‌کند؟</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>هنگام استراحت پاها را بالاتر از سطح قلب قرار دهید.</li>
                <li>نمک غذا را کم کنید و از غذاهای آماده و کنسروی پرهیز کنید.</li>
                <li>اگر بیماری قلبی دارید، هر صبح وزن خود را یادداشت کنید.</li>
                <li>میزان مایعات را طبق دستور پزشک تنظیم کنید.</li>
                <li>جوراب واریس فقط پس از تأیید پزشک؛ در نارسایی شدید قلب ممکن است مناسب نباشد.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">علائم اورژانسی</h2>
              <p>
                اگر ورم پا با تنگی نفس شدید، درد قفسه سینه، سرفه با خلط کف‌آلود یا صورتی، غش، یا ورم ناگهانی و دردناک یک پا همراه بود، معطل نکنید و با اورژانس ۱۱۵ تماس بگیرید.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">منابع</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>NHS: Oedema (swelling)</li>
                <li>American Heart Association: Warning Signs of Heart Failure</li>
                <li>Mayo Clinic: Edema – Symptoms and causes</li>
              </ul>
            </section>

            <p className="border-r-4 border-yellow-500 pr-4 text-yellow-800 font-medium">
              ⚠️ هشدار: این مقاله جنبه آموزشی دارد و جایگزین مشاوره پزشکی نیست. از مصرف خودسرانه قرص‌های ادرارآور، داروهای قلبی یا گیاهان «ورم‌بر» و هرگونه خوددرمانی خودداری کنید.
            </p>

            <section className="mt-8 text-center">
              <h2 className="text-2xl font-bold text-foreground mb-4">ورم پا دارید؟ بررسی را به خانه بیاورید</h2>
              <p className="mb-6">
                ویزیت پزشک، اکو، نوار قلب و آزمایش در منزل شما در تهران. همین حالا تماس بگیرید:{" "}
                <a href="tel:09386117912" className={linkCls}>۰۹۳۸۶۱۱۷۹۱۲</a>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={handleCall} className="bg-green-600 hover:bg-green-700 text-white" size="lg">
                  <Phone className="ml-2 h-5 w-5" />
                  تماس: ۰۹۳۸۶۱۱۷۹۱۲
                </Button>
                <Button onClick={handleWhatsApp} className="bg-emerald-600 hover:bg-emerald-700 text-white" size="lg">
                  <MessageCircle className="ml-2 h-5 w-5" />
                  مشاوره واتساپ
                </Button>
              </div>
            </section>
          </div>

          <FAQSection faqs={faqItems} />
          <RelatedArticles articles={relatedArticles} />
          <PricingInfo />
        </article>
      </main>
    </ArticleLayout>
  );
};

export default LegSwellingHeartPage;
