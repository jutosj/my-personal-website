import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { JsonLd, PERSON_ID, abs, breadcrumbJsonLd, personJsonLd, websiteJsonLd } from "../../seo";
import { SITE } from "../../site-config";
import { SubFooter, SubHeader } from "../../sub-header";
import { POSTS, getPost, type Block } from "../posts";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: post.seoTitle,
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: SITE.fullName, url: abs("/about") }],
    alternates: { canonical: url },
    robots: post.status === "draft" ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      locale: "th_TH",
      siteName: `${SITE.name} | ${SITE.fullName}`,
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      authors: [abs("/about")],
      section: post.category,
      tags: post.keywords,
    },
  };
}

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("th-TH", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Bangkok" });

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case "p":
      return <p>{b.text}</p>;
    case "ul":
      return (
        <ul>
          {b.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      );
    case "note":
      return <p className="article-note">{b.text}</p>;
    case "table":
      return (
        <div className="article-table">
          <table>
            {b.caption && <caption>{b.caption}</caption>}
            <thead>
              <tr>
                {b.head.map((h) => (
                  <th key={h} scope="col">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r.join("|")}>
                  {r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default function PostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <>
      <SubHeader />
      <Suspense fallback={<main className="mx-auto w-full max-w-3xl flex-1 px-5 py-12" />}>
        <PostContent params={params} />
      </Suspense>
      <SubFooter />
    </>
  );
}

async function PostContent({ params }: { params: PageProps<"/blog/[slug]">["params"] }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const url = abs(`/blog/${post.slug}`);

  return (
    <>
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-12 md:py-16">
        {post.status === "draft" && (
          <p role="note" className="mb-8 rounded-2xl border border-fresh/50 bg-surface px-5 py-3 text-small text-fresh">
            ร่าง รอแพทย์ตรวจทาน — หน้านี้ยังไม่เปิดให้ Google เก็บข้อมูล
          </p>
        )}
        <nav aria-label="breadcrumb" className="text-label text-fg-muted">
          <Link href="/" className="hover:text-fresh">หน้าแรก</Link> / <Link href="/blog" className="hover:text-fresh">บทความ</Link> /{" "}
          <span>{post.category}</span>
        </nav>

        <article className="mt-6">
          <header>
            <span className="tag">{post.category}</span>
            <h1 className="mt-4 font-display text-display font-semibold text-fg">{post.title}</h1>
            <div className="mt-6 flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/portrait.webp" alt={SITE.fullName} width={48} height={48} className="h-12 w-12 rounded-full bg-surface object-cover object-top" />
              <div className="text-small">
                <p className="text-fg">
                  เขียนโดย{" "}
                  <Link href="/about" rel="author" className="font-semibold underline decoration-fresh underline-offset-4 hover:text-fresh">
                    {SITE.fullName} ({SITE.name})
                  </Link>
                </p>
                <p className="text-fg-muted">
                  {SITE.credentials} · เผยแพร่ <time dateTime={post.datePublished}>{fmt(post.datePublished)}</time> · อัปเดต{" "}
                  <time dateTime={post.dateModified}>{fmt(post.dateModified)}</time> · อ่าน {post.readingMinutes} นาที
                </p>
              </div>
            </div>
          </header>

          {/* คำตอบสั้นไว้บนสุด: ให้ผู้อ่าน, Google และ AI หยิบไปตอบได้ทันที */}
          <section aria-labelledby="answer" className="mt-10 rounded-3xl border border-line bg-surface p-6 md:p-8">
            <h2 id="answer" className="eyebrow">คำตอบสั้น</h2>
            <p className="mt-3 text-body text-fg">{post.answer}</p>
            <ul className="mt-5 space-y-2 text-small text-fg-muted">
              {post.keyPoints.map((k) => (
                <li key={k} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-fresh" />
                  {k}
                </li>
              ))}
            </ul>
          </section>

          <nav aria-label="สารบัญ" className="mt-10">
            <p className="text-label font-semibold uppercase tracking-[0.2em] text-fg-muted">ในบทความนี้</p>
            <ol className="mt-3 space-y-1 text-small">
              {post.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-fg hover:text-fresh">{s.heading}</a>
                </li>
              ))}
              <li><a href="#faq" className="text-fg hover:text-fresh">คำถามที่พบบ่อย</a></li>
              <li><a href="#references" className="text-fg hover:text-fresh">เอกสารอ้างอิง</a></li>
            </ol>
          </nav>

          <div className="article-body">
            {post.sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`}>{s.heading}</h2>
                {s.blocks.map((b, i) => (
                  <BlockView key={i} b={b} />
                ))}
              </section>
            ))}

            <section id="faq" aria-labelledby="faq-h">
              <h2 id="faq-h">คำถามที่พบบ่อย</h2>
              {post.faq.map((f) => (
                <div key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </section>

            <section id="references" aria-labelledby="ref-h">
              <h2 id="ref-h">เอกสารอ้างอิง</h2>
              <ol className="article-refs">
                {post.references.map((r) => (
                  <li key={r.url}>
                    <a href={r.url} target="_blank" rel="noopener noreferrer">{r.label}</a>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <aside className="mt-12 rounded-3xl border border-line bg-surface-2 p-6 text-small text-fg-muted">
            <p className="font-semibold text-fg">เกี่ยวกับผู้เขียน</p>
            <p className="mt-2">
              <Link href="/about" className="text-fg underline decoration-fresh underline-offset-4 hover:text-fresh">{SITE.fullName}</Link> ({SITE.name}){" "}
              {SITE.credentials} แพทย์ด้าน Longevity ฮอร์โมน และเวชศาสตร์ฟื้นฟู
              {SITE.licenseNo ? ` · ใบอนุญาตประกอบวิชาชีพเวชกรรมเลขที่ ${SITE.licenseNo}` : ""}
            </p>
            <p className="mt-3">
              วิธีเขียน: ร่างจากงานวิจัยและแนวทางเวชปฏิบัติที่ตรวจกับต้นฉบับแล้ว ใช้ AI ช่วยค้นและเรียบเรียง แพทย์ตรวจทุกข้อความก่อนเผยแพร่
              บทความนี้เป็นความรู้ทั่วไป ไม่ใช้แทนการตรวจและคำแนะนำจากแพทย์ที่ดูแลคุณ
            </p>
          </aside>
        </article>
      </main>
      <JsonLd
        graph={[
          websiteJsonLd(),
          personJsonLd(),
          {
            "@type": ["BlogPosting", "MedicalWebPage"],
            "@id": `${url}#article`,
            url,
            mainEntityOfPage: url,
            headline: post.title,
            description: post.description,
            inLanguage: "th-TH",
            image: abs("/portrait.webp"),
            datePublished: post.datePublished,
            dateModified: post.dateModified,
            ...(post.reviewedAt ? { lastReviewed: post.reviewedAt, reviewedBy: { "@id": PERSON_ID } } : {}),
            author: { "@id": PERSON_ID },
            publisher: { "@id": PERSON_ID },
            isPartOf: { "@id": abs("/blog#blog") },
            articleSection: post.category,
            keywords: post.keywords.join(", "),
            citation: post.references.map((r) => r.url),
          },
          {
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            mainEntity: post.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
          breadcrumbJsonLd([
            { name: "หน้าแรก", path: "/" },
            { name: "บทความ", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />
    </>
  );
}
