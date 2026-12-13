import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import ArticleSchema from "@/components/ArticleSchema";
import ArticleLayout from "@/components/ArticleLayout";
import BreadcrumbNavigation from "@/components/BreadcrumbNavigation";
import FAQSection from "@/components/FAQSection";
import RelatedArticles from "@/components/RelatedArticles";
import PricingInfo from "@/components/PricingInfo";
import articleImage from "@/assets/orthostatic-hypotension-article.jpg";
import pressureImage from "@/assets/blood-pressure-readings.jpg";
import postprandialImage from "@/assets/postprandial-hypotension.jpg";
import palpitationsImage from "@/assets/heart-palpitations-article.jpg";

const title = "افت فشار هنگام ایستادن؛ علت سیاهی رفتن چشم و بررسی در منزل";
const linkClass = "text-primary hover:underline font-semibold";
const headingClass = "text-2xl font-bold mb-4 leading-relaxed";
const listClass = "list-disc pr-6 space-y-2";
const faqs = [
  { question: "آیا سیاهی رفتن چشم هنگام بلند شدن همیشه از افت فشار است؟", answer: "خیر. افت فشار وضعیتی یکی از علت‌هاست، اما کم‌خونی، اختلال ریتم قلب، کم‌آبی و بعضی مشکلات عصبی هم می‌توانند نقش داشته باشند. تکرار علائم یا غش نیازمند ارزیابی پزشکی است." },
  { question: "افت فشار وضعیتی چطور تشخیص داده می‌شود؟", answer: "پزشک فشار خون و ضربان را پس از استراحت در حالت خوابیده و سپس هنگام ایستادن بررسی می‌کند. کاهش فشار سیستولیک دست‌کم ۲۰ یا دیاستولیک دست‌کم ۱۰ میلی‌متر جیوه طی سه دقیقه، از معیارهای معمول تشخیص است؛ علائم و شرایط بیمار هم باید بررسی شوند." },
  { question: "برای افت فشار باید نمک و آب بیشتری مصرف کنم؟", answer: "برای همه مناسب نیست. به‌ویژه در نارسایی قلبی، بیماری کلیه یا فشار خون بالا، افزایش خودسرانه نمک و مایعات می‌تواند مضر باشد. برنامه مصرف باید متناسب با وضعیت شما و نظر پزشک باشد." },
  { question: "آیا باید داروی فشار خون را قطع کنم؟", answer: "خیر. داروهای فشار خون و قلب را خودسرانه قطع یا کم نکنید. پزشک با بررسی فشار در حالت‌های مختلف، زمان مصرف و سایر داروها درباره تغییر درمان تصمیم می‌گیرد." },
  { question: "آیا بررسی افت فشار در منزل ممکن است؟", answer: "در بیمار پایدار، معاینه، بررسی داروها، اندازه‌گیری فشار در حالت‌های مختلف و آزمایش‌های لازم با هماهنگی در منزل انجام می‌شود. نوار قلب یا هولتر فقط در صورت نیاز و نظر پزشک درخواست می‌شود؛ علائم شدید نیازمند اورژانس است." },
  { question: "چه زمانی باید فوراً کمک بگیریم؟", answer: "غش همراه درد قفسه سینه، تنگی نفس، ضربان بسیار نامنظم، ضعف یک‌طرفه یا اختلال گفتار، آسیب جدی ناشی از افتادن یا بازنگشتن سریع هوشیاری نیازمند تماس فوری با اورژانس است؛ منتظر ویزیت منزل نمانید." }
];
const relatedArticles = [
  { title: "روش صحیح اندازه‌گیری فشار خون در خانه", description: "اشتباهات رایج و استفاده درست از فشارسنج خانگی", image: pressureImage, link: "/articles/blood-pressure-readings", category: "قلب و عروق" },
  { title: "افت فشار خون بعد از غذا", description: "علت سرگیجه پس از غذا و مراقبت از سالمندان", image: postprandialImage, link: "/articles/postprandial-hypotension", category: "قلب و عروق" },
  { title: "تپش قلب؛ علت‌ها و علائم خطر", description: "چه زمانی بررسی ریتم قلب ضروری است؟", image: palpitationsImage, link: "/articles/heart-palpitations", category: "قلب و عروق" }
];

const OrthostaticHypotensionPage = () => (
  <ArticleLayout>
    <SEOHead title={`${title} | نوید زندگی`} description="علت سرگیجه و سیاهی رفتن چشم هنگام بلند شدن، افت فشار وضعیتی، علائم خطر و راه‌های پیشگیری؛ بررسی فشار خون و ویزیت پزشک در منزل تهران." keywords="افت فشار هنگام ایستادن, افت فشار وضعیتی, سیاهی رفتن چشم, سرگیجه هنگام بلند شدن, پزشک در منزل تهران" canonical="https://navidzendegi.com/articles/orthostatic-hypotension" ogType="article" />
    <ArticleSchema title={title} description="راهنمای افت فشار وضعیتی، پیشگیری از زمین خوردن و بررسی ایمن در منزل" publishedTime="2026-12-13" modifiedTime="2026-12-13" author="تیم پزشکی نوید زندگی" image={articleImage} />
    <main className="min-h-screen bg-background text-foreground">
      <article className="container mx-auto max-w-4xl px-4 py-8">
        <BreadcrumbNavigation items={[{ name: "خانه", url: "/" }, { name: "مقالات", url: "/articles" }, { name: "افت فشار هنگام ایستادن", url: "/articles/orthostatic-hypotension" }]} />
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold leading-relaxed mb-4">{title}</h1>
          <p className="text-muted-foreground">تاریخ انتشار: ۲۲ آذر ۱۴۰۴</p>
        </header>
        <img src={articleImage} alt="فشارسنج بازویی، دفتر ثبت فشار و صندلی دسته‌دار برای بررسی ایمن افت فشار در منزل" width={1536} height={1024} className="w-full h-auto rounded-lg mb-8" fetchPriority="high" />
        <div className="space-y-8 text-lg leading-loose">
          <p>وقتی از تخت یا صندلی بلند می‌شوید، چند لحظه چشمتان سیاهی می‌رود یا احساس می‌کنید تعادلتان را از دست می‌دهید؟ این حالت ممکن است با <strong>افت فشار خون وضعیتی</strong> ارتباط داشته باشد. اگرچه گاهی گذراست، تکرار آن، به‌خصوص در سالمندان، می‌تواند خطر زمین خوردن و آسیب را بیشتر کند. نباید هر سرگیجه‌ای را به افت فشار نسبت داد یا با مصرف خودسرانه نمک و دارو درمان کرد.</p>
          <section>
            <h2 className={headingClass}>افت فشار وضعیتی چیست و چرا رخ می‌دهد؟</h2>
            <p>هنگام ایستادن، مقداری خون در پاها و بخش پایین بدن جمع می‌شود. بدن معمولاً با تنظیم ضربان قلب و تنگ کردن رگ‌ها، فشار خون و خون‌رسانی به مغز را حفظ می‌کند. اگر این سازوکار به اندازه کافی سریع یا مؤثر نباشد، فشار افت می‌کند و فرد ممکن است دچار سبکی سر، تاری دید یا ضعف شود. این حالت را افت فشار وضعیتی یا ارتواستاتیک می‌نامند.</p>
            <p>کاهش فشار سیستولیک دست‌کم ۲۰ میلی‌متر جیوه یا فشار دیاستولیک دست‌کم ۱۰ میلی‌متر جیوه طی سه دقیقه پس از ایستادن، از معیارهای رایج تشخیص است. تفسیر اندازه‌گیری با پزشک است؛ وجود علائم حتی بدون رسیدن به این اعداد هم ممکن است نیاز به بررسی داشته باشد.</p>
          </section>
          <section>
            <h2 className={headingClass}>علائم شایع هنگام بلند شدن</h2>
            <ul className={listClass}>
              <li>سیاهی رفتن چشم، تاری دید یا سبکی سر.</li>
              <li>احساس ضعف، بی‌ثباتی یا نزدیک بودن به غش.</li>
              <li>گاهی تهوع، خستگی یا تپش قلب.</li>
              <li>بهبود علائم با نشستن یا دراز کشیدن.</li>
            </ul>
            <p>احساس چرخیدن محیط، سرگیجه طولانی یا علائمی که به تغییر وضعیت ارتباط ندارند، ممکن است علت دیگری داشته باشند. برای شناخت علت‌های مختلف، مقاله <Link to="/articles/dizziness" className={linkClass}>سرگیجه</Link> را هم بخوانید.</p>
          </section>
          <section>
            <h2 className={headingClass}>چه زمانی این علائم خطرناک‌اند؟</h2>
            <p className="border-r-4 border-destructive pr-4 font-semibold">غش همراه درد قفسه سینه، تنگی نفس، ضربان بسیار نامنظم، ضعف یک‌طرفه بدن یا اختلال گفتار، آسیب جدی پس از افتادن یا بازنگشتن سریع هوشیاری نیازمند تماس فوری با اورژانس است. منتظر ویزیت در منزل نمانید و خودتان رانندگی نکنید.</p>
            <p>فردی که هوشیار است و سبکی سر دارد باید فوراً بنشیند یا دراز بکشد و تنها راه نرود. به فرد بیهوش خوراکی یا نوشیدنی ندهید. غش برای اولین بار، تکرار غش یا علائم جدید پس از تغییر دارو را هم سریعاً با پزشک مطرح کنید، حتی اگر علائم برطرف شده‌اند.</p>
          </section>
          <section>
            <h2 className={headingClass}>علت‌های مهم افت فشار هنگام ایستادن</h2>
            <ul className={listClass}>
              <li>کم‌آبی در اثر تب، اسهال، استفراغ یا دریافت ناکافی مایعات.</li>
              <li>بعضی داروهای فشار خون، ادرارآورها، داروهای پروستات یا داروهای آرام‌بخش.</li>
              <li>استراحت طولانی در تخت، افزایش سن و کاهش توان تنظیم فشار خون.</li>
              <li>اختلال اعصاب خودکار در بعضی بیماران مبتلا به دیابت یا بیماری‌های عصبی.</li>
              <li>کم‌خونی، خون‌ریزی یا برخی مشکلات قلبی که به بررسی جداگانه نیاز دارند.</li>
            </ul>
            <p>مصرف چند دارو به‌طور هم‌زمان می‌تواند بررسی علت را دشوار کند؛ فهرست کامل داروها و مکمل‌ها را همراه داشته باشید. سرگیجه پس از غذا نیز گاهی ناشی از <Link to="/articles/postprandial-hypotension" className={linkClass}>افت فشار خون بعد از غذا</Link> است و با افت فشار هنگام ایستادن یکسان نیست، هرچند ممکن است هر دو وجود داشته باشند.</p>
          </section>
          <section>
            <h2 className={headingClass}>روش بررسی فشار در حالت خوابیده و ایستاده</h2>
            <p>برای ارزیابی استاندارد، معمولاً فشار و ضربان پس از پنج دقیقه استراحت در حالت خوابیده ثبت می‌شود؛ سپس در یک و سه دقیقه پس از ایستادن دوباره اندازه‌گیری می‌شود. از فشارسنج بازویی معتبر با کاف مناسب استفاده می‌شود و علائم هم ثبت می‌شوند.</p>
            <p><strong>اگر سابقه غش، زمین خوردن یا سرگیجه شدید دارید، این بررسی را تنها انجام ندهید.</strong> اندازه‌گیری باید با کمک فرد آموزش‌دیده یا طبق راهنمایی پزشک انجام شود. با شروع سرگیجه بنشینید یا دراز بکشید و برای کامل کردن اندازه‌گیری، خود را در معرض افتادن قرار ندهید.</p>
            <p>یک نتیجه طبیعی همیشه افت فشار متناوب یا دیررس را رد نمی‌کند. ساعت بروز علائم، ارتباط با غذا، دارو و فعالیت برای پزشک مهم است. مقاله <Link to="/articles/blood-pressure-readings" className={linkClass}>اندازه‌گیری صحیح فشار خون در خانه</Link> به ثبت دقیق‌تر کمک می‌کند.</p>
          </section>
          <section>
            <h2 className={headingClass}>پزشک در منزل چه بررسی‌هایی انجام می‌دهد؟</h2>
            <p>برای بیمار پایدار، <Link to="/general-doctor" className={linkClass}>ویزیت پزشک عمومی در منزل</Link> می‌تواند شامل معاینه، بررسی داروها، فشار و ضربان در حالت‌های مختلف و ارزیابی خطر زمین خوردن باشد. اگر احتمال علت قلبی مطرح شود، <Link to="/cardiology" className={linkClass}>متخصص قلب در منزل</Link> درباره بررسی‌های تکمیلی تصمیم می‌گیرد.</p>
            <ul className={listClass}>
              <li><Link to="/services/laboratory" className={linkClass}>آزمایش در منزل</Link> برای بررسی کم‌خونی، قند، عملکرد کلیه یا الکترولیت‌ها، بر اساس درخواست پزشک.</li>
              <li><Link to="/services/echo-ecg" className={linkClass}>نوار قلب در منزل</Link> در صورت شک به علت قلبی؛ نتیجه طبیعی به‌تنهایی تمام اختلالات ریتم را رد نمی‌کند.</li>
              <li><Link to="/services/holter" className={linkClass}>هولتر در منزل</Link> فقط در صورت نیاز؛ پزشک مشخص می‌کند پایش ریتم قلب یا فشار خون مناسب است.</li>
            </ul>
            <p>همه بیماران به اکو یا هولتر نیاز ندارند. در موارد نامشخص، بررسی تخصصی یا تست تیلت ممکن است در مرکز درمانی لازم شود. خدمات منزل جایگزین رسیدگی اورژانسی نیستند.</p>
          </section>
          <section>
            <h2 className={headingClass}>راه‌های کاهش علائم و پیشگیری از زمین خوردن</h2>
            <ul className={listClass}>
              <li>از تخت به‌آرامی بلند شوید؛ ابتدا بنشینید و فقط وقتی سرگیجه ندارید با تکیه‌گاه مناسب بایستید.</li>
              <li>پیش از بلند شدن، مچ پاها را حرکت دهید و هنگام شروع علائم فوراً بنشینید.</li>
              <li>مسیر رفت‌وآمد را روشن و بدون فرش لغزنده یا مانع نگه دارید؛ کفش مناسب بپوشید.</li>
              <li>از ایستادن طولانی، گرمای زیاد و حمام خیلی داغ، به‌ویژه اگر علائم را تشدید می‌کنند، پرهیز کنید.</li>
              <li>مصرف مایعات، تغییر وعده‌های غذایی و استفاده از جوراب فشاری را با پزشک هماهنگ کنید.</li>
              <li>داروها و زمان مصرفشان را با پزشک مرور کنید؛ مقدار یا زمان آن‌ها را خودسرانه تغییر ندهید.</li>
            </ul>
            <p>در افراد مبتلا به نارسایی قلبی، بیماری کلیه یا فشار خون بالا، افزایش نمک و آب ممکن است خطرناک باشد. «درمان سریع افت فشار» با سرم، قهوه یا داروی دیگر بدون مشخص شدن علت توصیه نمی‌شود.</p>
          </section>
          <section>
            <h2 className={headingClass}>درمان افت فشار وضعیتی</h2>
            <p>درمان به علت بستگی دارد؛ ممکن است اصلاح کم‌آبی، درمان کم‌خونی، تغییر حساب‌شده داروها یا مراقبت‌های پیشگیرانه کافی باشد. در موارد منتخب، پزشک داروی اختصاصی تجویز می‌کند که نیازمند پایش فشار، از جمله در حالت خوابیده، است. درمان یکسان برای همه وجود ندارد.</p>
            <p className="border-r-4 border-destructive pr-4 font-semibold">هشدار پزشکی: این مقاله آموزشی است و جایگزین معاینه و درمان شخصی نیست. از مصرف خودسرانه دارو، تزریق سرم، افزایش نمک، قطع داروهای قلبی یا فشار خون و هرگونه خوددرمانی خودداری کنید.</p>
          </section>
          <section>
            <h2 className={headingClass}>منابع پزشکی</h2>
            <ul className={listClass}>
              <li><a href="https://www.cdc.gov/steadi/media/pdfs/STEADI-Assessment-MeasuringBP-508.pdf" target="_blank" rel="noopener noreferrer" className={linkClass}>CDC STEADI — اندازه‌گیری فشار خون وضعیتی</a>؛ روش بررسی و معیارهای افت فشار.</li>
              <li><a href="https://www.nhs.uk/conditions/low-blood-pressure-hypotension/" target="_blank" rel="noopener noreferrer" className={linkClass}>NHS — افت فشار خون</a>؛ علائم و راهکارهای مراقبت.</li>
            </ul>
          </section>
          <section className="border-y border-border py-8 text-center">
            <h2 className={headingClass}>بررسی سرگیجه و افت فشار در منزل تهران</h2>
            <p className="mb-6">برای بیمار پایدار، هماهنگی ویزیت و بررسی‌های لازم در منزل با نوید زندگی؛ تماس: <a href="tel:09386117912" className={linkClass}>۰۹۳۸۶۱۱۷۹۱۲</a></p>
            <Button size="lg" className="h-auto min-h-11 whitespace-normal" onClick={() => { window.location.href = "tel:09386117912"; }}><Phone className="ml-2 h-5 w-5 shrink-0" /> تماس: ۰۹۳۸۶۱۱۷۹۱۲</Button>
          </section>
        </div>
        <FAQSection faqs={faqs} />
        <RelatedArticles articles={relatedArticles} />
        <PricingInfo />
      </article>
    </main>
  </ArticleLayout>
);
export default OrthostaticHypotensionPage;
