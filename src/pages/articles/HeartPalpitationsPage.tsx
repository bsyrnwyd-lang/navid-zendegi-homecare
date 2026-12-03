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

import palpitationsImage from "@/assets/heart-palpitations-article.jpg";
import psvtImage from "@/assets/psvt-article.jpg";
import stressHeartImage from "@/assets/stress-heart-article.jpg";
import ecgImage from "@/assets/ecg-home-service.jpg";

const linkCls = "text-primary hover:underline font-semibold";

const HeartPalpitationsPage = () => {
  const handleCall = () => {
    window.location.href = "tel:09386117912";
  };
  const handleWhatsApp = () => {
    window.open("https://wa.me/989386117912", "_blank");
  };

  const breadcrumbItems = [
    { name: "صفحه اصلی", url: "/" },
    { name: "مقالات", url: "/articles" },
    { name: "تپش قلب", url: "/articles/heart-palpitations" }
  ];

  const relatedArticles = [
    {
      title: "PSVT؛ تشخیص و درمان تپش قلب ناگهانی در منزل",
      description: "تاکی‌کاردی ناگهانی، علائم و راه‌های تشخیص با نوار قلب در منزل",
      image: psvtImage,
      link: "/articles/psvt-sudden-tachycardia",
      category: "قلب و عروق"
    },
    {
      title: "استرس و قلب؛ وقتی تنش روزمره ضربان قلب را می‌دزدد",
      description: "رابطه استرس با تپش قلب و فشار خون و پایش قلب در منزل",
      image: stressHeartImage,
      link: "/articles/stress-heart",
      category: "قلب و عروق"
    },
    {
      title: "نوار قلب در منزل",
      description: "ثبت ریتم قلب در چند دقیقه در خانه، بدون صف و ترافیک",
      image: ecgImage,
      link: "/articles/ecg-home",
      category: "قلب و عروق"
    }
  ];

  const faqItems = [
    {
      question: "تپش قلب چیست و چه حسی دارد؟",
      answer: "تپش قلب یعنی آگاه شدن از ضربان قلب خود؛ به شکل ضربان تند، کوبنده، نامنظم، احساس «پرش» یا «ایستادن» قلب برای یک لحظه. ممکن است در سینه، گلو یا گردن حس شود و چند ثانیه تا چند ساعت طول بکشد."
    },
    {
      question: "آیا تپش قلب همیشه خطرناک است؟",
      answer: "خیر. بیشتر تپش‌ها به علت استرس، کافئین، کم‌خوابی، ورزش یا تب است و بی‌خطر است. اما اگر همراه با درد سینه، تنگی نفس، سرگیجه یا غش باشد، یا در کسی رخ دهد که سابقه بیماری قلبی دارد، باید فوری بررسی شود."
    },
    {
      question: "چه آزمایش‌هایی علت تپش قلب را مشخص می‌کند؟",
      answer: "نوار قلب (ECG) اولین قدم است. اگر تپش گاه‌به‌گاه باشد، هولتر ۲۴ تا ۴۸ ساعته ریتم را در زندگی روزمره ثبت می‌کند. آزمایش خون (CBC، تیروئید، الکترولیت‌ها) و در صورت نیاز اکوکاردیوگرافی هم کمک می‌کنند. همه این خدمات در منزل قابل انجام است."
    },
    {
      question: "آیا خودم می‌توانم برای کنترل تپش قلب قرص بخورم؟",
      answer: "هرگز. داروهایی مثل پروپرانولول یا آرام‌بخش‌ها اگر بدون تشخیص مصرف شوند، می‌توانند ضربان را بیش از حد کند کنند، فشار خون را پایین بیاورند یا یک آریتمی جدی را پنهان کنند. دارو فقط با تجویز پزشک."
    },
    {
      question: "ساعت هوشمند برای تشخیص تپش قلب کافی است؟",
      answer: "ساعت هوشمند می‌تواند نشانه اولیه بدهد، اما جایگزین نوار قلب استاندارد ۱۲ لید یا هولتر نیست. اگر ساعت شما هشدار ضربان نامنظم داد، نوار قلب در منزل را برای تأیید انجام دهید."
    }
  ];

  return (
    <ArticleLayout>
      <SEOHead
        title="تپش قلب؛ علت‌ها، چه زمانی خطرناک است و تشخیص در منزل | نوید زندگی"
        description="علت تپش قلب چیست و کی خطرناک است؟ علائم هشدار، نقش استرس و کافئین، نوار قلب و هولتر در منزل تهران و هشدار مصرف خودسرانه دارو."
        keywords="تپش قلب, علت تپش قلب, تپش قلب شبانه, تپش قلب خطرناک, ضربان نامنظم قلب, هولتر در منزل, نوار قلب در منزل, پزشک در منزل تهران"
        canonical="https://navidzendegi.com/articles/heart-palpitations"
        ogType="article"
      />

      <ArticleSchema
        title="تپش قلب؛ علت‌ها، چه زمانی خطرناک است و تشخیص در منزل"
        description="راهنمای کامل تپش قلب، علائم هشدار و تشخیص با نوار قلب و هولتر در منزل"
        publishedTime="2026-12-03"
        modifiedTime="2026-12-03"
        author="تیم پزشکی نوید زندگی"
        image={palpitationsImage}
      />

      <main className="min-h-screen bg-background">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <BreadcrumbNavigation items={breadcrumbItems} />

          <header className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 leading-relaxed">
              تپش قلب؛ علت‌ها، چه زمانی خطرناک است و تشخیص در منزل
            </h1>
            <p className="text-muted-foreground">تاریخ انتشار: ۱۲ آذر ۱۴۰۵</p>
          </header>

          <img
            src={palpitationsImage}
            alt="دستگاه هولتر و نوار قلب برای بررسی تپش قلب در منزل"
            className="w-full h-auto rounded-lg mb-8"
            width={1280}
            height={864}
            loading="lazy"
          />

          <div className="prose prose-lg max-w-none text-foreground leading-relaxed space-y-6">
            <p className="text-lg">
              «قلبم یک‌دفعه تند می‌زند»، «انگار قلبم یک لحظه می‌ایستد»؛ این‌ها از رایج‌ترین جمله‌هایی است که پزشکان می‌شنوند. تپش قلب یکی از شایع‌ترین دلایل مراجعه به پزشک است. خبر خوب این است که بیشتر موارد بی‌خطرند؛ اما تشخیص مورد بی‌خطر از مورد خطرناک فقط با بررسی درست ممکن است.
            </p>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">علت‌های شایع و بی‌خطر تپش قلب</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li><strong>استرس و اضطراب:</strong> آدرنالین ضربان را بالا می‌برد؛ مقاله <Link to="/articles/stress-heart" className={linkCls}>استرس و قلب</Link> را بخوانید.</li>
                <li><strong>کافئین و نیکوتین:</strong> قهوه، چای پررنگ، نوشابه انرژی‌زا و سیگار؛ درباره <Link to="/articles/caffeine-heart-effects" className={linkCls}>اثر کافئین بر قلب</Link> بیشتر بدانید.</li>
                <li><strong>کم‌خوابی، کم‌آبی بدن و تب</strong></li>
                <li><strong>تغییرات هورمونی:</strong> بارداری، یائسگی و قاعدگی.</li>
                <li><strong>ضربان‌های زودرس (PAC و PVC):</strong> همان حس «پرش» قلب که در بیشتر افراد سالم دیده می‌شود.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">علت‌هایی که نیاز به درمان دارند</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li><strong>آریتمی‌ها:</strong> فیبریلاسیون دهلیزی و <Link to="/articles/psvt-sudden-tachycardia" className={linkCls}>تاکی‌کاردی ناگهانی (PSVT)</Link>.</li>
                <li><strong>پرکاری تیروئید:</strong> ضربان تند و مداوم همراه با کاهش وزن و گرمازدگی.</li>
                <li><strong>کم‌خونی:</strong> قلب برای جبران کمبود اکسیژن تندتر می‌زند؛ مقاله <Link to="/articles/anemia-heart" className={linkCls}>کم‌خونی و قلب</Link>.</li>
                <li><strong>افت قند خون و کمبود پتاسیم یا منیزیم</strong></li>
                <li><strong>بیماری دریچه یا عضله قلب</strong></li>
                <li><strong>عوارض دارویی:</strong> برخی داروهای سرماخوردگی، اسپری‌های آسم و داروهای لاغری.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">تپش قلب شبانه؛ چرا شب بیشتر حس می‌شود؟</h2>
              <p>
                شب‌ها محیط ساکت است و هنگام دراز کشیدن به پهلوی چپ، قلب به دیواره قفسه سینه نزدیک‌تر می‌شود؛ پس ضربان راحت‌تر حس می‌شود. شام سنگین، قهوه عصرگاهی و نگرانی‌های روز هم نقش دارند. اما تپش شبانه همراه با خروپف شدید و قطع تنفس می‌تواند نشانه آپنه خواب باشد که باید بررسی شود.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">تشخیص علت تپش قلب در منزل</h2>
              <p>
                مشکل اصلی تپش قلب این است که وقتی به مطب می‌رسید، معمولاً تمام شده است. به همین دلیل ثبت ریتم در همان زمان یا در طول زندگی روزمره ارزش زیادی دارد. نوید زندگی این خدمات را در منزل شما انجام می‌دهد:
              </p>
              <p>
                <Link to="/articles/ecg-home" className={linkCls}>نوار قلب در منزل</Link>: در چند دقیقه، حتی در همان زمانی که تپش دارید.
              </p>
              <p>
                <Link to="/services/holter" className={linkCls}>هولتر قلب در منزل</Link>: ثبت ریتم قلب در ۲۴ تا ۴۸ ساعت برای تپش‌های گاه‌به‌گاه. راهنمای <Link to="/articles/holter-guide" className={linkCls}>هولتر</Link> را ببینید.
              </p>
              <p>
                <Link to="/services/laboratory" className={linkCls}>آزمایش خون در منزل</Link>: بررسی تیروئید، کم‌خونی و الکترولیت‌ها.
              </p>
              <p>
                <Link to="/services/specialist" className={linkCls}>ویزیت متخصص در منزل</Link>: بررسی نتایج و تنظیم درمان مناسب.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">تا زمان بررسی چه کنیم؟</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>کافئین، نوشابه انرژی‌زا و سیگار را کم کنید.</li>
                <li>آب کافی بنوشید و ۷ تا ۸ ساعت بخوابید.</li>
                <li>زمان، مدت و حالت تپش‌ها را یادداشت کنید؛ برای پزشک بسیار کمک‌کننده است.</li>
                <li>هنگام تپش، چند دقیقه آرام و عمیق نفس بکشید.</li>
              </ul>
            </section>

            <div className="border-r-4 border-red-500 pr-4 my-6">
              <p className="font-bold text-red-700 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" /> چه زمانی فوراً با اورژانس ۱۱۵ تماس بگیرید؟
              </p>
              <ul className="list-disc list-inside text-red-700 mt-2 space-y-1">
                <li>تپش قلب همراه با درد یا فشار قفسه سینه</li>
                <li>غش کردن یا نزدیک به غش شدن</li>
                <li>تنگی نفس شدید یا تعریق سرد</li>
                <li>ضربان بسیار تند که با استراحت آرام نمی‌شود</li>
                <li>سابقه سکته قلبی، نارسایی قلب یا مرگ ناگهانی در خانواده</li>
              </ul>
            </div>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">منابع</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>NHS: Heart palpitations</li>
                <li>American Heart Association: Palpitations</li>
                <li>Mayo Clinic: Heart palpitations – Symptoms and causes</li>
              </ul>
            </section>

            <p className="border-r-4 border-yellow-500 pr-4 text-yellow-800 font-medium">
              ⚠️ هشدار: این مقاله جنبه آموزشی دارد و جایگزین مشاوره پزشکی نیست. از مصرف خودسرانه داروهای قلبی، بتابلاکرها یا آرام‌بخش‌ها برای کنترل تپش قلب و هرگونه خوددرمانی خودداری کنید.
            </p>

            <section className="mt-8 text-center">
              <h2 className="text-2xl font-bold text-foreground mb-4">تپش قلب دارید؟ بررسی را به خانه بیاورید</h2>
              <p className="mb-6">
                نوار قلب، هولتر، آزمایش خون و ویزیت پزشک در منزل شما در تهران. همین حالا تماس بگیرید:{" "}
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

export default HeartPalpitationsPage;
