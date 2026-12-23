# Codra — الموقع الشخصي (محمد رشدي)

موقع تعريفي ثابت (HTML + CSS + JavaScript خام بدون أي أدوات بناء) يعرض الخدمات والمشاريع وطرق التواصل.

## تشغيل الموقع

افتح `index.html` مباشرة في المتصفح، أو شغّل سيرفر محلي بسيط من جذر المشروع:

```bash
npx serve .
```

> ملاحظة: كل السكربتات من نوع `classic scripts` (وليست ES Modules)، لذلك تعمل حتى عند فتح الملف مباشرة عبر `file://` بدون سيرفر.

## النشر على GitHub Pages

الموقع ثابت بالكامل (بدون بناء)، وكل المسارات فيه نسبية. ملفات النشر (`.github/workflows/pages.yml` و`.nojekyll` وهذا الملف) يجب أن تكون مُرفوعة (committed ومُدفوعة) على فرع `main` حتى يعمل النشر.

### نوع الموقع: Project site أم User site؟

**الإعداد الحالي ينشر الموقع كـ Project site** لأن اسم المستودع هو `Portfolio-`:

| اسم المستودع | الرابط | النوع |
|---|---|---|
| `Portfolio-` (الحالي) | `https://mohamedroushdy1.github.io/Portfolio-/` | Project site |
| `mohamedroushdy1.github.io` | `https://mohamedroushdy1.github.io/` | User site (بدون اسم مستودع) |

للحصول على موقع User site على `https://mohamedroushdy1.github.io/` مباشرةً:

1. أعد تسمية المستودع من **Settings → General → Repository name** إلى `mohamedroushdy1.github.io` (يجب أن يكون المستودع العام/الافتراضي هو `mohamedroushdy1.github.io` وأن يكون الكود على الفرع `main`).
2. ادفع commit جديدًا إلى `main` أو شغّل الـ Workflow يدويًا من تبويب **Actions → Deploy to GitHub Pages → Run workflow** (`workflow_dispatch`).
3. لا تحتاج إلى تعديل أي مسار داخل الموقع ولا داخل الـ Workflow — جميع المسارات نسبية والـ Workflow يعمل مع الحالتين.

### النشر التلقائي (مُعدّ مسبقًا)

يوجد Workflow جاهز في `.github/workflows/pages.yml` ينشر الموقع عند كل `push` على فرع `main`. الـ Workflow لا يرفع جذر المستودع كما هو، بل ينسخ ملفات الموقع فقط (`index.html`, `css`, `js`, `assets`, `.nojekyll`) إلى مجلد `_site` ثم يرفعه، حتى لا تُنشر أي ملفات محلية متجاهَلة في `.gitignore`.

خطوات التشغيل لأول مرة (مرة واحدة فقط):

1. **قبل أي push:** من صفحة المستودع على GitHub افتح **Settings → Pages**، وتحت **Build and deployment → Source** اختر **GitHub Actions** (وليس Deploy from a branch). هذه الخطوة ضرورية أولًا؛ إذا اشتغل الـ Workflow قبل تفعيل Pages ستفشل خطوة *Configure Pages* برسالة `Get Pages site failed`.
2. ارفع الملفات: `git add .github .nojekyll README.md index.html css js assets .gitignore && git commit -m "Add GitHub Pages deployment" && git push -u origin main`.
   > لا تستخدم `git add -A` حتى لا تُضاف ملفات محلية متجاهَلة (مثل `.zero-ide/` أو `tmp_capture/` أو الملف العارض `!(k`).
3. انتظر انتهاء التشغيل من تبويب **Actions** (خطوة *Deploy to GitHub Pages*). إن كان الـ Workflow قد اشتغل قبل تفعيل Pages وفشل، أعد تشغيله من تبويب **Actions → Deploy to GitHub Pages → Re-run jobs** أو شغّله يدويًا (**Run workflow**).

### بديل بدون Actions

من **Settings → Pages** اختر **Deploy from a branch** ثم الفرع `main` والمجلد `/(root)` ثم Save. ملف `.nojekyll` موجود لتخطي معالجة Jekyll. (هذا الخيار يدوي: لا يحتاج إلى Actions، لكنه ينشر عند كل push على الفرع المختار).

### ملاحظات

- لا توجد متغيرات بيئة أو أسرار (Secrets) مطلوبة.
- الصور بصيغة WebP ومجلداتها لا تبدأ بشرطة سفلية `_`، لذا لا تتأثر بأي تحويل.
- الاعتماد الخارجي الوحيد هو خط Cairo من Google Fonts (HTTPS) ويعمل على Pages.

## هيكلة المشروع

```
.
├── index.html                 # الهيكل (HTML) فقط + وسوم التحميل + حارس منع وميض الثيم
├── .nojekyll                  # تخطي معالجة Jekyll (للنشر من الفرع)
├── .github/workflows/pages.yml # نشر تلقائي على GitHub Pages عند كل push على main
├── README.md
├── css/                       # التنسيقات مقسّمة حسب القسم (تُحمَّل بنفس ترتيب الكاسكيد)
│   ├── tokens.css             # متغيرات التصميم: الألوان، الخطوط، المسافات، الوضع الداكن/الفاتح
│   ├── base.css               # Reset، الخطوط الأساسية، إمكانية الوصول
│   ├── navbar.css             # الهيدر والقائمة الجانبية للموبايل
│   ├── buttons.css            # مكوّن الأزرار
│   ├── hero.css               # قسم المقدمة ونافذة الكود
│   ├── metrics.css            # شريط الأرقام والإحصائيات
│   ├── sections.css           # تخطيط الأقسام المشترك والعناوين
│   ├── services.css           # شبكة الخدمات
│   ├── projects.css           # قسم المشاريع (الفلاتر، البطاقات، المعاينة)
│   ├── stack.css              # القدرات التقنية
│   ├── contact.css            # قسم التواصل
│   ├── footer.css             # الفوتر
│   ├── responsive.css         # نقاط التجاوب (Breakpoints)
│   └── motion.css             # تقليل الحركة (prefers-reduced-motion)
├── js/                        # السكربتات مقسّمة حسب المسؤولية
│   ├── data/
│   │   ├── i18n.js            # كل نصوص الترجمة (ar / en)
│   │   └── projects.js        # بيانات المشاريع + مسارات صور الشاشات
│   ├── utils/
│   │   ├── storage.js         # قراءة/كتابة localStorage بشكل آمن
│   │   ├── dom.js             # escapeHtml، نسخ للحافظة، تنقّل الأسهم للتبويبات
│   │   └── theme.js           # قراءة تفضيل الثيم (محفوظ أو من النظام)
│   ├── state.js               # الحالة العامة: اللغة، الثيم، الفلتر، الشاشة النشطة لكل مشروع
│   ├── render/
│   │   ├── projects.js        # رسم بطاقات المشاريع وتبديل صور الشاشات
│   │   ├── i18n.js            # تطبيق اللغة وتحديث النصوص وخصائص الوصول
│   │   └── theme.js           # تطبيق الثيم (data-theme + meta + الأيقونات)
│   ├── ui/
│   │   └── menu.js            # فتح/غلق قائمة الموبايل
│   ├── events.js              # كل مستمعي الأحداث (نقر، لوحة مفاتيح، تمرير، تغيير حجم)
│   └── main.js                # نقطة البداية: applyTheme ثم applyLang
└── assets/
    ├── favicon.svg            # أيقونة الموقع
    └── images/projects/       # صور الشاشات (WebP) لكل مشروع
        ├── kitchenkeys/  rivo/  mizan/  ishraq/  foodaware/
```

## ترتيب تحميل السكربتات (مهم)

الملفات تعمل في نفس النطاق العام (global scope)، لذلك **الترتيب في نهاية `index.html` إلزامي**:

```
data/i18n → data/projects → utils/storage → utils/dom → utils/theme → state
→ render/projects → render/i18n → render/theme → ui/menu → events → main
```

كل ملف يعلن في أعلاه ما يصدّره (`Exposes: ...`) وما يعتمد عليه ضمنيًا. عند إضافة ملف جديد:
1. أضف `<script src="...">` في المكان الصحيح من الترتيب.
2. حدّث قائمة `jsOrder` في هذا الملف.

## أين أعدّل ماذا؟

| أريد تعديل… | الملف |
|---|---|
| نص عربي/إنجليزي | `js/data/i18n.js` |
| إضافة/تعديل مشروع | `js/data/projects.js` + صورته في `assets/images/projects/<id>/` |
| الألوان أو الخطوط أو الوضع الفاتح/الداكن | `css/tokens.css` |
| تنسيق قسم معيّن | ملف `css/<section>.css` المناسب |
| سلوك المشاريع أو الفلاتر | `js/render/projects.js` و`js/events.js` |
| محتوى الصفحة نفسه (HTML) | `index.html` |

## ملاحظات تقنية

- **حارس وميض الثيم**: سكربت inline صغير في `<head>` يقرأ `codra-lang` و`codra-theme` من `localStorage` قبل أول رسم. يجب أن يبقى inline ومتزامنًا مع منطق `js/utils/theme.js`.
- **مفاتيح التخزين**: `codra-lang` و`codra-theme` فقط.
- **الاعتماد الخارجي الوحيد**: خط Cairo من Google Fonts (مع بديل نظامي عند عدم الاتصال).
- **إمكانية الوصول**: اعتمدت الواجهة على `data-i18n`, `data-filter`, `data-copy`, وغيرها — احتفظ بها عند تعديل الـ HTML.
