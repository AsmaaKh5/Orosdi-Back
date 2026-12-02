/**
 * إعدادات كويز عطور أورزدي باك
 * عدّل هذا الملف فقط لتغيير الأسئلة، العائلات، العطور، الروابط، والواتساب.
 */
window.QUIZ_CONFIG = {
  brand: {
    name: "أورزدي باك",
    nameEn: "Orosdi Back Perfumes",
    tagline: "5 أسئلة بسيطة… ونرشّح لك عطور تناسبك",
    logoUrl:
      "https://www.orosdi-iq.com/cdn/shop/files/logo-removebg.png?v=1774724096&width=600",
    storeUrl: "https://www.orosdi-iq.com",
    whatsappNumber: "9647747952101",
    whatsappMessageTemplate: "السلام عليكم أورزدي باك، أريد أطلب عطر {name}",
    expertWhatsappMessage:
      "السلام عليكم أورزدي باك، طلعت نتيجتي {family} وأحب أستشيركم شنو يناسبني",
  },

  /** ضع معرّف Meta Pixel هنا لتفعيله، مثال: "123456789012345" */
  metaPixelId: "",

  ui: {
    questionKicker: "خلّينا نلاقي عطرك",
    defaultQuestionSubtitle: "اختَر اللي أقرب لك، وماكو إجابة غلط.",
  },

  /**
   * مفاتيح العرض لشرائط النسب في صفحة النتيجة
   * tone: primary | secondary | tertiary
   */
  familyBars: {
    woody: { label: "أخشاب وعود", tone: "primary" },
    amber: { label: "عنبر وتوابل", tone: "secondary" },
    fresh: { label: "حوامض وانتعاش", tone: "tertiary" },
    floral: { label: "زهور ناعمة", tone: "secondary" },
  },

  families: {
    woody: {
      id: "woody",
      name: "الخشبية",
      description:
        "ريحة دافية فيها خشب وأرز، مرتبة وواضحة، تناسب اللي يحب حضور ثابت بدون مبالغة.",
    },
    amber: {
      id: "amber",
      name: "العنبرية",
      description:
        "دافئة وحلوة شوية، تثبت طويل وتمرّك أكثر بالمساء والمناسبات.",
    },
    fresh: {
      id: "fresh",
      name: "المنعشة",
      description:
        "خفيفة ونظيفة، حوامض وهواء، ممتازة لليومي والشغل والحرّ.",
    },
    floral: {
      id: "floral",
      name: "الزهرية",
      description:
        "ناعمة وفيها ورد وياسمين، مرتبة ولطيفة للخروج والمناسبات الخفيفة.",
    },
    "woody-amber": {
      id: "woody-amber",
      name: "الخشبية العنبرية",
      description:
        "مزيج بين الخشب الدافي والعنبر، حضور قوي ومرتب ويثبت ساعات.",
    },
  },

  questions: [
    {
      id: "q1",
      text: "متى تلبس العطر أكثر شي؟",
      subtitle: "اختَر اللي أقرب لأسلوبك.",
      options: [
        {
          label: "بالمساء والمناسبات",
          hint: "ريحة دافية وتمشي معاك ساعات",
          icon: "nights_stay",
          scores: { amber: 2, woody: 1 },
        },
        {
          label: "بالصباح والشغل",
          hint: "خفيفة ونظيفة وما تثقل",
          icon: "wb_sunny",
          scores: { fresh: 2, floral: 1 },
        },
        {
          label: "كل يوم، بأي وقت",
          hint: "ريحة تمشي نهار وليل",
          icon: "schedule",
          scores: { floral: 1, woody: 1, fresh: 1 },
        },
        {
          label: "بموعد أو مناسبة رسمية",
          hint: "حضور واضح ويترك أثر",
          icon: "auto_awesome",
          scores: { woody: 2, amber: 1 },
        },
      ],
    },
    {
      id: "q2",
      text: "أي جو تحسّه أقرب لك؟",
      subtitle: "هذا يساعدنا نعرف إذا تحب الريحة دافية أو منعشة.",
      options: [
        {
          label: "الصيف والحرّ",
          hint: "خفيفة وتبرّد الجو",
          icon: "sunny",
          scores: { fresh: 2, floral: 1 },
        },
        {
          label: "الربيع",
          hint: "ناعمة وفيها ورد",
          icon: "local_florist",
          scores: { floral: 2, fresh: 1 },
        },
        {
          label: "الخريف",
          hint: "خشب خفيف ودفا بسيط",
          icon: "park",
          scores: { woody: 2, amber: 1 },
        },
        {
          label: "الشتاء والليل البارد",
          hint: "ثقيلة وتثبت أكثر",
          icon: "ac_unit",
          scores: { amber: 2, woody: 1 },
        },
      ],
    },
    {
      id: "q3",
      text: "شلون يوصفوك الناس القريبين؟",
      subtitle: "جاوب على اللي يطلع طبيعي.",
      options: [
        {
          label: "هادي وواثق",
          hint: "ريحة مرتبة بدون ضجة",
          icon: "self_improvement",
          scores: { woody: 2, amber: 1 },
        },
        {
          label: "نشيط ومتحرك",
          hint: "انتعاش وطاقة",
          icon: "bolt",
          scores: { fresh: 2, woody: 1 },
        },
        {
          label: "ناعم ورومانسي",
          hint: "دفء ولطف",
          icon: "favorite",
          scores: { floral: 2, amber: 1 },
        },
        {
          label: "غامض ويلفت",
          hint: "أثر قوي وينحسب",
          icon: "visibility",
          scores: { amber: 2, woody: 1 },
        },
      ],
    },
    {
      id: "q4",
      text: "تحب العطر بأي قوة؟",
      subtitle: "من خفيف قريب للجلد… لحد ريحة تثبت طول اليوم.",
      options: [
        {
          label: "خفيف وقريب من الجلد",
          hint: "للاستخدام اليومي بهدوء",
          icon: "water_drop",
          scores: { fresh: 2, floral: 1 },
        },
        {
          label: "وسط، يبان بلباقة",
          hint: "يمشي شغل وخروج",
          icon: "balance",
          scores: { floral: 2, woody: 1 },
        },
        {
          label: "قوي ويُحسّ بيه",
          hint: "يبان بالمكان بوضوح",
          icon: "campaign",
          scores: { woody: 2, amber: 1 },
        },
        {
          label: "ثقيل ويدوم ساعات",
          hint: "للمساء والثبات الطويل",
          icon: "local_fire_department",
          scores: { amber: 2, woody: 1 },
        },
      ],
    },
    {
      id: "q5",
      text: "أي ريحة تميل لها أكثر؟",
      subtitle: "اختَر الأقرب لأنفك عشان نرشّح أدق.",
      options: [
        {
          label: "حوامض، نعناع، بحر",
          hint: "نظيفة ومنعشة",
          icon: "waves",
          scores: { fresh: 3 },
        },
        {
          label: "ورد وياسمين",
          hint: "ناعمة ولطيفة",
          icon: "spa",
          scores: { floral: 3 },
        },
        {
          label: "أخشاب ودخان خفيف",
          hint: "عميقة ومرتبة",
          icon: "forest",
          scores: { woody: 3 },
        },
        {
          label: "عنبر ومسك وفانيلا",
          hint: "دافئة وشرقية",
          icon: "nightlife",
          scores: { amber: 3 },
        },
      ],
    },
  ],

  perfumes: [
    {
      id: "oud-amber",
      name: "عود العنبر الملكي",
      family: "amber",
      shortDescription: "عود وعنبر دافي مع لمسة زعفران، يثبت للمساء زين.",
      image:
        "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&h=400&fit=crop",
      productUrl: "https://www.orosdi-iq.com",
    },
    {
      id: "cedar-spice",
      name: "أرز التوابل الدافئ",
      family: "woody",
      shortDescription: "خشب أرز مع هيل وفلفل وردي، يومي ومرتب.",
      image:
        "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=400&h=400&fit=crop",
      productUrl: "https://www.orosdi-iq.com",
    },
    {
      id: "saffron-musk",
      name: "مسك الزعفران الذهبي",
      family: "amber",
      shortDescription: "زعفران ومسك أبيض وصندل، ناعم وواضح.",
      image:
        "https://images.unsplash.com/photo-1593487568720-92097fb460fb?w=400&h=400&fit=crop",
      productUrl: "https://www.orosdi-iq.com",
    },
    {
      id: "sauvage",
      name: "Dior Sauvage",
      family: "fresh",
      shortDescription: "حار ومنعش، فلفل وبرغموت.",
      image:
        "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop",
      productUrl: "https://www.orosdi-iq.com",
    },
    {
      id: "acqua",
      name: "Acqua di Gio",
      family: "fresh",
      shortDescription: "ريحة بحر نظيفة لليومي.",
      image:
        "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&h=400&fit=crop",
      productUrl: "https://www.orosdi-iq.com",
    },
    {
      id: "bleu",
      name: "Bleu de Chanel",
      family: "fresh",
      shortDescription: "منعش مع لمسة خشب، عصري ومرتب.",
      image:
        "https://images.unsplash.com/photo-1587017539504-67cfbddacd28?w=400&h=400&fit=crop",
      productUrl: "https://www.orosdi-iq.com",
    },
    {
      id: "miss-dior",
      name: "Miss Dior",
      family: "floral",
      shortDescription: "ورد ناعم، حلو للخروج.",
      image:
        "https://images.unsplash.com/photo-1588405748880-12d1d2a59d75?w=400&h=400&fit=crop",
      productUrl: "https://www.orosdi-iq.com",
    },
    {
      id: "bloom",
      name: "Gucci Bloom",
      family: "floral",
      shortDescription: "زهور بيضاء غنية وواضحة.",
      image:
        "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=400&fit=crop",
      productUrl: "https://www.orosdi-iq.com",
    },
    {
      id: "libre",
      name: "YSL Libre",
      family: "floral",
      shortDescription: "لافندر وزهر برتقال، جريء ومرتب.",
      image:
        "https://images.unsplash.com/photo-1547887538-047f81433c6a?w=400&h=400&fit=crop",
      productUrl: "https://www.orosdi-iq.com",
    },
    {
      id: "homme-intense",
      name: "Dior Homme Intense",
      family: "woody",
      shortDescription: "خشب مع لمسة بودرة، فخم وواضح.",
      image:
        "https://images.unsplash.com/photo-1523293182086-7651a8997f4b?w=400&h=400&fit=crop",
      productUrl: "https://www.orosdi-iq.com",
    },
    {
      id: "oud-wood",
      name: "Tom Ford Oud Wood",
      family: "woody",
      shortDescription: "عود وأخشاب ثقيلة، حضور قوي.",
      image:
        "https://images.unsplash.com/photo-1590736969955-71cc94901363?w=400&h=400&fit=crop",
      productUrl: "https://www.orosdi-iq.com",
    },
    {
      id: "layton",
      name: "Parfums de Marly Layton",
      family: "amber",
      shortDescription: "تفاح وتوابل وفانيلا دافية.",
      image:
        "https://images.unsplash.com/photo-1619995745882-f4121dfb1ed0?w=400&h=400&fit=crop",
      productUrl: "https://www.orosdi-iq.com",
    },
  ],
};
