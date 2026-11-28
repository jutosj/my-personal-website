// บทความทั้งหมด: 1 ไฟล์ต่อ 1 บทความ แล้วเพิ่มชื่อเข้า POSTS ข้างล่าง (เรียงใหม่สุดก่อน)
import { proteinAfter50 } from "./protein-after-50";
import { sarcopenia } from "./sarcopenia";
import { vo2max } from "./vo2max";
import { preventiveScreeningByAge } from "./preventive-screening-by-age";
import { hba1cPrediabetes } from "./hba1c-prediabetes";
import { cacScore } from "./cac-score";
import { lpa } from "./lpa";
import { apob } from "./apob";
import type { Post } from "./types";

export type { Block, Post, Reference, Section } from "./types";

export const POSTS: Post[] = [
  proteinAfter50,
  sarcopenia,
  vo2max,
  preventiveScreeningByAge,
  hba1cPrediabetes,
  cacScore,
  lpa,
  apob,
];

export const publishedPosts = () =>
  POSTS.filter((p) => p.status === "published").sort((a, b) => b.datePublished.localeCompare(a.datePublished));
export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
