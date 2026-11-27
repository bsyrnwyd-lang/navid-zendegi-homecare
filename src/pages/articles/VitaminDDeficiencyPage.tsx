import { Link } from "react-router-dom";
import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import FAQSection from "@/components/FAQSection";
import RelatedArticles from "@/components/RelatedArticles";
import PricingInfo from "@/components/PricingInfo";
import ArticleSchema from "@/components/ArticleSchema";
import ArticleLayout from "@/components/ArticleLayout";
import BreadcrumbNavigation from "@/components/BreadcrumbNavigation";

import vitaminDImage from "@/assets/vitamin-d-deficiency-article.jpg";
import anemiaHeartImage from "@/assets/anemia-heart-article.jpg";
import hypothyroidismHeartImage from "@/assets/hypothyroidism-heart-article.jpg";
import osteoarthritisImage from "@/assets/osteoarthritis-treatment.jpg";

const VitaminDDeficiencyPage = () => {
  const handleCall = () => {
    window.location.href = "tel:09386117912";
  };
  const handleWhatsApp = () => {
    window.open("https://wa.me/989386117912", "_blank");
  };

  const breadcrumbItems = [
    { name: "صفحه اصلی", url: "/" },
    { name: "مقالات", url: "/articles" },
    { name: "کمبود ویتامین D", url: "/articles/vitamin-d-deficiency" }
  ];

  const relatedArticles = [
    {
      title: "کم‌خونی و قلب؛ وقتی فقر آهن قلب را خسته می‌کند",
      description: "علائم فقر آهن، آزمایش CBC و فریتین در منزل و اثر کم‌خونی بر قلب",
      image: anemiaHeartImage,
      link: "/articles/anemia-heart",
      category: "قلب و عروق"
    },
    {
      title: "کم‌کاری تیروئید و قلب؛ زنگ خطر خاموش برای ضربان قلب",
      description: "خستگی، کندی ضربان و کلسترول بالا؛ آزمایش TSH در منزل",
      image: hypothyroidismHeartImage,
      link: "/articles/hypothyroidism-heart",
      category: "قلب و عروق"
    },
    {
      title: "آرتروز و درد مفاصل؛ درمان و مراقبت در منزل",
      description: "راهکارهای کاهش درد مفاصل و نقش ویزیت پزشک در خانه",
      image: osteoarthritisImage,
      link: "/articles/osteoarthritis",
      category: "سلامت عمومی"
    }
  ];

  const faqItems = [
    {
      question: "علائم کمبود ویتامین D چیست؟",
      answer: "خستگی مداوم، درد استخوان و کمر، ضعف و گرفتگی عضلات، ریزش مو، افت خلق، سرماخوردگی‌های مکرر و دیر خوب شدن زخم‌ها از شایع‌ترین علائم هستند. بسیاری از افراد هم هیچ علامتی ندارند و کمبود فقط با آزمایش خون مشخص می‌شود."
    },
    {
      question: "سطح طبیعی ویتامین D در آزمایش چقدر است؟",
      answer: "به‌طور معمول سطح زیر ۲۰ نانوگرم در میلی‌لیتر کمبود، ۲۰ تا ۳۰ ناکافی و ۳۰ تا ۱۰۰ طبیعی در نظر گرفته می‌شود. بالاتر از ۱۰۰ می‌تواند نشانه مسمومیت باشد. تفسیر نهایی باید توسط پزشک و با توجه به شرایط شما انجام شود."
    },
    {
      question: "آیا می‌توانم خودم مکمل ویتامین D با دوز بالا مصرف کنم؟",
      answer: "خیر. مصرف خودسرانه آمپول یا قرص‌های ۵۰ هزار واحدی می‌تواند باعث مسمومیت، بالا رفتن کلسیم خون، سنگ کلیه، تهوع و حتی اختلال ریتم قلب شود. دوز و مدت مصرف فقط بعد از آزمایش و با نظر پزشک تعیین می‌شود."
    },
    {
      question: "آزمایش ویتامین D در منزل چطور انجام می‌شود؟",
      answer: "کارشناس نمونه‌گیری در زمان دلخواه شما به منزل می‌آید و یک نمونه خون ساده می‌گیرد. ناشتا بودن برای این آزمایش معمولاً لازم نیست و جواب آن پس از آماده شدن برای شما ارسال می‌شود."
    },
    {
      question: "چه کسانی بیشتر در معرض کمبود ویتامین D هستند؟",
      answer: "سالمندان، خانم‌های باردار و شیرده، افرادی که کمتر در معرض آفتاب هستند یا پوشش کامل دارند، افراد دارای اضافه وزن، بیماران کلیوی و کبدی و کسانی که داروهای ضدتشنج یا کورتون مصرف می‌کنند."
    }
  ];

  return (
    <ArticleLayout>
      <SEOHead
        title="کمبود ویتامین D؛ علائم، آزمایش و درمان | نوید زندگی"
        description="علائم کمبود ویتامین D، سطح طبیعی در آزمایش، خطر مصرف خودسرانه مکمل و آزمایش ویتامین D در منزل تهران و کرج."
        keywords="کمبود ویتامین D, علائم کمبود ویتامین D, آزمایش ویتامین D در منزل, مکمل ویتامین D, ویتامین D3, مسمومیت ویتامین D"
        canonical="https://navidzendegi.com/articles/vitamin-d-deficiency"
        ogType="article"
      />
      <ArticleSchema
        title="کمبود ویتامین D؛ علائم، آزمایش و درمان"
        description="راهنمای کامل کمبود ویتامین D و آزمایش آن در منزل"
        publishedTime="2026-11-27"
        modifiedTime="2026-11-27"
        author="تیم پزشکی نوید زندگی"
        image={vitaminDImage}
      />

      <main className="min-h-screen bg-background">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <BreadcrumbNavigation items={breadcrumbItems} />

          <header className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 leading-relaxed">
              کمبود ویتامین D؛ علائم، آزمایش و درمان درست
            </h1>
            <p className="text-muted-foreground">تاریخ انتشار: ۶ آذر ۱۴۰۵</p>
          </header>

          <img
            src={vitaminDImage}
            alt="لوله نمونه خون آزمایش ویتامین D در منزل زیر نور آفتاب"
            className="w-full h-auto rounded-lg mb-8"
            width={1536}
            height={1024}
            loading="lazy"
          />

          <div className="prose prose-lg max-w-none text-foreground leading-relaxed space-y-6">
            <p className="text-lg">
              کمبود ویتامین D یکی از شایع‌ترین کمبودهای تغذیه‌ای در ایران است؛ با وجود آفتاب فراوان، بخش بزرگی از مردم به‌خصوص در شهرهای بزرگ مثل تهران سطح ویتامین D پایینی دارند. این ویتامین فقط برای استخوان نیست؛ روی عضلات، سیستم ایمنی، خلق و حتی سلامت قلب اثر دارد.
            </p>

            <section className="mt-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">چرا ویتامین D مهم است؟</h2>
              <p>
                ویتامین D به جذب کلسیم و فسفر کمک می‌کند و بدون آن استخوان‌ها نرم و شکننده می‌شوند. همچنین در قدرت عضلات، عملکرد سیستم ایمنی و تنظیم فشار خون نقش دارد. کمبود طولانی آن با پوکی استخوان، افتادن سالمندان و دردهای مزمن عضلانی همراه است.
              </p>
            </section>

            <section className="mt-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">علائم کمبود ویتامین D</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>خستگی و بی‌حالی بدون دلیل مشخص</li>
                <li>درد استخوان، کمر و مفاصل</li>
                <li>ضعف، گرفتگی و دردهای عضلانی</li>
                <li>ریزش مو و دیر ترمیم شدن زخم‌ها</li>
                <li>بیماری‌ها و عفونت‌های مکرر</li>
                <li>افت خلق و احساس افسردگی، به‌خصوص در فصل سرما</li>
              </ul>
              <p>
                چون این علائم با مشکلاتی مثل <Link to="/articles/anemia-heart" className="text-primary hover:underline">کم‌خونی</Link> یا <Link to="/articles/hypothyroidism-heart" className="text-primary hover:underline">کم‌کاری تیروئید</Link> مشترک است، تشخیص فقط با آزمایش ممکن است.
              </p>
            </section>

            <section className="mt-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">علت‌های شایع کمبود</h2>
              <p>
                کم بودن تماس پوست با نور مستقیم آفتاب، زندگی آپارتمانی، آلودگی هوا، استفاده زیاد از ضدآفتاب، رژیم غذایی کم‌چرب، اضافه وزن، افزایش سن و بیماری‌های گوارشی، کلیوی و کبدی از دلایل اصلی هستند. برخی داروها هم سطح ویتامین D را پایین می‌آورند.
              </p>
            </section>

            <section className="mt-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">آزمایش ویتامین D در منزل</h2>
              <p>
                آزمایش «۲۵-هیدروکسی ویتامین D» دقیق‌ترین روش سنجش است. با <Link to="/services/laboratory" className="text-primary hover:underline font-semibold">آزمایش در منزل</Link> لازم نیست در صف آزمایشگاه بمانید؛ نمونه‌گیر به خانه شما می‌آید و در همان نوبت می‌توان آزمایش‌های کلسیم، CBC و تیروئید را هم انجام داد. سپس پزشک با <Link to="/services/specialist" className="text-primary hover:underline font-semibold">ویزیت در منزل</Link> نتیجه را بررسی و درمان مناسب را تعیین می‌کند. برای سالمندان کم‌تحرک، <Link to="/services/nursing" className="text-primary hover:underline font-semibold">پرستاری در منزل</Link> پیگیری درمان را آسان می‌کند.
              </p>
            </section>

            <section className="mt-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">راه‌های طبیعی افزایش ویتامین D</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li><strong>آفتاب:</strong> حدود ۱۵ تا ۲۰ دقیقه تابش مستقیم آفتاب بر دست‌ها و صورت، چند روز در هفته (نور از پشت شیشه اثر ندارد).</li>
                <li><strong>غذا:</strong> ماهی‌های چرب مثل سالمون و ساردین، زرده تخم‌مرغ، و لبنیات غنی‌شده.</li>
                <li><strong>فعالیت بیرون از خانه:</strong> پیاده‌روی روزانه در فضای باز هم به استخوان‌ها کمک می‌کند هم به قلب.</li>
              </ul>
            </section>

            <div className="bg-yellow-50 border-r-4 border-yellow-500 p-4 rounded-lg my-6">
              <p className="text-yellow-800 m-0 font-medium">
                ⚠️ هشدار: اطلاعات این مقاله جنبه آموزشی دارد و جایگزین مشاوره پزشکی نیست. از مصرف خودسرانه قرص یا آمپول ویتامین D با دوز بالا جداً خودداری کنید؛ مصرف بیش از حد آن باعث مسمومیت، بالا رفتن کلسیم خون، سنگ کلیه و اختلال ریتم قلب می‌شود. دوز درمان فقط پس از آزمایش و با تجویز پزشک تعیین شود.
              </p>
            </div>

            <section className="mt-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">منابع معتبر</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>Endocrine Society: Vitamin D Clinical Practice Guideline</li>
                <li>NIH Office of Dietary Supplements: Vitamin D Fact Sheet</li>
                <li>Mayo Clinic: Vitamin D Deficiency</li>
              </ul>
            </section>

            <section className="mt-8 bg-primary/10 p-6 rounded-lg text-center">
              <h2 className="text-2xl font-bold text-foreground mb-4">آزمایش ویتامین D را در خانه انجام دهید</h2>
              <p className="mb-6">
                اگر خستگی، درد استخوان یا ضعف عضلانی دارید، نمونه‌گیری آزمایش و ویزیت پزشک را بدون بیرون رفتن از خانه انجام دهید. همین حالا تماس بگیرید.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={handleCall} className="bg-green-600 hover:bg-green-700 text-white" size="lg">
                  <Phone className="ml-2 h-5 w-5" />
                  <a href="tel:09386117912">تماس: ۰۹۳۸۶۱۱۷۹۱۲</a>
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

export default VitaminDDeficiencyPage;
