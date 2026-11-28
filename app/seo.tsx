import { CLINIC, CONTACT, SITE } from "./site-config";

export const SITE_URL = SITE.url;
export const PERSON_ID = `${SITE_URL}/about#person`;
export const abs = (path: string) => new URL(path, SITE_URL).toString();

/** ข้อมูลตัวตนของหมอกิต ใช้ซ้ำในทุก schema เพื่อให้ Google/AI ผูกทุกหน้าเข้ากับคนคนเดียว */
export function personJsonLd() {
  return {
    "@type": ["Person", "Physician"],
    "@id": PERSON_ID,
    name: SITE.fullName,
    alternateName: SITE.alternateNames,
    honorificPrefix: "นพ.",
    honorificSuffix: SITE.credentials,
    jobTitle: `${SITE.jobTitle} (${SITE.jobTitleEn})`,
    medicalSpecialty: "PreventiveMedicine",
    description: SITE.description,
    url: abs("/about"),
    image: abs("/portrait.webp"),
    knowsAbout: [
      "Longevity medicine",
      "Anti-aging medicine",
      "Regenerative medicine",
      "Hormone therapy",
      "Preventive medicine",
      "Lifestyle medicine",
      "ApoB",
      "Lipoprotein(a)",
    ],
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "จุฬาลงกรณ์มหาวิทยาลัย (Chulalongkorn University)" },
      { "@type": "CollegeOrUniversity", name: "University of Michigan, Stephen M. Ross School of Business" },
    ],
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "Doctor of Medicine (M.D.)" },
      { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "Master of Business Administration (MBA)" },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certification",
        name: `แพทย์เฉพาะทาง ${SITE.specialty}`,
        recognizedBy: { "@type": "Organization", name: "แพทยสภา (The Medical Council of Thailand)" },
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certification",
        name: "Board Certified, American Board of Anti-Aging and Regenerative Medicine (ABAARM)",
      },
    ],
    ...(SITE.licenseNo ? { identifier: { "@type": "PropertyValue", name: "เลขใบอนุญาตประกอบวิชาชีพเวชกรรม", value: SITE.licenseNo } } : {}),
    worksFor: { "@type": "MedicalClinic", name: CLINIC.name, url: CLINIC.url },
    sameAs: [CONTACT.tiktokUrl],
  };
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: `${SITE.name} | ${SITE.fullName}`,
    inLanguage: "th-TH",
    publisher: { "@id": PERSON_ID },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

/** ฝัง JSON-LD ลงหน้า (escape "<" กัน XSS ตามคำแนะนำของ Next.js) */
export function JsonLd({ graph }: { graph: object[] }) {
  const data = { "@context": "https://schema.org", "@graph": graph };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
    />
  );
}
