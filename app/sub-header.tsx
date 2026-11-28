import Link from "next/link";
import { LogoMark } from "./icons";
import { SITE } from "./site-config";

/** หัวเว็บสำหรับหน้าย่อย (blog, ประวัติ) — ลิงก์ภายในช่วยให้ Google เดินทั่วเว็บได้ */
export function SubHeader() {
  return (
    <header className="border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded text-fg">
          <LogoMark className="h-8 w-8" />
          <span className="leading-none">
            <span className="block font-display text-small italic">Dr.</span>
            <span className="block text-small font-bold uppercase tracking-tight">Jutos</span>
          </span>
        </Link>
        <nav aria-label="เมนูหลัก" className="flex items-center gap-1 text-small sm:gap-4">
          <Link href="/blog" className="focus-ring rounded px-2 py-1 text-fg hover:text-fresh">บทความ</Link>
          <Link href="/about" className="focus-ring rounded px-2 py-1 text-fg hover:text-fresh">เกี่ยวกับหมอกิต</Link>
          <a href={SITE.ctaUrl} target="_blank" rel="noopener noreferrer" className="btn btn-fresh btn-sm focus-ring hidden sm:inline-flex">
            {SITE.cta}
          </a>
        </nav>
      </div>
    </header>
  );
}

export function SubFooter() {
  return (
    <footer className="mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-8 text-small text-fg-muted">
        © 2026 {SITE.fullName} ({SITE.name}) · เนื้อหาเป็นความรู้ทั่วไป ไม่ใช้แทนการตรวจและคำแนะนำจากแพทย์ที่ดูแลคุณ
      </div>
    </footer>
  );
}
