# Slat Mobile กาฬสินธุ์

เว็บไซต์ภาษาไทยสำหรับบริการซ่อม iPhone และ Android ในกาฬสินธุ์ ใช้ HTML และ CSS โดยไม่ต้องติดตั้งแพ็กเกจ

## ดูเว็บไซต์และตรวจงาน

ใช้ Node.js 22 ขึ้นไป รัน `node scripts/build.mjs --preview` แล้วเปิด `dist/index.html` โหมดนี้ใส่คำสั่ง `noindex` เพื่อใช้สำหรับตัวอย่าง

GitHub Actions ตรวจไฟล์ที่ build แล้วทั้งโหมดจริงและโหมดตัวอย่าง รวมถึงลิงก์ภายใน หน้าเว็บ และ metadata โดยไม่มีขั้นตอน deploy

## เผยแพร่บนโฮสติ้งฟรี

[ข้อกำหนด GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) จำกัดการใช้ Pages สำหรับดำเนินธุรกิจออนไลน์และเว็บไซต์ที่มีวัตถุประสงค์หลักเพื่ออำนวยความสะดวกในการทำธุรกรรมเชิงพาณิชย์ เนื่องจากเว็บร้านมีช่องทางติดต่อเพื่อรับงานซ่อมและสอบถามการซื้อเครื่อง ให้ใช้ GitHub สำหรับเก็บซอร์สและตรวจโค้ด และใช้โฮสติ้งที่รองรับเว็บประชาสัมพันธ์ธุรกิจ

ตัวเลือกที่ตรวจแล้วคือ Cloudflare Pages แผน Free พร้อม URL `*.pages.dev` เว็บไซต์ชุดนี้เป็นหน้าแนะนำบริการและช่องทางติดต่อ ไม่มีการรับชำระเงินหรือเก็บข้อมูลบัตร ซึ่งบริการ Free ของ Cloudflare จำกัดไว้ ตรวจ [ข้อกำหนดบริการ](https://www.cloudflare.com/terms/) [ข้อกำหนด Developer Platform](https://www.cloudflare.com/service-specific-terms-developer-platform/) และ [โควตา Pages](https://developers.cloudflare.com/pages/platform/limits/) ก่อนตั้งค่า

1. สร้างโครงการ Pages จากบัญชี Cloudflare ของร้านและเชื่อมรีโพซิทอรี ตั้ง production branch เป็น `main` โดยอิง [วิธีเผยแพร่ Static HTML](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/). หากจะเตรียมเว็บก่อนสลับ ให้ตรวจ branch preview ก่อน
2. ตั้ง build command เป็น `node scripts/build.mjs` และ output directory เป็น `dist` ตั้งตัวแปร `SITE_URL` เป็น HTTPS origin ของ URL จริงที่ Pages จัดสรร ตั้งตัวแปรนี้ใน Preview ด้วยเพื่อใช้ canonical ของ production โดย Cloudflare ส่ง `X-Robots-Tag: noindex` ให้ deployment ตัวอย่างตาม [เอกสาร Preview](https://developers.cloudflare.com/pages/configuration/preview-deployments/)
3. ประสานเวลาย้ายก่อนรวม PR เพราะ GitHub Pages เดิมเผยแพร่จากสาขาหลักและซอร์สเว็บรุ่นใหม่อยู่ใน `site/` เมื่อได้ URL ใหม่ ให้อัปเดต Google Business Profile และช่องทางร้านไปยัง URL ใหม่ จัดการเว็บเดิมใน Settings → Pages หลังตรวจเว็บใหม่
4. ตรวจหน้าแรก รูปภาพ โทร/LINE และการตอบกลับของ `/robots.txt` กับ `/sitemap.xml` ที่ origin จริง ตรวจให้ URL ใน canonical, sitemap, Open Graph และ structured data ตรงกัน

งาน GitHub Pages เคย build สำเร็จแต่ deploy ได้ HTTP 400 เพราะยังมี deployment ก่อนหน้าดำเนินอยู่ หากต้องตรวจระบบเดิม ให้รอ deployment นั้นจบก่อนเริ่มใหม่ ดู [รอบที่ล้มเหลว](https://github.com/slatmobile-kalasin/slatmobile-kalasin.github.io/actions/runs/49154473394) และ [รอบที่สำเร็จ](https://github.com/slatmobile-kalasin/slatmobile-kalasin.github.io/actions/runs/49155256043)

## Google Search Console และ Local SEO

1. เพิ่มพร็อพเพอร์ตี้ **URL prefix** ของ URL จริงใน [Google Search Console](https://search.google.com/search-console/). เลือก **HTML file** ดาวน์โหลดไฟล์จาก Google แล้ววางไฟล์ชื่อเดิม `google<รหัส>.html` ใน `site/` โดยไม่แก้เนื้อหา
2. หลัง build และเผยแพร่ ให้เปิด URL ของไฟล์ที่รากเว็บ จากนั้นกด **Verify** และเก็บไฟล์ไว้ ส่ง `sitemap.xml` และใช้ **URL Inspection** ตรวจหน้าแรก อ้างอิง [การยืนยันเจ้าของเว็บ](https://support.google.com/webmasters/answer/9008080) และ [การส่ง sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
3. ยืนยันชื่อร้าน เบอร์โทร พื้นที่บริการ และเวลาเปิดจริงใน Google Business Profile หากลูกค้าเข้าใช้บริการที่หน้าร้านได้ ให้เพิ่มที่อยู่จริงบนเว็บไซต์และใน `LocalBusiness.address` แล้วทดสอบด้วย [Rich Results Test](https://search.google.com/test/rich-results). ชุดนี้มีข้อมูลพื้นที่บริการและเบอร์ที่มีอยู่เดิม ส่วนที่อยู่และเวลาเปิดต้องอาศัยข้อมูลจากเจ้าของร้าน Google ต้องใช้ที่อยู่จริงสำหรับสิทธิ์แสดงผลพิเศษของ LocalBusiness ตาม [เอกสาร structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business)
4. ติดตาม impressions, clicks และอันดับเฉลี่ยของคำว่า “ซ่อมมือถือกาฬสินธุ์” กับคำเกี่ยวกับบริการจริงใน Search Console ใช้ [คำแนะนำการจัดอันดับท้องถิ่นของ Google](https://support.google.com/business/answer/7091) สำหรับ Maps และ Business Profile
