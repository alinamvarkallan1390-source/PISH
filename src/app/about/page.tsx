import Link from "next/link";
import PersonalPage from "@/components/PersonalPage";
export const metadata = { title: "درباره من | علی نامور کلان" };
export default function About() {
  return (
    <PersonalPage label="ABOUT ME / فراتر از کد" title="سلام، من علی‌ام">
      <p className="page-intro">
        علی نامور کلان؛ دانش‌آموز پایه نهم، علاقه‌مند به برنامه‌نویسی و کاوشگر
        دنیای فناوری.
      </p>
      <div className="editorial-grid">
        <article>
          <h2>کنجکاوی، نقطهٔ شروع منه.</h2>
          <p>
            از یادگیری فناوری‌های جدید، کشف راه‌حل‌های خلاقانه و ساخت ابزارهایی
            که بتونن مشکلات واقعی رو حل کنن لذت می‌برم. توسعهٔ وب، برنامه‌نویسی و
            هوش مصنوعی بخشی از دنیایی هستن که دوست دارم هر روز بیشتر کشفش کنم.
          </p>
          <h2>یاد گرفتن، با ساختن.</h2>
          <p>
            معتقدم یادگیری فقط به حفظ کردن اطلاعات محدود نمی‌شه؛ مهم اینه که
            دانسته‌ها رو به چیزی واقعی تبدیل کنیم. اینجا هم موفقیت‌ها رو نگه
            می‌دارم هم تجربه‌های نیمه‌تمام رو؛ چون هر دو بخشی از مسیرن.
          </p>
        </article>
        <aside className="detail-facts">
          <small>MY NEXT CHAPTER</small>
          <h3>چیزی که دنبالش می‌رم</h3>
          <p>گسترش دانش فنی و مهارت حل مسئله</p>
          <p>ساخت پروژه‌های جدی‌تر و قابل استفاده</p>
          <p>تبدیل ایده‌ها به محصولاتی با ارزش واقعی</p>
          <Link href="/projects" className="lime-button">
            ساخته‌های من ↖
          </Link>
        </aside>
      </div>
      <div className="interest-tags">
        <span>توسعه نرم‌افزار</span>
        <span>طراحی وب</span>
        <span>الگوریتم و ریاضیات</span>
        <span>رمزنگاری</span>
        <span>کارآفرینی دیجیتال</span>
      </div>
    </PersonalPage>
  );
}
