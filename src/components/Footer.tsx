import Link from "next/link";
export default function Footer() {
  return (
    <footer className="personal-footer">
      <Link href="/" className="personal-logo">
        AN<span className="lime">.</span>
      </Link>
      <p>علی نامور کلان — با کنجکاوی، کد و کمی خلاقیت.</p>
      <Link href="/programming/admin">مدیریت تمرین‌ها ↖</Link>
      <span>© {new Date().getFullYear()} ALI NAMVAR KALAN</span>
    </footer>
  );
}
