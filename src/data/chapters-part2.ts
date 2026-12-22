import type { ChapterPage } from "@/types/notebook";

export const chaptersPart2: ChapterPage[] = [
  // =========================================================================
  // CHAPTER 5 — YAML DEEP DIVE & TRIGGERS (Sheet 3 Front & Back)
  // =========================================================================
  {
    id: "yaml-and-triggers",
    pageNumber: 5,
    sheetRef: "ورقة 3 — وش وضهر",
    tabLabel: "5. YAML & Triggers",
    tabColor: "#7c3aed",
    tabTextColor: "#ffffff",
    badge: "YAML Syntax • Data Types • Triggers",
    title: "لغة YAML بالتفصيل (والفرق مع JSON) + أنواع الـ Triggers",
    subtitle:
      "ليه GitHub Actions بتستخدم YAML؟ الفرق بين Scalar و Collection (List & Map)، وأنواع الـ Triggers الثلاثة.",
    penHighlightQuote:
      "YAML هي Plaintext مش Binary و Superset of JSON — فيها Comments (#) وتعتمد في الأساس على السطور والمسافات (Lines + Whitespace / Indentation).",
    myNotes: [
      {
        term: "الهيكل الأساسي لملف الـ Workflow",
        arabicNote: "أهم 4 مفاتيح رئيسية في أي ملف Action/Workflow:",
        highlight: "yellow",
        subItems: [
          "`name:` اسم الـ Workflow.",
          "`on:` الحدث اللي بيشغّل الـ Workflow (Action → workflow).",
          "`jobs:` ده أول حاجة ليها Setup أصلاً (تجهيز الـ Runner والبيئة).",
          "`steps:` زي `GitHub → checkout → Action` اللي الـ User بيستخدمها ويحطها علطول.",
        ],
      },
      {
        term: "خصائص لغة YAML (.yml) ومقارنتها بـ JSON",
        arabicNote: "الـ YAML مصممة عشان تكون سهلة القراءة للإنسان (Human-readable):",
        highlight: "sky",
        subItems: [
          "Plaintext Not Binary (ملف نصي عادي مش Binary).",
          "Superset of JSON (يعني أي JSON صالح يعتبر YAML صالح برضه!).",
          "الفرق في التعليقات: في YAML تقدر تحط `Comment` باستخدام `#` — إنما في JSON لا يوجد أصلاً Comments!",
          "الأساس في YAML هو `Lines + Whitespace (Indentation)` — المسافات والأسطر هي اللي بتحدد الهيكل مش الأقواس `{}`.",
        ],
        tag: "مقارنة مهمة",
      },
      {
        term: "أنواع البيانات في YAML (YAML Data Types)",
        arabicNote: "البيانات في YAML بتتقسم لنوعين كبار:",
        highlight: "mint",
        subItems: [
          "Scalar (حاجة بسيطة وقيمة واحدة): زي Integer (رقم)، Boolean (`true/false`)، String (نص)، أو أرقام عشرية/تواريخ (Realtime/Timestamp).",
          "Collection (حاجة مركّبة فيها أكتر من قيمة): بتتقسم لـ `List` (كل item بيبدأ بـ `-` داش) و `Map` (عبارة عن `key: value`).",
        ],
      },
      {
        term: "ربط Jenkins بـ GitHub",
        arabicNote:
          "في Jenkins كنت بتحتاج تربطه بـ GitHub عشان لما يحصل Event معيّن يبعتله إشارة يشغّل الـ Pipeline (عن طريق Webhook).",
        highlight: "sky",
      },
      {
        term: "أنواع الـ Triggers الـ 3",
        arabicNote: "الـ Workflow يقدر يشتغل بـ 3 طرق رئيسية:",
        highlight: "rose",
        subItems: [
          "Webhook (أوتوماتيك لما يحصل Event على GitHub زي push أو PR).",
          "Schedule / Cron (بتحدد ساعة وتاريخ معيّن يشتغل فيهم بانتظام).",
          "Manual (تشغيل يدوي وقت ما تحب).",
        ],
        tag: "3 أنواع",
      },
    ],
    stickyWarning: {
      title: "⚠️ فخ الـ Indentation في YAML!",
      body: "في YAML أوعى تستخدم زرار Tab! دايماً استخدم Spaces (مسافتين 2 spaces لكل مستوى). مسافة واحدة زيادة أو ناقصة هتخلي ملف الـ Workflow يضرب Syntax Error ومش هيشتغل أصلاً!",
    },
    deepDives: [
      {
        title: "إزاي تقرأ الـ Cron Expression في Schedule Trigger؟",
        explanation:
          "الـ Cron بيتكون من 5 خانات بالترتيب (بتوقيت UTC): دقيقة (0-59) | ساعة (0-23) | يوم في الشهر (1-31) | شهر (1-12) | يوم في الأسبوع (0-6). مثلاً `'0 2 * * *'` معناها كل يوم الساعة 2:00 صباحاً UTC.",
        yamlSnippet: `on:
  schedule:
    - cron: '0 2 * * *' # كل يوم الساعة 2 صباحاً UTC
  workflow_dispatch:    # تشغيل يدوي Manual`,
      },
      {
        title: "مثال حي على Scalar و List و Map في نفس الملف",
        explanation:
          "لاحظ إن كلمة `steps:` و `branches:` عبارة عن List (تحتهم `-`)، أما `name: CI` و `runs-on: ubuntu-latest` فدول Map (`key: value`) والقيم اللي جواهم Scalars (نص، رقم، Boolean).",
        yamlSnippet: `# ده Comment في YAML (مش موجود في JSON!)
name: My Workflow       # Scalar (String)
retries: 3              # Scalar (Integer)
enabled: true           # Scalar (Boolean)

branches:               # Collection -> List (كل item بـ -)
  - main
  - develop

env:                    # Collection -> Map (key: value)
  NODE_ENV: production
  PORT: 8080`,
      },
    ],
    mindMap: {
      title: "خريطة YAML Data Types & Triggers",
      subtitle: "نفس الرسمة من الورقة التالتة (وش وضهر) — اضغط على أي عنصر للشرح والـ YAML",
      height: 390,
      nodes: [
        {
          id: "yaml",
          label: "YAML (.yml)",
          sublabel: "Plaintext • Superset of JSON",
          x: 245,
          y: 52,
          w: 225,
          h: 56,
          shape: "ellipse",
          color: "yellow",
          isLtr: true,
          details:
            "ملف نصي (Plaintext) مش Binary، سهل القراءة للإنسان، بيدعم Comments (`#`) على عكس JSON، وبيعتمد على الـ Indentation (المسافات).",
        },
        {
          id: "scalar",
          label: "Scalar",
          sublabel: "int • bool • string",
          x: 115,
          y: 170,
          w: 165,
          h: 56,
          shape: "box",
          color: "blue",
          isLtr: true,
          details: "القيم البسيطة المفردة: رقم صحيح (Integer)، منطقي (Boolean: true/false)، نص (String)، أو تاريخ/وقت.",
        },
        {
          id: "collection",
          label: "Collection",
          sublabel: "List (-) & Map (:)",
          x: 365,
          y: 170,
          w: 185,
          h: 56,
          shape: "box",
          color: "purple",
          isLtr: true,
          details: "التراكيب المركّبة: يا إما List (مصفوفة كل عنصر فيها يبدأ بـ `-`)، يا إما Map (مفتاح وقيمة `key: value`).",
          yaml: `fruits: # List
  - apple
  - mango
user:   # Map
  name: Ahmed
  active: true`,
        },
        {
          id: "triggers",
          label: "Triggers (on:)",
          sublabel: "3 طرق للتشغيل",
          x: 635,
          y: 52,
          w: 195,
          h: 56,
          shape: "ellipse",
          color: "rose",
          isLtr: true,
          details: "أي Workflow بيشتغل بواحدة من 3 طرق: Webhook Event، جدول زمني Schedule/Cron، أو تشغيل يدوي Manual.",
        },
        {
          id: "webhook",
          label: "Webhook",
          sublabel: "Push / PR / Issue",
          x: 570,
          y: 175,
          w: 145,
          h: 52,
          shape: "box",
          color: "green",
          isLtr: true,
          details: "حدث يحصل على GitHub (أو يبعته لـ Jenkins) فيشغّل الـ Workflow أوتوماتيك في لحظتها.",
        },
        {
          id: "cron",
          label: "Schedule / Cron",
          sublabel: "ساعة / تاريخ ⏰",
          x: 725,
          y: 255,
          w: 155,
          h: 54,
          shape: "box",
          color: "orange",
          isLtr: true,
          details: "تشغيل مجدول كل ساعة أو يوم أو أسبوع (مثلاً Nightly Tests أو Backup للداتابيز كل فجر).",
          yaml: `on:
  schedule:
    - cron: '0 3 * * 1' # كل يوم اتنين الساعة 3 صباحاً`,
        },
        {
          id: "manual",
          label: "Manual",
          sublabel: "workflow_dispatch",
          x: 565,
          y: 335,
          w: 165,
          h: 52,
          shape: "pill",
          color: "blue",
          isLtr: true,
          details: "تشغيل يدوي من زرار Run workflow في GitHub أو CLI أو API.",
        },
        {
          id: "indent",
          label: "Indentation & #",
          sublabel: "المسافات + التعليقات",
          x: 235,
          y: 325,
          w: 215,
          h: 54,
          shape: "box",
          color: "green",
          isLtr: true,
          details: "أهم قاعدتين في YAML: المسافات (Spaces مش Tabs) بتحدد مين جوه مين، وعلامة `#` بتكتب بيها Comments توضح الكود.",
        },
      ],
      edges: [
        { from: "yaml", to: "scalar" },
        { from: "yaml", to: "collection" },
        { from: "yaml", to: "indent", curveOffset: 25 },
        { from: "triggers", to: "webhook" },
        { from: "triggers", to: "cron" },
        { from: "triggers", to: "manual", curveOffset: -22 },
      ],
    },
    frontendExample: {
      title: "Cron Schedule لفحص سرعة موقع Frontend كل يوم",
      stackLabel: "Frontend • Nightly Lighthouse & Broken Links Check",
      scenario:
        "بجانب الـ Webhook على الـ Push، بنعمل Cron Trigger كل يوم الفجر يفحص إن مفيش روابط مكسورة أو هبوط في أداء الموقع (Core Web Vitals).",
      stepsSummary: [
        "1. استخدام `schedule: - cron:` (List جوه Map) لتشغيل يومي.",
        "2. استخدام `workflow_dispatch:` عشان تقدر تشغله Manual وقت ما تحب.",
        "3. كتابة Comments بـ `#` تشرح توقيت الـ Cron لباقي التيم.",
      ],
      yaml: `name: Daily Frontend Health Check
on:
  schedule:
    # كل يوم الساعة 4 صباحاً بتوقيت UTC
    - cron: '0 4 * * *'
  workflow_dispatch: # تشغيل يدوي وقت الحاجة

jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run Lighthouse CI
        run: npx @lhci/cli autorun`,
    },
    backendExample: {
      title: "Cron Trigger لأخذ Backup / Cleanup في الـ Backend",
      stackLabel: "Backend • Scheduled DB Cleanup + Nightly Tests",
      scenario:
        "في الـ Backend بنستخدم Schedule/Cron لتنظيف الجلسات المنتهية (Expired Sessions) أو تشغيل Security Scan كل ليلة أوتوماتيك.",
      stepsSummary: [
        "1. استخدام `env:` (Map) لتمرير متغيرات البيئة.",
        "2. استخدام `schedule` لتشغيل السكريبت كل ليلة الساعة 2 صباحاً.",
        "3. دمج Webhook + Schedule + Manual في نفس المشروع.",
      ],
      yaml: `name: Nightly Backend Maintenance
on:
  schedule:
    - cron: '0 2 * * *'
  workflow_dispatch:

jobs:
  cleanup:
    runs-on: ubuntu-latest
    env:
      DRY_RUN: false # Boolean Scalar
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - name: Purge expired tokens
        run: node scripts/purge-sessions.js`,
    },
    interviewQuestions: [
      {
        question: "ليه YAML بتعتبر Superset of JSON، وإيه الميزة الأساسية لـ YAML في ملفات الـ CI/CD؟",
        level: "Junior",
        shortAnswer:
          "لأن مواصفة YAML 1.2 بتقبل أي نص JSON سليم كـ YAML سليم. وميزتها في الـ CI/CD إنها أسهل بكتير في القراءة للعين (من غير أقواس كتير)، والأهم إنها بتدعم الـ Comments (`#`) على عكس JSON!",
        keyPoints: [
          "Any valid JSON is valid YAML.",
          "YAML supports `#` comments — critical for documenting pipelines.",
          "Relies on indentation (spaces, never tabs).",
        ],
      },
      {
        question: "إيه أشهر خطأ بيحصل في `schedule: cron` في GitHub Actions؟",
        level: "Mid",
        shortAnswer:
          "حاجتين: (1) الناس بتنسى إن التوقيت دايماً UTC مش التوقيت المحلي لمصر، (2) إن الـ Cron في GitHub Actions بيشتغل فقط من الـ Default Branch (`main`) وممكن يتأخر كام دقيقة وقت الضغط، ولو الريبو مهجور 60 يوم بيتوقف تلقائياً.",
        keyPoints: [
          "Cron uses UTC timezone.",
          "Only runs on the default branch.",
          "Not guaranteed to fire at the exact second during peak load.",
        ],
      },
      {
        question: "إيه الفرق بين `List` و `Map` في YAML وإزاي بيظهروا في `steps:`؟",
        level: "Senior / Trap",
        shortAnswer:
          "الـ `steps:` نفسها عبارة عن **List of Maps** — كل عنصر فيها بيبدأ بـ `-` (عشان هي List مرتبة) وجوه كل عنصر فيه `name:` و `uses:` أو `run:` (عشان كل Step عبارة عن Map من key/value).",
        keyPoints: [
          "`jobs:` is a Map (key = job_id, value = job config).",
          "`steps:` is a List of Maps (ordered sequentially).",
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 6 — FILTERS (BRANCHES/PATHS) & MANUAL WORKFLOWS (Sheet 4)
  // =========================================================================
  {
    id: "filters-and-manual-workflows",
    pageNumber: 6,
    sheetRef: "ورقة 4 — وش وضهر",
    tabLabel: "6. الفلاتر و Manual",
    tabColor: "#0891b2",
    tabTextColor: "#ffffff",
    badge: "Branches • Paths • GUI / CLI / API",
    title: "فلاتر الـ Branches والـ Paths + طرق تشغيل Manual Workflow",
    subtitle:
      "إزاي تتحكم بدقة إمتى الـ Pipeline يشتغل (release/** و src/ وتجاهل docs)، وازاي تشغّله يدوياً بـ GUI أو CLI أو External API.",
    penHighlightQuote:
      "جوه push بنحدد branches زي release/** وكمان paths لـ target directory معين (زي src) — لو عدّلت doc للكود مش محتاج تشغّل الـ pipeline! والـ manual workflow ليه 3 طرق: GUI (+ input) و GitHub CLI و External API.",
    myNotes: [
      {
        term: "Webhook Events: Push و Pull Request / Merge",
        arabicNote:
          "الـ Webhook بيستقبل Events زي `push` على `main` أو `pull_request` (عند الفتح أو الـ Merge).",
        highlight: "yellow",
      },
      {
        term: "فلتر الـ Branches و Wildcards (`release/**`)",
        arabicNote:
          "جوه `on: push:` بنعمل `branches:` كـ List نحدد فيها البرانشات اللي تهمنا بس:",
        highlight: "mint",
        subItems: [
          "`- main` (البرانش الرئيسي).",
          "`- 'release/**'` أي برانش اسمه يبدأ بـ `release/` (عشان لو مشروع كبير فيه `release/v1.0` و `release/hotfix/v2` يشتغل عليهم كلهم).",
        ],
        tag: "ذكي جداً",
      },
      {
        term: "فلتر الـ Paths (تحديد Target Directory زي `src/` وتجاهل `docs`)",
        arabicNote:
          "تقدر تحدد `paths:` لمجلد معيّن زي `src/**` (أي directory تختاره)، فلو حد عدّل ملف في `docs/` أو `README.md` بس، الـ Pipeline **ميشتغلش على الفاضي**!",
        highlight: "rose",
        subItems: [
          "العكس برضه موجود: `paths-ignore: ['docs/**']` لتجاهل ملفات التوثيق.",
        ],
      },
      {
        term: "تكوين الـ Job وأول خطوة فيه",
        arabicNote:
          "الـ Job بيتكوّن من `runner` (أو Docker) و `steps` (Map/List) — وأول حاجة أصلاً في الـ Job إنك تعمل `checkout`!",
        highlight: "sky",
      },
      {
        term: "الـ Manual Workflow (3 طرق للتشغيل اليدوي)",
        arabicNote:
          "تقدر تشغّل الـ Workflow بشكل يدوي (خصوصاً في CD / Delivery على بيئة معيّنة) بـ 3 طرق:",
        highlight: "yellow",
        subItems: [
          "1. GUI (واجهة GitHub): تضغط Run workflow وتقدر تديله `inputs` (زي اختيار البيئة staging/prod أو رقم الإصدار).",
          "2. CLI: عن طريق `GitHub CLI` (أمر `gh workflow run`).",
          "3. External API: أي تطبيق أو سيرفر خارجي يبعت HTTP Request للـ GitHub REST API يشغّل الـ Workflow.",
        ],
        tag: "3 طرق للـ Manual",
      },
    ],
    stickyWarning: {
      title: "⚡ فرق مهم بين `*` و `**` في الـ Branches و الـ Paths!",
      body: "نجمة واحدة `release/*` بتلقط مستوى واحد بس زي `release/v1` ومبتلقطش `release/v1/hotfix`. أما نجمتين `release/**` بتلقط أي عمق من الـ `/`! ونفس الكلام في `src/**`.",
    },
    deepDives: [
      {
        title: "إزاي تبعت `inputs` للـ Manual Workflow من الـ GUI؟",
        explanation:
          "لما تعرّف `inputs:` تحت `workflow_dispatch:`، GitHub بيعملك فورم أوتوماتيك (Dropdown / Text / Checkbox) جوه صفحة Actions! وتقدر تقرأ القيمة جوه الخطوات بـ `${{ inputs.environment }}`.",
        yamlSnippet: `on:
  workflow_dispatch:
    inputs:
      env:
        description: 'اختار بيئة النشر'
        type: choice
        required: true
        default: 'staging'
        options: [dev, staging, production]`,
      },
      {
        title: "أمر الـ GitHub CLI لتشغيل Workflow يدوياً مع Input",
        explanation:
          "لو بتحب التيرمينال ومش عايز تفتح المتصفح، أداة `gh` الرسمية بتشغّل أي Manual Workflow وتبعتله الـ inputs في سطر واحد!",
        yamlSnippet: `# من التيرمينال باستخدام GitHub CLI:
gh workflow run deploy.yml -f env=staging`,
      },
    ],
    mindMap: {
      title: "خريطة الفلاتر (Branches/Paths) وتشغيل الـ Manual Workflow",
      subtitle: "اضغط على أي فرع عشان تشوف صيغة الـ YAML أو أمر الـ CLI بتاعه",
      height: 390,
      nodes: [
        {
          id: "push-evt",
          label: "on: push / PR",
          sublabel: "Webhook Event",
          x: 215,
          y: 52,
          w: 185,
          h: 54,
          shape: "ellipse",
          color: "yellow",
          isLtr: true,
          details: "أحداث الـ Webhook زي Push أو Pull Request Merge — بنركّب عليها فلاتر عشان متشتغلش عمّال على بطال.",
        },
        {
          id: "branches",
          label: "branches:",
          sublabel: "main • release/**",
          x: 110,
          y: 175,
          w: 175,
          h: 58,
          shape: "box",
          color: "blue",
          isLtr: true,
          details: "تشغّل الـ Pipeline بس لما التعديل يحصل على برانشات محددة زي `main` أو أي برانش يبدأ بـ `release/**`.",
          yaml: `on:
  push:
    branches:
      - main
      - 'release/**'`,
        },
        {
          id: "paths",
          label: "paths:",
          sublabel: "src/** (تجاهل docs)",
          x: 320,
          y: 175,
          w: 190,
          h: 58,
          shape: "box",
          color: "green",
          isLtr: true,
          details: "تحديد مجلد الهدف (Target Directory) زي `src/**`. لو عدّلت ملفات `docs/` بس، الـ Workflow مش هيشتغل ومش هيضيع وقت ولا دقايق!",
          yaml: `on:
  push:
    branches: [main]
    paths:
      - 'src/**'
      - 'package.json'`,
        },
        {
          id: "manual-root",
          label: "Manual Workflow",
          sublabel: "workflow_dispatch",
          x: 625,
          y: 52,
          w: 205,
          h: 54,
          shape: "ellipse",
          color: "rose",
          isLtr: true,
          details: "التشغيل اليدوي للـ Workflow (ممتاز في Continuous Delivery عشان تختار بنفسك إمتى وعلى أي Environment تنشر).",
        },
        {
          id: "gui",
          label: "1. GitHub GUI",
          sublabel: "+ Inputs Form 🖱️",
          x: 525,
          y: 185,
          w: 155,
          h: 54,
          shape: "box",
          color: "purple",
          isLtr: true,
          details: "من تبويب Actions في موقع GitHub تضغط Run workflow وتختار الـ inputs (مثلاً staging أو prod) بسهولة.",
        },
        {
          id: "cli",
          label: "2. GitHub CLI",
          sublabel: "gh workflow run ⌨️",
          x: 715,
          y: 185,
          w: 165,
          h: 54,
          shape: "box",
          color: "orange",
          isLtr: true,
          details: "تشغيل الـ Workflow من التيرمينال مباشرة باستخدام أداة GitHub CLI الرسمية (`gh`).",
          yaml: `gh workflow run release.yml --ref main -f target=staging`,
        },
        {
          id: "ext-api",
          label: "3. External API",
          sublabel: "REST / Dispatch 🌐",
          x: 625,
          y: 318,
          w: 195,
          h: 56,
          shape: "pill",
          color: "blue",
          isLtr: true,
          details: "تشغيل الـ Workflow من نظام خارجي (مثلاً Slack Bot أو Dashboard الشركة أو Workflow تاني) عبر GitHub REST API مع Token.",
          yaml: `curl -X POST \\
  -H "Authorization: Bearer $GITHUB_TOKEN" \\
  https://api.github.com/repos/OWNER/REPO/actions/workflows/deploy.yml/dispatches \\
  -d '{"ref":"main","inputs":{"env":"staging"}}'`,
        },
        {
          id: "checkout-rem",
          label: "Job → Checkout أولاً",
          sublabel: "Runner + Steps Map",
          x: 215,
          y: 318,
          w: 215,
          h: 56,
          shape: "box",
          color: "yellow",
          isLtr: false,
          details: "تذكير من ورقة 4: أول ما الـ Trigger يشتغل ويدخل على الـ Job (على Runner أو Docker)، أول Step هي `checkout`!",
        },
      ],
      edges: [
        { from: "push-evt", to: "branches" },
        { from: "push-evt", to: "paths" },
        { from: "branches", to: "checkout-rem", dashed: true },
        { from: "paths", to: "checkout-rem", dashed: true },
        { from: "manual-root", to: "gui" },
        { from: "manual-root", to: "cli" },
        { from: "manual-root", to: "ext-api" },
      ],
    },
    frontendExample: {
      title: "Monorepo Path Filter للـ Frontend (`apps/web/**`)",
      stackLabel: "Frontend • Monorepo Smart Paths + Manual Deploy",
      scenario:
        "في مشروع فيه مجلد `frontend/` ومجلد `backend/` ومجلد `docs/` في نفس الريبو: بنحط `paths: ['frontend/**']` عشان لو مطور Backend أو Docs عمل Push، الـ Frontend Build ميشتغلش على الفاضي!",
      stepsSummary: [
        "1. تشغيل Frontend CI فقط عند تعديل ملفات `frontend/**`.",
        "2. تجاهل تعديلات `docs/**` و `README.md`.",
        "3. إضافة `workflow_dispatch` بـ input لاختيار بيئة النشر يدوياً من الـ GUI.",
      ],
      yaml: `name: Frontend Monorepo CI
on:
  push:
    branches: [main, 'release/**']
    paths:
      - 'frontend/**'
  workflow_dispatch:
    inputs:
      environment:
        type: choice
        options: [staging, production]
        default: staging

jobs:
  build-web:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm --prefix frontend ci && npm --prefix frontend run build`,
    },
    backendExample: {
      title: "Backend API Path Filter + CLI Rollback/Deploy",
      stackLabel: "Backend • `src/**` Filter + Manual CLI Dispatch",
      scenario:
        "في الـ Backend بنشغّل اختبارات الـ API فقط عند تعديل `src/**` أو `prisma/**`، ونسيب Manual Trigger بالـ GUI/CLI عشان نشغّل Database Seed أو Migration في Staging يدوياً وقت الحاجة.",
      stepsSummary: [
        "1. تصفية التعديلات على `src/**` و `migrations/**` فقط.",
        "2. تجاهل تعديلات التوثيق (`docs/**`).",
        "3. تشغيل Migration يدوي من GitHub CLI أو GUI باختيار الـ Environment.",
      ],
      yaml: `name: Backend Service CI & Manual Migration
on:
  pull_request:
    branches: [main]
    paths:
      - 'src/**'
      - 'migrations/**'
  workflow_dispatch:
    inputs:
      run_migrations:
        type: boolean
        default: false

jobs:
  api-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm test`,
    },
    interviewQuestions: [
      {
        question: "عندك Monorepo فيها Frontend و Backend و Docs — إزاي تمنع تشغيل Pipeline الـ Backend لو حد عدّل بس في الـ Frontend أو الـ Docs؟",
        level: "Junior",
        shortAnswer:
          "باستخدام `paths:` filter جوه الـ `on: push` و `on: pull_request`، بحيث Workflow الـ Backend يسمع فقط لـ `backend/**` و Workflow الـ Frontend يسمع فقط لـ `frontend/**`، وكده تعديلات `docs/**` مبتشغلش أي واحد فيهم!",
        keyPoints: [
          "Use `paths: ['backend/**']` or `paths-ignore: ['docs/**']`.",
          "Saves CI minutes and speeds up developer feedback.",
        ],
      },
      {
        question: "لو حطيت في نفس الـ `on: push` شرط `branches:` وشرط `paths:` مع بعض، العلاقة بينهم AND ولا OR؟",
        level: "Mid",
        shortAnswer:
          "العلاقة بينهم **AND**! يعني لازم الـ Push يكون على Branch مطابق لقائمة `branches` **وكمان** يكون فيه ملف واحد على الأقل اتغيّر جوه قائمة `paths` عشان الـ Workflow يشتغل.",
        keyPoints: [
          "`branches` AND `paths` must both match.",
          "ومينفعش تستخدم `paths` مع `paths-ignore` في نفس الحدث.",
        ],
      },
      {
        question: "إيه الفرق بين `workflow_dispatch` و `repository_dispatch` لما نيجي نشغّل Workflow من External API؟",
        level: "Senior / Trap",
        shortAnswer:
          "`workflow_dispatch` بيستهدف ملف Workflow محدد بالاسم وممكن يشتغل من GUI أو CLI أو API مع inputs واضحة. أما `repository_dispatch` فهو Webhook API مخصص للأنظمة الخارجية (زي CMS أو Stripe أو Jira) بيبعت `event_type` مخصص ويقدر يشغّل أكتر من Workflow مشتركين في نفس الـ event!",
        keyPoints: [
          "`workflow_dispatch` = Targets one specific workflow (GUI + CLI + API).",
          "`repository_dispatch` = Custom external event broadcast across repo workflows (API only).",
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 7 — EXTERNAL API, PIPELINES, RACE CONDITION & SHELLS (Sheet 5)
  // =========================================================================
  {
    id: "pipelines-race-condition-shells",
    pageNumber: 7,
    sheetRef: "ورقة 5 — وش وضهر",
    tabLabel: "7. Race Condition",
    tabColor: "#e11d48",
    tabTextColor: "#ffffff",
    badge: "needs • Artifacts • Context • Shells",
    title: "الـ Pipeline الكامل، وحل الـ Race Condition بـ `needs`، والـ Shells",
    subtitle:
      "ربط Workflow بـ Workflow تاني بالـ API، مراحل Test → Build → Docker/Artifact → Deploy، وحل كارثة التوازي بـ `needs`.",
    penHighlightQuote:
      "① بس خد بالك إن كل دول شغالين مع بعض في نفس الوقت (in parallel)! إزاي أحل الـ Race Condition؟ ← needs solve race condition!",
    myNotes: [
      {
        term: "External API & API Key (تشغيل Workflow من Workflow تاني)",
        arabicNote:
          "عن طريق `External API` ومعاك `API key` (Token)، تقدر تخلي Workflow يشغّل Workflow تاني، أو API خارجي يكلّم Workflow بشكل Manual.",
        highlight: "sky",
      },
      {
        term: "مراحل الـ Workflow Pipeline الكاملة",
        arabicNote:
          "كل `Job` عبارة عن تاسك معينة لحاجة معينة، وجواها `Steps` ورا بعض. وفي المشروع الحقيقي الـ Workflow بيمشي على مراحل:",
        highlight: "yellow",
        subItems: [
          "1. Test: تشمل `Unit Test` و `Functional Test`.",
          "2. Build: بناء المشروع أو عمل `Docker Image` وتطلع منه `Artifact`.",
          "3. Publish / Deploy: نشر الـ Image أو الـ Artifact على السيرفر.",
        ],
      },
      {
        term: "⚠️ التحذير الكبير: Jobs شغالة In Parallel → Race Condition!",
        arabicNote:
          "خد بالك إن كل الـ Jobs دي شغالة مع بعض في نفس الوقت (`in parallel`)! تخيل الـ Deploy يشتغل قبل ما الـ Build والـ Test يخلصوا — ده بيعمل **`Race Condition`**!",
        highlight: "rose",
        subItems: [
          "الحل: **`needs` solve `race condition`** — بتخلي كل Job تستنى اللي قبلها تخلص وتنجح.",
        ],
        tag: "أهم سؤال إنترفيو",
      },
      {
        term: "خصائص الـ Job + الـ Context (`${{ github.job }}`) + الـ Summary",
        arabicNote: "أهم حاجات بتتعامل معاها جوه الـ Job والـ Workflow:",
        highlight: "mint",
        subItems: [
          "أعمدة الـ Job الثلاثة: `runs-on`، `needs`، `steps`.",
          "`${{ github.job }}`: Expression بترجعلك اسم الـ Job الحالي (GitHub Context).",
          "`Workflow Summary`: ملخص Markdown منسّق بيظهر في صفحة نتيجة الـ Workflow (عن طريق `$GITHUB_STEP_SUMMARY`).",
        ],
      },
      {
        term: "أنواع الـ Shell في أوامر `run:`",
        arabicNote: "تقدر تختار الـ Shell اللي هتنفّذ بيه الأوامر حسب الـ OS:",
        highlight: "sky",
        subItems: [
          "`bash` (الافتراضي على Linux و macOS)",
          "`cmd` (موجّه الأوامر الكلاسيكي في Windows)",
          "`powershell` / `pwsh` (الافتراضي على Windows)",
        ],
      },
    ],
    stickyWarning: {
      title: "🚨 تخيّل الكارثة من غير `needs`!",
      body: "من غير `needs`: الـ `test` والـ `build` والـ `deploy` هيتسابقوا مع بعض في نفس الثانية (Race Condition)! ممكن الـ `deploy` يفشل لأنه ملاقاش الـ Artifact، أو الأسوأ: ينشر كود قديم أو مكسور قبل ما الـ `test` يكتشف الـ Bug!",
    },
    deepDives: [
      {
        title: "إزاي تكتب في الـ Workflow Summary (`$GITHUB_STEP_SUMMARY`)؟",
        explanation:
          "بدل ما تخلي التيم يدوّر وسط 500 سطر Logs، تقدر تطبع جدول أو ملخص Markdown نضيف مباشرة في صفحة الـ Summary بتاعة الـ Workflow!",
        yamlSnippet: `- name: Write Workflow Summary
  run: |
    echo "### ✅ Build & Test Summary (\${{ github.job }})" >> $GITHUB_STEP_SUMMARY
    echo "- **Status:** Passed" >> $GITHUB_STEP_SUMMARY
    echo "- **Commit:** \${{ github.sha }}" >> $GITHUB_STEP_SUMMARY`,
      },
      {
        title: "إيه هو الـ Artifact بالظبط؟",
        explanation:
          "الـ Artifact هو المخرجات الجاهزة اللي نتجت عن الـ Build (زي ملف `.zip` للـ Frontend `dist/`، أو ملف `.jar`، أو Docker Image، أو تقارير الاختبارات/لقطات Playwright). بنرفعه بـ `upload-artifact` عشان الـ Deploy Job (أو إنت) تحمّله من غير ما تعمل Build تاني!",
      },
    ],
    mindMap: {
      title: "خريطة الـ Pipeline وحل الـ Race Condition بـ `needs`",
      subtitle: "قارن إزاي `needs` بترتب المراحل وتمنع سباق الـ Jobs — اضغط على أي عقدة",
      height: 390,
      nodes: [
        {
          id: "unit",
          label: "Unit Test",
          sublabel: "Job 1A (Parallel)",
          x: 115,
          y: 72,
          w: 155,
          h: 54,
          shape: "box",
          color: "blue",
          isLtr: true,
          details: "اختبار كل Function أو Component لوحدها بسرعة. بيشتغل بالتوازي مع Functional Test.",
        },
        {
          id: "func",
          label: "Functional Test",
          sublabel: "Job 1B (Parallel)",
          x: 115,
          y: 185,
          w: 165,
          h: 54,
          shape: "box",
          color: "blue",
          isLtr: true,
          details: "اختبار السيناريوهات الكاملة (API / User Flow). يشتغل Parallel مع Unit Test عشان نكسب وقت.",
        },
        {
          id: "build",
          label: "Build + Docker",
          sublabel: "needs: [unit, func]",
          x: 375,
          y: 128,
          w: 195,
          h: 62,
          shape: "box",
          color: "yellow",
          isLtr: true,
          details:
            "مش هيبدأ إلا لما Unit Test و Functional Test ينجحوا (بفضل `needs`). هنا بنبني التطبيق أو الـ Docker Image ونطلع الـ Artifact.",
          yaml: `build:
  needs: [unit-test, functional-test]
  runs-on: ubuntu-latest
  steps:
    - uses: actions/checkout@v4
    - run: docker build -t myapp:latest .`,
        },
        {
          id: "artifact",
          label: "Artifact",
          sublabel: "Image / dist / Report",
          x: 375,
          y: 255,
          w: 175,
          h: 52,
          shape: "pill",
          color: "purple",
          isLtr: true,
          details: "مخرجات الـ Build المحفوظة (ملفات build أو Docker image) عشان تتسلم لمرحلة النشر أو تتراجع لاحقاً.",
        },
        {
          id: "deploy",
          label: "Publish / Deploy",
          sublabel: "needs: build 🚀",
          x: 675,
          y: 128,
          w: 195,
          h: 62,
          shape: "box",
          color: "green",
          isLtr: true,
          details: "آخر مرحلة: تستلم الـ Artifact/Docker Image وتنشره على السيرفر — ومستحيل تشتغل قبل الـ Build بسبب `needs`!",
        },
        {
          id: "race",
          label: "needs ✓ Race Condition",
          sublabel: "تمنع السباق بين الـ Jobs",
          x: 160,
          y: 330,
          w: 235,
          h: 54,
          shape: "box",
          color: "rose",
          isLtr: true,
          details:
            "الـ Race Condition يحصل لما Job تعتمد على نتيجة Job تانية بس الاتنين يشتغلوا مع بعض في نفس الوقت. كلمة `needs:` بتحولهم لترتيب مضمون (DAG).",
        },
        {
          id: "ctx",
          label: "${{ github.job }} + Summary",
          sublabel: "Context & Report",
          x: 455,
          y: 330,
          w: 225,
          h: 54,
          shape: "box",
          color: "orange",
          isLtr: true,
          details: "متغيرات Context زي `${{ github.job }}` لمعرفة اسم الـ Job، و `$GITHUB_STEP_SUMMARY` لعرض ملخص شيك في صفحة الـ Workflow.",
        },
        {
          id: "shell",
          label: "Shells",
          sublabel: "bash • cmd • powershell",
          x: 705,
          y: 330,
          w: 185,
          h: 54,
          shape: "box",
          color: "slate",
          isLtr: true,
          details: "تقدر تحدد لكل Step نوع الـ Shell المناسب: `shell: bash` أو `shell: cmd` أو `shell: powershell`.",
          yaml: `- name: Run PowerShell script
  shell: pwsh
  run: Write-Host "Running job \${{ github.job }}"`,
        },
      ],
      edges: [
        { from: "unit", to: "build", label: "needs" },
        { from: "func", to: "build", label: "needs" },
        { from: "build", to: "artifact", label: "يطلع" },
        { from: "build", to: "deploy", label: "needs" },
        { from: "artifact", to: "deploy", dashed: true, label: "ينشر" },
      ],
    },
    frontendExample: {
      title: "Frontend Pipeline كامل (Test → Build Artifact → Deploy + Summary)",
      stackLabel: "Frontend • Parallel Tests → Artifact → Deploy",
      scenario:
        "بنعمل `unit-test` و `e2e-test` Parallel عشان السرعة، وبعدهم `build` (بـ `needs`) يرفع مجلد `.next` أو `dist` كـ Artifact، وبعدين `deploy` (بـ `needs: build`) ينشره ويكتب Summary.",
      stepsSummary: [
        "1. `unit-test` و `e2e-test` شغالين بالتوازي.",
        "2. `build` يستناهم بـ `needs` ويرفع الـ Artifact.",
        "3. `deploy` يستنى `build` (مفيش Race Condition!) ويكتب Summary.",
      ],
      yaml: `jobs:
  unit-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run test:unit

  e2e-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run test:e2e

  build:
    needs: [unit-test, e2e-test] # يحل الـ Race Condition
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run build
      - uses: actions/upload-artifact@v4
        with:
          name: frontend-dist
          path: dist/

  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v4
        with:
          name: frontend-dist
      - shell: bash
        run: echo "✅ Deployed from \${{ github.job }}" >> $GITHUB_STEP_SUMMARY`,
    },
    backendExample: {
      title: "Backend Docker Image Pipeline + External Workflow Trigger",
      stackLabel: "Backend • Test → Docker Build → Push → Trigger Downstream",
      scenario:
        "في الـ Backend: الأول Unit + Functional Tests، بعدين نبني Docker Image ونرفعه للـ Registry، وفي الآخر ممكن نبعت API Call بـ Token لتشغيل Workflow نشر في ريبو تاني (Infra Repo).",
      stepsSummary: [
        "1. تشغيل Unit & Functional Tests بالتوازي.",
        "2. بناء Docker Image فقط بعد نجاح الاختبارات (`needs`).",
        "3. Publish للـ Image وتشغيل Workflow تاني عبر External API + Token.",
      ],
      yaml: `jobs:
  unit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run test:unit

  functional:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run test:functional

  docker-build:
    needs: [unit, functional]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: docker build -t ghcr.io/myorg/api:\${{ github.sha }} .

  publish-and-notify:
    needs: docker-build
    runs-on: ubuntu-latest
    steps:
      - name: Trigger Infra Workflow via API
        shell: bash
        run: |
          echo "Publishing image & notifying infra workflow for \${{ github.job }}"`,
    },
    interviewQuestions: [
      {
        question: "إيه هو الـ Race Condition في الـ CI/CD Pipelines وإزاي `needs` بتحله؟",
        level: "Junior",
        shortAnswer:
          "بما إن الـ Jobs في GitHub Actions بتشتغل In Parallel افتراضياً، لو عندي `build` و `deploy` من غير ترتيب، هيشتغلوا مع بعض ويتسابقوا (Race Condition) فالـ Deploy يفشل أو ينشر كود غلط. كلمة `needs: build` بتجبر `deploy` يستنى `build` يخلص وينجح الأول.",
        keyPoints: [
          "Default execution = Parallel.",
          "`needs:` creates a Dependency Graph (DAG).",
          "لو الـ Job اللي في `needs` فشل، الـ Job اللي مستنيه بيتعمله Skip تلقائياً.",
        ],
      },
      {
        question: "لو عندي `Job B` عامل `needs: Job A`، و `Job A` فشل — هل في طريقة أخلي `Job B` يشتغل برضه (مثلاً عشان يبعت رسالة فشل على Slack)؟",
        level: "Mid",
        shortAnswer:
          "أيوة! بتضيف شرط `if: always()` أو `if: failure()` على `Job B` مع `needs: Job A`، فهيتنفذ بعد ما `Job A` يخلص حتى لو فشل عشان يبعت التنبيه!",
        keyPoints: [
          "الوضع الافتراضي هو `if: success()`.",
          "للتنبيهات أو الـ Cleanup استخدم `if: always()` أو `if: failure()`.",
        ],
      },
      {
        question: "إيه الفرق بين استخدام `shell: bash` و `shell: powershell` على Windows Runner؟",
        level: "Senior / Trap",
        shortAnswer:
          "الافتراضي على Windows Runner هو `pwsh` (PowerShell)، بس لو السكريبت بتاعك مكتوب بـ Bash syntax (زي `$VAR` أو `&&` أو `echo ... >> $GITHUB_STEP_SUMMARY`) وعايز يشتغل موحّد على Linux و Windows و macOS، تحديد `shell: bash` صراحة بيضمن إنه يستخدم Git Bash على Windows ويمنع أخطاء الـ Syntax!",
        keyPoints: [
          "Cross-platform workflows often set `defaults.run.shell: bash`.",
          "`cmd` و `powershell` ليهم syntax مختلف لمتغيرات البيئة (`%VAR%` vs `$env:VAR`).",
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 8 — ACTIONS, OWNER/REPO@REF, USES & WITH (Sheet 6 Front)
  // =========================================================================
  {
    id: "actions-uses-with-security",
    pageNumber: 8,
    sheetRef: "ورقة 6 — وش",
    tabLabel: "8. uses & with",
    tabColor: "#0d9488",
    tabTextColor: "#ffffff",
    badge: "owner/repo@ref • Marketplace • Security",
    title: "الـ Actions الجاهزة، صيغة `owner/repo@ref`، و `uses:` و `with:`",
    subtitle:
      "منين بتيجي الـ Actions؟ إيه الفرق بين التثبيت بـ Branch أو Tag أو Commit Hash؟ وإزاي نمرّر Parameters بـ `with:`؟",
    penHighlightQuote:
      "uses: معناها عايز أستخدم GitHub Action بصيغة owner/repo@ref — والـ @ref ممكن يكون Branch أو Tag أو Commit Hash (الأأمن) — و with: بتحط فيها الـ Parameters.",
    myNotes: [
      {
        term: "مصادر الـ Action (مين اللي عاملها؟)",
        arabicNote: "أي Action بتستخدمها في الـ Workflow بتكون واحدة من 3:",
        highlight: "yellow",
        subItems: [
          "1. حد عامله (Community / Marketplace Actions).",
          "2. إنت عامله بنفسك (Custom Action جوه الريبو بتاعك).",
          "3. Actions رسمية على GitHub (الأغلب في الـ Actions المشهورة تبع GitHub أو Microsoft زي `actions/checkout`).",
        ],
      },
      {
        term: "تشريح الصيغة: `owner/repo@ref`",
        arabicNote: "كل Action جاهزة على GitHub هي أصلاً Repository عادي (وتقدر تعمله `Fork`!):",
        highlight: "mint",
        subItems: [
          "`owner`: اسم الشخص أو المؤسسة المالكة للريبو (مثلاً `actions`).",
          "`repo`: اسم الـ Repository نفسه (مثلاً `checkout` أو `setup-node`).",
          "`@ref`: النسخة اللي عايز تستخدمها — وليها 3 أشكال:",
          "   • `Branch` (مثلاً `@main` — موجودة بس خطرة لأن الكود ممكن يتغير فجأة!).",
          "   • `Tag` (مثلاً `@v4` — الأكثر شيوعاً وسهولة).",
          "   • `Commit Hash` (مثلاً `@a5ac7e51...` — الأأمن 100% ضد هجمات الـ Supply Chain!).",
        ],
        tag: "أمان الـ Pipeline",
      },
      {
        term: "`uses:` (استدعاء GitHub Action)",
        arabicNote:
          "كلمة `uses:` معناها إني عايز أستخدم GitHub Action جاهزة (أو محلية) بنفس الـ Format: `owner/repo@ref`.",
        highlight: "sky",
      },
      {
        term: "`with:` (تمرير الـ Parameters / Inputs)",
        arabicNote:
          "تحت `uses:` بنكتب `with:` عشان نمرر للـ Action الإعدادات أو الـ Parameters أو نسخة الـ Library اللي محتاجها (زي `node-version: 20`).",
        highlight: "rose",
      },
      {
        term: "`name:` (تسمية الخطوة)",
        arabicNote:
          "بنكتب `name:` لكل خطوة عشان تبان بشكل واضح ومرتب في الـ Logs بتاعة GitHub Actions.",
        highlight: "yellow",
      },
    ],
    stickyWarning: {
      title: "🛡️ نصيحة Senior Security في `owner/repo@ref`!",
      body: "في مشاريع الشركات الحساسة، التثبيت بالـ Branch (`@main`) ممنوع، وحتى الـ Tag (`@v4`) ممكن صاحبه يحركه لـ Commit خبيث لو أكونته اتهكر! أأمن حل هو التثبيت بالـ **Full Commit Hash** (`@692ae256... # v4`) أو عمل **Fork** للـ Action جوه أكونت شركتك!",
    },
    deepDives: [
      {
        title: "مقارنة سريعة بين الـ 3 أنواع من `@ref`",
        explanation:
          "• `@main` (Branch): خطر جداً لأن أي Commit جديد ممكن يكسر الـ Pipeline بتاعك فجأة.\n• `@v4` (Tag): متوازن وشائع جداً للـ Actions الرسمية الموثوقة زي `actions/checkout@v4`.\n• `@a5ac7e51b41094c92402da3b24376905380afc29` (Commit Hash): غير قابل للتغيير (Immutable) — لو الريبو الأصلي اتهكر، الكود اللي عندك مش هيتغير!",
      },
      {
        title: "هل أقدر أستخدم `uses:` لـ Action أنا عاملها جوه مشروعي؟",
        explanation:
          "أيوة! لو عملت Custom Composite Action جوه `.github/actions/my-setup/action.yml`، بتستدعيها محلياً بمسار نسبي زي: `uses: ./.github/actions/my-setup` (بس لازم تكون عامل `actions/checkout` الأول!).",
      },
    ],
    mindMap: {
      title: "خريطة تشريح `owner/repo@ref` و `uses` و `with`",
      subtitle: "نفس الرسمة من الورقة السادسة — اضغط على أي جزء في الصيغة عشان تفهمه",
      height: 390,
      nodes: [
        {
          id: "uses-node",
          label: "uses:",
          sublabel: "استدعاء GitHub Action",
          x: 150,
          y: 65,
          w: 175,
          h: 54,
          shape: "ellipse",
          color: "yellow",
          isLtr: true,
          details:
            "بتقول للـ Step: بدل ما أكتب أوامر Bash بإيدي، شغّل الـ GitHub Action الجاهزة دي بالصيغة `owner/repo@ref`.",
          yaml: `- name: Setup Node.js
  uses: actions/setup-node@v4
  with:
    node-version: 20
    cache: 'npm'`,
        },
        {
          id: "with-node",
          label: "with:",
          sublabel: "Parameters / Inputs",
          x: 150,
          y: 205,
          w: 175,
          h: 54,
          shape: "box",
          color: "purple",
          isLtr: true,
          details:
            "Map بنمرر فيها كل الإعدادات والمدخلات (Parameters) اللي الـ Action بتطلبها (مثلاً إصدار Node أو Python أو مسار الملفات).",
        },
        {
          id: "name-node",
          label: "name:",
          sublabel: "اسم الخطوة في الـ Logs",
          x: 150,
          y: 325,
          w: 175,
          h: 50,
          shape: "box",
          color: "slate",
          isLtr: true,
          details: "اسم وصفي اختياري لكن مهم جداً عشان تقرأ الـ Logs بسهولة لما حاجة تفشل.",
        },
        {
          id: "owner",
          label: "owner",
          sublabel: "GitHub / Microsoft / أنت",
          x: 425,
          y: 65,
          w: 185,
          h: 54,
          shape: "box",
          color: "blue",
          isLtr: true,
          details:
            "اسم المؤسسة أو الشخص اللي عامل الـ Action. أشهر الـ Actions الرسمية تبع `actions` (GitHub) أو `azure` (Microsoft).",
        },
        {
          id: "repo",
          label: "repo",
          sublabel: "Repository (تقدر تعمل Fork)",
          x: 670,
          y: 65,
          w: 205,
          h: 54,
          shape: "box",
          color: "green",
          isLtr: true,
          details:
            "أي Action ما هي إلا GitHub Repository عادي! عشان كده تقدر تدخل تقرأ كوده أو تعملّه Fork عندك وتعدل عليه وتستخدم نسختك الآمنة.",
        },
        {
          id: "ref",
          label: "@ref",
          sublabel: "النسخة المحددة",
          x: 550,
          y: 185,
          w: 145,
          h: 54,
          shape: "ellipse",
          color: "rose",
          isLtr: true,
          details: "بيحدد بالظبط أي إصدار من الـ Action هيشتغل: Branch أو Tag أو Commit Hash.",
        },
        {
          id: "branch-ref",
          label: "@main (Branch)",
          sublabel: "متغير — خطر ⚠️",
          x: 375,
          y: 320,
          w: 155,
          h: 54,
          shape: "box",
          color: "orange",
          isLtr: true,
          details: "الاعتماد على Branch خطير لأن أي تعديل جديد من صاحب الـ Action ممكن يكسر الـ Pipeline بتاعك فجأة.",
        },
        {
          id: "tag-ref",
          label: "@v4 (Tag)",
          sublabel: "الأكثر شيوعاً ✅",
          x: 550,
          y: 320,
          w: 145,
          h: 54,
          shape: "box",
          color: "blue",
          isLtr: true,
          details: "الأشهر والأسهل (زي `@v4`). مناسب جداً للـ Actions الرسمية والموثوقة.",
        },
        {
          id: "sha-ref",
          label: "@a5ac7e... (Commit)",
          sublabel: "الأأمن 100% 🔒",
          x: 725,
          y: 320,
          w: 165,
          h: 54,
          shape: "box",
          color: "green",
          isLtr: true,
          details: "التثبيت بـ Full Commit SHA Hash يضمن إن الكود مستحيل يتغير من وراك — أفضل ممارسة للأمان (Enterprise Security).",
          yaml: `# أفضل ممارسة أمان: Commit Hash + Comment برقم الإصدار
- uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 # v4.2.2`,
        },
      ],
      edges: [
        { from: "uses-node", to: "owner", label: "format" },
        { from: "owner", to: "repo", label: "/" },
        { from: "repo", to: "ref", label: "@" },
        { from: "uses-node", to: "with-node", label: "يمرّر" },
        { from: "with-node", to: "name-node", dashed: true },
        { from: "ref", to: "branch-ref" },
        { from: "ref", to: "tag-ref" },
        { from: "ref", to: "sha-ref" },
      ],
    },
    frontendExample: {
      title: "استخدام `uses:` و `with:` في Frontend (Node + Vercel / Pages)",
      stackLabel: "Frontend • Official Actions + Parameters",
      scenario:
        "في مشروع React/Next.js بنستخدم Actions جاهزة بدل ما نثبت Node أو نعمل Cache بإيدنا: `actions/checkout` و `actions/setup-node` و `actions/cache` ونبعتلهم الـ parameters بـ `with:`.",
      stepsSummary: [
        "1. `actions/checkout@v4` لسحب كود الـ Frontend.",
        "2. `actions/setup-node@v4` مع `with:` لتحديد `node-version` و `cache`.",
        "3. استخدام `actions/upload-pages-artifact` لنشر الموقع بسطرين.",
      ],
      yaml: `steps:
  - name: Checkout Frontend Code
    uses: actions/checkout@v4

  - name: Setup Node 20 with NPM Cache
    uses: actions/setup-node@v4
    with:
      node-version: '20'
      cache: 'npm'

  - name: Build Static Site
    run: npm ci && npm run build

  - name: Upload Build Artifact
    uses: actions/upload-artifact@v4
    with:
      name: nextjs-build
      path: .next/
      retention-days: 7`,
    },
    backendExample: {
      title: "استخدام `uses:` و `with:` في Backend (Docker Login + Push)",
      stackLabel: "Backend • Docker Official Actions + Commit Pinning",
      scenario:
        "في Backend Production Pipeline، بنستخدم Actions رسمية من Docker (`docker/login-action` و `docker/build-push-action`) ونمرّر الـ Secrets و الـ Tags عن طريق `with:` مع تثبيت النسخ بأمان.",
      stepsSummary: [
        "1. تثبيت `actions/checkout` بالـ Commit Hash للأمان العالي.",
        "2. استخدام `docker/login-action` مع `with:` لتسجيل الدخول بالـ Secrets.",
        "3. استخدام `docker/build-push-action` لبناء ورفع الـ Image أوتوماتيك.",
      ],
      yaml: `steps:
  - name: Secure Checkout (Pinned by Commit SHA)
    uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 # v4.2.2

  - name: Login to GitHub Container Registry
    uses: docker/login-action@v3
    with:
      registry: ghcr.io
      username: \${{ github.actor }}
      password: \${{ secrets.GITHUB_TOKEN }}

  - name: Build & Push Backend Docker Image
    uses: docker/build-push-action@v6
    with:
      context: .
      push: true
      tags: ghcr.io/myorg/backend-api:latest`,
    },
    interviewQuestions: [
      {
        question: "إيه الفرق بين `uses:` و `run:` جوه الـ `steps:`؟",
        level: "Junior",
        shortAnswer:
          "`uses:` بتستدعي Action جاهزة (سواء من GitHub Marketplace أو من الريبو بتاعك) وبتاخد إعداداتها في `with:`. أما `run:` فبتنفذ أوامر Shell مباشرة (زي `npm test` أو `docker build`). مينفعش الاتنين يتحطوا في نفس الـ Step!",
        keyPoints: [
          "`uses:` = Reusable Action (`owner/repo@ref`) + optional `with:`.",
          "`run:` = Direct shell command (`bash`/`pwsh`/`cmd`).",
          "A single step has EITHER `uses` OR `run`, never both.",
        ],
      },
      {
        question: "ليه تثبيت الـ Action بـ Commit Hash (`@a5ac7e...`) أأمن من تثبيتها بـ Tag (`@v4`)؟",
        level: "Mid",
        shortAnswer:
          "لأن الـ Git Tag عبارة عن مؤشر قابل للتعديل (Mutable) — لو صاحب الـ Action (أو هاكر سرق حسابه) حرّك Tag `@v4` لـ Commit فيه كود يسرق الـ `GITHUB_TOKEN` والـ Secrets، كل الناس اللي بتستخدم `@v4` هتتأثر فوراً! أما الـ Commit SHA Hash فغير قابل للتغيير (Immutable).",
        keyPoints: [
          "Prevents Supply-Chain Attacks (زي حادثة tj-actions الشهيرة).",
          "Tags and branches are mutable; full 40-char Commit SHAs are immutable.",
        ],
      },
      {
        question: "لو عندك 10 مشاريع في الشركة وكلهم بيعملوا نفس الـ 6 خطوات (Checkout + Setup Node + Auth + Lint)، تعمل إيه عشان متكررش الكود؟",
        level: "Senior / Trap",
        shortAnswer:
          "نعمل **Custom Composite Action** (أو Reusable Workflow) في ريبو مشترك للشركة (أو نعمل Fork للـ Actions الخارجية)، ونستدعيها في كل المشاريع بسطر واحد `uses: my-org/shared-actions/setup-app@v1` مع `with:`!",
        keyPoints: [
          "Composite Actions تجمّع Steps متكررة في Action واحدة.",
          "Reusable Workflows (`workflow_call`) تجمّع Jobs كاملة متكررة.",
          "بيوحّد المعايير ويخلّي التحديث في مكان واحد لكل الشركة.",
        ],
      },
    ],
  },
];
