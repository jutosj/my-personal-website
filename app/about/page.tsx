import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EDUCATION, EXTRA } from "../profile";
import { JsonLd, PERSON_ID, abs, breadcrumbJsonLd, personJsonLd, websiteJsonLd } from "../seo";
import { CLINIC, CONTACT, SITE } from "../site-config";
import { SubFooter, SubHeader } from "../sub-header";

export const metadata: Metadata = {
  title: `หมอกิต นพ.จุทศ จักกายชวดล (Dr. Jutos Jakkaichawadol) | ประวัติ`,
  description: `ประวัติ ${SITE.fullName} (${SITE.name}) ${SITE.credentials} ${SITE.jobTitle} ที่ ${CLINIC.name} การศึกษา วุฒิบัตร และช่องทางติดตาม`,
  alternates: { canonical: "/about" },
  openGraph: { type: "profile", url: "/about", title: `${SITE.fullName} (${SITE.name})`, locale: "th_TH" },
};

export default function AboutPage() {
  return (
    <>
      <SubHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-14 md:py-20">
        <div className="grid items-start gap-10 md:grid-cols-[18rem_1fr]">
          <Image
            src="/portrait.webp"
            alt={`${SITE.fullName} (${SITE.name})`}
            width={1024}
            height={1400}
            sizes="(min-width: 768px) 18rem, 14rem"
            priority
            className="w-56 rounded-3xl bg-surface md:w-full"
          />
          <div>
            <p className="eyebrow">About</p>
            <h1 className="mt-3 font-display text-display font-semibold text-fg">
              {SITE.fullName} <span className="whitespace-nowrap">({SITE.name})</span>
            </h1>
            <p className="mt-2 text-subheading text-fresh">
              Dr. {SITE.englishName}, {SITE.credentials}
            </p>
            <p className="mt-6 text-body text-fg-muted">
              ผม {SITE.fullName} หรือ “{SITE.name}” {SITE.jobTitle} ({SITE.jobTitleEn})
              ประจำ {CLINIC.name} จบแพทยศาสตรบัณฑิตจากจุฬาลงกรณ์มหาวิทยาลัย ได้วุฒิบัตร ABAARM จาก American Board of Anti-Aging and Regenerative
              Medicine และ MBA จาก University of Michigan สนใจเรื่องการตรวจคัดกรองและการป้องกันโรคตามหลักฐานทางวิชาการ
              เว็บนี้ใช้เล่าความรู้ที่อิงงานวิจัยและแนวทางเวชปฏิบัติ พร้อมบอกให้ชัดว่าหลักฐานแข็งแค่ไหน
            </p>
            <ul className="mt-4 space-y-1 text-small text-fg-muted">
              <li>ใบอนุญาตประกอบวิชาชีพเวชกรรมเลขที่ {SITE.licenseNo}</li>
              <li>แพทย์เฉพาะทาง {SITE.specialty}</li>
              <li>
                ตรวจสอบข้อมูลแพทย์ได้ที่{" "}
                <a href="https://checkmd.tmc.or.th/" target="_blank" rel="noopener noreferrer" className="underline decoration-fresh underline-offset-4 hover:text-fresh">
                  checkmd.tmc.or.th
                </a>{" "}
                (ระบบตรวจสอบรายชื่อแพทย์ของแพทยสภา)
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/blog" className="btn btn-fresh focus-ring">อ่านบทความ</Link>
              <a href={CONTACT.tiktokUrl} target="_blank" rel="noopener noreferrer me" className="btn btn-outline focus-ring">
                TikTok {CONTACT.tiktokHandle}
              </a>
            </div>
          </div>
        </div>

        <section aria-labelledby="edu" className="mt-16">
          <h2 id="edu" className="section-title">การศึกษาและวุฒิบัตร</h2>
          <ul className="mt-6 divide-y divide-line rounded-3xl border border-line bg-surface">
            {EDUCATION.map(({ year, title, place }) => (
              <li key={title} className="grid gap-1 px-6 py-4 md:grid-cols-[5rem_1fr]">
                <span className="text-small font-semibold text-fresh">{year}</span>
                <span>
                  <span className="block text-fg">{title}</span>
                  <span className="block text-small text-fg-muted">{place}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="extra" className="mt-12">
          <h2 id="extra" className="section-title">การอบรมและสมาชิกภาพ</h2>
          <ul className="mt-6 list-disc space-y-2 pl-6 text-body text-fg-muted">
            {EXTRA.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
      </main>
      <SubFooter />
      <JsonLd
        graph={[
          websiteJsonLd(),
          {
            "@type": "ProfilePage",
            "@id": abs("/about"),
            url: abs("/about"),
            inLanguage: "th-TH",
            mainEntity: { "@id": PERSON_ID },
          },
          personJsonLd(),
          breadcrumbJsonLd([
            { name: "หน้าแรก", path: "/" },
            { name: "เกี่ยวกับหมอกิต", path: "/about" },
          ]),
        ]}
      />
    </>
  );
}
