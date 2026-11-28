import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, PERSON_ID, abs, breadcrumbJsonLd, personJsonLd } from "../seo";
import { SITE } from "../site-config";
import { SubFooter, SubHeader } from "../sub-header";
import { POSTS, publishedPosts } from "./posts";

export const metadata: Metadata = {
  title: `บทความ Longevity ฮอร์โมน และการตรวจเชิงป้องกัน | ${SITE.name}`,
  description: `บทความสุขภาพโดย ${SITE.fullName} (${SITE.name}) เรื่อง Longevity ฮอร์โมน และการตรวจเชิงป้องกัน ทุกบทความอ้างอิงงานวิจัยและแนวทางเวชปฏิบัติ`,
  alternates: { canonical: "/blog" },
};

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("th-TH", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Bangkok" });

export default function BlogIndex() {
  const live = publishedPosts();
  // ร่างแสดงในหน้ารวมเฉพาะตอนพัฒนา เพื่อให้หมอกิตเปิดตรวจได้
  const list = process.env.NODE_ENV === "production" ? live : POSTS;
  return (
    <>
      <SubHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-14 md:py-20">
        <p className="eyebrow">Journal</p>
        <h1 className="section-title mt-3">บทความโดยหมอกิต</h1>
        <p className="mt-4 max-w-2xl text-body text-fg-muted">
          ความรู้เรื่อง Longevity ฮอร์โมน และการตรวจเชิงป้องกัน เขียนโดย {SITE.fullName} ทุกตัวเลขมีที่มาจากงานวิจัยหรือแนวทางเวชปฏิบัติ
          และบอกให้ชัดว่าหลักฐานแข็งแค่ไหน
        </p>
        {list.length === 0 ? (
          <p className="card mt-10 text-fg-muted">บทความชุดแรกกำลังอยู่ระหว่างแพทย์ตรวจทาน เร็ว ๆ นี้ครับ</p>
        ) : (
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {list.map((p) => (
              <li key={p.slug} className="card">
                <div className="flex flex-wrap items-center gap-3 text-label">
                  <span className="tag">{p.category}</span>
                  {p.status === "draft" && <span className="font-bold uppercase tracking-[0.18em] text-fresh">ร่าง</span>}
                </div>
                <h2 className="mt-4 font-display text-subheading font-semibold text-fg">
                  <Link href={`/blog/${p.slug}`} className="focus-ring rounded hover:text-fresh">{p.title}</Link>
                </h2>
                <p className="mt-2 text-small text-fg-muted">{p.description}</p>
                <p className="mt-4 text-label text-fg-muted">
                  อัปเดต {fmt(p.dateModified)} · อ่าน {p.readingMinutes} นาที
                </p>
              </li>
            ))}
          </ul>
        )}
      </main>
      <SubFooter />
      <JsonLd
        graph={[
          personJsonLd(),
          {
            "@type": "Blog",
            "@id": abs("/blog#blog"),
            url: abs("/blog"),
            name: `บทความโดย${SITE.name}`,
            inLanguage: "th-TH",
            author: { "@id": PERSON_ID },
            blogPost: live.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: abs(`/blog/${p.slug}`), datePublished: p.datePublished })),
          },
          breadcrumbJsonLd([
            { name: "หน้าแรก", path: "/" },
            { name: "บทความ", path: "/blog" },
          ]),
        ]}
      />
    </>
  );
}
