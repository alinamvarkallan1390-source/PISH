import Link from "next/link";
import {
  ArrowUpLeft,
  ArrowDown,
  Code2,
  Terminal,
  Braces,
  GitFork,
  Sparkles,
  MoveUpLeft,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OrbScene from "@/components/OrbScene";
export default function Home() {
  return (
    <div className="personal-site">
      <Header />
      <main>
        <section className="personal-hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" /> دنیای شخصی من؛ جایی برای ساختن
            </div>
            <p className="hero-hello">
              سلام، من علی‌ام <span>✳</span>
            </p>
            <h1>
              از کنجکاوی،
              <br />
              تا <em>خلق کردن.</em>
            </h1>
            <p className="hero-description">
              علی نامور کلان هستم؛ دانش‌آموز، علاقه‌مند به برنامه‌نویسی و کاوشگر
              دنیای فناوری. اینجا ایده‌هام رو می‌سازم و مسیر یادگیری‌م رو به
              اشتراک می‌ذارم.
            </p>
            <div className="hero-actions">
              <Link href="#projects" className="lime-button">
                کشف نمونه‌کارها <ArrowUpLeft size={20} />
              </Link>
              <Link href="/programming" className="quiet-button">
                تمرین‌های من <Code2 size={19} />
              </Link>
            </div>
            <div className="hero-footnote">
              <span>DEVELOPER IN THE MAKING</span>
              <a href="#about" aria-label="برو به درباره من">
                <ArrowDown size={19} />
              </a>
            </div>
          </div>
          <OrbScene />
        </section>
        <div className="tech-ribbon" dir="ltr">
          <span>PYTHON</span>
          <b>✳</b>
          <span>JAVASCRIPT</span>
          <b>✳</b>
          <span>CREATIVE DEVELOPMENT</span>
          <b>✳</b>
          <span>HTML & CSS</span>
          <b>✳</b>
          <span>ALWAYS LEARNING</span>
        </div>
        <section id="about" className="personal-section about-grid">
          <div>
            <div className="section-kicker">01 / ABOUT ME</div>
            <h2>
              فقط کد نمی‌نویسم؛
              <br />
              <span>راه‌حل پیدا می‌کنم.</span>
            </h2>
            <div className="about-stamp">
              <Braces size={40} />
              <span>
                یادگیری
                <br />
                بدون نقطه پایان
              </span>
            </div>
          </div>
          <div className="about-copy">
            <p>
              من <strong>علی نامور کلان</strong> هستم؛ دانش‌آموز پایه نهم و
              علاقه‌مند به دنیای فناوری، برنامه‌نویسی و هوش مصنوعی. از کشف
              راه‌حل‌های خلاقانه و ساخت ابزارهایی که مشکلات واقعی رو حل می‌کنن
              لذت می‌برم.
            </p>
            <p>
              برای من یادگیری فقط حفظ کردن اطلاعات نیست؛ مهم اینه که
              دانسته‌هامون رو به چیزی واقعی تبدیل کنیم. این سایت دفتر زندهٔ مسیر
              منه؛ از اولین تمرین‌ها تا پروژه‌های جدی‌تر.
            </p>
            <div className="interest-tags">
              <span>توسعه وب</span>
              <span>الگوریتم و رمزنگاری</span>
              <span>هوش مصنوعی</span>
              <span>کارآفرینی دیجیتال</span>
            </div>
          </div>
        </section>
        <section id="projects" className="personal-section">
          <div className="section-heading">
            <div>
              <div className="section-kicker">02 / SELECTED WORK</div>
              <h2>
                ایده‌ها، در عمل<span className="lime">.</span>
              </h2>
            </div>
            <span className="muted">ساخته‌های من، قدم‌به‌قدم</span>
          </div>
          <div className="project-grid">
            <Link href="/about" className="project-card">
              <div className="project-art portfolio-art">
                <div className="mini-window">
                  <div className="window-dots">● ● ●</div>
                  <div className="mini-content">
                    <span>
                      ALI.
                      <br />
                      <em>CREATE.</em>
                    </span>
                    <div className="mini-orb" />
                  </div>
                  <div className="mini-bars">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
                <span className="project-number">01</span>
              </div>
              <div className="project-info">
                <div>
                  <small>PERSONAL WEBSITE · طراحی و توسعه وب</small>
                  <h3>جهان شخصی من</h3>
                  <p>معرفی، مهارت‌ها و تجربه‌های من در یک فضای تعاملی.</p>
                </div>
                <span className="circle-arrow">
                  <MoveUpLeft />
                </span>
              </div>
              <div className="project-tags">
                <span>Next.js</span>
                <span>TypeScript</span>
                <span>CSS 3D</span>
              </div>
            </Link>
            <Link href="/programming" className="project-card">
              <div className="project-art code-art">
                <div className="code-window" dir="ltr">
                  <div className="window-dots">
                    ● ● ● <span>learning.py</span>
                  </div>
                  <pre>
                    <span className="purple">def</span>{" "}
                    <span className="lime">build_future</span>():{"\n"}{" "}
                    curiosity = <span className="orange">True</span>
                    {"\n"} <span className="purple">while</span> curiosity:
                    {"\n"} learn(){"\n"} create(){"\n"}{" "}
                    <span className="lime">grow()</span>
                  </pre>
                  <div className="terminal-line">❯ یک قدم جلوتر از دیروز_</div>
                </div>
                <span className="project-number">02</span>
              </div>
              <div className="project-info">
                <div>
                  <small>CODING ARCHIVE · تمرین و یادگیری</small>
                  <h3>آزمایشگاه کدنویسی</h3>
                  <p>آرشیو تکالیف درسی، صورت مسئله‌ها و کدهای من.</p>
                </div>
                <span className="circle-arrow">
                  <MoveUpLeft />
                </span>
              </div>
              <div className="project-tags">
                <span>Programming</span>
                <span>Problem Solving</span>
                <span>Supabase</span>
              </div>
            </Link>
          </div>
        </section>
        <section id="skills" className="personal-section">
          <div className="section-heading">
            <div>
              <div className="section-kicker">03 / MY TOOLBOX</div>
              <h2>جعبه‌ابزار من</h2>
            </div>
            <p className="muted">در مسیر یادگیری؛ نه ادعای تسلط.</p>
          </div>
          <div className="skills-grid">
            {[
              ["01", "Python", "برنامه‌نویسی و حل مسئله", Terminal],
              ["02", "HTML / CSS", "ساخت رابط‌های وب", Code2],
              ["03", "JavaScript", "تعامل و منطق وب", Braces],
              ["04", "Git / GitHub", "مدیریت نسخه و پروژه", GitFork],
            ].map(([n, title, desc, Icon]) => {
              const I = Icon as typeof Terminal;
              return (
                <article className="skill-card" key={String(n)}>
                  <div>
                    <I size={28} />
                    <small>{String(n)}</small>
                  </div>
                  <h3 dir="ltr">{String(title)}</h3>
                  <p>{String(desc)}</p>
                  <span className="learning-tag">در حال یادگیری و تجربه</span>
                </article>
              );
            })}
          </div>
        </section>
        <section className="personal-section goals-section">
          <div className="section-kicker">04 / WHAT'S NEXT</div>
          <Sparkles className="goals-spark" size={48} />
          <h2>
            پروژه‌های بزرگ،
            <br />
            از قدم‌های کوچک شروع می‌شن.
          </h2>
          <p>
            هدفم گسترش دانش فنی، ساخت پروژه‌های جدی‌تر و تبدیل ایده‌ها به
            محصولات دیجیتالیه که ارزش واقعی ایجاد می‌کنن.
          </p>
          <Link href="/programming" className="lime-button">
            مسیر یادگیری من <ArrowUpLeft size={20} />
          </Link>
        </section>
        <section id="contact" className="personal-section contact-section">
          <div>
            <div className="section-kicker">LET'S CONNECT</div>
            <h2>
              ایده‌ها ارزش
              <br />
              <span className="lime">حرف زدن دارن.</span>
            </h2>
          </div>
          <a
            href="https://github.com/alinamvarkallan1390-source"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            <GitFork size={28} />
            <span>
              من رو در گیت‌هاب پیدا کن
              <small dir="ltr">@alinamvarkallan1390-source</small>
            </span>
            <ArrowUpLeft />
          </a>
        </section>
      </main>
      <Footer />
    </div>
  );
}
