import PersonalPage from "@/components/PersonalPage";
export const metadata = { title: "ارتباط با من | علی نامور کلان" };
export default function Contact() {
  return (
    <PersonalPage
      label="LET'S CONNECT / شروع یک گفتگو"
      title="ایده‌ای برای گفتن داری؟"
    >
      <p className="page-intro">
        برای دیدن کدها، دنبال کردن پروژه‌ها یا گفتگو دربارهٔ یک ایده، از صفحهٔ
        گیت‌هاب من شروع کن.
      </p>
      <a
        className="contact-big"
        href="https://github.com/alinamvarkallan1390-source"
        target="_blank"
        rel="noopener noreferrer"
      >
        <small>GITHUB</small>
        <strong dir="ltr">@alinamvarkallan1390-source</strong>
        <span>مشاهدهٔ پروفایل و پروژه‌ها ↖</span>
      </a>
      <p className="muted">
        فعلاً راه ارتباط عمومی من همین پروفایله؛ فرم نمایشی یا شمارهٔ غیرواقعی
        اینجا نمی‌ذارم.
      </p>
    </PersonalPage>
  );
}
