/* eslint-disable no-magic-numbers */
/**
 * Modifiez ce fichier pour changer produit/prix/copie.
 * Gardez `script.js` et `styles.css` tels quels.
 */
window.LANDING_CONFIG = {
  locale: "ar",
  baseUrl: "https://yoursite.com",
  brand: {
    storeName: "بوتيك المغرب",
    accent: "#6B2D5C",
    accent2: "#B8860B",
  },
  product: {
    name: "بيجامة نسائية",
    kicker: "دلّلي نفسك هذا الصيف",
    headline: "راحة وأناقة — البيجامة التي تبحثين عنها",
    subheadline:
      "خفيفة، ناعمة، عملية. توصيل خلال 24–48 ساعة في كل المغرب. الدفع عند الاستلام. ستكون المفضّلة في خزانتك.",
    heroBullets: [
      "قماش مسامي وناعم — بشرتك تتنفس",
      "راحة دون التنازل عن الأناقة",
      "توصيل إلى بابك — الدفع عند الاستلام",
    ],
    heroImage: "assets/ChatGPT_Image_Feb_15__2026__09_54_45_PM-b1b6ca6c-5d8b-4e22-b00a-2f5bb64301f5.png",
    fallbackImage: "assets/product-placeholder.svg",
    imageWidth: 1024,
    imageHeight: 1536,
    price: {
      prefix: "ابتداءً من",
      now: 149,
      was: 199,
      note: "كمية محدودة • توصيل 24–48 ساعة في كل المغرب",
      deliveryNote: "الدفع عند الاستلام فقط — تدفعين عند استلام الطلب",
      currency: "درهم",
    },
    heroBadges: [
      "تصميم أنيق وعصري",
      "ألوان متعددة • مقاسات شاملة",
      "ناعمة على البشرة",
    ],
    miniProof: [
      { icon: "", text: "عملية في الغسيل — تحافظ على اللون" },
      { icon: "", text: "مثالية للنوم والمنزل" },
      { icon: "", text: "نتصل بك لتأكيد الطلب" },
    ],
  },
  trustBar: [
    { icon: "truck", text: "توصيل سريع في كل المغرب" },
    { icon: "cash", text: "الدفع عند الاستلام" },
    { icon: "shield", text: "استبدال ممكن حسب الشروط" },
  ],
  sections: {
    benefitsTitle: "لماذا تختارنه",
    benefits: [
      {
        icon: "spark",
        title: "راحة وانتعاش",
        text: "قماش خفيف ومسامي — بشرتك تتنفس حتى في الأيام الحارة. راحة طيلة الليل.",
      },
      {
        icon: "bolt",
        title: "تصميم أنيق • لمسة أنثوية",
        text: "قطع بسيطة وراقية. راحة دون التنازل عن الأناقة.",
      },
      {
        icon: "badge",
        title: "مثالية للاستخدام اليومي",
        text: "للنوم، الجلوس في المنزل، أو الاستجمام. ناعمة، عملية، تحافظ على شكلها.",
      },
    ],
    beforeAfterTitle: "اختاري لونك",
    beforeAfterCopy:
      "<p class='muted'>اضغطي على اللون الذي يعجبك. املئي النموذج بالمقاس المطلوب. للباقات، نؤكد معك بالهاتف.</p>",
    labelBefore: "أزرق",
    labelAfter: "كاشيري",
    beforeImage: "assets/ChatGPT_Image_Feb_15__2026__09_54_45_PM-b1b6ca6c-5d8b-4e22-b00a-2f5bb64301f5.png",
    afterImage: "assets/ChatGPT_Image_Feb_15__2026__10_03_32_PM-a1ee4fe6-e1a9-4842-97fe-5e9f18bed19e.png",
    howTitle: "الطلب في 3 خطوات",
    howSteps: [
      { title: "اختاري الباقة واللون والمقاس", text: "بضع نقرات." },
      { title: "أدخلي بياناتك وعنوانك", text: "نحتاج الاسم، الهاتف، المدينة وعنوان التوصيل." },
      { title: "نتصل بك ثم نوصّل", text: "تأكيد بالهاتف، ثم التوصيل إلى بابك. الدفع عند الاستلام." },
    ],
    guaranteeTitle: "اشتري بثقة",
    guaranteeText:
      "الدفع عند الاستلام فقط. استبدال المقاس ممكن حسب الشروط. فريقنا معك حتى استلام الطرد.",
    testimonialsTitle: "ما يقوله العملاء",
    testimonials: [
      {
        name: "سارة — مراكش",
        stars: 5,
        text: "ناعمة جداً وراقية. راحة وأناقة. أخذت لونين، والتوصيل كان ممتازاً.",
      },
      {
        name: "حمزة — طنجة",
        stars: 5,
        text: "هدية لزوجتي — تعشقها. بيجامة خفيفة ومريحة. شكراً!",
      },
      {
        name: "أمينة — الدار البيضاء",
        stars: 5,
        text: "توصيل سريع. تحافظ على لونها بعد الغسيل. أنصح بها.",
      },
    ],
    testimonialsRight: [
      {
        name: "ليلى — الرباط",
        stars: 5,
        text: "مثالية للنوم والمنزل. مريحة وأنيقة. توصيل سريع.",
      },
      {
        name: "كريم — فاس",
        stars: 5,
        text: "أمي طلبت واحدة. وصلت في 48 ساعة. هي سعيدة!",
      },
      {
        name: "ياسمين — أغادير",
        stars: 5,
        text: "ألوان رائعة، مقاس مضبوط. جودة عالية. أنصح بها.",
      },
    ],
    countdownLabel: "المتبقي",
    faqTitle: "أسئلة شائعة",
    faq: [
      {
        q: "ما المقاسات المتوفرة؟",
        a: "M, L, XL, XXL و 3XL. مقاسات شاملة للجميع. حددي في النموذج؛ في حالة الشك نتصل بك.",
      },
      {
        q: "متى سيصل طلبي؟",
        a: "خلال 24 إلى 48 ساعة حسب مدينتك والكمية. نؤكد لك الموعد بالهاتف.",
      },
      {
        q: "هل يمكن استبدال المقاس؟",
        a: "نعم. تواصلي معنا بعد الاستلام ونوضح لك الخطوات حسب شروطنا.",
      },
    ],
    productDetails: [],
    orderTitle: "أكملي الطلب — ابتداءً من 149 درهم",
    orderSubtitle:
      "اختاري الباقة واللون والمقاس، ثم املئي النموذج. سنتصل بك لتأكيد الطلب.",
    fineprint:
      "بالتحقق، توافقين على أن نتواصل معك لتأكيد الطلب. الألوان قد تختلف قليلاً حسب الشاشة.",
    footerNote:
      "طلب سريع. توصيل في كل المغرب. الدفع عند الاستلام.",
    policyHtml:
      "<p>نستخدم فقط المعلومات اللازمة لطلبك: الاسم، الهاتف، المدينة والعنوان.</p><p>هذه البيانات تُستخدم للتواصل وتأكيد الطلب وضمان التوصيل. تبقى سرية.</p>",
  },
  order: {
    ctaLabel: "أطلب الآن",
    contact: {
      whatsappNumber: "212698738346",
      whatsappLabel: "اطلبي عبر واتساب",
      phone: "0698738346",
      displayPhone: "+212 6 98 73 83 46",
    },
    options: {
      colors: [
        { label: "أزرق", image: "assets/ChatGPT_Image_Feb_15__2026__09_54_45_PM-b1b6ca6c-5d8b-4e22-b00a-2f5bb64301f5.png" },
        { label: "أخضر", image: "assets/ChatGPT_Image_Feb_15__2026__09_57_28_PM-6323053d-8ed0-4f82-a710-b4cd16d41402.png" },
        { label: "بوردو", image: "assets/ChatGPT_Image_Feb_15__2026__09_59_52_PM-43e1be7d-9c92-416e-8a1e-074d0a01e940.png" },
        { label: "كاشيري", image: "assets/ChatGPT_Image_Feb_15__2026__10_03_32_PM-a1ee4fe6-e1a9-4842-97fe-5e9f18bed19e.png" },
      ],
      sizes: ["M", "L", "XL", "XXL", "3XL"],
    },
    orderFormIntro: "",
    packs: [
      {
        id: "single",
        title: "1 بيجامة — لون واحد، مقاس واحد",
        note: "",
        price: 149,
        compareAt: 199,
        image: "assets/ChatGPT_Image_Feb_15__2026__09_54_45_PM-b1b6ca6c-5d8b-4e22-b00a-2f5bb64301f5.png",
        tag: "",
      },
      {
        id: "double",
        title: "2 بيجامات — الأكثر طلباً، أفضل عرض",
        note: "",
        price: 269,
        compareAt: 398,
        image: "assets/ChatGPT_Image_Feb_15__2026__09_54_45_PM-b1b6ca6c-5d8b-4e22-b00a-2f5bb64301f5.png",
        tag: "الخيار المفضل",
      },
      {
        id: "triple",
        title: "3 بيجامات — أفضل سعر للجودة",
        note: "",
        price: 369,
        compareAt: 597,
        image: "assets/ChatGPT_Image_Feb_15__2026__09_54_45_PM-b1b6ca6c-5d8b-4e22-b00a-2f5bb64301f5.png",
        tag: "توفير",
      },
    ],
  },
  countdown: {
    hours: 2,
  },
  legal: {
    year: new Date().getFullYear(),
    companyLine: "© {year} {store}. جميع الحقوق محفوظة.",
    disclaimerLine:
      "الصور للتوضيح. الألوان قد تختلف قليلاً.",
  },
  copyAr: {
    orderTitle: "المرجو ملئ الاستمارة لاتمام الطلب",
    orderSubtitle: "اختر الحزمة واللون والمقاس، ثم املأ النموذج",
    ctaLabel: "أطلب الان — الدفع عند التوصيل",
    fieldName: "ضع اسمك",
    fieldPhone: "ضع رقم هاتفك",
    fieldCity: "ضع مدينتك",
    fieldAddress: "ضع عنوانك",
    fieldColor: "اللون",
    fieldSize: "المقاس",
    fieldPrice: "السعر",
    submitBtn: "أطلب الان — الدفع عند التوصيل",
    callBtn: "طلب اتصال",
    packLabel: "قطعة",
    packLabelPlural: "قطع",
    total: "المجموع",
    totalLabel: "المجموع المستحق",
    delivery: "التوصيل",
    deliveryLabel: "رسوم التوصيل",
    free: "مجاني",
    placeholderColor: "اختر اللون",
    placeholderSize: "اختر المقاس",
    placeholderCity: "اختر المدينة",
    skipToForm: "الانتقال إلى النموذج",
    linkOrder: "الطلب",
    linkTop: "أعلى الصفحة",
    linkPolicy: "سياسة الخصوصية",
    policyTitle: "سياسة الخصوصية",
    closeLabel: "إغلاق",
  },
};
