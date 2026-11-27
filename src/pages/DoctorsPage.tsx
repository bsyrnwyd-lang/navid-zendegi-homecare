import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import PricingInfo from "@/components/PricingInfo";
import SEOHead from "@/components/SEOHead";
import SEOSchema from "@/components/SEOSchema";
import FAQSection from "@/components/FAQSection";
import BreadcrumbNavigation from "@/components/BreadcrumbNavigation";
import InternalLinks, { cardioLinks, generalLinks, diagnosticLinks } from "@/components/InternalLinks";
import { Phone, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";
import doctorsImage from "@/assets/doctors-team-article.jpg";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  role: string;
  summary: string;
  education: string[];
  expertise: string[];
  services: string[];
  licenseNumber: string;
  clinicAddress: string;
  approach: string;
}

const DoctorsPage = () => {
  const phoneNumber = "09386117912";

  const doctors: Doctor[] = [
    {
      id: "nireh-mazaheri-tehrani",
      name: "دکتر نیره مظاهری تهرانی",
      specialty: "متخصص بیماری‌های قلب و عروق",
      role: "رئیس مجموعه",
      summary:
        "دکتر نیره مظاهری تهرانی، متخصص بیماری‌های قلب و عروق، فارغ‌التحصیل پزشکی عمومی از دانشگاه علوم پزشکی تهران و فارغ‌التحصیل دوره تخصص قلب و عروق از دانشگاه علوم پزشکی شهید بهشتی هستند. ایشان در زمینه تشخیص، ارزیابی، پیشگیری و درمان بیماری‌های قلب و عروق فعالیت دارند و با تکیه بر دانش تخصصی، تجربه بالینی و رویکرد مبتنی بر شواهد علمی، به ارائه خدمات تشخیصی و درمانی به بیماران می‌پردازند. حوزه فعالیت تخصصی ایشان شامل بررسی و پیگیری بیماری‌های عروق کرونر، فشار خون بالا، اختلالات ریتم قلب، نارسایی قلبی، دردهای قفسه سینه و سایر بیماری‌های قلب و عروق است. با توجه به اهمیت تشخیص به‌موقع بیماری‌های قلبی و دسترسی آسان بیماران به خدمات تخصصی، ارائه خدمات تشخیصی و مراقبتی قلب در منزل نیز از زمینه‌های فعالیت ایشان در مجموعه نوید زندگی است؛ این خدمات به‌ویژه برای سالمندان، بیماران دارای محدودیت حرکتی و افرادی که امکان مراجعه حضوری به مراکز درمانی را ندارند اهمیت دارد.",
      education: [
        "پزشک عمومی، دانشگاه علوم پزشکی تهران",
        "متخصص بیماری‌های قلب و عروق، دانشگاه علوم پزشکی شهید بهشتی",
      ],
      expertise: [
        "تشخیص و درمان بیماری‌های عروق کرونر",
        "ارزیابی و درمان فشار خون بالا",
        "تشخیص و پیگیری اختلالات ریتم قلب و تپش قلب",
        "ارزیابی و درمان نارسایی قلبی",
        "بررسی درد قفسه سینه و تنگی نفس با منشأ احتمالی قلبی",
        "ارزیابی عملکرد قلب با اکوکاردیوگرافی",
        "بررسی اختلالات الکتریکی قلب با نوار قلب (ECG)",
        "هولتر مانیتورینگ ریتم قلب",
        "هولتر فشار خون",
        "ارزیابی وضعیت قلب پیش از اعمال جراحی",
      ],
      services: [
        "ویزیت و مشاوره تخصصی قلب و عروق",
        "اکوکاردیوگرافی",
        "نوار قلب (ECG)",
        "هولتر ریتم قلب",
        "هولتر فشار خون",
        "ارائه خدمات تشخیصی قلب و عروق در منزل از طریق مجموعه نوید زندگی",
      ],
      licenseNumber: "۱۸۷۳۸۰",
      clinicAddress: "کرج، مهرشهر، بلوار ارم، نبش خیابان ۳۱۵",
      approach:
        "اعتقاد به تشخیص دقیق، تصمیم‌گیری مبتنی بر شواهد علمی، توجه به شرایط اختصاصی هر بیمار و فراهم کردن دسترسی مناسب به خدمات تخصصی قلب و عروق، از اصول اصلی رویکرد حرفه‌ای دکتر نیره مظاهری تهرانی در مراقبت از بیماران است.",
    },
  ];

  const serviceLinks = [
    ...cardioLinks.slice(0, 2),
    ...generalLinks.slice(0, 3),
    ...diagnosticLinks.slice(0, 2),
  ];

  const faqs = [
    {
      question: "رئیس مجموعه نوید زندگی چه کسی است؟",
      answer:
        "دکتر نیره مظاهری تهرانی، متخصص بیماری‌های قلب و عروق فارغ‌التحصیل دانشگاه علوم پزشکی شهید بهشتی، رئیس مجموعه نوید زندگی هستند. ایشان بر ارائه خدمات تشخیصی و مراقبتی قلب در منزل نظارت دارند."
    },
    {
      question: "خدمات تخصصی دکتر نیره مظاهری تهرانی چیست؟",
      answer:
        "ویزیت و مشاوره تخصصی قلب و عروق، اکوکاردیوگرافی، نوار قلب، هولتر ریتم قلب، هولتر فشار خون و ارزیابی قلب پیش از اعمال جراحی از خدمات تخصصی ایشان است که بخشی از آن‌ها از طریق مجموعه نوید زندگی در منزل انجام می‌شود."
    },
    {
      question: "چگونه می‌توانم با پزشک مورد نظر خودم ویزیت در منزل هماهنگ کنم؟",
      answer:
        "کافی است با شماره ۰۹۳۸۶۱۱۷۹۱۲ تماس بگیرید. تیم پشتیبانی نوید زندگی با توجه به نیاز شما، بهترین پزشک متخصص را برای ویزیت در منزل هماهنگ می‌کند."
    },
    {
      question: "آیا پزشکان نوید زندگی مجرب و دارای صلاحیت هستند؟",
      answer:
        "بله، تمامی پزشکان همکار نوید زندگی دارای پروانه طبابت معتبر و سابقه کاری قابل قبول در تخصص مربوطه هستند."
    },
    {
      question: "هزینه ویزیت پزشک متخصص در منزل چقدر است؟",
      answer:
        "هزینه ویزیت بسته به تخصص پزشک، منطقه و ساعت درخواست متفاوت است. برای اطلاع از تعرفه دقیق با شماره ۰۹۳۸۶۱۱۷۹۱۲ تماس بگیرید."
    }
  ];

  const breadcrumbs = [
    { name: "خانه", url: "/" },
    { name: "پزشکان", url: "/doctors" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="معرفی پزشکان نوید زندگی | پزشکان متخصص در منزل تهران"
        description="آشنایی با پزشکان متخصص نوید زندگی. دکتر نیره مظاهری تهرانی، متخصص قلب و عروق و رئیس مجموعه. ویزیت در منزل تهران. تماس: ۰۹۳۸۶۱۱۷۹۱۲"
        keywords="پزشکان نوید زندگی, دکتر نیره مظاهری تهرانی, متخصص قلب در منزل تهران, معرفی پزشکان, پزشک متخصص در خانه"
        canonical="https://navidzendegi.com/doctors"
      />
      <SEOSchema
        type="service"
        serviceName="معرفی پزشکان نوید زندگی"
        serviceDescription="آشنایی با پزشکان متخصص و فوق تخصص ارائه‌دهنده خدمات پزشکی در منزل تهران"
        areaServed="تهران"
      />
      <SEOSchema type="faq" faqs={faqs} />
      <Header />
      <main className="pt-20 md:pt-24">
        {/* Hero Section */}
        <section className="medical-section bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto max-w-4xl">
            <BreadcrumbNavigation items={breadcrumbs} />
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-4 text-primary">
                معرفی پزشکان نوید زندگی
              </h1>
              <p className="text-base md:text-lg text-foreground leading-relaxed text-justify">
                نوید زندگی با همراهی تیمی از پزشکان متخصص و فوق تخصص مجرب، خدمات پزشکی در منزل تهران را با کیفیت بالا و دسترسی سریع ارائه می‌دهد. هدف ما ایجاد ارتباطی مستقیم و شفاف بین بیماران و پزشکان است تا بتوانید با اطمینان کامل، درمان مورد نیاز خود را در محیط آرام خانه دریافت کنید.
              </p>
            </div>

            <div className="relative mb-8">
              <img
                src={doctorsImage}
                alt="تیم پزشکی نوید زندگی - پزشکان متخصص در منزل تهران"
                className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
                width={1024}
                height={576}
              />
            </div>

            <div className="text-center mb-8">
              <a
                href={`tel:${phoneNumber}`}
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-lg font-semibold"
              >
                <Phone className="ml-2 h-5 w-5" />
                تماس فوری: {phoneNumber}
              </a>
            </div>
          </div>
        </section>

        {/* Doctors List Section */}
        <section className="medical-section">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-primary">
              پزشکان همکار نوید زندگی
            </h2>

            {doctors.length > 0 ? (
              <div className="space-y-8">
                {doctors.map((doctor) => (
                  <article key={doctor.id}>
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Stethoscope className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-1">{doctor.name}</h3>
                        <p className="text-primary font-medium mb-1">{doctor.specialty}</p>
                        <p className="text-sm text-muted-foreground">{doctor.role}</p>
                      </div>
                    </div>

                    <p className="text-foreground leading-relaxed text-justify mb-6">
                      {doctor.summary}
                    </p>

                    <h4 className="text-lg font-bold mb-3 text-primary">سوابق تحصیلی و حرفه‌ای</h4>
                    <ul className="list-disc pr-5 space-y-2 mb-6 text-foreground">
                      {doctor.education.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                      <li>شماره نظام پزشکی: {doctor.licenseNumber}</li>
                    </ul>

                    <h4 className="text-lg font-bold mb-3 text-primary">حوزه‌های تخصصی</h4>
                    <ul className="list-disc pr-5 space-y-2 mb-6 text-foreground">
                      {doctor.expertise.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>

                    <h4 className="text-lg font-bold mb-3 text-primary">خدمات تخصصی</h4>
                    <ul className="list-disc pr-5 space-y-2 mb-6 text-foreground">
                      {doctor.services.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>

                    <h4 className="text-lg font-bold mb-3 text-primary">محل فعالیت و اطلاعات تماس</h4>
                    <p className="text-foreground mb-2">
                      <strong>مطب تخصصی قلب و عروق {doctor.name}</strong>
                    </p>
                    <p className="text-foreground mb-2">
                      <strong>آدرس:</strong> {doctor.clinicAddress}
                    </p>
                    <p className="text-foreground mb-6">
                      <strong>شماره تماس و نوبت‌دهی:</strong>{" "}
                      <a href={`tel:${phoneNumber}`} className="text-primary hover:underline">
                        {phoneNumber}
                      </a>
                    </p>

                    <h4 className="text-lg font-bold mb-3 text-primary">رویکرد حرفه‌ای</h4>
                    <p className="text-foreground leading-relaxed text-justify mb-6">
                      {doctor.approach}
                    </p>

                    <h4 className="text-lg font-bold mb-3 text-primary">خدمات مرتبط در منزل</h4>
                    <ul className="space-y-2 mb-6">
                      <li>
                        <Link to="/services/echo-ecg" className="text-primary hover:underline text-sm">
                          اکو و نوار قلب در منزل
                        </Link>
                      </li>
                      <li>
                        <Link to="/services/holter" className="text-primary hover:underline text-sm">
                          هولتر ریتم قلب و فشار خون در منزل
                        </Link>
                      </li>
                      <li>
                        <Link to="/cardiology" className="text-primary hover:underline text-sm">
                          متخصص قلب در منزل
                        </Link>
                      </li>
                      <li>
                        <Link to="/services/laboratory" className="text-primary hover:underline text-sm">
                          آزمایش خون در منزل
                        </Link>
                      </li>
                    </ul>

                    <div className="text-center">
                      <a
                        href={`tel:${phoneNumber}`}
                        className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold"
                      >
                        <Phone className="ml-2 h-5 w-5" />
                        رزرو ویزیت: {phoneNumber}
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-lg text-foreground mb-2">لیست پزشکان به زودی تکمیل می‌شود</p>
                <p className="text-muted-foreground">
                  برای اطلاع از پزشکان فعال و رزرو ویزیت در منزل، همین حالا با ما تماس بگیرید.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Why Our Doctors Section */}
        <section className="medical-section bg-primary/5">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-primary">
              چرا پزشکان نوید زندگی را انتخاب کنید؟
            </h2>
            <ul className="space-y-4 mb-8">
              <li className="text-base text-foreground">
                <strong>تخصص و تجربه:</strong> همکاری با پزشکان دارای پروانه طبابت معتبر و سابقه کار بالینی مناسب.
              </li>
              <li className="text-base text-foreground">
                <strong>دسترسی سریع:</strong> امکان اعزام پزشک متخصص به منزل در کوتاه‌ترین زمان ممکن در سراسر تهران.
              </li>
              <li className="text-base text-foreground">
                <strong>مشاوره اختصاصی:</strong> هر بیمار با توجه به شرایط بالینی و سابقه پزشکی خود، برنامه درمانی شخصی‌سازی شده دریافت می‌کند.
              </li>
              <li className="text-base text-foreground">
                <strong>پیگیری مستمر:</strong> امکان ویزیت‌های دوره‌ای و مشاوره تلفنی برای بیماران مزمن و نیازمند مراقبت طولانی‌مدت.
              </li>
            </ul>
          </div>
        </section>

        {/* CTA Section */}
        <section className="medical-section bg-gradient-to-r from-primary/10 to-secondary/10">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-primary">
              رزرو ویزیت پزشک متخصص در منزل
            </h2>
            <p className="text-base text-foreground mb-6 leading-relaxed">
              برای هماهنگی ویزیت با پزشک مورد نظر خود یا دریافت مشاوره رایگان، همین حالا با نوید زندگی تماس بگیرید.
            </p>
            <a
              href={`tel:${phoneNumber}`}
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-lg font-semibold"
            >
              <Phone className="ml-2 h-6 w-6" />
              تماس: {phoneNumber}
            </a>
          </div>
        </section>

        {/* Internal Links Section */}
        <section className="medical-section">
          <div className="container mx-auto max-w-4xl">
            <InternalLinks
              title="خدمات مرتبط در منزل"
              links={serviceLinks}
            />

            <h3 className="text-lg font-semibold mt-8 mb-4">مقالات مرتبط</h3>
            <ul className="space-y-2">
              <li><Link to="/articles/specialist-home-visit" className="text-primary hover:underline text-sm">ویزیت متخصص در منزل</Link></li>
              <li><Link to="/articles/cardiology-home-services" className="text-primary hover:underline text-sm">خدمات قلب در منزل</Link></li>
              <li><Link to="/articles/echo-home" className="text-primary hover:underline text-sm">اکو در منزل</Link></li>
              <li><Link to="/articles/ecg-home" className="text-primary hover:underline text-sm">نوار قلب در منزل</Link></li>
            </ul>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="medical-section">
          <div className="container mx-auto max-w-4xl">
            <FAQSection faqs={faqs} />
          </div>
        </section>

        {/* Pricing Section */}
        <section className="medical-section">
          <div className="container mx-auto max-w-4xl">
            <PricingInfo />
          </div>
        </section>
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
};

export default DoctorsPage;
