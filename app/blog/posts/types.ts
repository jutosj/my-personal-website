// รูปแบบข้อมูลบทความ (ใช้ร่วมกันทุกบทความ)
// status "draft" = แสดงได้ แต่มีป้าย "ร่าง" ติด noindex และไม่อยู่ใน sitemap/หน้ารวม
// ทุกตัวเลขทางการแพทย์ต้องมาจากโน้ตใน vault ที่ตรวจกับ paper แล้ว (Research/Longevity, Research/Hormone)

export type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  | { type: "note"; text: string };

export type Section = { id: string; heading: string; blocks: Block[] };

export type Reference = { label: string; url: string };

export type Post = {
  slug: string;
  status: "draft" | "published";
  title: string; // H1
  seoTitle: string; // <title> ไม่เกิน ~60 ตัวอักษร
  description: string; // meta description ~120–160 ตัวอักษร
  category: string;
  keywords: string[];
  datePublished: string; // ISO 8601 พร้อม timezone
  dateModified: string;
  reviewedAt?: string; // วันที่แพทย์ตรวจทาน (ใส่เมื่อหมอกิตตรวจแล้ว)
  readingMinutes: number;
  answer: string; // คำตอบสั้นย่อหน้าแรก (ให้ Google/AI ดึงไปตอบได้ทันที)
  keyPoints: string[];
  sections: Section[];
  faq: { q: string; a: string }[];
  references: Reference[];
  vaultNote: string; // ที่มาใน vault สำหรับตรวจย้อน (ไม่แสดงบนเว็บ)
};

export const pubmed = (pmid: string) => `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`;
