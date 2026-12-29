# مشروع فيديو عربي RTL باستخدام Remotion (تصدير سحابي عبر GitHub Actions)

مشروع متكامل لإنشاء فيديو عربي بحركة ناعمة (Motion Graphics) باتجاه **RTL** مع خطوط عربية واضحة (**Cairo** و**Tajawal**) ومؤثرات صوتية من **`@remotion/sfx`**، ومجهّز بالكامل للتصدير السحابي إلى **MP4** عبر **GitHub Actions** دون الحاجة لأي ريندر محلي على الموبايل.

---

## ⚠️ خطوة مهمة جداً بخصوص رابط Google Drive

عند اختبار الرابط المباشر المرفق:
`https://drive.google.com/uc?export=download&id=1_0vp7LZkFthvUbq7-etJt4fCyx4Eo5ll`

تبيّن أن الملف حالياً **خاص / مقيّد** (يُعيد التوجيه إلى صفحة تسجيل دخول Google بدلاً من ملف MP3).

قبل تشغيل التصدير السحابي، افتح الملف على Google Drive وطبّق التالي:
1. اضغط على **مشاركة (Share)**.
2. تحت **الوصول العام (General access)** اختر **أي شخص لديه الرابط (Anyone with the link)** بصلاحية **مشاهد (Viewer)**.
3. احفظ التعديل.

> **بديل آخر:** يمكنك رفع ملف الصوت مباشرة داخل المستودع في المسار `public/voiceover.mp3` وسيستخدمه الـ Workflow تلقائياً!

---

## 🚀 طريقة التصدير السحابي من الموبايل (بدون كمبيوتر)

1. ارفع ملفات هذا المشروع إلى مستودع جديد (Repository) على حسابك في **GitHub**.
2. تأكد من تفعيل **Actions** في المستودع.
3. من تطبيق أو متصفح GitHub على الموبايل:
   - افتح تبويب **Actions**.
   - اختر الـ Workflow المسمى **`Render Arabic Remotion Video`**.
   - اضغط **Run workflow**.
   - اختر المقاس المطلوب:
     - `ArabicReel` ← عمودي **9:16** (`1080×1920`) للريلز/تيك توك/شورتس.
     - `ArabicLandscape` ← أفقي **16:9** (`1920×1080`) لليوتيوب.
   - يمكنك ترك رابط Google Drive الافتراضي كما هو أو تغييره، والتحكم في تفعيل المؤثرات الصوتية ومستوى صوتها.
4. بعد انتهاء التشغيل، افتح نفس المهمة (Run) ونزّل الملف **`arabic-remotion-video-mp4`** من قسم **Artifacts**؛ ستجد بداخله **`final-video.mp4`** جاهزاً للنشر.

---

## ✏️ تعديل النصوص والألوان بسهولة

كل النصوص والألوان موجودة في ملف واحد فقط هو:
- [`src/config.ts`](src/config.ts)

يمكنك تعديل:
- `brandTag`: الاسم أو الشعار الصغير في أعلى الفيديو.
- `introBadge` / `introTitle` / `introSubtitle`: شاشة البداية.
- `scenes`: قائمة المحاور (يمكنك إضافة أو حذف محاور، ولكل محور عنوان ونص ونقاط وأيقونة `spark` | `bolt` | `shield` | `target` ووزن زمني `weight`).
- `outroBadge` / `outroTitle` / `outroSubtitle` / `outroCta`: شاشة النهاية.
- `theme`: الألوان الأساسية والفرعية والخطوط.
- `enableSfx` و`sfxVolume`: تشغيل/إيقاف المؤثرات الصوتية وضبط مستواها مقارنة بالصوت الرئيسي.

تُوزَّع مدد المشاهد والانتقالات والمؤثرات الصوتية **تلقائياً** لتتناسب بدقة مع طول ملف الصوت MP3.

---

## 🗂️ هيكل المشروع

```text
remotion-arabic-video/
├── .github/workflows/
│   └── render-video.yml        # التصدير السحابي إلى MP4 عبر GitHub Actions
├── scripts/
│   └── download-audio.sh       # تحميل ملف MP3 من Google Drive وفحصه + قياس مدته
├── public/                     # يُوضع فيه voiceover.mp3 تلقائياً أثناء التصدير
├── src/
│   ├── config.ts               # ملف التعديل الوحيد للنصوص والألوان والمحاور
│   ├── fonts.ts                # تحميل خطوط Google العربية (Cairo و Tajawal)
│   ├── index.ts                # نقطة الدخول الرئيسية لـ Remotion
│   ├── Root.tsx                # تعريف المقاسين ArabicReel و ArabicLandscape وحساب المدة
│   ├── MainVideo.tsx           # تجميع المشاهد والانتقالات والصوت الرئيسي وSFX
│   ├── components/
│   │   ├── Background.tsx      # خلفية متحركة أنيقة بتدرج وأشكال هندسية ناعمة
│   │   ├── RtlText.tsx         # حركة كلمات عربية RTL متصلة بدون تقطيع حروف
│   │   ├── SceneChrome.tsx     # شريط علوي وسفلي + مؤشر تقدم RTL وأعمدة صوت
│   │   ├── SceneIconBadge.tsx  # أيقونات SVG نظيفة للمحاور
│   │   └── SfxTrack.tsx        # مؤثرات @remotion/sfx متزامنة تلقائياً
│   └── scenes/
│       ├── IntroScene.tsx      # مشهد المقدمة
│       ├── HighlightScene.tsx  # مشهد المحاور
│       └── OutroScene.tsx      # مشهد الخاتمة (CTA)
├── package.json
├── remotion.config.ts
└── tsconfig.json
```

---

## 🔊 المؤثرات الصوتية المستخدمة (`@remotion/sfx`)

- `whoosh` و `whip`: عند الانتقال بين المشاهد.
- `pageTurn`: عند ظهور بطاقة كل محور.
- `uiSwitch` و `mouseClick`: عند ظهور النقاط التوضيحية.
- `ding`: عند إبراز رسالة الخاتمة (CTA).
