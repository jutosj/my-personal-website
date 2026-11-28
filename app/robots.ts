import type { MetadataRoute } from "next";
import { abs } from "./seo";

// เปิดให้ทั้ง search engine และ AI (ChatGPT, Perplexity, Gemini, Claude) เข้าอ่านได้ทั้งเว็บ
// เพราะเป้าหมายคือให้คนค้นเจอชื่อหมอกิตทั้งใน Google และในคำตอบของ AI
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: abs("/sitemap.xml"),
    host: abs("/"),
  };
}
