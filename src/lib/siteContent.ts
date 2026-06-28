export const siteContent = {
  // Site metadata
  meta: {
    title: "Japan's Health - あなたの時間を大切にする、信頼できる医療を。",
    description: "当日・翌日予約可能。丁寧な説明と、通いやすい診療時間。Japan's Healthは、忙しいあなたの健康をサポートします。",
    lang: "ja",
  },

  // Header & Navigation
  header: {
    logo: "Japan's Health",
    nav: [
      { label: "診療案内", href: "#services" },
      { label: "予約の流れ", href: "#booking-flow" },
      { label: "クリニック紹介", href: "#about" },
      { label: "アクセス", href: "#access" },
    ],
    cta: "今すぐ予約",
  },

  // Hero Section
  hero: {
    headline: {
      line1: "あなたの時間を大切にする、",
      line2: "信頼できる",
      line3: "医療を。",
    },
    subtext: "当日・翌日予約可能。丁寧な説明と、通いやすい診療時間。\nJapan's Healthは、忙しいあなたの健康をサポートします。",
    ctaPrimary: "今すぐ予約",
    ctaSecondary: "診療時間を確認 →",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "モダンで清潔なクリニック待合室",
    badge: "平日夜8時まで診療",
  },

  // Services Section
  services: {
    overline: "SERVICES",
    heading: "診療案内",
    subtext: "あなたの健康を、総合的にサポートします。",
    cards: [
      {
        id: "general",
        icon: "Stethoscope",
        title: "一般診療",
        description: "風邪、発熱、慢性疾患管理など、日常的な健康相談に対応します。",
        link: "詳しく見る →",
      },
      {
        id: "preventive",
        icon: "Shield",
        title: "予防医療",
        description: "健康診断、予防接種、生活習慣病の早期発見をサポート。",
        link: "詳しく見る →",
      },
      {
        id: "specialist",
        icon: "Heart",
        title: "専門外来",
        description: "内科、皮膚科、整形外科の専門医による診察が受けられます。",
        link: "詳しく見る →",
      },
      {
        id: "online",
        icon: "Video",
        title: "オンライン相談",
        description: "初診後のフォローアップや軽度の症状について、オンラインで相談可能。",
        link: "詳しく見る →",
      },
      {
        id: "english",
        icon: "Globe",
        title: "英語対応可能",
        description: "バイリンガルスタッフによる外国人患者サポートを提供しています。",
        link: "詳しく見る →",
      },
    ],
  },

  // Booking Flow Section
  bookingFlow: {
    overline: "HOW IT WORKS",
    heading: "予約の流れ",
    subtext: "3つのステップで、スムーズに受診できます。",
    steps: [
      {
        number: "01",
        title: "予約する",
        description: "オンライン、電話、またはLINEで簡単予約。当日・翌日の予約も可能です。",
        icon: "CalendarCheck",
      },
      {
        number: "02",
        title: "来院・受診",
        description: "予約時間に来院し、問診票を記入。医師が丁寧に診察いたします。",
        icon: "ClipboardList",
      },
      {
        number: "03",
        title: "お会計・処方",
        description: "受付でお会計。必要に応じて院内処方、または処方箋をお渡しします。",
        icon: "Receipt",
      },
    ],
  },

  // About Section
  about: {
    overline: "ABOUT US",
    heading: "クリニック紹介",
    subtext: "患者様一人ひとりに寄り添う、信頼される医療を目指して。",
    content: {
      philosophy: {
        title: "私たちの理念",
        text: "Japan's Healthは、忙しい現代人の健康をサポートするため、通いやすさと質の高い医療の両立を目指しています。平日は夜8時まで診療し、当日予約にも対応。丁寧な説明と、患者様との信頼関係を大切にしています。",
      },
      credentials: {
        title: "医師紹介",
        text: "院長をはじめ、内科・皮膚科・整形外科の専門医が在籍。日本の医師免許を持つ経験豊富な医師が、エビデンスに基づいた最新の医療を提供します。",
      },
    },
    images: [
      {
        url: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=800&q=80",
        alt: "医師とスタッフ",
      },
      {
        url: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=800&q=80",
        alt: "診察室",
      },
    ],
  },

  // Access Section
  access: {
    overline: "ACCESS & HOURS",
    heading: "アクセス・診療時間",
    subtext: "駅から徒歩3分、通いやすい立地です。",
    address: {
      postal: "〒100-0001",
      text: "東京都千代田区千代田1-1-1\nジャパンズヘルスビル2F",
      station: "最寄駅：東京駅 徒歩3分",
    },
    hours: {
      title: "診療時間",
      schedule: [
        { day: "月〜金", morning: "9:00 - 13:00", afternoon: "15:00 - 20:00" },
        { day: "土曜日", morning: "9:00 - 13:00", afternoon: "14:00 - 17:00" },
        { day: "日曜・祝日", morning: "休診", afternoon: "" },
      ],
      note: "※最終受付は診療終了時間の30分前です。",
    },
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.8274687818447!2d139.7649308!3d35.6812362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188bfbd89f700b%3A0x277c49ba34ed38!2sTokyo%20Station!5e0!3m2!1sen!2sjp!4v1234567890",
  },

  // Booking Form Section
  bookingForm: {
    overline: "BOOK NOW",
    heading: "ご予約・お問い合わせ",
    subtext: "以下のフォームまたはお電話でご予約ください。",
    phone: "03-1234-5678",
    phoneHours: "受付時間：月〜金 9:00-20:00 / 土 9:00-17:00",
    whatsapp: "+81-90-1234-5678",
    form: {
      namePlaceholder: "お名前",
      emailPlaceholder: "メールアドレス",
      phonePlaceholder: "電話番号",
      datePlaceholder: "希望日時",
      messagePlaceholder: "ご相談内容・症状（任意）",
      submitButton: "予約を確定する",
      privacyNote: "個人情報は適切に管理し、診療目的以外には使用いたしません。",
    },
  },

  // Footer
  footer: {
    clinicName: "Japan's Health",
    tagline: "あなたの時間を大切にする、信頼できる医療を。",
    contact: {
      phone: "03-1234-5678",
      email: "japanshealth@gmail.com",
      address: "〒100-0001 東京都千代田区千代田1-1-1",
    },
    hours: {
      title: "診療時間",
      weekday: "月〜金 9:00-13:00 / 15:00-20:00",
      saturday: "土 9:00-13:00 / 14:00-17:00",
      holiday: "日曜・祝日 休診",
    },
    links: [
      { label: "診療案内", href: "#services" },
      { label: "予約の流れ", href: "#booking-flow" },
      { label: "クリニック紹介", href: "#about" },
      { label: "アクセス", href: "#access" },
    ],
    social: [
      { platform: "LINE", icon: "MessageCircle", href: "#" },
      { platform: "Instagram", icon: "Instagram", href: "#" },
      { platform: "Facebook", icon: "Facebook", href: "#" },
    ],
    copyright: "© 2024 Japan's Health. All rights reserved.",
  },
} as const;

export type SiteContent = typeof siteContent;
