/* ============================================================
   Projects data (UI metadata + screen image paths)
   Exposes: WHATSAPP_NUMBER, projects
   ============================================================ */


// ============================================================
// 2. Projects Data (ZiroIDE flagship first!)
// ============================================================
const WHATSAPP_NUMBER = '201065809310';

const projects = [
  {
    id: 'ziroide',
    category: 'desktop',
    featured: true,
    name: 'ZERO IDE',
    url: 'https://github.com/mohamedroushdy1/ziroide/releases/latest',
    isRelease: true,
    secondaryUrl: 'https://zeroide-9d4d7.web.app',
    techStack: ['Electron', 'JavaScript', 'Monaco Editor', 'Goose AI', 'Dart LSP', 'Ollama', 'Python'],
    tech: ['Windows x64', 'VSIX', '490 Tests'],
    ar: {
      type: 'برنامج كمبيوتر — الإصدار v1.0.0 (Windows x64)',
      title: 'ZERO IDE',
      desc: 'محرر أكواد متكامل مدعوم بالذكاء الاصطناعي مبني على Monaco Editor لنظام ويندوز (متاح بنسخة تثبيت ونسخة محمولة)، يجمع بين محركي ذكاء اصطناعي ذاتيي التشغيل، وتشخيص فوري للأخطاء على مستوى المشروع كله، ونقاط استعادة بضغطة واحدة.',
      bullets: [
        'محركان للذكاء الاصطناعي: ZERO-IDE Agent المدمج مع نقاط تراجع فورية، وGoose (Block) المضمّن جاهزاً داخل المثبّت.',
        'دعم أي مزوّد أو نموذج: تشغيل محلي 100% عبر Ollama أو OmniRoute أو ربط OpenAI وGemini وClaude وOpenRouter وDeepSeek.',
        'فحص أخطاء فوري لجميع الملفات المفتوحة والمغلقة: Dart LSP وdart analyze لـ Flutter، وTypeScript (tsc)، وJS/JSON.',
        'طرفية PowerShell متعددة التبويبات، ودعم إضافات VSIX، ومزامنة حساب Google عبر الموقع الرسمي، وتغطية 33 مجموعة اختبار (490 اختباراً).'
      ],
      cta: 'تحميل v1.0.0 (Windows)',
      secondaryCta: 'الموقع الرسمي'
    },
    en: {
      type: 'Desktop IDE — v1.0.0 Release (Windows x64)',
      title: 'ZERO IDE',
      desc: 'An AI-native code editor powered by Monaco Editor for Windows (Installer & Portable .exe), combining dual autonomous AI engines, workspace-wide real-time diagnostics across open and closed files, and 1-click rollback checkpoints.',
      bullets: [
        'Dual AI engines: deeply integrated ZERO-IDE Agent with instant checkpoints, plus pre-bundled Goose (Block) ready out of the box.',
        'Any model / any provider: run 100% offline with Ollama, route via OmniRoute, or connect OpenAI, Gemini, Claude, OpenRouter, and DeepSeek.',
        'Workspace-wide diagnostics: live Dart Language Server (LSP) & dart analyze for Flutter, TypeScript (tsc), and V8 JS/JSON validation.',
        'Multi-tab PowerShell terminal, VSIX themes/snippets, Blender 3D MCP support, Google Account sync, and 33 test suites (490 tests).'
      ],
      cta: 'Download v1.0.0 (Windows)',
      secondaryCta: 'Official Portal'
    }
  },
  {
    id: 'kitchenkeys',
    category: 'mobile',
    name: 'Kitchen Keys',
    url: 'https://play.google.com/store/apps/details?id=com.kitchenkeys.recipes',
    isPlayStore: true,
    techStack: ['Flutter', 'Dart'],
    tech: ['Cooksy AI', 'Nova Voice Mode', 'Creator Studio', 'Google Play'],
    screens: [
      { id: 'home', arLabel: 'الرئيسية', enLabel: 'Home', w: 340, h: 740, src: 'assets/images/projects/kitchenkeys/home.webp' },
      { id: 'cooksy', arLabel: 'Cooksy AI', enLabel: 'Cooksy AI', w: 340, h: 740, src: 'assets/images/projects/kitchenkeys/cooksy.webp' },
      { id: 'nova', arLabel: 'Nova الصوتي', enLabel: 'Nova Voice', w: 340, h: 740, src: 'assets/images/projects/kitchenkeys/nova.webp' },
      { id: 'recipe', arLabel: 'الوصفة', enLabel: 'Recipe', w: 340, h: 740, src: 'assets/images/projects/kitchenkeys/recipe.webp' },
      { id: 'studio', arLabel: 'Pro Studio', enLabel: 'Pro Studio', w: 340, h: 740, src: 'assets/images/projects/kitchenkeys/studio.webp' },
      { id: 'keys', arLabel: 'المفاتيح', enLabel: 'Keys', w: 340, h: 740, src: 'assets/images/projects/kitchenkeys/keys.webp' }
    ],
    ar: {
      type: 'تطبيق موبايل — منشور على Google Play',
      title: 'Kitchen Keys',
      desc: 'منصة وصفات وفيديوهات طهي ذكية تجمع بين صُنّاع المحتوى والمساعد الذكي Cooksy AI ووضع الطبخ الصوتي Nova، مع نظام مفاتيح متكامل لدعم الشيفات وفتح المحتوى الحصري.',
      bullets: [
        'المساعد الذكي Cooksy AI لاقتراح وصفات مخصصة حسب المكونات المتاحة في مطبخك أو نوع النظام الغذائي.',
        'وضع الطبخ الصوتي Nova خطوة بخطوة بدون استخدام اليدين مع الاستماع والترجمة الفورية.',
        'منصة صُنّاع محتوى متكاملة (Pro Studio): متابعين، تحليلات المشاهدات، نظام مفاتيح وأرباح وسحب رصيد.',
        'تفاصيل وصفات غنية: الوقت، السعرات، مستوى الصعوبة، تعديل عدد الحصص تلقائياً وقائمة مقادير تفاعلية.'
      ],
      cta: 'تحميل من Google Play'
    },
    en: {
      type: 'Mobile App — Live on Google Play',
      title: 'Kitchen Keys',
      desc: 'A smart recipes and cooking-video platform uniting food creators, the Cooksy AI assistant, and hands-free Nova voice cooking — powered by a built-in Keys reward and creator monetization system.',
      bullets: [
        'Cooksy AI assistant recommending recipes based on pantry ingredients, healthy goals, or quick prep.',
        'Hands-free Nova Voice Cooking Mode with step-by-step progress, audio playback, and translation.',
        'Creator Pro Studio with followers, view/unlock analytics, redeemable keys, and withdrawal history.',
        'Rich recipe pages with prep time, calories, skill level, dynamic servings scaler, and checklists.'
      ],
      cta: 'Get it on Google Play'
    }
  },
  {
    id: 'rivo',
    category: 'mobile',
    name: 'Rivo',
    url: 'https://play.google.com/store/apps/details?id=com.rivo.app',
    isPlayStore: true,
    techStack: ['Flutter', 'Dart'],
    tech: ['Privacy-First Social', 'Mood Tracker', 'Anonymous Posts', 'Google Play'],
    screens: [
      { id: 'home', arLabel: 'الرئيسية', enLabel: 'Home', w: 340, h: 740, src: 'assets/images/projects/rivo/home.webp' },
      { id: 'post', arLabel: 'نشر مؤقت', enLabel: 'Post', w: 340, h: 740, src: 'assets/images/projects/rivo/post.webp' },
      { id: 'id', arLabel: 'الخصوصية', enLabel: 'Privacy ID', w: 340, h: 740, src: 'assets/images/projects/rivo/id.webp' },
      { id: 'mood', arLabel: 'المزاج', enLabel: 'Mood', w: 340, h: 740, src: 'assets/images/projects/rivo/mood.webp' },
      { id: 'groups', arLabel: 'المجتمعات', enLabel: 'Groups', w: 340, h: 740, src: 'assets/images/projects/rivo/groups.webp' },
      { id: 'content', arLabel: 'محتوى هادف', enLabel: 'Content', w: 340, h: 740, src: 'assets/images/projects/rivo/content.webp' },
      { id: 'games', arLabel: 'الألعاب', enLabel: 'Games', w: 340, h: 740, src: 'assets/images/projects/rivo/games.webp' }
    ],
    ar: {
      type: 'تطبيق موبايل — منشور على Google Play',
      title: 'Rivo',
      desc: 'تطبيق تواصل اجتماعي هادئ يركز على خصوصيتك الكاملة: تختار بإرادتك مع من تظهر بهويتك الحقيقية ومع من تكون شخصاً خفياً، مع نظام منشورات مؤقتة ومبتكرة، محتوى هادف يومي، وألعاب وتحديات حسب حالتك المزاجية.',
      bullets: [
        'تحكم كامل في الهوية والخصوصية: كود تعريفي خاص بك (Unique ID)، وضع هادئ، وإمكانية النشر بهوية مخفية.',
        'منشورات مؤقتة ومبتكرة (نص، استطلاع، سؤال) تختفي تلقائياً بعد 1 إلى 24 ساعة.',
        'تتبع المزاج اليومي والأسبوعي مع رسوم بيانية وتوصيات وألعاب وتحديات تناسب حالتك.',
        'مجتمعات وغرف موضوعية محدودة السعة يمكنك المشاركة فيها بخصوصية وأمان.'
      ],
      cta: 'تحميل من Google Play'
    },
    en: {
      type: 'Mobile App — Live on Google Play',
      title: 'Rivo',
      desc: 'A calm, privacy-first social platform where you choose who sees your real identity and who sees you anonymously — featuring ephemeral posts, gentle daily content, mood-based games, and private topic communities.',
      bullets: [
        'Full identity & privacy control with a unique shareable ID, Calm mode, and one-tap anonymous posting.',
        'Innovative temporary posts (text, polls, questions) that auto-disappear after 1h to 24h.',
        'Daily & weekly mood tracking with charts, positive recommendations, and mood-based mini-games.',
        'Topic-based communities with member caps so you can join conversations safely and privately.'
      ],
      cta: 'Get it on Google Play'
    }
  },
  {
    id: 'mizan',
    category: 'mobile',
    name: 'Mizan',
    isDemoLink: true,
    whatsappMsg: {
      ar: 'مرحباً محمد، أريد تفاصيل أكثر عن تطبيق ميزان (Mizan)',
      en: 'Hello Mohamed, I would like more details about the Mizan app.'
    },
    techStack: ['Flutter', 'Dart'],
    tech: ['Offline-First', 'Arabic RTL', 'Personal Finance', 'JSON Backup'],
    screens: [
      { id: 'about', arLabel: 'حول', enLabel: 'About', w: 340, h: 740, src: 'assets/images/projects/mizan/about.webp' },
      { id: 'tx', arLabel: 'العمليات', enLabel: 'Transactions', w: 340, h: 740, src: 'assets/images/projects/mizan/tx.webp' },
      { id: 'budgets', arLabel: 'الميزانيات', enLabel: 'Budgets', w: 340, h: 740, src: 'assets/images/projects/mizan/budgets.webp' },
      { id: 'goals', arLabel: 'الأهداف', enLabel: 'Goals', w: 340, h: 740, src: 'assets/images/projects/mizan/goals.webp' },
      { id: 'wallets', arLabel: 'المحافظ', enLabel: 'Wallets', w: 340, h: 740, src: 'assets/images/projects/mizan/wallets.webp' },
      { id: 'reports', arLabel: 'التقارير', enLabel: 'Reports', w: 340, h: 740, src: 'assets/images/projects/mizan/reports.webp' }
    ],
    ar: {
      type: 'تطبيق موبايل (Android)',
      title: 'ميزان — Mizan',
      desc: 'رفيقك الشخصي لإدارة أموالك: سجّل مصروفاتك ودخلك، وزّع أموالك على المحافظ، ضع ميزانيات شهرية، وحدد أهداف ادخار وتابع تحقيقها — كل ذلك بواجهة عربية أنيقة وبدون أي اتصال بالإنترنت.',
      bullets: [
        'يعمل بدون إنترنت بالكامل — بياناتك محفوظة على جهازك فقط دون تسجيل أو تتبع.',
        'إدارة محافظ متعددة (نقدية، حساب بنكي، بطاقة دفع) مع عمليات دخل ومصروف وتحويل.',
        'ميزانيات شهرية وميزانيات فئات مع تنبيهات تجاوز الحد وأهداف ادخار بنسبة الإنجاز.',
        'تقارير وتحليلات واضحة، إخفاء الأرصدة للخصوصية، ونسخ احتياطي/استعادة بصيغة JSON.'
      ],
      cta: 'اطلب تفاصيل أو نسخة'
    },
    en: {
      type: 'Mobile Application (Android)',
      title: 'Mizan — ميزان',
      desc: 'A personal finance companion to log income and expenses, distribute balances across wallets, set monthly budgets, and track savings goals — all in an elegant Arabic-first interface that works completely offline.',
      bullets: [
        '100% offline-first: no login required, and all financial data stays strictly on the device.',
        'Multi-wallet tracking (cash, bank, card) with expense, income, and transfer entries.',
        'Monthly and category budgets with overspend alerts, plus savings goals and progress tracking.',
        'Visual spending reports, balance privacy toggle, and manual JSON backup/restore.'
      ],
      cta: 'Request Details / Demo'
    }
  },
  {
    id: 'ishraq',
    category: 'mobile',
    name: 'Ishraq',
    isDemoLink: true,
    whatsappMsg: {
      ar: 'مرحباً محمد، أريد تفاصيل أكثر عن تطبيق إشراق (Ishraq)',
      en: 'Hello Mohamed, I would like more details about the Ishraq app.'
    },
    techStack: ['Flutter', 'Dart'],
    tech: ['Islamic App', 'Interactive Quizzes', 'Notification Tasbeeh', 'Arabic UI'],
    screens: [
      { id: 'home', arLabel: 'الرئيسية', enLabel: 'Home', w: 340, h: 740, src: 'assets/images/projects/ishraq/home.webp' },
      { id: 'levels', arLabel: 'المستويات', enLabel: 'Levels', w: 340, h: 740, src: 'assets/images/projects/ishraq/levels.webp' },
      { id: 'topics', arLabel: 'الأبواب', enLabel: 'Topics', w: 340, h: 740, src: 'assets/images/projects/ishraq/topics.webp' },
      { id: 'stories', arLabel: 'القصص', enLabel: 'Stories', w: 340, h: 740, src: 'assets/images/projects/ishraq/stories.webp' },
      { id: 'tasbeeh', arLabel: 'السبحة', enLabel: 'Tasbeeh', w: 340, h: 740, src: 'assets/images/projects/ishraq/tasbeeh.webp' },
      { id: 'notif', arLabel: 'إشعار السبحة', enLabel: 'Notification', w: 420, h: 214, fit: 'contain', src: 'assets/images/projects/ishraq/notif.webp' },
      { id: 'progress', arLabel: 'التقدّم', enLabel: 'Progress', w: 340, h: 740, src: 'assets/images/projects/ishraq/progress.webp' }
    ],
    ar: {
      type: 'تطبيق موبايل (Android)',
      title: 'إشراق — Ishraq',
      desc: 'تطبيق ديني بطابع إسلامي أنيق يجمع بين أسئلة معرفية متدرجة الصعوبة، وقصص قرآنية وفقهية تفاعلية، ومسبحة إلكترونية متزامنة تلقائياً مع إشعار خارجي لتسهيل الذكر في أي وقت.',
      bullets: [
        'اختبارات دينية متدرجة (سهل، متوسط، صعب) تغطي أركان الإسلام، الإيمان، أصول الفقه، التفسير، الحديث، والسيرة.',
        'قصص دينية وفقهية (القرآن حياة) تختبر معرفتك بأصول دينك اعتماداً على القرآن الكريم وأحكام الشريعة الإسلامية.',
        'مسبحة وأذكار داخل التطبيق مع إشعار تفاعلي خارجي (سبّح +1، إنقاص -1، غيّر الذكر) متزامن تلقائياً.',
        'نظام مستويات ونقاط وإنجازات يسجّل رحلتك وتقدمك بشكل وطابع إسلامي محفّز.'
      ],
      cta: 'اطلب تفاصيل أو نسخة'
    },
    en: {
      type: 'Mobile Application (Android)',
      title: 'Ishraq — إشراق',
      desc: 'A thoughtfully crafted Islamic knowledge app featuring tiered quizzes, interactive Quranic & Fiqh story challenges, and an in-app Tasbeeh synced live with an interactive Android notification bar.',
      bullets: [
        'Multi-level quizzes (Easy, Medium, Hard) covering Pillars of Islam, Iman, Usul al-Fiqh, Tafsir, Hadith, and Seerah.',
        'Interactive Islamic stories ("Quran is Life") testing your understanding grounded in the Quran and Sharia rulings.',
        'Built-in Tasbeeh & Adhkar synced in real time with a persistent external notification (+1, -1, change dhikr).',
        'Progress tracking with levels, points, achievements, completed stories, and correct-answer stats.'
      ],
      cta: 'Request Details / Demo'
    }
  },
  {
    id: 'foodaware',
    category: 'mobile',
    name: 'FoodAware',
    isDemoLink: true,
    whatsappMsg: {
      ar: 'مرحباً محمد، أريد تفاصيل أكثر عن تطبيق FoodAware',
      en: 'Hello Mohamed, I would like more details about the FoodAware app.'
    },
    techStack: ['Flutter', 'Dart'],
    tech: ['Food Safety & HACCP', 'Interactive Training', '12 Levels / 180 Tasks', 'Hospitality'],
    screens: [
      { id: 'splash', arLabel: 'البداية', enLabel: 'Home', w: 340, h: 740, src: 'assets/images/projects/foodaware/splash.webp' },
      { id: 'map', arLabel: 'خريطة التعلم', enLabel: 'Map', w: 340, h: 740, src: 'assets/images/projects/foodaware/map.webp' },
      { id: 'inspect', arLabel: 'فحص بصري', enLabel: 'Inspect', w: 340, h: 740, src: 'assets/images/projects/foodaware/inspect.webp' },
      { id: 'fattom', arLabel: 'الحد الحرج', enLabel: 'FATTOM', w: 340, h: 740, src: 'assets/images/projects/foodaware/fattom.webp' },
      { id: 'task', arLabel: 'تحدي عملي', enLabel: 'Task', w: 340, h: 740, src: 'assets/images/projects/foodaware/task.webp' },
      { id: 'curriculum', arLabel: 'المنهج', enLabel: 'Levels', w: 340, h: 740, src: 'assets/images/projects/foodaware/curriculum.webp' }
    ],
    ar: {
      type: 'تطبيق موبايل (Android)',
      title: 'FoodAware',
      desc: 'منصة تدريب تفاعلي ممنهج في الصحة والسلامة الغذائية وعلم الغذاء، موجّهة للعاملين في السياحة والفنادق والمطابخ والنظافة الفندقية (Stewarding) والجهات الرقابية — بعيداً عن الحفظ التقليدي من خلال فحص بصري ومواقف عملية متدرجة.',
      bullets: [
        '12 مستوى متدرج بإجمالي 180 اختباراً تفاعلياً تغطي المخاطر الفيزيائية والكيميائية والبيولوجية، FATTOM، الحساسية، والـ HACCP.',
        'أساليب تعلم مبتكرة بدون حفظ: تحديد موضع الخطر مباشرة على صور مطابخ حقيقية، واستبعاد الممارسات الخاطئة.',
        'أدوات تفاعلية مثل مؤشر ضبط الحد الحرج لدرجات الحرارة الآمنة واختيار الإجراء التصحيحي والوقائي.',
        'خريطة رحلة مطبخ تفاعلية تسجّل التقدم خطوة بخطوة للوصول إلى قمة الوعي الغذائي.'
      ],
      cta: 'اطلب تفاصيل أو نسخة'
    },
    en: {
      type: 'Mobile Application (Android)',
      title: 'FoodAware',
      desc: 'An interactive food safety & science training app built for hospitality, hotel kitchens, stewards, and quality/regulatory teams — replacing rote memorization with visual hazard spotting and hands-on scenarios.',
      bullets: [
        '12 progressive levels with 180 interactive exams covering physical/chemical/biological hazards, FATTOM, allergens, and HACCP.',
        'Innovative non-memorization mechanics: spot violations directly on real kitchen photos and eliminate unsafe practices.',
        'Interactive controls including safe hot-holding temperature sliders and corrective/preventive action drills.',
        'Illustrated isometric kitchen journey map tracking learner mastery from foundations to food-safety leadership.'
      ],
      cta: 'Request Details / Demo'
    }
  }
];
