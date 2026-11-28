// บทความทั้งหมดของ blog อยู่ที่ไฟล์นี้
// status "draft" = แสดงได้ แต่มีป้าย "ร่าง" ติด noindex และไม่อยู่ใน sitemap/หน้ารวม จนกว่าหมอกิตตรวจแล้วเปลี่ยนเป็น "published"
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

const pubmed = (pmid: string) => `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`;

export const POSTS: Post[] = [
  {
    slug: "apob",
    status: "published",
    title: "ApoB คืออะไร ต่างจาก LDL อย่างไร และใครควรตรวจ",
    seoTitle: "ApoB คืออะไร ค่าปกติ ต่างจาก LDL อย่างไร | หมอกิต",
    description:
      "ApoB คือโปรตีนบนอนุภาคไขมันที่ก่อหลอดเลือดแข็งทุกตัว จึงสะท้อนจำนวนอนุภาคได้ตรงกว่า LDL ในบางกลุ่ม สรุปค่าอ้างอิง ใครควรตรวจ และ guideline ล่าสุด โดย นพ.จุทศ (หมอกิต)",
    category: "ตรวจเชิงป้องกัน",
    keywords: ["ApoB", "apolipoprotein B", "ApoB คืออะไร", "ApoB ค่าปกติ", "LDL", "non-HDL", "ไขมันในเลือด", "หลอดเลือดแข็ง"],
    datePublished: "2026-11-28T09:00:00+07:00",
    dateModified: "2026-11-28T09:00:00+07:00",
    reviewedAt: "2026-11-28",
    readingMinutes: 7,
    answer:
      "ApoB (apolipoprotein B) คือโปรตีนที่อยู่บนอนุภาคไขมันทุกชนิดที่ก่อหลอดเลือดแข็ง อนุภาคละ 1 โมเลกุล ค่า ApoB จึงบอก “จำนวนอนุภาค” ขณะที่ LDL-C บอก “ปริมาณโคเลสเตอรอล” ในอนุภาคเหล่านั้น ส่วนใหญ่สองค่านี้ไปทางเดียวกัน แต่ในคนที่ไตรกลีเซอไรด์สูง เบาหวาน อ้วนลงพุง หรือกินยาลดไขมันอยู่ สองค่านี้อาจไม่ตรงกัน และงานวิจัยพบว่าเมื่อขัดกัน ความเสี่ยงหลอดเลือดจะไปตาม ApoB",
    keyPoints: [
      "ทุก guideline ยังใช้ LDL-C เป็นเป้าหลัก ApoB เป็นตัวช่วยในบางกลุ่ม",
      "ApoB ≥130 mg/dL ถือเป็นปัจจัยเพิ่มความเสี่ยงตาม guideline อเมริกา 2018",
      "ไม่มี “ค่าปกติ” ค่าเดียว เป้าหมายขึ้นกับระดับความเสี่ยงของแต่ละคน",
      "แนวทางไทย (RCPT 2024) ยังไม่พูดถึง ApoB แต่ใช้ non-HDL-C ในกลุ่มเดียวกัน",
      "ตรวจได้โดยไม่ต้องอดอาหาร",
    ],
    sections: [
      {
        id: "what",
        heading: "ApoB คืออะไร",
        blocks: [
          {
            type: "p",
            text: "ไขมันในเลือดเดินทางอยู่ในอนุภาคที่เรียกว่า lipoprotein ตัวที่ก่อการสะสมในผนังหลอดเลือด ได้แก่ LDL, VLDL, IDL, remnant และ Lp(a) ทุกตัวมีโปรตีน ApoB ติดอยู่ตัวละ 1 โมเลกุลเท่านั้น การวัด ApoB จึงเท่ากับการนับว่ามีอนุภาคที่ก่อโรคอยู่ในเลือดกี่อนุภาค",
          },
          {
            type: "p",
            text: "เหตุที่จำนวนอนุภาคสำคัญ คือโคเลสเตอรอลจะเข้าไปสะสมในผนังหลอดเลือดได้ก็ต่อเมื่อมีอนุภาคเหล่านี้พาเข้าไป ยิ่งมีอนุภาคมากและอยู่ในเลือดนาน โอกาสสะสมก็ยิ่งมาก",
          },
        ],
      },
      {
        id: "vs-ldl",
        heading: "ApoB ต่างจาก LDL-C อย่างไร",
        blocks: [
          {
            type: "p",
            text: "LDL-C วัดปริมาณโคเลสเตอรอลที่อยู่ในอนุภาค LDL ไม่ได้นับจำนวนอนุภาค ในคนที่ไตรกลีเซอไรด์สูง อ้วน หรือมีภาวะดื้ออินซูลิน อนุภาค LDL มักเล็กและมีโคเลสเตอรอลน้อย ค่า LDL-C จึงดูต่ำกว่าจำนวนอนุภาคจริง ยาสแตตินก็ลด LDL-C ได้มากกว่าลด ApoB ในเชิงสัดส่วน ทำให้สองค่านี้ห่างกันได้อีก",
          },
          {
            type: "ul",
            items: [
              "งานวิเคราะห์ทางพันธุกรรม (Mendelian randomization) ในคนกว่า 650,000 คนพบว่า การลดไขมันไม่ว่าจะผ่านกลไกลด TG หรือลด LDL ให้ผลลดโรคหลอดเลือดหัวใจเท่ากันเมื่อคิดต่อ ApoB ที่ลดลง (Ference 2019)",
              "ข้อมูล UK Biobank และ trial ยาลดไขมัน พบว่าเมื่อใส่ ApoB, non-HDL-C และ TG เข้าโมเดลพร้อมกัน เหลือเพียง ApoB ที่ยังสัมพันธ์กับกล้ามเนื้อหัวใจตาย (Marston 2022)",
              "National Lipid Association (NLA) ปี 2024 สรุปว่าเมื่อ ApoB กับ LDL-C ขัดกัน ความเสี่ยงจะไปตาม ApoB",
            ],
          },
          {
            type: "note",
            text: "งานเหล่านี้เป็นข้อมูลเชิงสังเกตและพันธุกรรม ยังไม่มีงานทดลองที่ให้การรักษาโดยใช้ ApoB เป็นเป้าแทน LDL-C โดยตรง",
          },
        ],
      },
      {
        id: "values",
        heading: "ค่า ApoB เท่าไรถึงเรียกว่าสูง",
        blocks: [
          {
            type: "p",
            text: "ApoB ไม่มี “ค่าปกติ” ค่าเดียวที่ใช้ได้กับทุกคน ค่าที่ควรเป็นขึ้นกับว่าแต่ละคนมีความเสี่ยงโรคหลอดเลือดระดับไหน ซึ่งแพทย์ต้องประเมินจากอายุ ความดัน เบาหวาน การสูบบุหรี่ ประวัติครอบครัว และผลตรวจอื่น ตัวเลขด้านล่างเป็นค่าอ้างอิงจากแนวทางต่างประเทศ",
          },
          {
            type: "table",
            caption: "ค่าอ้างอิง ApoB จากแนวทางต่างประเทศ (หน่วย mg/dL)",
            head: ["แหล่ง", "ค่า", "ความหมาย"],
            rows: [
              ["ACC/AHA 2018", "≥130", "ปัจจัยเพิ่มความเสี่ยง (risk-enhancing factor) ใช้ประกอบการตัดสินใจเริ่มยา"],
              ["ESC/EAS 2019", "<100 / <80 / <65", "เป้ารองสำหรับคนความเสี่ยงปานกลาง / สูง / สูงมาก"],
              ["NLA 2024", "90 / 70 / 60", "จุดที่ควรพิจารณาเพิ่มการรักษา ในกลุ่มเสี่ยงปานกลาง / สูง / สูงมาก"],
            ],
          },
          {
            type: "table",
            caption: "ApoB ในผู้ใหญ่อเมริกันที่ไม่ได้ใช้ยาลดไขมัน (NHANES 2005–2016, NLA 2024)",
            head: ["Percentile", "10", "50", "90"],
            rows: [["ApoB (mg/dL)", "61", "90", "125"]],
          },
          {
            type: "note",
            text: "ยังไม่มีข้อมูล percentile ของ ApoB ในคนไทย ตัวเลขข้างบนเป็นของประชากรอเมริกัน",
          },
        ],
      },
      {
        id: "who",
        heading: "ใครควรตรวจ ApoB",
        blocks: [
          {
            type: "p",
            text: "แนวทางต่างประเทศแนะนำให้ตรวจแบบเลือกกลุ่ม คือในคนที่ LDL-C อาจสะท้อนความเสี่ยงได้ไม่ครบ ได้แก่",
          },
          {
            type: "ul",
            items: [
              "ไตรกลีเซอไรด์สูง (ราว ≥200 mg/dL)",
              "เบาหวาน อ้วนลงพุง หรือมีภาวะดื้ออินซูลิน",
              "คนที่ LDL-C ต่ำจากการใช้ยา แต่ยังต้องการประเมินความเสี่ยงที่เหลืออยู่",
              "คนที่ LDL-C สูงมาก หรือสงสัยไขมันสูงทางพันธุกรรม ซึ่งแพทย์ใช้ ApoB ร่วมกับ TG ช่วยแยกชนิด",
            ],
          },
          {
            type: "p",
            text: "แนวทางเวชปฏิบัติของไทย (RCPT 2024) ยังใช้ LDL-C เป็นหลักและไม่ได้กล่าวถึง ApoB แต่ให้คำนวณ non-HDL-C (โคเลสเตอรอลรวม ลบ HDL) ในคนที่ไตรกลีเซอไรด์สูง เบาหวาน หรืออ้วน ซึ่งเป็นกลุ่มเดียวกับที่ต่างประเทศแนะนำให้ดู ApoB non-HDL-C คำนวณได้จากผลไขมันปกติ ไม่ต้องตรวจเพิ่ม",
          },
        ],
      },
      {
        id: "test",
        heading: "ตรวจ ApoB อย่างไร",
        blocks: [
          {
            type: "p",
            text: "เป็นการเจาะเลือดทั่วไป NLA 2024 ระบุว่าค่า ApoB หลังอดอาหารกับตอนไม่อดต่างกันน้อยมาก และมีวิธีวัดมาตรฐานสากลรองรับ จึงตรวจพร้อมไขมันชุดปกติได้ ถ้าแพทย์ปรับยา มักตรวจซ้ำหลังเปลี่ยนยาราว 4–12 สัปดาห์",
          },
        ],
      },
      {
        id: "high",
        heading: "ถ้า ApoB สูง ทำอย่างไร",
        blocks: [
          {
            type: "p",
            text: "การลด ApoB ก็คือการลดไขมันกลุ่มที่ก่อโรค แนวทางของไทยและต่างประเทศเรียงลำดับคล้ายกัน คือเริ่มจากปรับพฤติกรรม ได้แก่ อาหาร การออกกำลังกาย น้ำหนัก และการเลิกบุหรี่ แล้วจึงพิจารณายาตามระดับความเสี่ยง โดยยาหลักคือสแตติน ตามด้วย ezetimibe และยากลุ่ม PCSK9 inhibitor ในบางราย",
          },
          {
            type: "p",
            text: "การตัดสินใจเริ่มยาควรดูความเสี่ยงรวมของแต่ละคน ไม่ได้ดูจากค่า ApoB ค่าเดียว ควรปรึกษาแพทย์ที่ดูแลคุณ",
          },
        ],
      },
      {
        id: "debate",
        heading: "ทำไมแพทย์บางคนตั้งเป้า ApoB ต่ำกว่า guideline",
        blocks: [
          {
            type: "p",
            text: "แพทย์สาย longevity บางคน เช่น Peter Attia เสนอให้คงค่า ApoB ไม่เกินราว 60 mg/dL สำหรับทุกคน เพราะเชื่อว่ายิ่งต่ำและยิ่งเริ่มเร็ว ความเสี่ยงสะสมตลอดชีวิตยิ่งน้อย ตัวเลขนี้เท่ากับจุดที่ NLA ใช้กับกลุ่มเสี่ยงสูงมาก และใกล้ percentile ที่ 10 ของผู้ใหญ่อเมริกัน",
          },
          {
            type: "p",
            text: "ประเด็นที่ต้องรู้คือ ยังไม่มีงานทดลองที่พิสูจน์ว่าการกดค่า ApoB ให้ต่ำขนาดนี้ในคนความเสี่ยงต่ำได้ประโยชน์คุ้มกับการใช้ยาระยะยาว แนวทางเวชปฏิบัติจึงยังไม่แนะนำ ความเห็นนี้เป็นการขยายผลจากข้อมูลทางพันธุกรรมและงานในกลุ่มเสี่ยงสูง ควรคุยกับแพทย์เป็นรายคน",
          },
        ],
      },
    ],
    faq: [
      {
        q: "ตรวจ ApoB ต้องอดอาหารไหม",
        a: "ไม่จำเป็น NLA 2024 ระบุว่าค่า ApoB ตอนอดและไม่อดอาหารต่างกันน้อยมาก แต่ถ้าตรวจพร้อมการตรวจอื่นที่ต้องอด ให้ทำตามคำแนะนำของสถานที่ตรวจ",
      },
      {
        q: "ApoB สูงแต่ LDL ปกติ หมายความว่าอะไร",
        a: "อาจหมายถึงมีอนุภาคไขมันเล็กจำนวนมาก ซึ่งพบบ่อยในคนไตรกลีเซอไรด์สูง เบาหวาน หรืออ้วนลงพุง งานวิจัยพบว่าในกรณีนี้ความเสี่ยงไปตาม ApoB ควรให้แพทย์ประเมินความเสี่ยงรวม",
      },
      {
        q: "ควรตรวจ ApoB หรือ LDL",
        a: "ทุกแนวทางยังใช้ LDL-C เป็นหลัก ApoB เป็นตัวช่วยในบางกลุ่ม ถ้าไม่ได้ตรวจ ApoB ค่า non-HDL-C ที่คำนวณจากผลไขมันปกติเป็นทางเลือกที่แนวทางไทยใช้",
      },
      {
        q: "ApoB ต่างจาก Lp(a) อย่างไร",
        a: "Lp(a) เป็นอนุภาคไขมันชนิดหนึ่งที่มี ApoB อยู่ด้วย ระดับ Lp(a) ถูกกำหนดโดยพันธุกรรมเป็นหลัก หลายแนวทางแนะนำให้ตรวจอย่างน้อยครั้งหนึ่งในชีวิต ส่วน ApoB นับอนุภาคที่ก่อโรคทั้งหมดรวมกัน",
      },
    ],
    references: [
      { label: "Soffer DE et al. Role of apolipoprotein B in the clinical management of cardiovascular risk in adults: An Expert Clinical Consensus from the National Lipid Association. J Clin Lipidol 2024. PMID 39256087", url: pubmed("39256087") },
      { label: "Grundy SM et al. 2018 AHA/ACC Guideline on the Management of Blood Cholesterol. Circulation 2019. PMID 30586774", url: pubmed("30586774") },
      { label: "Mach F et al. 2019 ESC/EAS Guidelines for the management of dyslipidaemias. Eur Heart J 2020. PMID 31504418", url: pubmed("31504418") },
      { label: "Blumenthal RS et al. 2026 ACC/AHA Guideline on the Management of Dyslipidemia. Circulation 2026. PMID 41824552", url: pubmed("41824552") },
      { label: "Lolekha P et al. 2024 RCPT clinical practice guidelines on management of dyslipidemia for ASCVD prevention. Asian Biomed 2024. PMID 39697215", url: pubmed("39697215") },
      { label: "Ference BA et al. Association of triglyceride-lowering LPL variants and LDL-C-lowering LDLR variants with risk of coronary heart disease. JAMA 2019. PMID 30694319", url: pubmed("30694319") },
      { label: "Marston NA et al. Association of apolipoprotein B–containing lipoproteins and risk of myocardial infarction. JAMA Cardiol 2022. PMID 34773460", url: pubmed("34773460") },
      { label: "Sniderman AD et al. Apolipoprotein B particles and cardiovascular disease: a narrative review. JAMA Cardiol 2019. PMID 31642874", url: pubmed("31642874") },
    ],
    vaultNote: "Research/Longevity/ApoB - ตัววัดความเสี่ยงหลอดเลือดแข็ง.md (ตรวจ 28/11/2026)",
  },
];

export const publishedPosts = () => POSTS.filter((p) => p.status === "published");
export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
