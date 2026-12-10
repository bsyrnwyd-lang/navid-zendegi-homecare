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
import heartFailureImage from "@/assets/heart-failure-home-care-article.jpg";
import legSwellingImage from "@/assets/leg-swelling-heart-article.jpg";
import ejectionFractionImage from "@/assets/ef-ejection-fraction.jpg";
import drugInteractionsImage from "@/assets/heart-failure-drug-interactions.jpg";

const title = "نارسایی قلبی (هارت فیلر)؛ علائم، درمان و مراقبت در منزل";
const linkClass = "text-primary hover:underline font-semibold";
const headingClass = "text-2xl font-bold mb-4 leading-relaxed";
const listClass = "list-disc pr-6 space-y-2";

const faqs = [
  {
    question: "هارت فیلر یعنی قلب از کار افتاده است؟",
    answer: "خیر. Heart Failure یا نارسایی قلبی یعنی قلب نمی‌تواند خون را متناسب با نیاز بدن پمپ کند یا به‌خوبی از خون پر شود. این بیماری با ایست قلبی یکسان نیست و بسیاری از بیماران با درمان و پیگیری منظم، علائم قابل‌کنترلی دارند."
  },
  {
    question: "آیا با EF طبیعی هم نارسایی قلبی ممکن است؟",
    answer: "بله. در نوعی از نارسایی قلبی، درصد پمپاژ یا EF حفظ شده است اما قلب سفت شده و خوب از خون پر نمی‌شود. تشخیص فقط با عدد EF نیست؛ علائم، معاینه، سایر یافته‌های اکو و آزمایش‌ها هم اهمیت دارند."
  },
  {
    question: "آیا نارسایی قلبی در منزل قابل بررسی است؟",
    answer: "در بیمار پایدار، معاینه متخصص قلب، اکو، نوار قلب و نمونه‌گیری آزمایش خون می‌توانند با هماهنگی در منزل انجام شوند. این خدمات جایگزین بیمارستان در تنگی نفس شدید، درد قفسه سینه یا کاهش هوشیاری نیستند."
  },
  {
    question: "بیمار نارسایی قلبی چقدر آب بنوشد؟",
    answer: "مقدار مایعات برای همه یکسان نیست و به شدت بیماری، سدیم خون، وضعیت کلیه و داروها بستگی دارد. محدودیت شدید و خودسرانه آب مناسب نیست؛ برنامه مصرف مایعات و نمک را از پزشک معالج بگیرید."
  },
  {
    question: "آیا با بیشتر کردن فوروزماید می‌توان ورم را درمان کرد؟",
    answer: "بدون دستور پزشک خیر. افزایش خودسرانه ادرارآور ممکن است موجب کم‌آبی، افت فشار، اختلال پتاسیم و آسیب کلیه شود. فقط اگر پزشک قبلاً برنامه مشخص و مکتوبی داده است مطابق همان عمل کنید و بدتر شدن علائم را اطلاع دهید."
  },
  {
    question: "چه علائمی نیاز به اقدام فوری دارند؟",
    answer: "تنگی نفس شدید یا ناگهانی، درد مداوم قفسه سینه، کبودی لب‌ها، غش یا کاهش هوشیاری و سرفه با خلط کف‌آلود صورتی نیاز به تماس فوری با اورژانس دارند. منتظر ویزیت در منزل نمانید."
  }
];

const relatedArticles = [
  { title: "ورم پا و قلب", description: "چه زمانی ورم پا نشانه نارسایی قلبی است؟", image: legSwellingImage, link: "/articles/leg-swelling-heart", category: "قلب و عروق" },
  { title: "درصد پمپاژ قلب (EF)", description: "شناخت عدد EF و نقش اکو در بررسی عملکرد قلب", image: ejectionFractionImage, link: "/articles/ejection-fraction", category: "قلب و عروق" },
  { title: "تداخلات دارویی در نارسایی قلب", description: "داروهایی که بیمار قلبی باید درباره آن‌ها با پزشک مشورت کند", image: drugInteractionsImage, link: "/articles/heart-failure-drug-interactions", category: "قلب و عروق" }
];

const HeartFailureHomeCarePage = () => (
  <ArticleLayout>
    <SEOHead
      title={`${title} | نوید زندگی`}
      description="هارت فیلر یا نارسایی قلبی چیست؟ علائم خطر، تفاوت با ایست قلبی، درمان و مراقبت روزانه؛ ویزیت متخصص قلب، اکو و آزمایش در منزل تهران."
      keywords="هارت فیلر, نارسایی قلبی, Heart Failure, علائم نارسایی قلب, درمان نارسایی قلب, اکو در منزل, پزشک در منزل تهران"
      canonical="https://navidzendegi.com/articles/heart-failure-home-care"
      ogType="article"
    />
    <ArticleSchema
      title={title}
      description="راهنمای نارسایی قلبی، علائم هشدار و مراقبت ایمن در منزل برای بیمار پایدار"
      publishedTime="2026-12-10"
      modifiedTime="2026-12-10"
      author="تیم پزشکی نوید زندگی"
      image={heartFailureImage}
    />
    <main className="min-h-screen bg-background text-foreground">
      <article className="container mx-auto max-w-4xl px-4 py-8">
        <BreadcrumbNavigation items={[
          { name: "خانه", url: "/" },
          { name: "مقالات", url: "/articles" },
          { name: "نارسایی قلبی (هارت فیلر)", url: "/articles/heart-failure-home-care" }
        ]} />
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold leading-relaxed mb-4">{title}</h1>
          <p className="text-muted-foreground">تاریخ انتشار: ۱۹ آذر ۱۴۰۴</p>
        </header>
        <img src={heartFailureImage} alt="مدل آموزشی قلب، دستگاه اکو، فشارسنج و ترازو برای پایش نارسایی قلبی در منزل" width={1536} height={1024} className="w-full h-auto rounded-lg mb-8" fetchPriority="high" />

        <div className="space-y-8 text-lg leading-loose">
          <p>شنیدن عبارت «هارت فیلر» ممکن است نگران‌کننده باشد، اما <strong>نارسایی قلبی به معنی توقف ضربان قلب نیست.</strong> اگر هنگام کارهای روزمره زود نفس‌نفس می‌زنید، شب‌ها برای نفس کشیدن به بالش بیشتری نیاز دارید یا پاهایتان ورم می‌کند، لازم است علت بررسی شود. این نشانه‌ها به‌تنهایی تشخیص قطعی نیستند؛ با شناخت بیماری و پیگیری مناسب می‌توان به کنترل علائم و کاهش خطر بستری کمک کرد.</p>

          <section>
            <h2 className={headingClass}>هارت فیلر یا نارسایی قلبی چیست؟</h2>
            <p>قلب باید خون کافی را به اندام‌ها برساند. در نارسایی قلبی، عضله قلب ممکن است قدرت انقباض کمتری داشته باشد یا هنگام استراحت به‌خوبی از خون پر نشود. در نتیجه بدن خون کافی دریافت نمی‌کند و گاهی مایع در ریه‌ها، پاها یا شکم جمع می‌شود. این بیماری می‌تواند مزمن باشد یا به‌صورت ناگهانی تشدید شود.</p>
            <p>نارسایی قلبی با <strong>سکته قلبی</strong> و <strong>ایست قلبی</strong> متفاوت است، هرچند سکته می‌تواند به عضله قلب آسیب بزند و زمینه نارسایی را ایجاد کند. تعیین علت و نوع بیماری برای انتخاب درمان ضروری است.</p>
          </section>

          <section>
            <h2 className={headingClass}>علائم شایع نارسایی قلبی</h2>
            <ul className={listClass}>
              <li>تنگی نفس هنگام راه رفتن، بالا رفتن از پله یا دراز کشیدن.</li>
              <li>بیدار شدن شبانه با احساس کمبود نفس یا سرفه.</li>
              <li>ورم مچ پا، ساق‌ها یا شکم و افزایش سریع وزن ناشی از احتباس مایع.</li>
              <li>خستگی غیرمعمول و کاهش توان انجام فعالیت‌های روزانه.</li>
              <li>تپش قلب، کاهش اشتها یا احساس پری شکم.</li>
            </ul>
            <p>همه بیماران تمام این علائم را ندارند و بیماری‌های ریه، کم‌خونی یا مشکلات کلیه هم می‌توانند نشانه‌های مشابه ایجاد کنند. برای آشنایی بیشتر با ورم، مقاله <Link to="/articles/leg-swelling-heart" className={linkClass}>ورم پا و قلب</Link> را بخوانید.</p>
          </section>

          <section>
            <h2 className={headingClass}>چه زمانی نباید منتظر ویزیت در منزل بمانید؟</h2>
            <p className="border-r-4 border-destructive pr-4 font-semibold">تنگی نفس شدید یا ناگهانی، درد مداوم قفسه سینه، کبودی لب‌ها، غش یا کاهش هوشیاری، و سرفه با خلط کف‌آلود صورتی ممکن است اورژانسی باشند. فوراً با اورژانس تماس بگیرید؛ منتظر هماهنگی خدمات منزل نمانید و خودتان رانندگی نکنید.</p>
            <p>اگر بیمار پایدار است اما ورم، وزن، سرفه شبانه یا نیاز به بالش بیشتر به‌تازگی افزایش یافته، همان روز با پزشک معالج تماس بگیرید. برای پیگیری منتظر نوبت معمول بعدی نمانید.</p>
          </section>

          <section>
            <h2 className={headingClass}>چرا نارسایی قلبی ایجاد می‌شود؟</h2>
            <p>بیماری عروق کرونر و سابقه سکته، فشار خون کنترل‌نشده، بیماری دریچه‌ها، آسیب عضله قلب و اختلالات ریتم از علت‌های مهم هستند. دیابت، مشکلات کلیه، برخی اختلالات تیروئید و کم‌خونی نیز می‌توانند با بیماری همراه باشند یا علائم آن را بدتر کنند. درمان فقط کاهش ورم نیست؛ علت زمینه‌ای هم باید بررسی و درمان شود.</p>
          </section>

          <section>
            <h2 className={headingClass}>آیا EF طبیعی، نارسایی قلبی را رد می‌کند؟</h2>
            <p>خیر. EF یا کسر جهشی نشان می‌دهد چه سهمی از خون بطن چپ در هر انقباض خارج می‌شود. در بعضی بیماران این عدد کاهش می‌یابد؛ در بعضی دیگر EF حفظ شده اما قلب سفت است و خوب پر نمی‌شود. بنابراین تفسیر یک عدد بدون علائم و سایر یافته‌های اکو می‌تواند گمراه‌کننده باشد. درباره <Link to="/articles/ejection-fraction" className={linkClass}>درصد پمپاژ قلب و تفسیر EF</Link> بیشتر بخوانید.</p>
          </section>

          <section>
            <h2 className={headingClass}>تشخیص و بررسی نارسایی قلبی در منزل</h2>
            <p>برای بیمار پایدار که رفت‌وآمد برایش دشوار است، بخشی از بررسی‌ها با هماهنگی قابل انجام در خانه است:</p>
            <ul className={listClass}>
              <li><Link to="/cardiology" className={linkClass}>ویزیت متخصص قلب در منزل</Link> برای معاینه قلب و ریه، بررسی ورم، فشار خون و داروهای مصرفی.</li>
              <li><Link to="/services/echo-ecg" className={linkClass}>اکو و نوار قلب در منزل</Link> برای ارزیابی عملکرد قلب، دریچه‌ها و ریتم؛ نوار قلب به‌تنهایی نارسایی را تأیید یا رد نمی‌کند.</li>
              <li><Link to="/services/laboratory" className={linkClass}>نمونه‌گیری آزمایش در منزل</Link> برای عملکرد کلیه، سدیم و پتاسیم، شمارش خون و در صورت درخواست پزشک BNP یا NT-proBNP و سایر آزمایش‌ها.</li>
            </ul>
            <p>نتیجه آزمایش‌های BNP باید با توجه به سن، عملکرد کلیه و شرایط بیمار تفسیر شود. برخی بررسی‌ها مانند عکس قفسه سینه یا ارزیابی‌های تخصصی به مراجعه به مرکز درمانی نیاز دارند. خدمات منزل جایگزین مراقبت اورژانسی یا بستری ضروری نیستند.</p>
          </section>

          <section>
            <h2 className={headingClass}>درمان هارت فیلر چگونه انجام می‌شود؟</h2>
            <p>درمان به نوع نارسایی، علت آن، فشار خون، عملکرد کلیه و بیماری‌های همراه بستگی دارد. در بسیاری از بیماران دارای قدرت پمپاژ کاهش‌یافته، پزشک از گروه‌هایی مانند داروهای مهارکننده مسیر رنین–آنژیوتانسین، بعضی بتابلوکرها، آنتاگونیست‌های گیرنده مینرالوکورتیکوئید و مهارکننده‌های SGLT2 استفاده می‌کند. همه این داروها برای هر بیمار مناسب نیستند و شروع یا تغییر مقدار آن‌ها نیاز به ارزیابی و پایش دارد.</p>
            <p>ادرارآورها می‌توانند تجمع مایع و ورم را کاهش دهند، اما به‌تنهایی تمام درمان بیماری نیستند. در بعضی بیماران، درمان دریچه یا عروق، دستگاه‌های قلبی یا توان‌بخشی قلبی هم لازم می‌شود. بهبود علائم به معنی مجاز بودن قطع دارو نیست.</p>
          </section>

          <section>
            <h2 className={headingClass}>مراقبت روزانه بیمار و نقش خانواده</h2>
            <ul className={listClass}>
              <li>وزن را ترجیحاً هر صبح، پس از دفع ادرار و پیش از صبحانه با همان ترازو ثبت کنید؛ افزایش سریع یا غیرمعمول را به پزشک اطلاع دهید.</li>
              <li>تنگی نفس، ورم، فشار خون و ضربان را طبق برنامه پزشک ثبت کنید و فهرست داروها را به‌روز نگه دارید.</li>
              <li>مصرف نمک و غذاهای فرآوری‌شده را کاهش دهید؛ مقدار مایعات و محدودیت نمک باید متناسب با وضعیت بیمار تعیین شود، نه بر اساس نسخه عمومی.</li>
              <li>فعالیت بدنی و توان‌بخشی را با تأیید پزشک انجام دهید؛ در تشدید علائم، فعالیت سنگین مناسب نیست.</li>
              <li>از دخانیات و الکل پرهیز کنید و درباره واکسن‌های لازم، تغذیه و کیفیت خواب با پزشک مشورت کنید.</li>
              <li>برای مراقبت پس از ترخیص، برنامه پیگیری و آزمایش‌ها را پیش از خروج از بیمارستان مشخص کنید.</li>
            </ul>
          </section>

          <section>
            <h2 className={headingClass}>کدام خوددرمانی‌ها خطرناک‌اند؟</h2>
            <p>مصرف خودسرانه ایبوپروفن، دیکلوفناک و برخی دیگر از مسکن‌های ضدالتهاب می‌تواند احتباس مایع و مشکلات کلیه را بدتر کند. مکمل پتاسیم، نمک‌های رژیمی حاوی پتاسیم، گیاهان ادرارآور و داروهای سرماخوردگی نیز همیشه بی‌خطر نیستند. قبل از اضافه کردن هر دارو یا مکمل، با پزشک یا داروساز درباره <Link to="/articles/heart-failure-drug-interactions" className={linkClass}>تداخلات دارویی در نارسایی قلب</Link> مشورت کنید.</p>
            <p className="border-r-4 border-destructive pr-4 font-semibold">هشدار پزشکی: این مقاله آموزشی است و جایگزین تشخیص و درمان شخصی نیست. از مصرف خودسرانه دارو، افزایش ادرارآور، قطع داروهای قلبی و هرگونه خوددرمانی خودداری کنید.</p>
          </section>

          <section>
            <h2 className={headingClass}>منابع پزشکی</h2>
            <ul className={listClass}>
              <li><a href="https://www.nhs.uk/conditions/heart-failure/" target="_blank" rel="noopener noreferrer" className={linkClass}>NHS — Heart failure</a>؛ علائم، تشخیص، درمان و زندگی با نارسایی قلبی.</li>
              <li><a href="https://www.heart.org/en/health-topics/heart-failure" target="_blank" rel="noopener noreferrer" className={linkClass}>American Heart Association — Heart Failure</a>؛ آموزش بیمار و مراقبت از قلب.</li>
            </ul>
          </section>

          <section className="border-y border-border py-8 text-center">
            <h2 className={headingClass}>پیگیری نارسایی قلبی در منزل تهران</h2>
            <p className="mb-6">برای بیمار پایدار، هماهنگی ویزیت متخصص قلب، اکو، نوار قلب و آزمایش در منزل با نوید زندگی؛ تماس: <a href="tel:09386117912" className={linkClass}>۰۹۳۸۶۱۱۷۹۱۲</a></p>
            <Button size="lg" className="h-auto min-h-11 whitespace-normal" onClick={() => { window.location.href = "tel:09386117912"; }}>
              <Phone className="ml-2 h-5 w-5 shrink-0" /> تماس: ۰۹۳۸۶۱۱۷۹۱۲
            </Button>
          </section>
        </div>
        <FAQSection faqs={faqs} />
        <RelatedArticles articles={relatedArticles} />
        <PricingInfo />
      </article>
    </main>
  </ArticleLayout>
);

export default HeartFailureHomeCarePage;
