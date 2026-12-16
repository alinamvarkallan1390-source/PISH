import PersonalPage from "@/components/PersonalPage";
export const metadata = { title: "مهارت‌ها و مسیر یادگیری | علی نامور کلان" };
export default function Skills() {
  return (
    <PersonalPage
      label="SKILLS / همیشه در حال یادگیری"
      title="جعبه‌ابزار، نه خط پایان"
    >
      <p className="page-intro">
        این‌ها فناوری‌هایی هستن که باهاشون کار می‌کنم یا در حال یادگیری‌شونم؛
        بدون درصدهای ساختگی و ادعای تسلط.
      </p>
      <div className="skills-grid expanded-skills">
        {[
          [".NET Framework", "توسعهٔ نرم‌افزار با چارچوب دات‌نت"],
          ["کار با انواع دیتابیس", "کار با پایگاه‌های داده و مدیریت اطلاعات"],
          ["HTML & CSS", "ساختار، چیدمان و طراحی صفحات وب"],
          ["JavaScript", "منطق و تعامل در مرورگر"],
          ["Git & GitHub", "نگه‌داری کد و مدیریت نسخه"],
          [
            "ابزارهای هوش مصنوعی",
            "یادگیری روش استفاده از ابزارها در پروژه‌های واقعی",
          ],
          ["الگوریتم و امنیت", "حوزهٔ علاقه و مطالعه؛ از ریاضیات تا رمزنگاری"],
        ].map(([t, d], i) => (
          <article className="skill-card" key={t}>
            <div>
              <span>✳</span>
              <small>{String(i + 1).padStart(2, "0")}</small>
            </div>
            <h3>{t}</h3>
            <p>{d}</p>
            <span className="learning-tag">
              {t === "الگوریتم و امنیت"
                ? "علاقه‌مند و در حال مطالعه"
                : "در حال یادگیری و تجربه"}
            </span>
          </article>
        ))}
      </div>
    </PersonalPage>
  );
}
