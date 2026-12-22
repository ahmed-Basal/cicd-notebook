import type { ChapterPage } from "@/types/notebook";

export const chaptersPart1: ChapterPage[] = [
  // =========================================================================
  // CHAPTER 1 — CI/CD FUNDAMENTALS (Sheet 1 Front)
  // =========================================================================
  {
    id: "cicd-fundamentals",
    pageNumber: 1,
    sheetRef: "ورقة 1 — وش",
    tabLabel: "1. CI / CD",
    tabColor: "#ef4444",
    tabTextColor: "#ffffff",
    badge: "الأساسيات • Pipeline",
    title: "أساسيات الـ CI / CD والفرق بين Delivery و Deployment",
    subtitle:
      "إزاي الكود بيتكامل أوتوماتيك من غير ما يوقّع الأبلكيشن، وبيعدّي على البيئات لحد الـ Production.",
    penHighlightQuote:
      "كل ما أعمل push فيه trigger تشوف الكود هل بيتكامل — لو عملت تعديل بتأكد إن الكود ده ميوقّعش باقي الأبلكيشن.",
    myNotes: [
      {
        term: "CI → Continuous Integration (التكامل المستمر)",
        arabicNote:
          "كل ما أعمل push فيه trigger يشوف الكود هل بيتكامل مع المشروع ولا لأ. لو عملت تعديل بتأكد إن الكود ده ميوقّعش باقي الأبلكيشن.",
        highlight: "yellow",
        subItems: ["المسار الأساسي: Developer → CI → Test"],
        tag: "التكامل المستمر",
      },
      {
        term: "CD → Environments (بيئات التشغيل)",
        arabicNote:
          "بتأكد إن الكود شغال صح وينفع ينزل على Production بعد ما يعدّي على البيئات المختلفة بالترتيب:",
        highlight: "mint",
        subItems: [
          "Development (بيئة التطوير)",
          "Test (بيئة الاختبارات)",
          "Staging (بيئة شبه الـ Production بالظبط — كانت مكتوبة Stateyy في الورق)",
          "Production (البيئة الفعلية للمستخدمين)",
        ],
        tag: "البيئات",
      },
      {
        term: "العلاقة بين CI و CD حسب الـ Organization",
        arabicNote:
          "الطبيعي إن الـ CI بيسلّم للـ CD، لكن طريقة النشر بتتحدد حسب طبيعة الشركة (Organization):",
        highlight: "sky",
        subItems: [
          "Manual Deploy (نشر يدوي بعد مراجعة)",
          "Continuous Deploy → Quality Assurance (نشر مستمر أوتوماتيك بعد اختبارات QA قوية)",
        ],
      },
      {
        term: "الفرق بين Delivery و Deployment في الـ CD",
        arabicNote: "الـ CD نفسه بينقسم لمدرستين أساسيتين:",
        highlight: "rose",
        subItems: [
          "Continuous Delivery: كل حاجة جاهزة ومتجربة، لكن النزول للـ Production بيحتاج Manual Approval (موافقة يدوية).",
          "Continuous Deployment: على طول أي حاجة تعدّي الـ Test والـ Quality Assurance في الـ Pipeline بتنزل Production أوتوماتيك من غير تدخل بشري.",
        ],
        tag: "مهم جداً للإنترفيو",
      },
    ],
    stickyWarning: {
      title: "📌 خلاصة القلم الأحمر (متتلخبطش فيهم!)",
      body: "في Continuous Delivery فيه زرار موافقة بشرية (Manual Approval) قبل الـ Production. في Continuous Deployment مفيش زرار — الـ Pipeline لو عدّى كل الـ Tests والـ QA بينشر فوراً على الـ Production!",
    },
    deepDives: [
      {
        title: "ليه بنحتاج Staging قبل Production؟",
        explanation:
          "بيئة الـ Staging بتبقى نسخة طبق الأصل من الـ Production (نفس إعدادات السيرفر، نفس نوع الداتابيز، نفس المتغيرات تقريباً) بس من غير مستخدمين حقيقيين. ده بيمنع مشكلة «الكود شغال على جهازي» (Works on my machine) قبل ما العميل يشوف أي Bug.",
      },
      {
        title: "إمتى الشركة تختار Delivery وإمتى Deployment؟",
        explanation:
          "الشركات الحساسة زي البنوك والـ FinTech والأنظمة الطبية غالباً بتشتغل Continuous Delivery لأن النزول للـ Production بيحتاج توقيت محدد وموافقة مدير أو فريق Release. أما شركات الـ SaaS والـ Startups السريعة (بوجود Automated QA Tests قوية) بتشتغل Continuous Deployment وتنشر عشرات المرات في اليوم.",
        warning:
          "أوعى تعمل Continuous Deployment من غير Automated Tests قوية + خطة Rollback سريعة، وإلا أي Bug صغيرة هتطلع للمستخدمين فوراً!",
      },
    ],
    mindMap: {
      title: "خريطة الـ CI / CD الذهنية التفاعلية",
      subtitle: "نفس الرسمة اللي في الورقة الأولى بشكل تفاعلي — اضغط على أي عقدة للشرح والـ YAML",
      height: 360,
      nodes: [
        {
          id: "dev",
          label: "Developer",
          sublabel: "git push",
          x: 110,
          y: 80,
          w: 136,
          h: 54,
          shape: "box",
          color: "blue",
          isLtr: true,
          details:
            "المطور بيكتب التعديل الجديد ويعمل git push على الريبو، ودي الشرارة اللي بتشغّل الـ Trigger بتاع الـ CI.",
          extraTip: "كل ما الـ commits والـ PRs تبقى صغيرة ومتكررة، كل ما اكتشاف المشاكل في الـ CI يبقى أسرع بكتير.",
        },
        {
          id: "ci",
          label: "CI",
          sublabel: "التكامل المستمر",
          x: 330,
          y: 80,
          w: 145,
          h: 62,
          shape: "ellipse",
          color: "yellow",
          isLtr: true,
          details:
            "Continuous Integration: بيتحقق أوتوماتيك إن الكود الجديد بيتكامل مع باقي المشروع من غير ما يكسر الـ Build أو يوقّع Tests قديمة.",
          yaml: `on: [push, pull_request]
jobs:
  ci-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm test && npm run build`,
        },
        {
          id: "test",
          label: "Test & QA",
          sublabel: "فحص تلقائي",
          x: 560,
          y: 80,
          w: 150,
          h: 54,
          shape: "box",
          color: "green",
          isLtr: true,
          details:
            "تشغيل Lint و Typecheck و Unit Tests و Integration Tests. لو أي اختبار فشل، الـ Pipeline بيقف فوراً ويمنع وصول الكود المكسور للـ CD.",
        },
        {
          id: "cd",
          label: "CD",
          sublabel: "Environments",
          x: 410,
          y: 195,
          w: 155,
          h: 58,
          shape: "ellipse",
          color: "purple",
          isLtr: true,
          details:
            "المرحلة اللي بتاخد الكود اللي نجح في الـ CI وتجهّزه وتنزله على بيئات Development → Test → Staging → Production.",
        },
        {
          id: "delivery",
          label: "Delivery",
          sublabel: "Manual Approval ✋",
          x: 205,
          y: 305,
          w: 195,
          h: 58,
          shape: "box",
          color: "orange",
          isLtr: true,
          details:
            "Continuous Delivery: الكود جاهز ومجرب على Staging، ومستني موافقة بشرية (Manual Approval) من Team Lead أو Release Manager عشان ينزل Production.",
          yaml: `deploy-prod:
  needs: test
  environment: production # مفعّل عليها Required Reviewers في GitHub
  runs-on: ubuntu-latest
  steps:
    - run: echo "Deployed after manual approval!"`,
        },
        {
          id: "deployment",
          label: "Deployment",
          sublabel: "Auto → Production 🚀",
          x: 615,
          y: 305,
          w: 205,
          h: 58,
          shape: "box",
          color: "rose",
          isLtr: true,
          details:
            "Continuous Deployment: بعد ما الكود يعدّي كل الـ Automated Tests والـ QA Pipeline، بينزل مباشرة على الـ Production أوتوماتيك من غير أي تدخل يدوي.",
          extraTip: "بيعتمد على اختبارات E2E قوية + Health Checks + Auto Rollback.",
        },
      ],
      edges: [
        { from: "dev", to: "ci", label: "push trigger" },
        { from: "ci", to: "test", label: "يتأكد إنه سليم" },
        { from: "test", to: "cd", label: "عدّى الاختبارات", curveOffset: 20 },
        { from: "cd", to: "delivery", label: "موافقة يدوية", curveOffset: -18 },
        { from: "cd", to: "deployment", label: "أوتوماتيك", curveOffset: 18 },
      ],
    },
    extraDiagram: {
      title: "مسار البيئات (Environments Pipeline)",
      subtitle: "إزاي الكود بيتنقل بالتدريج من جهاز المطور لحد المستخدم النهائي",
      height: 155,
      nodes: [
        {
          id: "env-dev",
          label: "Development",
          sublabel: "جهاز المطور / Dev",
          x: 110,
          y: 78,
          w: 150,
          h: 58,
          shape: "pill",
          color: "blue",
          isLtr: true,
          details: "أول بيئة المطور بيجرب فيها الكود الجديد بحرية، وممكن يتكسر فيها حاجات أثناء التطوير.",
        },
        {
          id: "env-test",
          label: "Test / QA",
          sublabel: "اختبارات تلقائية",
          x: 310,
          y: 78,
          w: 150,
          h: 58,
          shape: "pill",
          color: "yellow",
          isLtr: true,
          details: "بيئة معزولة بتتشغل فيها Unit / Integration / E2E Tests واختبارات فريق الـ QA.",
        },
        {
          id: "env-stage",
          label: "Staging",
          sublabel: "توأم الـ Prod",
          x: 510,
          y: 78,
          w: 150,
          h: 58,
          shape: "pill",
          color: "orange",
          isLtr: true,
          details: "نسخة مطابقة للـ Production لاختبار الأداء والـ Migrations وتأكيد إن كل شيء تمام قبل الإطلاق.",
        },
        {
          id: "env-prod",
          label: "Production",
          sublabel: "المستخدمين لايف",
          x: 710,
          y: 78,
          w: 155,
          h: 58,
          shape: "pill",
          color: "green",
          isLtr: true,
          details: "البيئة الحقيقية اللي عليها العملاء. أي نشر هنا لازم يكون مضمون وسريع في الـ Rollback لو حصل طارئ.",
        },
      ],
      edges: [
        { from: "env-dev", to: "env-test" },
        { from: "env-test", to: "env-stage" },
        { from: "env-stage", to: "env-prod" },
      ],
    },
    frontendExample: {
      title: "CI/CD لمشروع Frontend (Next.js / React)",
      stackLabel: "Frontend • Next.js + Vercel",
      scenario:
        "لما تعمل Push أو Pull Request، الـ CI بيشغّل ESLint و TypeScript و Build و Playwright E2E. لو كله تمام بيعمل Preview URL على Staging وبعد الموافقة (أو الدمج في main) بينزل Production.",
      stepsSummary: [
        "1. CI يتأكد مفيش أخطاء TypeScript أو ESLint أو Build مكسور.",
        "2. تشغيل اختبارات UI (Vitest / Playwright) عشان نتأكد تعديلك موقعش صفحة تانية.",
        "3. CD يطلع Preview Link (Staging) للمراجعة، وبعد الدمج في main ينزل Production.",
      ],
      yaml: `name: Frontend CI/CD
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  ci-verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run lint
      - run: npm run test
      - run: npm run build`,
    },
    backendExample: {
      title: "CI/CD لمشروع Backend (Node.js API + DB)",
      stackLabel: "Backend • Express / NestJS + Postgres",
      scenario:
        "أي تعديل في API ممكن يكسر Endpoint أو Query. الـ CI بيشغّل Unit & Integration Tests على داتابيز مؤقتة، وبعدين الـ CD (Delivery بموافقة يدوية) يشغّل DB Migrations وينشر الـ Container.",
      stepsSummary: [
        "1. CI يبني الكود ويشغّل API Integration Tests على Test Database.",
        "2. التأكد من إن DB Schema Migrations سليمة ومفيش Breaking Change.",
        "3. CD ينشر على Staging الأول، ويستنى Manual Approval قبل الـ Production.",
      ],
      yaml: `name: Backend CI/CD
on:
  push:
    branches: [main]

jobs:
  test-api:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run test:integration

  deploy-prod:
    needs: test-api
    environment: production # يحتاج Manual Approval (Delivery)
    runs-on: ubuntu-latest
    steps:
      - run: echo "Running DB migrations & deploying API..."`,
    },
    interviewQuestions: [
      {
        question: "إيه الفرق الجوهري بين Continuous Delivery و Continuous Deployment؟",
        level: "Junior",
        shortAnswer:
          "الاتنين بيعملوا Build و Test وتجهيز للنشر أوتوماتيك، بس الفرق في آخر خطوة (النزول للـ Production): الـ Delivery بيحتاج Manual Approval، أما الـ Deployment بينزل أوتوماتيك فوراً بعد ما كل الـ Tests تنجح.",
        keyPoints: [
          "Delivery = Ready to deploy anytime + Human approval gate.",
          "Deployment = Fully automated all the way to Production.",
          "اختيارهم بيعتمد على طبيعة الـ Organization ومستوى ثقتها في الـ Automated QA Tests.",
        ],
      },
      {
        question: "ليه وجود CI مهم حتى لو المشروع لسه مفيهوش Automated Deployment (CD)؟",
        level: "Mid",
        shortAnswer:
          "لأن الـ CI بيكتشف Integration bugs وتضارب الكود بدري جداً على كل Push أو PR قبل ما الكود يتدمج في main، وده بيمنع إن التعديل الجديد يوقّع باقي الأبلكيشن.",
        keyPoints: [
          "Fast feedback loop للمطور في دقايق.",
          "توحيد بيئة الـ Build والـ Test بدل «شغال على جهازي».",
          "الحفاظ على main branch دايماً في حالة صالحة للنشر.",
        ],
      },
      {
        question: "لو نزلنا تحديث بـ Continuous Deployment واكتشفنا Bug في الـ Production، إزاي بتتعامل؟",
        level: "Senior / Trap",
        shortAnswer:
          "مبنستناش نكتب Fix ونحن في Production مكسور — بنعمل Instant Rollback للإصدار اللي قبله أو بنكون شغالين بـ Canary / Blue-Green Deployment مع Health Checks تلقائية توقف الـ Rollout فوراً.",
        keyPoints: [
          "Automated Health Checks & Monitoring alerts.",
          "Feature Flags عشان تطفي الميزة الجديدة من غير Redeploy.",
          "Immutable Artifacts تخلّي الـ Rollback في ثواني.",
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 2 — GITHUB ECOSYSTEM & ACTIONS INTRO (Sheet 1 Back)
  // =========================================================================
  {
    id: "github-and-actions-intro",
    pageNumber: 2,
    sheetRef: "ورقة 1 — ضهر",
    tabLabel: "2. GitHub",
    tabColor: "#2563eb",
    tabTextColor: "#ffffff",
    badge: "GitHub • Triggers",
    title: "منظومة GitHub وبداية GitHub Actions",
    subtitle:
      "مش مجرد استضافة كود — Issues و Discussions و Security و Copilot وملفات الـ Workflow جوه الريبو.",
    penHighlightQuote:
      "في الـ Repository بيبقى عندك .github/workflows — ده هيبقى فيه CI/CD و Automation، وعلشان يشتغل لازم Trigger زي Push أو Star.",
    myNotes: [
      {
        term: "أهم مكونات GitHub (خريطة المنصة)",
        arabicNote: "GitHub بيقدّم أدوات كاملة حوالين الكود مش مجرد Git:",
        highlight: "sky",
        subItems: [
          "Issues: بتبقى Visible لكل الناس وبتتربط بكل حد يعمل Commit (مثلاً Closes #12) وغيرها (etc).",
          "Discussions: مساحة نقاشات مفتوحة وأسئلة وأفكار بين التيم أو المستخدمين.",
          "Security: GitHub أصلاً بيبعتلك تنبيهات لو فيه ثغرة أو مشكلة أمان في الـ Dependencies أو الكود.",
          "Copilot: مساعد الـ AI لكتابة الكود ومراجعته.",
        ],
        tag: "منظومة GitHub",
      },
      {
        term: "GitHub Actions → Workflow",
        arabicNote:
          "GitHub Actions هي أداة الأتمتة المدمجة جوه GitHub، وأي أتمتة فيها بتتكتب كـ Workflow.",
        highlight: "yellow",
      },
      {
        term: "مكان ملفات الـ Workflow جوه الـ Repository",
        arabicNote:
          "لازم الملفات تتحط جوه المسار .github/workflows/ في الريبو، والـ Workflow ده بنعمل بيه حاجتين:",
        highlight: "mint",
        subItems: [
          "CI / CD (اختبار وبناء ونشر المشروع)",
          "Automation (أي أتمتة عامة للريبو زي الترحيب بالمساهمين، إضافة Labels، إرسال إشعارات...)",
        ],
        tag: "المسار الإجباري",
      },
      {
        term: "الـ Trigger (الشرارة اللي بتشغّل الـ Workflow)",
        arabicNote: "علشان الـ Workflow يشتغل لازم تحددله Trigger:",
        highlight: "rose",
        subItems: [
          "Push: ده الأغلب أصلاً — وكمان تقدر تحدده يحصل بس عند Branches معيّنة.",
          "Star (watch event): ممكن تشغّل Workflow حتى لو حد عمل Star للريبو!",
        ],
      },
    ],
    stickyWarning: {
      title: "⚠️ غلطة شائعة في اسم الفولدر!",
      body: "الفولدر اسمه بالظبط `.github/workflows` (بالجمع حرف s في الآخر!) مش `.github/workflow`. لو نسيت حرف الـ s، GitHub هيتجاهل الملف تماماً ومش هيشغّل أي حاجة!",
    },
    deepDives: [
      {
        title: "الفرق بين GitHub Issues و Discussions",
        explanation:
          "الـ Issues مخصصة للمهام القابلة للتنفيذ والإغلاق (Bugs، Features محددة، Tasks تتربط بالـ Commits والـ PRs). أما الـ Discussions فمناسبة للأسئلة المفتوحة (Q&A)، التصويت على أفكار، أو إعلانات المجتمع من غير ما تزحم قائمة الـ Issues.",
      },
      {
        title: "إزاي GitHub Security بيبعتلك تنبيهات أصلاً؟",
        explanation:
          "عن طريق أدوات مدمجة زي Dependabot (بيفحص package.json أو requirements.txt وينبهك لو فيه مكتبة فيها ثغرة ويفتحلك PR بالتحديث)، و Secret Scanning (بينبهك فوراً لو رفعت API Key بالغلط في Commit!).",
      },
    ],
    mindMap: {
      title: "خريطة GitHub & Actions التفاعلية",
      subtitle: "نفس الرسمة من الورقة التانية — اضغط على أي دايرة أو مربع عشان تشوف الشرح",
      height: 390,
      nodes: [
        {
          id: "gh",
          label: "GitHub",
          sublabel: "المنصة الكاملة",
          x: 410,
          y: 48,
          w: 150,
          h: 52,
          shape: "ellipse",
          color: "yellow",
          isLtr: true,
          details:
            "منصة استضافة Git متكاملة بتجمع الكود، إدارة المهام، الأمان، الـ AI، والـ CI/CD في مكان واحد.",
        },
        {
          id: "issues",
          label: "Issues",
          sublabel: "Visible + Commits",
          x: 115,
          y: 150,
          w: 145,
          h: 54,
          shape: "box",
          color: "rose",
          isLtr: true,
          details:
            "تتبع الأخطاء والمهام، وتقدر تربط الـ Commit بيها مباشرة (مثلاً تكتب Fixes #42 في رسالة الـ Commit فتتقفل أوتوماتيك عند الـ Merge).",
        },
        {
          id: "disc",
          label: "Discussions",
          sublabel: "نقاشات وأفكار",
          x: 310,
          y: 150,
          w: 145,
          h: 54,
          shape: "box",
          color: "purple",
          isLtr: true,
          details:
            "منتدى مصغّر جوه الريبو للأسئلة المفتوحة والنقاشات المعمارية قبل ما تتحول لـ Issue رسمية.",
        },
        {
          id: "sec",
          label: "Security",
          sublabel: "تنبيهات ثغرات",
          x: 510,
          y: 150,
          w: 145,
          h: 54,
          shape: "box",
          color: "green",
          isLtr: true,
          details:
            "GitHub بيفحص مكتباتك وأكوادك (Dependabot & CodeQL & Secret Scanning) ويبعتلك تنبيهات لو في ثغرة أو Key متسرب.",
        },
        {
          id: "copilot",
          label: "Copilot",
          sublabel: "مساعد AI",
          x: 705,
          y: 150,
          w: 140,
          h: 54,
          shape: "box",
          color: "orange",
          isLtr: true,
          details: "مساعد ذكاء اصطناعي لكتابة الكود، توليد اختبارات، ومراجعة الـ Pull Requests.",
        },
        {
          id: "actions",
          label: "GitHub Actions",
          sublabel: ".github/workflows",
          x: 410,
          y: 255,
          w: 205,
          h: 56,
          shape: "pill",
          color: "blue",
          isLtr: true,
          details:
            "محرك الـ Workflows جوه الريبو. أي ملف .yml داخل .github/workflows بيشتغل تلقائياً عند حدوث الـ Trigger المحدد.",
          yaml: `# المسار: .github/workflows/welcome.yml
name: Star Celebration
on:
  watch:
    types: [started] # عند عمل Star للريبو
jobs:
  thank-you:
    runs-on: ubuntu-latest
    steps:
      - run: echo "Someone starred the repo!"`,
        },
        {
          id: "cicd",
          label: "CI / CD",
          sublabel: "Test & Deploy",
          x: 150,
          y: 350,
          w: 145,
          h: 50,
          shape: "box",
          color: "green",
          isLtr: true,
          details: "بناء واختبار ونشر الأبلكيشن أوتوماتيك مع كل Push على البرانشات المهمة.",
        },
        {
          id: "auto",
          label: "Automation",
          sublabel: "أتمتة الريبو",
          x: 410,
          y: 350,
          w: 150,
          h: 50,
          shape: "box",
          color: "purple",
          isLtr: true,
          details: "أتمتة مهام غير الكود زي إضافة Labels تلقائياً للـ Issues، إغلاق PRs قديمة، أو إرسال رسالة على Slack.",
        },
        {
          id: "trigger",
          label: "Trigger (Push / Star)",
          sublabel: "على Branches معينة",
          x: 670,
          y: 350,
          w: 195,
          h: 50,
          shape: "box",
          color: "yellow",
          isLtr: true,
          details: "الحدث اللي بيصحّي الـ Workflow — الأشهر هو push على برانشات محددة زي main أو develop، وممكن أي حدث تاني زي star أو issue.",
          yaml: `on:
  push:
    branches: [main, develop]
  issues:
    types: [opened]`,
        },
      ],
      edges: [
        { from: "gh", to: "issues", curveOffset: -15 },
        { from: "gh", to: "disc" },
        { from: "gh", to: "sec" },
        { from: "gh", to: "copilot", curveOffset: 15 },
        { from: "gh", to: "actions", dashed: true },
        { from: "actions", to: "cicd" },
        { from: "actions", to: "auto" },
        { from: "actions", to: "trigger" },
      ],
    },
    frontendExample: {
      title: "Automation + CI للـ Frontend على GitHub",
      stackLabel: "Frontend • Auto-Label + PR Check",
      scenario:
        "في فريق Frontend، أول ما حد يفتح Issue أو يعمل Push على branch الـ UI، GitHub Actions بيشغّل فحص Lighthouse/Bundle Size وبيحط Label تلقائي على الـ PR.",
      stepsSummary: [
        "1. ملف في .github/workflows/pr-check.yml يتفعل عند push على branches محددة.",
        "2. فحص حجم الـ Bundle عشان مفيش مكتبة تقيلة تبوّظ سرعة الموقع.",
        "3. Dependabot في تبويب Security ينبهك لو فيه ثغرة في React/Next.js.",
      ],
      yaml: `name: Frontend Repo Automation
on:
  push:
    branches: [main, dev]
  issues:
    types: [opened]

jobs:
  check-frontend:
    if: github.event_name == 'push'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run build`,
    },
    backendExample: {
      title: "Security Alerts + Automation للـ Backend",
      stackLabel: "Backend • API Repo Security & Triage",
      scenario:
        "في ريبو Backend، تسريب ملف .env أو API Key كارثة. GitHub Security بيوقف الـ Push (Push Protection) و GitHub Actions بيشغّل npm audit على كل Push للبرانشات الرئيسية.",
      stepsSummary: [
        "1. تفعيل Secret Scanning + Dependabot Alerts في GitHub Security.",
        "2. Workflow في .github/workflows/security.yml يفحص الثغرات عند كل push.",
        "3. ربط كل Bug fix commit برقم الـ Issue عشان يبقى فيه سجل واضح.",
      ],
      yaml: `name: Backend Security Audit
on:
  push:
    branches: [main, staging]

jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm audit --audit-level=high`,
    },
    interviewQuestions: [
      {
        question: "فين بالظبط GitHub بيدوّر على ملفات الـ Workflows، وهل ممكن يكون عندي أكتر من Workflow؟",
        level: "Junior",
        shortAnswer:
          "بيدوّر داخل المجلد `.github/workflows/` في الـ root بتاع الريبو، وأيوة تقدر تحط أي عدد من ملفات `.yml` أو `.yaml` (مثلاً واحد للـ CI، واحد للـ Deploy، وواحد للأتمتة).",
        keyPoints: [
          "المسار الصحيح: `.github/workflows/*.yml`.",
          "كل ملف مستقل وليه الـ Triggers بتاعته.",
          "مش لازم كل Workflow يكون CI/CD — ممكن Automation للـ Issues والـ Stars.",
        ],
      },
      {
        question: "هل GitHub Actions مقتصر بس على أحداث الكود زي push و pull_request؟",
        level: "Mid",
        shortAnswer:
          "لأ إطلاقاً، GitHub Actions عبارة عن Event-driven Automation Engine — تقدر تشغله على أحداث غير الكود زي فتح Issue، تعليق جديد، عمل Star للريبو (`watch`)، Release جديد، أو جدول زمني (Cron).",
        keyPoints: [
          "GitHub Actions = CI/CD + General Repository Automation.",
          "أمثلة غير الكود: `issues`, `discussion`, `watch` (star), `release`.",
        ],
      },
      {
        question: "لو مطور رفع AWS Key أو DB Password بالغلط في Commit، إزاي GitHub بيساعدك تمنع الكارثة؟",
        level: "Senior / Trap",
        shortAnswer:
          "ميزة GitHub Secret Scanning و Push Protection بتكتشف أنماط الـ API Keys المعروفة وتمنع الـ Push قبل ما يوصل أصلاً للريبو، ولو وصل بتبعت تنبيه Security فوري، ولازم فوراً تعمل Rotate للـ Key مش بس تمسح الـ Commit!",
        keyPoints: [
          "Push Protection تمنع التسريب قبل حدوثه.",
          "حذف الـ Commit مش كافي لأن الـ Key اتكشف — لازم Revoke & Rotate.",
          "تخزين الأسرار دايماً في GitHub Secrets مش في الكود.",
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 3 — WORKFLOWS, JOBS, RUNNERS & STEPS (Sheet 2 Front)
  // =========================================================================
  {
    id: "workflows-jobs-runners-steps",
    pageNumber: 3,
    sheetRef: "ورقة 2 — وش",
    tabLabel: "3. Jobs & Runners",
    tabColor: "#059669",
    tabTextColor: "#ffffff",
    badge: "المعمارية • Parallel vs Sequential",
    title: "هيكل الـ Workflow: الـ Jobs والـ Runners والـ Steps",
    subtitle:
      "ليه الـ Jobs بتشتغل بالتوازي (Parallel) والـ Steps بالترتيب (Sequential)، وإيه هو الـ Runner اللي بيشغّل كل Job؟",
    penHighlightQuote:
      "كل Job ليه Runner أصلاً — والـ Jobs بتشتغل in parallel إلا لو قولت عايز ترتيب (needs)، إنما الـ Steps جوه الـ Job بتشتغل sequential.",
    myNotes: [
      {
        term: "Workflow (.yml) → مجموعة Jobs",
        arabicNote:
          "ملف الـ Workflow عبارة عن ملف `.yml` بيتكوّن من Job أو أكتر (job, job, job).",
        highlight: "yellow",
      },
      {
        term: "كل Job ليه Runner أصلاً",
        arabicNote:
          "الـ Runner هو السيرفر/البيئة اللي بتشغّل الـ Job ده، وليه أكتر من نوع:",
        highlight: "mint",
        subItems: [
          "OS (سيرفر جاهز على GitHub Cloud زي Ubuntu / Windows / macOS)",
          "Docker (تشغيل الـ Job جوه Container معيّن)",
          "Self-Hosted Runner: يا إما Runner بتاعك على جهازك/سيرفرك، أو على الـ Cloud الخاص بيك (AWS/VPS).",
        ],
        tag: "مهم جداً",
      },
      {
        term: "Jobs → In Parallel (بالتوازي)",
        arabicNote:
          "الوضع الافتراضي إن الـ Jobs بتشتغل كلها مع بعض في نفس الوقت (in parallel) — إلا لو قولت أنا عايز ترتيب، ساعتها تستخدم `needs`.",
        highlight: "rose",
        tag: "قاعدة ذهبية",
      },
      {
        term: "Steps → Sequential (بالترتيب)",
        arabicNote:
          "جوه كل Job فيه Steps (مجموعة من خطوات)، والـ Steps دي بتمشي ورا بعض بالترتيب (Sequential) على نفس الـ Runner.",
        highlight: "sky",
      },
      {
        term: "أي Action → Workflow بيبدأ بـ on",
        arabicNote:
          "كلمة `on:` بتحدد نوع الـ Trigger اللي هيشغّل الـ Workflow (مثال: `star` أو `push`).",
        highlight: "yellow",
      },
    ],
    stickyWarning: {
      title: "🧠 احفظ القاعدة دي زي اسمك!",
      body: "كل Job بياخد Runner مستقل ومعزول (ملفات Job 1 مش متشافة أوتوماتيك في Job 2!)، وبيشتغلوا Parallel إلا بـ `needs`. أما الـ Steps جوه نفس الـ Job فبتشارك نفس الـ Runner ونفس الملفات وبتمشي Sequential خطوة ورا خطوة!",
    },
    deepDives: [
      {
        title: "ليه الـ Jobs معزولة على Runners مختلفة؟",
        explanation:
          "لما كل Job يشتغل على VM (Runner) نضيف ومنفصل، بتضمن إن الـ Tests متتأثرش بملفات مؤقتة من Job تانية، وكمان تقدر تشغّل Job على `ubuntu-latest` وفي نفس الوقت Job تانية على `windows-latest` أو `macos-latest` (زي تطبيقات الموبايل والـ Desktop).",
      },
      {
        title: "إمتى أستخدم Self-Hosted Runner بدل GitHub Cloud Runner؟",
        explanation:
          "بنختار Self-Hosted Runner لما نحتاج: (1) الوصول لسيرفرات أو داتابيز داخلية مقفولة جوه شبكة الشركة (Private VPC)، (2) هاردوير قوي أو GPU مش متاح في الـ Cloud Runners العادية، أو (3) توفير التكلفة في الـ Private Repos اللي بتستهلك آلاف الدقايق.",
      },
    ],
    mindMap: {
      title: "خريطة هيكل الـ Workflow والـ Runners",
      subtitle: "اضغط على أي جزء عشان تفهم علاقته بالباقي وتشوف الـ YAML بتاعه",
      height: 390,
      nodes: [
        {
          id: "wf",
          label: "Workflow (.yml)",
          sublabel: "on: trigger",
          x: 410,
          y: 48,
          w: 185,
          h: 54,
          shape: "ellipse",
          color: "yellow",
          isLtr: true,
          details:
            "الملف الأساسي جوه `.github/workflows/`. بيحدد إمتى يشتغل (`on:`) وإيه الـ Jobs اللي هينفذها.",
          yaml: `name: App Pipeline
on:
  push:
    branches: [main]`,
        },
        {
          id: "job1",
          label: "Job 1 (Test)",
          sublabel: "In Parallel ⚡",
          x: 155,
          y: 165,
          w: 155,
          h: 54,
          shape: "box",
          color: "blue",
          isLtr: true,
          details:
            "Job مستقل ليه Runner خاص بيه. بيشتغل بالتوازي مع Job 2 في نفس اللحظة لتوفير الوقت.",
        },
        {
          id: "job2",
          label: "Job 2 (Lint)",
          sublabel: "In Parallel ⚡",
          x: 410,
          y: 165,
          w: 155,
          h: 54,
          shape: "box",
          color: "blue",
          isLtr: true,
          details:
            "Job تاني بيشتغل في نفس الوقت مع Job 1 على Runner تاني منفصل تماماً.",
        },
        {
          id: "job3",
          label: "Job 3 (Deploy)",
          sublabel: "needs: [job1, job2]",
          x: 665,
          y: 165,
          w: 170,
          h: 54,
          shape: "box",
          color: "rose",
          isLtr: true,
          details:
            "بسبب استخدام `needs`، الـ Job ده مش هيبدأ غير لما Job 1 و Job 2 ينجحوا الاتنين!",
          yaml: `deploy:
  needs: [test, lint]
  runs-on: ubuntu-latest
  steps:
    - run: echo "Deploying safely!"`,
        },
        {
          id: "runner",
          label: "Runner لكل Job",
          sublabel: "OS / Docker / Self-Host",
          x: 195,
          y: 315,
          w: 220,
          h: 64,
          shape: "box",
          color: "green",
          isLtr: false,
          details:
            "الجهاز اللي بينفذ خطوات الـ Job: ممكن يكون سحابي (ubuntu/windows/macos)، أو Container بـ Docker، أو Self-Hosted على جهازك أو Cloud خاص بيك.",
          yaml: `runs-on: ubuntu-latest
# أو تشغيل جوه Docker container:
container: node:20-alpine
# أو جهازك الخاص:
# runs-on: self-hosted`,
        },
        {
          id: "steps",
          label: "Steps (1 → 2 → 3)",
          sublabel: "Sequential بالترتيب",
          x: 595,
          y: 315,
          w: 225,
          h: 64,
          shape: "box",
          color: "purple",
          isLtr: true,
          details:
            "مجموعة خطوات جوه الـ Job بتتنفذ بالترتيب (Sequential) على نفس الـ Runner وتقدر تتبادل الملفات في نفس الـ Workspace.",
          yaml: `steps:
  - name: 1. Checkout
    uses: actions/checkout@v4
  - name: 2. Install
    run: npm ci
  - name: 3. Test
    run: npm test`,
        },
      ],
      edges: [
        { from: "wf", to: "job1", label: "parallel" },
        { from: "wf", to: "job2", label: "parallel" },
        { from: "wf", to: "job3" },
        { from: "job2", to: "job3", label: "needs", dashed: true },
        { from: "job1", to: "runner", label: "runs-on" },
        { from: "job2", to: "steps", label: "جواه خطوات" },
      ],
    },
    frontendExample: {
      title: "Parallel Jobs لتسريع Frontend CI",
      stackLabel: "Frontend • Lint + Typecheck + Test بالتوازي",
      scenario:
        "بدل ما تستنى 9 دقائق ورا بعض، بنفصل `lint` و `typecheck` و `unit-test` كـ 3 Jobs شغالين In Parallel، وبعدين `build` بـ `needs` يشتغل لو التلاتة نجحوا!",
      stepsSummary: [
        "1. ثلاث Jobs شغالين في نفس الوقت على 3 Ubuntu Runners (توفير 60% من الوقت).",
        "2. جوه كل Job الـ Steps ماشية Sequential (checkout → setup-node → npm ci → script).",
        "3. Job الـ Build مستنيهم بـ `needs`.",
      ],
      yaml: `jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run lint

  typecheck:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npx tsc --noEmit

  build:
    needs: [lint, typecheck]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run build`,
    },
    backendExample: {
      title: "Docker Container Runner للـ Backend Tests",
      stackLabel: "Backend • Docker Runner + Sequential Steps",
      scenario:
        "تطبيق Backend محتاج نسخة Node أو Python محددة جداً مع أدوات نظام ثابتة، فبنحدد `container:` (Docker) للـ Job عشان يشتغل في بيئة مطابقة للـ Production.",
      stepsSummary: [
        "1. الـ Job بيشتغل جوه Docker Image جاهزة (`node:20-bullseye`).",
        "2. الـ Steps بتمشي بالترتيب: Checkout → Install → Migrate → Test.",
        "3. لو الـ Tests نجحت، Job النشر يشتغل على Self-Hosted Runner جوه شبكة الشركة.",
      ],
      yaml: `jobs:
  backend-test:
    runs-on: ubuntu-latest
    container:
      image: node:20-bullseye
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm test

  internal-deploy:
    needs: backend-test
    runs-on: self-hosted # سيرفر داخلي جوه الشركة
    steps:
      - run: ./scripts/deploy-internal.sh`,
    },
    interviewQuestions: [
      {
        question: "ليه لو عملت `npm install` في Job 1، مش هلاقي `node_modules` في Job 2؟",
        level: "Junior",
        shortAnswer:
          "لأن كل Job بيشتغل على Runner (VM) جديد ومعزول تماماً! لو عايز تنقل ملفات بين Job والتانية لازم تستخدم `actions/upload-artifact` و `actions/download-artifact` أو `actions/cache`.",
        keyPoints: [
          "Jobs don't share filesystem.",
          "Steps inside the SAME job DO share the filesystem.",
          "استخدم Artifacts لنقل مخرجات الـ Build بين الـ Jobs.",
        ],
      },
      {
        question: "إيه الفرق بين تشغيل خطوتين كـ Steps في نفس الـ Job مقابل تشغيلهم كـ 2 Jobs منفصلين؟",
        level: "Mid",
        shortAnswer:
          "الـ Steps في نفس الـ Job بتشتغل Sequential وبتشارك نفس الـ Runner والملفات من غير Overhead. أما فصلهم لـ 2 Jobs بيخليهم يشتغلوا Parallel (أسرع لو مستقلين) أو على OS مختلف، بس كل Job بيدفع وقت Checkout و Install من الأول.",
        keyPoints: [
          "Steps = Sequential + Shared disk + No duplicate checkout.",
          "Jobs = Parallel + Isolated VMs + Can target different OS/Runners.",
        ],
      },
      {
        question: "إيه المخاطر الأمنية لو شغّلت Self-Hosted Runner على Public Repository؟",
        level: "Senior / Trap",
        shortAnswer:
          "خطر أمني ضخم! أي شخص على الإنترنت يقدر يعمل Fork ويفتح Pull Request فيه كود خبيث يتنفذ مباشرة على جهازك أو سيرفرك الداخلي ويسرق بيانات الشبكة! GitHub نفسه بيحذر من استخدام Self-Hosted Runners على Public Repos.",
        keyPoints: [
          "أي PR خارجي ممكن ينفذ Arbitrary Code على السيرفر بتاعك.",
          "استخدم Self-Hosted فقط على Private Repos أو استخدم Ephemeral Runners معزولة.",
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 4 — CHECKOUT, JENKINS & PRICING (Sheet 2 Back)
  // =========================================================================
  {
    id: "checkout-and-pricing",
    pageNumber: 4,
    sheetRef: "ورقة 2 — ضهر",
    tabLabel: "4. التسعير و Checkout",
    tabColor: "#d97706",
    tabTextColor: "#ffffff",
    badge: "Checkout • Private vs Public vs Local",
    title: "الـ Checkout، ومقارنة Jenkins، وتسعير الـ Runners",
    subtitle:
      "ليه لازم نعمل Checkout للكود أول حاجة؟ وإمتى GitHub Actions مجاني تماماً وإمتى بياخد من رصيد الـ 2000 دقيقة؟",
    penHighlightQuote:
      "الـ Private Repo ليك 2000 دقيقة ببلاش وبعدها بتتحاسب حسب الـ OS، الـ Local Runner مش هيحاسبك أصلاً، والـ Open Source (Public) غير محدود مجاناً!",
    myNotes: [
      {
        term: "GitHub → Checkout للكود",
        arabicNote:
          "لما الـ Runner بيبدأ بيبقى فاضي (الكود مش موجود عليه أوتوماتيك)، فعلشان كده لازم نعمل `Checkout` للكود عشان نسحب ملفات الريبو جوه الـ Runner.",
        highlight: "yellow",
        subItems: ["بشكل عام في الـ `steps:` كل خطوة بيبقى ليها `name:` و `uses:`."],
      },
      {
        term: "Jenkins → Pipeline",
        arabicNote:
          "زي ما GitHub Actions عندها Workflow، أداة Jenkins المشهورة بتسمّي خط التشغيل بتاعها `Pipeline` (Jenkinsfile).",
        highlight: "sky",
      },
      {
        term: "Private Repo → Cloud Runner (2000 دقيقة ببلاش)",
        arabicNote:
          "لو الريبو بتاعك Private وبتستخدم سيرفر GitHub، ليك **2000 دقيقة ببلاش** شهرياً في الخطة المجانية:",
        highlight: "rose",
        subItems: [
          "بعد الـ 2000 دقيقة بتتحاسب بالـ Credit Card أو بتشتري Plan أكبر.",
          "الحساب بيختلف على حسب نوع الـ OS بتاع الـ Runner (Linux أرخص، Windows ضعف التكلفة، macOS أضعاف التكلفة!).",
        ],
        tag: "التكلفة",
      },
      {
        term: "Local / Self-Hosted Runner → مجاني تماماً",
        arabicNote:
          "لما يكون الـ Runner عندك (Local / على جهازك أو سيرفرك)، فـ GitHub **مش هيحاسبك أصلاً** على أي دقايق.",
        highlight: "mint",
      },
      {
        term: "Open Source (Public Repo) → غير محدود مجاناً",
        arabicNote:
          "في المشاريع الـ Public (Open Source)، تقدر تشغّل الـ Workflows **بعدد غير محدود مجاناً** على سيرفرات GitHub!",
        highlight: "mint",
        tag: "ميزة عظيمة",
      },
      {
        term: "Push → تحديد الـ Branches",
        arabicNote:
          "تقدر تحدد في الـ `push` برانشات معينة بس عشان متستهلكش دقايق على الفاضي مع كل Push على أي برانش تجريبي.",
        highlight: "yellow",
      },
    ],
    stickyWarning: {
      title: "💸 احذر مضاعف الدقائق (OS Multiplier)!",
      body: "في الـ Private Repo: دقيقة على Linux = 1 دقيقة من رصيدك. دقيقة على Windows = دقيقتين (2x). دقيقة على macOS = 10 دقايق (10x)! يعني 200 دقيقة على macOS تخلصلك رصيد الـ 2000 دقيقة كله!",
    },
    deepDives: [
      {
        title: "الفرق السريع بين GitHub Actions و Jenkins",
        explanation:
          "Jenkins أداة Self-Hosted عريقة بتنزّلها وتديرها وتحدثها بنفسك على سيرفرك (مرنة جداً لكن صيانتها عليك). أما GitHub Actions فمدمجة مباشرة في GitHub كـ Managed Cloud Service من غير ما تجهز سيرفر من الصفر (وتقدر برضه تربطها بـ Self-Hosted Runner لو حبيت).",
      },
      {
        title: "إزاي توفر دقايق في الـ Private Repo؟",
        explanation:
          "1) استخدم `ubuntu-latest` دايماً إلا لو مضطر لـ Windows/macOS. 2) اعمل Cache لـ `node_modules` أو `pip`. 3) استخدم `branches` و `paths` filters عشان متشغلش الـ CI على تعديلات README. 4) فعّل `concurrency` عشان لو عملت Push جديد يلغي التشغيل القديم اللي لسه شغال!",
        yamlSnippet: `concurrency:
  group: \${{ github.workflow }}-\${{ github.ref }}
  cancel-in-progress: true # يلغي الرن القديم لو عملت Push جديد`,
      },
    ],
    mindMap: {
      title: "خريطة تسعير الـ Runners والـ Checkout",
      subtitle: "قارن بين الـ 3 حالات واضغط على كل حالة للتفاصيل وتوفير التكلفة",
      height: 360,
      nodes: [
        {
          id: "checkout",
          label: "actions/checkout",
          sublabel: "أول Step في الـ Job",
          x: 410,
          y: 52,
          w: 220,
          h: 54,
          shape: "pill",
          color: "yellow",
          isLtr: true,
          details:
            "الـ Runner بيبدأ فاضي تماماً. الخطوة دي بتسحب كود الريبو بتاعك جوه الـ Runner عشان تقدر تشغّل tests أو build.",
          yaml: `steps:
  - name: Checkout repository code
    uses: actions/checkout@v4`,
        },
        {
          id: "runner-root",
          label: "اختيار الـ Runner",
          sublabel: "مين هيدفع؟ 💰",
          x: 410,
          y: 162,
          w: 185,
          h: 54,
          shape: "ellipse",
          color: "blue",
          isLtr: false,
          details:
            "التكلفة بتعتمد على حاجتين: هل الريبو Public ولا Private؟ وهل الـ Runner على سحابة GitHub ولا على جهازك (Local/Self-Hosted)؟",
        },
        {
          id: "public",
          label: "Public / Open Source",
          sublabel: "مجاني غير محدود ∞",
          x: 135,
          y: 295,
          w: 210,
          h: 64,
          shape: "box",
          color: "green",
          isLtr: true,
          details:
            "أي ريبو مفتوح المصدر (Public) بياخد تشغيل Workflows غير محدود مجاناً على GitHub-hosted Runners.",
          extraTip: "ممتاز لمشاريعك الشخصية ومشاريع الـ Portfolio والـ Open Source!",
        },
        {
          id: "private",
          label: "Private (Cloud)",
          sublabel: "2000 دقيقة → Credit Card",
          x: 410,
          y: 295,
          w: 220,
          h: 64,
          shape: "box",
          color: "rose",
          isLtr: true,
          details:
            "ليك 2000 دقيقة مجانية شهرياً (على Linux)، وبعدها بتتحاسب بالكريدت كارد حسب نوع الـ OS (Linux 1x / Windows 2x / macOS 10x) وحسب الـ Plan.",
        },
        {
          id: "local",
          label: "Local / Self-Hosted",
          sublabel: "على جهازك = 0$",
          x: 685,
          y: 295,
          w: 210,
          h: 64,
          shape: "box",
          color: "purple",
          isLtr: true,
          details:
            "الـ Runner شغال على جهازك أو سيرفرك الخاص، فـ GitHub مش بيحاسبك أصلاً على الدقايق — إنت بتدفع بس كهرباء/سيرفر جهازك.",
        },
      ],
      edges: [
        { from: "checkout", to: "runner-root", label: "بيشتغل على" },
        { from: "runner-root", to: "public", label: "Open Source" },
        { from: "runner-root", to: "private", label: "Private Repo" },
        { from: "runner-root", to: "local", label: "جهازك" },
      ],
    },
    frontendExample: {
      title: "توفير دقايق الـ Private Repo في مشروع Frontend",
      stackLabel: "Frontend • Linux Runner + NPM Cache + Concurrency",
      scenario:
        "مشروع شركة Private فيه 10 مطورين Frontend بيعملوا Push كتير. عشان الـ 2000 دقيقة متخلصش في أسبوع، بنستخدم Linux Runner + Caching + إلغاء الـ Run القديم تلقائياً.",
      stepsSummary: [
        "1. استخدام `ubuntu-latest` (أرخص OS = 1x multiplier).",
        "2. تفعيل `cache: 'npm'` عشان `npm ci` يخلص في 10 ثواني بدل دقيقتين.",
        "3. تفعيل `concurrency` عشان لو عملت 3 commits ورا بعض ميحرقش دقايق في الفاضي.",
      ],
      yaml: `name: Cost-Optimized Frontend CI
on:
  push:
    branches: [main, develop]

concurrency:
  group: fe-\${{ github.ref }}
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest # 1x minute rate
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
      - name: Setup Node with cache
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      - run: npm ci && npm run build`,
    },
    backendExample: {
      title: "Self-Hosted Runner لمشروع Backend تقيل",
      stackLabel: "Backend • Private Repo + Local/VPS Runner",
      scenario:
        "عندك Backend Tests تقيلة بتشغّل Docker Compose + Postgres + Redis وبتاخد 15 دقيقة في كل Push، فبدل ما تدفع كتير على GitHub Cloud بتشغّل Self-Hosted Runner على VPS الشركة بـ 0$ دقايق GitHub.",
      stepsSummary: [
        "1. ربط سيرفر VPS كـ Self-Hosted Runner في إعدادات الريبو.",
        "2. كتابة `runs-on: self-hosted` في الـ Job.",
        "3. سحب الكود بـ `actions/checkout` وتشغيل الاختبارات الثقيلة من غير عدّاد دقايق.",
      ],
      yaml: `name: Heavy Backend Integration Suite
on:
  push:
    branches: [main]

jobs:
  integration:
    runs-on: self-hosted # مجاني من ناحية GitHub minutes
    steps:
      - name: Checkout backend repo
        uses: actions/checkout@v4
      - name: Run heavy test suite
        run: docker compose -f docker-compose.test.yml up --abort-on-container-exit`,
    },
    interviewQuestions: [
      {
        question: "ليه أول Step في أغلب الـ Jobs بتكون `uses: actions/checkout@v4`؟",
        level: "Junior",
        shortAnswer:
          "لأن الـ Runner بيبدأ كبيئة فاضية تماماً ومفهوش ملفات الريبو بتاعك. الـ Checkout Action هي اللي بتعمل git clone وتنزّل الكود جوه الـ Runner عشان باقي الخطوات تقدر تشتغل عليه.",
        keyPoints: [
          "Runner starts with an empty workspace.",
          "بدون Checkout، أوامر زي `npm ci` أو `pytest` هتفشل لأن مفيش ملفات!",
        ],
      },
      {
        question: "شركتك عندها Private Repo والـ 2000 دقيقة المجانية خلصت يوم 10 في الشهر — تعمل إيه عشان تقلل الاستهلاك؟",
        level: "Mid",
        shortAnswer:
          "هراجع 5 حاجات: أوقف استخدام macOS/Windows runners لو مش ضروري، أضيف `branches` و `paths` filters، أفعل `concurrency: cancel-in-progress`، أستخدم Caching للـ dependencies، ولو الاستهلاك لسه ضخم أستخدم Self-Hosted Runner.",
        keyPoints: [
          "macOS = 10x minutes, Windows = 2x, Linux = 1x.",
          "Caching + Concurrency cancellation + Path filters بيقللوا الاستهلاك 50-70%.",
        ],
      },
      {
        question: "إمتى تختار Jenkins وإمتى تختار GitHub Actions في مشروع جديد؟",
        level: "Senior / Trap",
        shortAnswer:
          "لو الكود بالفعل على GitHub وعايز سرعة إعداد، صفر صيانة للسيرفرات، ومجتمع Actions جاهز -> GitHub Actions هو الاختيار الأفضل. أما لو الشركة عندها On-Premise Infrastructure صارمة (Air-gapped) أو Pipelines قديمة ضخمة مبنية على Jenkins بالفعل -> Jenkins بيكون مناسب.",
        keyPoints: [
          "GitHub Actions: Zero server maintenance, tight GitHub integration, YAML-first.",
          "Jenkins: Full on-prem control, mature plugin ecosystem, higher ops overhead.",
        ],
      },
    ],
  },
];
