"use client";
/* eslint-disable @next/next/no-css-tags -- these route-scoped reference styles intentionally live in public */

import React from "react";
import Image from "next/image";
import { RequestCvModal } from "@/components/RequestCvModal";
import { careerCopy } from "@/components/HomeCareer";
import { type Locale, useLocale, useT } from "@/lib/i18n";

type ViewId =
  | "about"
  | "portfolio"
  | "resume"
  | "automation"
  | "blog"
  | "contact"
  | "terminal"
  | "infrastructure"
  | "design";
type IconName =
  | ViewId
  | "mail"
  | "download"
  | "linkedin"
  | "github"
  | "facebook"
  | "x"
  | "instagram"
  | "credly"
  | "search"
  | "sun"
  | "moon"
  | "map"
  | "message"
  | "send"
  | "arrow";

const labels: Record<Locale, Record<ViewId, string>> = {
  en: {
    about: "About",
    portfolio: "Portfolio",
    resume: "Resume",
    automation: "Automation",
    blog: "Blog",
    contact: "Contact",
    terminal: "Terminal",
    infrastructure: "Cloud Lab",
    design: "Design System",
  },
  ja: {
    about: "概要",
    portfolio: "ポートフォリオ",
    resume: "経歴",
    automation: "自動化",
    blog: "記事",
    contact: "連絡先",
    terminal: "ターミナル",
    infrastructure: "クラウドラボ",
    design: "デザインシステム",
  },
  ar: {
    about: "عني",
    portfolio: "المشاريع",
    resume: "الخبرة",
    automation: "الأتمتة",
    blog: "الكتابة",
    contact: "تواصل",
    terminal: "الطرفية",
    infrastructure: "معمل الكلاود",
    design: "نظام التصميم",
  },
};

const pageUi = {
  en: {
    common: {
      skip: "Skip to content",
      mainNavigation: "Main navigation",
      socialLinks: "Social media links",
      linkComingSoon: "link coming soon",
      search: "Search",
      more: "More",
      moreNavigation: "More navigation",
      quickNavigation: "Quick navigation",
      dark: "Dark",
      light: "Light",
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
      language: "Language",
    },
    header: {
      console: "operator console",
      statusTitle: "system status",
      status: "status",
      available: "available",
      timezone: "tz",
      response: "response",
      requestCv: "Request CV",
    },
    footer: { contact: "Contact", status: "All systems operational" },
    about: {
      title: "About Me",
      meta: "◆ Tokyo, JP · AWS Certified · Arabic / 日本語 / English",
      cta: "See my cloud & product portfolio →",
      stats: "By the Numbers",
      scope: "What I’m Doing",
      languages: "Working Languages",
    },
    portfolio: {
      title: "Cloud & Product Portfolio",
      featured: "Featured projects",
      view: "View project",
      website: "Website",
    },
    automation: {
      title: "Automation Lab",
      intro: "AI-assisted personal and work systems I built to save time, reduce repetitive effort, and keep important actions under control.",
      featured: "Automation case studies",
      view: "Open case study",
      back: "Back to Automation Lab",
      problem: "The problem",
      workflow: "The workflow",
      impact: "The impact",
      stack: "Tools & methods",
    },
    resume: {
      title: "Resume",
      tabs: ["EXPERIENCE", "EDUCATION", "SKILLS", "TOOLS"],
      experience: "Experience",
      education: "Education & Certifications",
      skills: "Core Competencies",
      tools: "Tools & Systems",
    },
    blog: {
      title: "Writing",
      intro:
        "Practical notes on multilingual production, infrastructure learning, and building useful tools from real problems.",
      note: "FIELD NOTE",
      read: "Read article →",
    },
    contact: {
      title: "Contact",
      intro: "Have an opportunity in mind or just want to connect? Send me a message.",
      availability: "Available for opportunities",
      collaborate: "Let’s collaborate",
      fit: "Best fit",
      focus: "CLOUD / INFRASTRUCTURE ROLES · TOKYO / REMOTE",
      response: "Usually responds within 24 hours",
      location: "Tokyo, JP",
      name: "Full Name",
      email: "Email Address",
      message: "Your Message",
      send: "Send Message",
      sending: "Sending…",
      sent: "Message sent. I’ll get back to you shortly.",
      error: "The message couldn’t be sent. Please try again or email me directly.",
      validationError: "Please enter a valid name, email, and a message of at least 5 characters.",
      rateLimitError: "Too many attempts. Please wait a little before trying again, or email me directly.",
      deliveryError: "Email delivery is temporarily unavailable. Please email me directly at m@mahmoud.jp.",
    },
    cloudLab: {
      kicker: "CLOUD BUILD LOG · TOKYO",
      title: "Cloud Lab",
      roadmap: "PUBLIC ROADMAP",
      progress: "01 NEXT BUILD · 01 PRODUCT ITERATING",
      aria: "Cloud lab roadmap",
      evidenceLabel: "Evidence rule:",
      evidence:
        "roadmap items stay visibly labeled until the build, test, screenshots, and documentation are complete.",
      topology: "View the current mahmoud.jp infrastructure topology",
      topologyTitle: "mahmoud.jp — Infrastructure Topology",
      topologyOptions: "Topology options",
      topologyAria: "Infrastructure topology diagram for mahmoud.jp",
      build: "BUILD",
      observability: "OBSERVABILITY",
      foundation: "Operational foundation",
      direction: "Cloud direction",
      statuses: ["NEXT BUILD", "QUEUED", "QUEUED", "ITERATING"],
      labTitles: [
        "Backup & Disaster Recovery",
        "Secure AWS Web Infrastructure",
        "Monitoring & Incident Response",
        "CloudOps Associate",
      ],
      descriptions: [
        "Extend hands-on Windows and Synology recovery experience into an AWS restore-tested design.",
        "Build a documented network and application path with security, HTTPS, monitoring, and cost decisions.",
        "Create alarms, dashboards, notifications, and a runbook around a deliberately triggered failure.",
        "An existing training product for practicing cloud operations through structured operational scenarios.",
      ],
    },
  },
  ja: {
    common: {
      skip: "本文へ移動",
      mainNavigation: "メインナビゲーション",
      socialLinks: "SNSリンク",
      linkComingSoon: "リンク準備中",
      search: "検索",
      more: "その他",
      moreNavigation: "その他のナビゲーション",
      quickNavigation: "クイックナビゲーション",
      dark: "ダーク",
      light: "ライト",
      switchToLight: "ライトモードに切り替える",
      switchToDark: "ダークモードに切り替える",
      language: "言語",
    },
    header: {
      console: "オペレーターコンソール",
      statusTitle: "稼働状況",
      status: "状態",
      available: "対応可能",
      timezone: "時差",
      response: "返信",
      requestCv: "履歴書をリクエスト",
    },
    footer: { contact: "お問い合わせ", status: "すべて正常稼働" },
    about: {
      title: "私について",
      meta: "◆ 東京 · AWS認定 · العربية / 日本語 / English",
      cta: "クラウド・プロジェクトを見る →",
      stats: "数字で見る経験",
      scope: "実務で担当していること",
      languages: "使用言語",
    },
    portfolio: {
      title: "クラウド・プロダクト実績",
      featured: "主なプロジェクト",
      view: "プロジェクトを見る",
      website: "サイト",
    },
    automation: {
      title: "自動化ラボ",
      intro: "時間と反復作業を減らし、重要な対応を管理するために構築した、AI支援の個人・業務システムです。",
      featured: "自動化事例",
      view: "事例を見る",
      back: "自動化ラボに戻る",
      problem: "課題",
      workflow: "ワークフロー",
      impact: "成果",
      stack: "ツール・手法",
    },
    resume: {
      title: "職務経歴",
      tabs: ["経験", "学歴・資格", "スキル", "ツール"],
      experience: "職務経験",
      education: "学歴・資格",
      skills: "主なスキル",
      tools: "ツール・システム",
    },
    blog: {
      title: "記事",
      intro: "多言語制作、インフラ学習、実務から生まれたツールについて書いています。",
      note: "記事",
      read: "記事を読む →",
    },
    contact: {
      title: "お問い合わせ",
      intro: "採用やプロジェクトのご相談がありましたら、お気軽にご連絡ください。",
      availability: "新しい機会を検討中",
      collaborate: "ご連絡はこちら",
      fit: "希望するポジション",
      focus: "クラウド／インフラ職 · 東京／リモート",
      response: "通常24時間以内に返信します",
      location: "東京、日本",
      name: "お名前",
      email: "メールアドレス",
      message: "メッセージ",
      send: "送信する",
      sending: "送信中…",
      sent: "送信しました。確認後、ご連絡します。",
      error: "送信できませんでした。再度お試しいただくか、メールでご連絡ください。",
      validationError: "お名前、正しいメールアドレス、5文字以上のメッセージをご入力ください。",
      rateLimitError: "送信回数が多いため、しばらくしてから再度お試しいただくか、メールでご連絡ください。",
      deliveryError: "現在メールを送信できません。m@mahmoud.jp まで直接ご連絡ください。",
    },
    cloudLab: {
      kicker: "クラウド構築ログ · 東京",
      title: "クラウドラボ",
      roadmap: "公開ロードマップ",
      progress: "次の構築 01 · 改善中の製品 01",
      aria: "クラウドラボのロードマップ",
      evidenceLabel: "公開ルール：",
      evidence: "構築、テスト、画面、ドキュメントが完成するまで、各項目の状態を明記します。",
      topology: "現在の mahmoud.jp 構成を見る",
      topologyTitle: "mahmoud.jp — インフラ構成",
      topologyOptions: "構成図のオプション",
      topologyAria: "mahmoud.jp のインフラ構成図",
      build: "構築",
      observability: "監視",
      foundation: "運用基盤",
      direction: "クラウドへの方向性",
      statuses: ["次の構築", "予定", "予定", "改善中"],
      labTitles: [
        "バックアップ・災害復旧",
        "安全なAWS Webインフラ",
        "監視・インシデント対応",
        "CloudOps Associate",
      ],
      descriptions: [
        "WindowsとSynologyの復旧経験を、AWS上で復元テストまで行う設計に発展させます。",
        "セキュリティ、HTTPS、監視、コスト判断を含むWeb構成を作り、記録します。",
        "障害を発生させ、アラーム、画面、通知、対応手順を作ります。",
        "運用シナリオを通してクラウド運用を学ぶ、改善中のトレーニング製品です。",
      ],
    },
  },
  ar: {
    common: {
      skip: "انتقل إلى المحتوى",
      mainNavigation: "التنقل الرئيسي",
      socialLinks: "روابط الحسابات",
      linkComingSoon: "الرابط قريبًا",
      search: "بحث",
      more: "المزيد",
      moreNavigation: "المزيد من الصفحات",
      quickNavigation: "تنقل سريع",
      dark: "داكن",
      light: "فاتح",
      switchToLight: "التبديل إلى الوضع الفاتح",
      switchToDark: "التبديل إلى الوضع الداكن",
      language: "اللغة",
    },
    header: {
      console: "لوحة التشغيل",
      statusTitle: "حالة النظام",
      status: "الحالة",
      available: "متاح",
      timezone: "التوقيت",
      response: "الرد",
      requestCv: "اطلب السيرة الذاتية",
    },
    footer: { contact: "تواصل", status: "كل الأنظمة تعمل" },
    about: {
      title: "عني",
      meta: "◆ طوكيو، اليابان · معتمد من AWS · العربية / 日本語 / English",
      cta: "شاهد مشاريع الكلاود والمنتجات ←",
      stats: "أرقام سريعة",
      scope: "ما أعمل عليه فعليًا",
      languages: "لغات العمل",
    },
    portfolio: {
      title: "مشاريع الكلاود والمنتجات",
      featured: "المشاريع المميزة",
      view: "شاهد المشروع",
      website: "الموقع",
    },
    automation: {
      title: "معمل الأتمتة",
      intro: "أنظمة شخصية وعملية مدعومة بالذكاء الاصطناعي بنيتها لتوفير الوقت وتقليل الجهد المتكرر وإبقاء الإجراءات المهمة تحت السيطرة.",
      featured: "دراسات حالة الأتمتة",
      view: "افتح دراسة الحالة",
      back: "العودة إلى معمل الأتمتة",
      problem: "المشكلة",
      workflow: "مسار العمل",
      impact: "النتيجة",
      stack: "الأدوات والأساليب",
    },
    resume: {
      title: "السيرة المهنية",
      tabs: ["الخبرة", "التعليم والشهادات", "المهارات", "الأدوات"],
      experience: "الخبرة العملية",
      education: "التعليم والشهادات",
      skills: "المهارات الأساسية",
      tools: "الأدوات والأنظمة",
    },
    blog: {
      title: "الكتابة",
      intro: "ملاحظات عملية عن الإنتاج متعدد اللغات، وتعلّم البنية التحتية، وبناء أدوات لمشكلات حقيقية.",
      note: "مقال",
      read: "اقرأ المقال ←",
    },
    contact: {
      title: "تواصل معي",
      intro: "لديك فرصة مناسبة أو تريد التواصل؟ أرسل لي رسالة.",
      availability: "متاح للفرص المناسبة",
      collaborate: "لنتواصل",
      fit: "الفرص الأنسب",
      focus: "وظائف الكلاود والبنية التحتية · طوكيو / عن بُعد",
      response: "عادةً أرد خلال 24 ساعة",
      location: "طوكيو، اليابان",
      name: "الاسم الكامل",
      email: "البريد الإلكتروني",
      message: "رسالتك",
      send: "إرسال الرسالة",
      sending: "جارٍ الإرسال…",
      sent: "تم إرسال رسالتك. سأرد عليك قريبًا.",
      error: "تعذّر إرسال الرسالة. حاول مرة أخرى أو راسلني مباشرة.",
      validationError: "أدخل اسمًا وبريدًا صحيحين ورسالة لا تقل عن 5 أحرف.",
      rateLimitError: "تمت محاولات كثيرة. انتظر قليلًا ثم حاول مجددًا، أو راسلني مباشرة.",
      deliveryError: "خدمة الإرسال غير متاحة مؤقتًا. راسلني مباشرة على m@mahmoud.jp.",
    },
    cloudLab: {
      kicker: "سجل بناء الكلاود · طوكيو",
      title: "معمل الكلاود",
      roadmap: "خطة العمل العلنية",
      progress: "01 المشروع التالي · 01 منتج قيد التطوير",
      aria: "خطة مشروعات معمل الكلاود",
      evidenceLabel: "قاعدة الإثبات:",
      evidence: "تظل حالة كل مشروع واضحة حتى يكتمل البناء والاختبار والصور والتوثيق.",
      topology: "شاهد البنية الحالية لموقع mahmoud.jp",
      topologyTitle: "mahmoud.jp — مخطط البنية التحتية",
      topologyOptions: "خيارات المخطط",
      topologyAria: "مخطط البنية التحتية لموقع mahmoud.jp",
      build: "البناء",
      observability: "المراقبة",
      foundation: "الأساس التشغيلي",
      direction: "مسار الكلاود",
      statuses: ["المشروع التالي", "في الانتظار", "في الانتظار", "قيد التطوير"],
      labTitles: [
        "النسخ الاحتياطي والتعافي من الأعطال",
        "بنية AWS آمنة للويب",
        "المراقبة والاستجابة للأعطال",
        "CloudOps Associate",
      ],
      descriptions: [
        "تطوير خبرتي في استعادة Windows وSynology إلى تصميم AWS يتم اختبار الاستعادة عليه.",
        "بناء وتوثيق شبكة وتطبيق يشملان الأمان وHTTPS والمراقبة وقرارات التكلفة.",
        "إنشاء تنبيهات ولوحات متابعة وإشعارات ودليل استجابة حول عطل يتم تشغيله عمدًا.",
        "منتج تدريبي قائم لتطبيق عمليات الكلاود من خلال سيناريوهات تشغيل منظمة.",
      ],
    },
  },
} as const;

const viewOrder: ViewId[] = [
  "about",
  "portfolio",
  "resume",
  "infrastructure",
  "automation",
  "contact",
];

function viewFromHash(hash: string): ViewId | null {
  const value = decodeURIComponent(hash.replace(/^#/, ""));
  return viewOrder.includes(value as ViewId) ? (value as ViewId) : null;
}

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const common = {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "app-icon",
  };
  if (name === "about")
    return (
      <svg {...common}>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    );
  if (name === "portfolio")
    return (
      <svg {...common}>
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </svg>
    );
  if (name === "resume")
    return (
      <svg {...common}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    );
  if (name === "blog")
    return (
      <svg {...common}>
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    );
  if (name === "contact" || name === "mail")
    return (
      <svg {...common}>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    );
  if (name === "terminal" || name === "design")
    return (
      <svg {...common}>
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" y1="19" x2="20" y2="19" />
      </svg>
    );
  if (name === "infrastructure")
    return (
      <svg {...common}>
        <path d="M7 18h10.5a4 4 0 0 0 .5-7.96A6.2 6.2 0 0 0 6.4 8.6 4.7 4.7 0 0 0 7 18Z" />
        <path d="M12 11v5M9.5 13.5h5" />
      </svg>
    );
  if (name === "automation")
    return (
      <svg {...common}>
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="18" cy="12" r="2.5" />
        <circle cx="6" cy="18" r="2.5" />
        <path d="M8.5 6h3a4 4 0 0 1 4 4v0" />
        <path d="M8.5 18h3a4 4 0 0 0 4-4v0" />
      </svg>
    );
  if (name === "download")
    return (
      <svg {...common} strokeWidth="2.5">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    );
  if (name === "linkedin")
    return (
      <svg {...common}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  if (name === "github")
    return (
      <svg {...common}>
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    );
  if (name === "facebook")
    return (
      <svg {...common}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  if (name === "x")
    return (
      <svg {...common}>
        <path d="M4 4l11.733 16H20L8.267 4z" />
        <path d="M4 20l6.768-6.768m2.464-2.464L20 4" />
      </svg>
    );
  if (name === "instagram")
    return (
      <svg {...common}>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  if (name === "credly")
    return (
      <svg {...common}>
        <path d="M12 3 5 6v5c0 4.6 2.8 8.2 7 10 4.2-1.8 7-5.4 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  if (name === "search")
    return (
      <svg {...common} strokeWidth="2.5">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    );
  if (name === "sun")
    return (
      <svg {...common} strokeWidth="2.5">
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
      </svg>
    );
  if (name === "moon")
    return (
      <svg {...common} strokeWidth="2.5">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    );
  if (name === "map")
    return (
      <svg {...common}>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    );
  if (name === "message")
    return (
      <svg {...common}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    );
  if (name === "send")
    return (
      <svg {...common}>
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </svg>
    );
  return (
    <svg {...common}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function LocaleControl() {
  const { locale, setLocale } = useLocale();
  const ui = useT(pageUi);
  return (
    <div
      className="locale-seg"
      role="radiogroup"
      aria-label={`${ui.common.language}: ${locale.toUpperCase()}`}
      dir="ltr"
    >
      {(["en", "ja", "ar"] as Locale[]).map((code) => (
        <button
          key={code}
          className={`locale-seg__btn${locale === code ? " locale-seg__btn--active" : ""}`}
          aria-pressed={locale === code}
          onClick={() => setLocale(code)}
        >
          {code === "ja" ? "JA" : code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function Header({ onCv }: { onCv: () => void }) {
  const { locale } = useLocale();
  const ui = useT(pageUi);
  const role =
    locale === "ja"
      ? "クラウドエンジニア志望"
      : locale === "ar"
        ? "في طريقي لهندسة الكلاود"
        : "Aspiring Cloud Engineer";
  return (
    <header className="header box box-entrance box-entrance--header header--collapsed">
      <div className="header__chrome" aria-hidden="true">
        <span className="header__chrome-dot header__chrome-dot--red" />
        <span className="header__chrome-dot header__chrome-dot--amber" />
        <span className="header__chrome-dot header__chrome-dot--green" />
        <span className="header__chrome-label">{ui.header.console}</span>
      </div>
      <div className="header__body">
        <div className="header-identity">
          <div className="header-identity__photo ma-profile-photo">
            <Image
              src="/mahmoud-profile-wide.png"
              alt="Mahmoud Adel"
              width={1122}
              height={1402}
              sizes="(max-width: 580px) 64px, (max-width: 991px) 72px, 96px"
              preload
            />
          </div>
          <div className="header-identity__info">
            <div className="header-identity__name">
              Mahmoud{" "}
              <span className="header-identity__name-surname">Adel</span>
            </div>
            <div className="header-identity__role-rotator">
              <span className="header-identity__role active">{role}</span>
            </div>
            <div className="header-identity__operator">
              SYSTEMS · CLOUD · AUTOMATION
            </div>
          </div>
        </div>
        <div className="header-signal">
          <div className="header-signal__title">{ui.header.statusTitle}</div>
          <div className="header-signal__board">
            <div className="header-signal__row header-signal__row--status">
              <span className="header-signal__key">{ui.header.status}</span>
              <span className="header-signal__value">
                <span className="header-signal__dot" aria-hidden="true" />{" "}
                {ui.header.available}
              </span>
            </div>
            <div className="header-signal__row">
              <span className="header-signal__key">{ui.header.timezone}</span>
              <span className="header-signal__value">GMT+9</span>
            </div>
            <div className="header-signal__row">
              <span className="header-signal__key">{ui.header.response}</span>
              <span className="header-signal__value">&lt;24h</span>
            </div>
          </div>
        </div>
        <div className="header-action">
          <div data-v-b9e1b4aa="" className="cv-group cv-group--header">
            <button
              data-v-b9e1b4aa=""
              className="cv-btn cv-btn--header"
              aria-label={ui.header.requestCv}
              onClick={onCv}
            >
              <span data-v-b9e1b4aa="" className="cv-btn__icon">
                <Icon name="resume" size={16} />
              </span>
              <span
                data-v-b9e1b4aa=""
                className="cv-btn__text cv-btn__text--responsive"
              >
                {ui.header.requestCv}
              </span>
            </button>
            <button
              data-v-b9e1b4aa=""
              className="cv-trigger"
              aria-hidden="true"
              tabIndex={-1}
              onClick={onCv}
            >
              <svg
                data-v-b9e1b4aa=""
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                width="12"
                height="12"
                className="cv-chevron"
              >
                <polyline data-v-b9e1b4aa="" points="6 9 12 15 18 9" />
              </svg>
            </button>
          </div>
          <a href="mailto:m@mahmoud.jp" className="header-action__email">
            <Icon name="mail" size={14} /> m@mahmoud.jp
          </a>
          <ul className="header-action__social" aria-label={ui.common.socialLinks}>
            <li>
              <span
                className="header-social__pending"
                aria-label={`Facebook — ${ui.common.linkComingSoon}`}
                title={`Facebook — ${ui.common.linkComingSoon}`}
              >
                <Icon name="facebook" size={16} />
              </span>
            </li>
            <li>
              <span
                className="header-social__pending"
                aria-label={`X — ${ui.common.linkComingSoon}`}
                title={`X — ${ui.common.linkComingSoon}`}
              >
                <Icon name="x" size={16} />
              </span>
            </li>
            <li>
              <span
                className="header-social__pending"
                aria-label={`Instagram — ${ui.common.linkComingSoon}`}
                title={`Instagram — ${ui.common.linkComingSoon}`}
              >
                <Icon name="instagram" size={16} />
              </span>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/mahmoud-adel-jp"
                target="_blank"
                rel="noopener"
                aria-label="LinkedIn"
              >
                <Icon name="linkedin" size={16} />
              </a>
            </li>
            <li>
              <a
                href="https://github.com/MahmoudJP"
                target="_blank"
                rel="noopener"
                aria-label="GitHub"
              >
                <Icon name="github" size={16} />
              </a>
            </li>
            <li>
              <span
                className="header-social__pending"
                aria-label={`Credly — ${ui.common.linkComingSoon}`}
                title={`Credly — ${ui.common.linkComingSoon}`}
              >
                <Icon name="credly" size={16} />
              </span>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}

function Rack({
  active,
  select,
  dark,
  setDark,
  openSearch,
}: {
  active: ViewId;
  select: (v: ViewId) => void;
  dark: boolean;
  setDark: (v: boolean) => void;
  openSearch: () => void;
}) {
  const { locale } = useLocale();
  const ui = useT(pageUi);
  const nav = labels[locale];
  return (
    <nav
      className="sidebar box sticky-column rack-desktop box-entrance box-entrance--sidebar"
      aria-label={ui.common.mainNavigation}
    >
      <div className="rack-cert" aria-label="AWS Certified">
        <span className="rack-cert__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7.2 18.2h10.3a4 4 0 0 0 .5-7.9A6.2 6.2 0 0 0 6.4 8.8a4.7 4.7 0 0 0 .8 9.4Z" />
            <path d="m9.3 13.4 1.7 1.7 3.8-4" />
          </svg>
        </span>
        <span className="rack-cert__copy">
          <span className="rack-cert__eyebrow">AWS CERTIFIED</span>
          <strong>CLOUD</strong>
          <span className="rack-cert__status">
            <i aria-hidden="true" /> VERIFIED
          </span>
        </span>
      </div>
      <ul className="nav">
        {viewOrder.map((view) => (
          <li className="nav__item" key={view}>
            <a
              href={`#${view}`}
              className={`rack-nav__item${active === view ? " rack-nav__item--active" : ""}`}
              title={nav[view]}
              aria-current={active === view ? "page" : undefined}
              onClick={(event) => {
                event.preventDefault();
                select(view);
              }}
            >
              <span className="nav__icon">
                <Icon name={view} />
              </span>
              <span className="nav__label">{nav[view]}</span>
              <span
                className={`nav-led${active === view ? " nav-led--active" : ""}`}
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ul>
      <div className="perf-plate" aria-hidden="true">
        {[0, 1].map((row) => (
          <div className="perf-plate__row" key={row}>
            {Array.from({ length: 8 }, (_, i) => (
              <span className="perf-plate__dot" key={i} />
            ))}
          </div>
        ))}
      </div>
      <div className="rack-utils">
        <button className="search-trigger" onClick={openSearch}>
          <span className="search-trigger__icon">
            <Icon name="search" size={14} />
          </span>
          <span className="search-trigger__label">{ui.common.search}</span>
          <kbd className="search-trigger__kbd">⌘K</kbd>
        </button>
        <LocaleControl />
        <button
          className={`theme-toggle theme-toggle--${dark ? "dark" : "light"}`}
          role="switch"
          aria-checked={dark}
          onClick={() => setDark(!dark)}
        >
          <span className="theme-toggle__icon">
            <Icon name="sun" size={14} />
            <Icon name="moon" size={14} />
          </span>
          <span className="theme-toggle__label">
            {dark ? ui.common.dark : ui.common.light}
          </span>
        </button>
      </div>
    </nav>
  );
}

function TabletRack({
  active,
  select,
  dark,
  setDark,
  openSearch,
}: {
  active: ViewId;
  select: (v: ViewId) => void;
  dark: boolean;
  setDark: (v: boolean) => void;
  openSearch: () => void;
}) {
  const { locale, setLocale } = useLocale();
  const ui = useT(pageUi);
  const nav = labels[locale];
  return (
    <div className="rack-tablet">
      <nav
        className="sidebar box sticky-column tablet-bar"
        aria-label={ui.common.mainNavigation}
      >
        <div className="tablet-nav">
          {viewOrder.map((view) => (
            <a
              key={view}
              href={`#${view}`}
              className={`tablet-nav__item${active === view ? " tablet-nav__item--active" : ""}`}
              title={nav[view]}
              aria-current={active === view ? "page" : undefined}
              onClick={(event) => {
                event.preventDefault();
                select(view);
              }}
            >
              <span className="tablet-nav__icon">
                <Icon name={view} size={16} />
              </span>
              <span className="tablet-nav__label">{nav[view]}</span>
            </a>
          ))}
        </div>
        <div className="tablet-utils">
          <button
            className="tablet-utils__search"
            aria-label={ui.common.search}
            onClick={openSearch}
          >
            <span className="tablet-utils__search-icon">
              <Icon name="search" size={14} />
            </span>
          </button>
          <div
            className="tablet-utils__locale"
            role="radiogroup"
            aria-label={`${ui.common.language}: ${locale.toUpperCase()}`}
          >
            {(["en", "ja", "ar"] as Locale[]).map((code) => (
              <button
                key={code}
                className={`tablet-utils__locale-btn${locale === code ? " tablet-utils__locale-btn--active" : ""}`}
                aria-label={
                  code === "en"
                    ? "English"
                    : code === "ja"
                      ? "Japanese"
                      : "Arabic"
                }
                aria-pressed={locale === code}
                onClick={() => setLocale(code)}
              >
                {code === "ja" ? "JA" : code.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            className="tablet-theme"
            aria-label={dark ? ui.common.switchToLight : ui.common.switchToDark}
            onClick={() => setDark(!dark)}
          >
            <span className="tablet-theme__icon">
              {dark ? (
                <Icon name="sun" size={15} />
              ) : (
                <Icon name="moon" size={15} />
              )}
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
}

function Footer({ select }: { select: (view: ViewId) => void }) {
  const ui = useT(pageUi);
  return (
    <footer className="footer">
      <span className="footer__copyright">© 2026 Mahmoud Adel</span>
      <span className="footer__sep" aria-hidden="true">
        ·
      </span>
      <button className="footer__contact" onClick={() => select("contact")}>
        {ui.footer.contact}
      </button>
      <span className="footer__sep" aria-hidden="true">
        ·
      </span>
      <span className="status-badge">
        <span className="status-badge__dot" />
        <span className="status-badge__text">{ui.footer.status}</span>
      </span>
    </footer>
  );
}

function AboutView({ select }: { select: (view: ViewId) => void }) {
  const text = useT(careerCopy);
  const ui = useT(pageUi);
  return (
    <div data-v-4f15d3d1="">
      <div className="pb-2 reveal revealed" data-v-4f15d3d1="">
        <h1
          className="title title--h1 first-title title__separate"
          data-v-4f15d3d1=""
        >
          {ui.about.title}
          <span className="title--tone" data-v-4f15d3d1="">
            .
          </span>
        </h1>
      </div>
      <section id="story" className="reveal revealed" data-v-4f15d3d1="">
        <div data-v-4f15d3d1="">
          <div className="about-story__intro" data-v-4f15d3d1="">
            {ui.about.meta}
          </div>
          <article className="about-story__body" data-v-4f15d3d1="">
            {text.intro}
            {"\n\n"}
            {text.overview.intro}
            {"\n\n"}
            {text.cloud.body}
          </article>
          <p className="about-story__cta" data-v-4f15d3d1="">
            <button
              className="about-portfolio-link"
              data-v-4f15d3d1=""
              onClick={() => select("portfolio")}
            >
              {ui.about.cta}
            </button>
          </p>
        </div>
      </section>
      <section className="reveal revealed" data-v-4f15d3d1="">
        <h2 className="section-title" data-v-4f15d3d1="">
          {ui.about.stats}
        </h2>
        <div className="stats-grid" data-v-4f15d3d1="">
          {text.overview.stats.map((stat) => (
            <div
              className="stat-card stat-card--link"
              data-v-c7556101=""
              key={stat.label}
            >
              <span className="stat-card__number">{stat.value}</span>
              <span className="stat-card__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="reveal revealed" data-v-4f15d3d1="">
        <h2 className="section-title" data-v-4f15d3d1="">
          {ui.about.scope}
        </h2>
        <div className="about-scope-grid" data-v-116699bb="">
          {text.strengths.items.map((item, index) => (
            <div
              className="about-scope-grid__item"
              data-v-116699bb=""
              key={item.title}
            >
              <article className="about-scope-card" data-v-d93d2c35="">
                <div className="about-scope-card__icon-wrap" data-v-d93d2c35="">
                  <Icon
                    name={
                      (
                        [
                          "infrastructure",
                          "resume",
                          "terminal",
                          "design",
                        ] as IconName[]
                      )[index]
                    }
                  />
                </div>
                <div className="about-scope-card__body" data-v-d93d2c35="">
                  <span className="about-scope-card__type" data-v-d93d2c35="">
                    {item.tags[0]}
                  </span>
                  <h3 className="about-scope-card__title" data-v-d93d2c35="">
                    {item.title}
                  </h3>
                  <p className="about-scope-card__desc" data-v-d93d2c35="">
                    {item.description}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>
      <section className="reveal revealed" data-v-4f15d3d1="">
        <h2 className="section-title" data-v-4f15d3d1="">
          {ui.about.languages}
        </h2>
        <div className="clients-scroll">
          <div className="clients-track">
            {text.languages.items.map(
              (item, index) => (
                <div
                  className="client-card ma-language-card"
                  key={item.language}
                >
                  <span className="client-card__placeholder">
                    {(["AR", "JA", "EN"] as const)[index]}
                  </span>
                  <span className="client-card__name">
                    {item.language}
                    <small>{item.level}</small>
                  </span>
                </div>
              ),
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function PortfolioView() {
  const text = useT(careerCopy);
  const ui = useT(pageUi);
  const projects = text.projects.items;
  const images = [
    "/dtp-master-v15-latest.png",
    "/hero-app-ecosystem.png",
    "/og.png",
  ];
  return (
    <div data-v-e3e8fda2="">
      <div className="pb-2">
        <h1
          className="title title--h1 first-title title__separate"
          data-v-e3e8fda2=""
        >
          {ui.portfolio.title}
          <span className="title--tone" data-v-e3e8fda2="">
            .
          </span>
        </h1>
        <p className="portfolio-intro" data-v-e3e8fda2="">
          {text.projects.intro}
        </p>
      </div>
      <div className="portfolio-explore" data-v-e3e8fda2="">
        <div className="portfolio-explore__chips" data-v-e3e8fda2="">
          <span className="pill pill--mono pill--active ma-portfolio-count">
            {ui.portfolio.featured}<span className="pill__count">{projects.length}</span>
          </span>
        </div>
      </div>
      <div className="portfolio-grid" data-v-e3e8fda2="">
        {projects.map((project, index) => (
          <div
            className={`portfolio-card reveal revealed category-${index + 1}`}
            data-v-e3e8fda2=""
            key={project.title}
          >
            <div className="portfolio-card__inner" data-v-e3e8fda2="">
              <div className="portfolio-card__img-wrap" data-v-e3e8fda2="">
                <span className="portfolio-card__category" data-v-e3e8fda2="">
                  <span className="portfolio-card__category-icon">🚀</span>{" "}
                  {project.label}
                </span>
                <div className="img-blur-wrap">
                  <Image
                    className={`portfolio-card__img cover lazyload img-blur-up is-loaded${project.title === "Koryuu" ? " portfolio-card__img--koryuu" : ""}`}
                    src={images[index]}
                    alt={project.title}
                    width={index === 0 ? 1440 : index === 1 ? 1536 : 1731}
                    height={index === 0 ? 900 : index === 1 ? 1024 : 909}
                    sizes="(max-width: 580px) calc(100vw - 48px), (max-width: 991px) 50vw, 38vw"
                  />
                </div>
                <div className="portfolio-card__overlay" data-v-e3e8fda2="">
                  <div
                    className="portfolio-card__overlay-content"
                    data-v-e3e8fda2=""
                  >
                    <p
                      className="portfolio-card__overlay-desc"
                      data-v-e3e8fda2=""
                    >
                      {project.description}
                    </p>
                    <div className="portfolio-card__overlay-links">
                      <a
                        className="portfolio-card__overlay-link"
                        href={project.href}
                        target="_blank"
                        rel="noopener"
                      >
                        {ui.portfolio.view} <Icon name="arrow" size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="portfolio-card__content">
                <h2 className="portfolio-card__title">{project.title}</h2>
              </div>
              <div className="portfolio-card__links">
                <a
                  className="portfolio-card__link"
                  href={project.href}
                  target="_blank"
                  rel="noopener"
                >
                  {ui.portfolio.website} <Icon name="arrow" size={14} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

type AutomationCase = {
  slug: string;
  title: string;
  label: string;
  image: string;
  summary: string;
  problem: string;
  workflow: string;
  impact: string;
  tools: string[];
};

function AutomationView() {
  const { locale } = useLocale();
  const ui = useT(pageUi);
  const [selected, setSelected] = React.useState<AutomationCase | null>(null);
  const cases: AutomationCase[] = locale === "ja"
    ? [
        {
          slug: "job-mail-operations",
          title: "AIメール秘書",
          label: "AI SECRETARY",
          image: "/automation/job-mail-operations-v5.png",
          summary: "メール全体を確認し、要点整理、依頼分析、返信作成まで支援する、権限管理されたAI秘書システム。",
          problem: "仕事、サービス、予約、個人的な連絡など、種類の異なるメールを毎日確認し、重要度や必要な対応を判断することに時間と集中力を使っていました。",
          workflow: "AIに管理されたメールアクセスと明確なルールを設定。新着メールを確認し、重要な内容を要約し、依頼・期限・次の行動を分析して、必要に応じて確認用の返信案を作成します。",
          impact: "受信箱を個人秘書のように整理し、読む・判断する・返信する時間と負担を大幅に減らしました。",
          tools: ["Controlled email access", "AI analysis", "Summaries", "Reply drafting", "Inbox organization"],
        },
        {
          slug: "job-search-command-center",
          title: "AI求人応募システム",
          label: "JOB AGENT",
          image: "/automation/job-search-command-center-v6.png",
          summary: "希望条件と個人情報をもとにAIが求人を探し、応募を支援し、すべてを専用フォルダとExcelで管理するシステム。",
          problem: "求人検索、条件比較、フォーム入力、資料選択、重複確認、応募後の記録を手作業で繰り返すと、多くの時間がかかり、ミスも起こりやすくなります。",
          workflow: "経歴、希望職種、給与、リモート条件、応募ルールをAIに共有し、専用フォルダへ必要情報を整理。条件に合う求人を探して評価し、許可された応募を進め、結果をExcelトラッカーへ記録します。",
          impact: "求人探しから応募後の追跡までを一つの仕組みにまとめ、作業時間を減らしながら、重複や情報の抜けを防ぎました。",
          tools: ["Browser workflows", "Personal knowledge base", "Excel tracker", "Application documents", "Deduplication"],
        },
        {
          slug: "pdf-production-automation",
          title: "PDF制作自動化",
          label: "ADOBE WORKFLOW",
          image: "/automation/pdf-production-automation-v5.png",
          summary: "Acrobat Action Wizardでセキュリティ設定と定型PDF処理を標準化。",
          problem: "案件ごとにPDFのパスワード、セキュリティ、出力設定を手作業で繰り返す必要があり、時間と設定ミスのリスクがありました。",
          workflow: "Adobe Acrobat Action Wizardを使い、繰り返し行うPDF処理を一つの実行フローにまとめました。",
          impact: "1ファイルあたり約20〜30分を短縮し、手作業と設定ミスを減らして、出力の一貫性を高めました。",
          tools: ["Adobe Acrobat Pro", "Action Wizard", "PDF security", "Quality control"],
        },
        {
          slug: "ai-assisted-technical-ops",
          title: "AI支援テクニカル運用",
          label: "AI + OPS",
          image: "/automation/ai-assisted-technical-ops-v5.png",
          summary: "調査、検証、トラブルシューティング、記録をつないだ実践的な問題解決フロー。",
          problem: "Windows、起動、バックアップ、業務環境の問題は原因が複数にまたがり、調査結果が個人の記憶に残りやすい課題がありました。",
          workflow: "AIを調査パートナーとして使い、仮説を分け、低リスクな検証を行い、結果と復旧手順を記録します。最終判断と実作業は自分で確認します。",
          impact: "調査を早めながら、再利用できる手順と判断記録を残し、同じ問題への対応を改善しました。",
          tools: ["OpenAI Codex", "Troubleshooting", "Recovery testing", "Documentation"],
        },
      ]
    : locale === "ar"
      ? [
          {
            slug: "job-mail-operations",
            title: "سكرتير البريد بالذكاء الاصطناعي",
            label: "AI SECRETARY",
            image: "/automation/job-mail-operations-v5.png",
            summary: "سكرتير AI بصلاحيات مُحددة يراجع بريدي بالكامل، ويلخّص المهم، ويحلل المطلوب، ويساعد في كتابة الردود.",
            problem: "مراجعة رسائل العمل والخدمات والمواعيد والرسائل الشخصية يوميًا، ثم تحديد المهم والمطلوب، كانت تستهلك وقتًا وتركيزًا كبيرين.",
            workflow: "منحت الذكاء الاصطناعي وصولًا مُتحكمًا به إلى البريد مع قواعد واضحة؛ يراجع الجديد، ويلخص المحتوى المهم، ويستخرج الطلبات والمواعيد والخطوات التالية، ثم يجهز الرد أو ينفذه عند وجود تصريح واضح.",
            impact: "تحويل البريد إلى نظام يشبه السكرتير الشخصي، وتقليل وقت ومجهود القراءة والتحليل والرد بشكل كبير.",
            tools: ["Controlled email access", "AI analysis", "Summaries", "Reply drafting", "Inbox organization"],
          },
          {
            slug: "job-search-command-center",
            title: "نظام التقديم على الوظائف بالذكاء الاصطناعي",
            label: "JOB AGENT",
            image: "/automation/job-search-command-center-v6.png",
            summary: "نظام أعطيته بياناتي وشروطي ليبحث عن الوظائف المناسبة، ويساعد في التقديم عليها، وينظم كل شيء داخل فولدر وتراكر Excel.",
            problem: "البحث والمقارنة وملء النماذج واختيار الملفات ومنع التكرار وتسجيل كل تقديم يدويًا عملية طويلة وسهلة الخطأ.",
            workflow: "زوّدت الذكاء الاصطناعي بخبراتي وملفاتي ونوع الوظائف والمرتب والريموت المطلوب وقواعد التقديم؛ فأنشأ فولدرًا يجمع المعلومات، ويقيّم الفرص، وينفذ التقديمات المصرح بها، ويسجل النتائج في تراكر Excel.",
            impact: "تحويل رحلة البحث والتقديم والمتابعة إلى نظام واحد، وتوفير وقت كبير مع تقليل التقديم المكرر وضياع المعلومات.",
            tools: ["Browser workflows", "Personal knowledge base", "Excel tracker", "Application documents", "Deduplication"],
          },
          {
            slug: "pdf-production-automation",
            title: "أتمتة إنتاج ملفات PDF",
            label: "ADOBE WORKFLOW",
            image: "/automation/pdf-production-automation-v5.png",
            summary: "توحيد إعدادات الحماية والمعالجة المتكررة باستخدام Acrobat Action Wizard.",
            problem: "إعدادات كلمة المرور والحماية والإخراج كانت تُطبّق يدويًا على كل ملف، وتستهلك وقتًا وتزيد احتمال الخطأ.",
            workflow: "إنشاء مسار داخل Adobe Acrobat Action Wizard يجمع خطوات معالجة PDF المتكررة وينفذها بطريقة ثابتة.",
            impact: "توفير نحو 20–30 دقيقة لكل ملف، وتقليل الخطوات اليدوية وأخطاء الإعداد، وتحسين اتساق الملفات النهائية.",
            tools: ["Adobe Acrobat Pro", "Action Wizard", "PDF security", "Quality control"],
          },
          {
            slug: "ai-assisted-technical-ops",
            title: "تشغيل تقني بمساعدة الذكاء الاصطناعي",
            label: "AI + OPS",
            image: "/automation/ai-assisted-technical-ops-v5.png",
            summary: "مسار عملي يربط البحث والاختبار وحل المشكلات وتوثيق النتيجة.",
            problem: "مشكلات Windows والإقلاع والنسخ الاحتياطي وبيئة العمل قد تكون متعددة الأسباب، وغالبًا تضيع معرفة الحل بعد انتهاء المشكلة.",
            workflow: "استخدام الذكاء الاصطناعي كشريك بحث لتقسيم الفرضيات، ثم إجراء اختبارات آمنة، والتحقق من النتيجة، وتسجيل خطوات الاستعادة والقرار النهائي.",
            impact: "تسريع البحث مع الاحتفاظ بإجراءات قابلة لإعادة الاستخدام بدل الاعتماد على الذاكرة فقط.",
            tools: ["OpenAI Codex", "Troubleshooting", "Recovery testing", "Documentation"],
          },
        ]
      : [
          {
            slug: "job-mail-operations",
            title: "AI Email Secretary",
            label: "AI SECRETARY",
            image: "/automation/job-mail-operations-v5.png",
            summary: "A permission-controlled AI secretary that reviews my whole inbox, summarizes what matters, analyzes requests, and helps prepare replies.",
            problem: "Reviewing work, service, appointment, and personal messages every day—and deciding what matters—consumed significant time and attention.",
            workflow: "I gave AI controlled mailbox access with clear rules. It reviews new mail, summarizes important content, identifies requests, deadlines, and next actions, then drafts a reply or sends it only when explicitly authorized.",
            impact: "Turned my inbox into a personal-secretary workflow and substantially reduced the time and effort spent reading, analyzing, organizing, and replying.",
            tools: ["Controlled email access", "AI analysis", "Summaries", "Reply drafting", "Inbox organization"],
          },
          {
            slug: "job-search-command-center",
            title: "AI Job Application System",
            label: "JOB AGENT",
            image: "/automation/job-search-command-center-v6.png",
            summary: "A system supplied with my profile and criteria to find suitable roles, assist with applications, and organize everything in a dedicated folder and Excel tracker.",
            problem: "Searching, comparing roles, filling forms, selecting documents, preventing duplicates, and recording every application manually is slow and error-prone.",
            workflow: "I provided my experience, documents, target roles, salary and remote preferences, and application rules. AI organized a dedicated knowledge folder, evaluates opportunities, completes authorized applications, and records every result in an Excel tracker.",
            impact: "Connected discovery, application, and follow-up in one system—saving substantial time while reducing duplicate submissions and missing information.",
            tools: ["Browser workflows", "Personal knowledge base", "Excel tracker", "Application documents", "Deduplication"],
          },
          {
            slug: "pdf-production-automation",
            title: "PDF Production Automation",
            label: "ADOBE WORKFLOW",
            image: "/automation/pdf-production-automation-v5.png",
            summary: "Standardized security and repetitive PDF processing with Acrobat Action Wizard.",
            problem: "Password, security, and output settings had to be repeated manually for every PDF, consuming time and creating room for configuration errors.",
            workflow: "Built an Adobe Acrobat Action Wizard workflow that combines the recurring PDF processing steps into one consistent execution path.",
            impact: "Saved approximately 20–30 minutes per file, reduced manual steps and setting errors, and improved output consistency.",
            tools: ["Adobe Acrobat Pro", "Action Wizard", "PDF security", "Quality control"],
          },
          {
            slug: "ai-assisted-technical-ops",
            title: "AI-Assisted Technical Operations",
            label: "AI + OPS",
            image: "/automation/ai-assisted-technical-ops-v5.png",
            summary: "A practical loop connecting research, testing, troubleshooting, and reusable documentation.",
            problem: "Windows, boot, backup, and work-environment problems can cross several causes, while the knowledge gained is easily lost after the incident.",
            workflow: "Use AI as a research partner to separate hypotheses, run low-risk tests, verify the result, and document the recovery steps. Final decisions and changes remain human-verified.",
            impact: "Faster investigation with reusable procedures and decision records instead of relying on memory alone.",
            tools: ["OpenAI Codex", "Troubleshooting", "Recovery testing", "Documentation"],
          },
        ];

  const openCase = (item: AutomationCase) => {
    setSelected(item);
    window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "auto" }));
  };

  if (selected) {
    return (
      <article className="automation-detail">
        <button className="automation-back" onClick={() => setSelected(null)}>
          <span aria-hidden="true">←</span> {ui.automation.back}
        </button>
        <div className="automation-detail__hero">
          <Image
            src={selected.image}
            alt={`${selected.title} workflow diagram`}
            fill
            sizes="(max-width: 991px) calc(100vw - 48px), 70vw"
          />
          <div className="automation-detail__hero-shade" />
          <div className="automation-detail__heading">
            <span>{selected.label}</span>
            <h1>{selected.title}</h1>
            <p>{selected.summary}</p>
          </div>
        </div>
        <div className="automation-detail__grid">
          <section>
            <span>01</span>
            <h2>{ui.automation.problem}</h2>
            <p>{selected.problem}</p>
          </section>
          <section>
            <span>02</span>
            <h2>{ui.automation.workflow}</h2>
            <p>{selected.workflow}</p>
          </section>
          <section className="automation-detail__impact">
            <span>03</span>
            <h2>{ui.automation.impact}</h2>
            <p>{selected.impact}</p>
          </section>
        </div>
        <section className="automation-detail__tools">
          <h2>{ui.automation.stack}</h2>
          <div>{selected.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
        </section>
      </article>
    );
  }

  return (
    <div className="automation-page">
      <div className="pb-2">
        <h1 className="title title--h1 first-title title__separate">
          {ui.automation.title}<span className="title--tone">.</span>
        </h1>
        <p className="portfolio-intro">{ui.automation.intro}</p>
      </div>
      <div className="portfolio-explore">
        <div className="portfolio-explore__chips">
          <span className="pill pill--mono pill--active ma-portfolio-count">
            {ui.automation.featured}<span className="pill__count">{cases.length}</span>
          </span>
        </div>
      </div>
      <div className="portfolio-grid automation-grid">
        {cases.map((item, index) => (
          <button
            className={`portfolio-card automation-card reveal revealed category-${index + 1}`}
            key={item.slug}
            onClick={() => openCase(item)}
            aria-label={`${ui.automation.view}: ${item.title}`}
          >
            <span className="portfolio-card__inner">
              <span className="portfolio-card__img-wrap">
                <span className="portfolio-card__category">
                  <span className="portfolio-card__category-icon">⚡</span> {item.label}
                </span>
                <span className="img-blur-wrap">
                  <Image
                    className="portfolio-card__img cover img-blur-up is-loaded"
                    src={item.image}
                    alt={`${item.title} workflow diagram`}
                    width={1536}
                    height={1024}
                    sizes="(max-width: 580px) calc(100vw - 48px), (max-width: 991px) 50vw, 38vw"
                  />
                </span>
                <span className="portfolio-card__overlay">
                  <span className="portfolio-card__overlay-content">
                    <span className="portfolio-card__overlay-desc">{item.summary}</span>
                    <span className="portfolio-card__overlay-links">
                      <span className="portfolio-card__overlay-link">{ui.automation.view} <Icon name="arrow" size={16} /></span>
                    </span>
                  </span>
                </span>
              </span>
              <span className="portfolio-card__content">
                <span className="portfolio-card__title">{item.title}</span>
              </span>
              <span className="portfolio-card__links">
                <span className="portfolio-card__link">{ui.automation.view} <Icon name="arrow" size={14} /></span>
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function ResumeView() {
  const text = useT(careerCopy);
  const ui = useT(pageUi);
  const [tab, setTab] = React.useState<"experience" | "education" | "skills" | "tools">("experience");
  const tabs = (["experience", "education", "skills", "tools"] as const).map((id, index) => ({
    id,
    label: ui.resume.tabs[index],
  }));
  return (
    <div data-v-ebd88232="">
      <div className="pb-2 reveal revealed">
        <h1 className="title title--h1 first-title title__separate">
          {ui.resume.title}<span className="title--tone">.</span>
        </h1>
      </div>
      <nav className="seg-control seg-control-nav" role="tablist">
        {tabs.map((item) => (
          <button
            key={item.id}
            className={`seg-control__seg${tab === item.id ? " seg-control__seg--active" : ""}`}
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
          >
            <span className="seg-control__seg-label">{item.label}</span>
          </button>
        ))}
      </nav>
      {tab === "experience" && (
        <section className="resume-tab-section exp-section">
          <h2 className="section-title resume-section-title">
            <span className="resume-section-title__mark" aria-hidden="true" />
            <span>{ui.resume.experience}</span>
          </h2>
          <div className="exp-timeline">
            {text.journey.items.map((item, index) => (
              <article className="exp-card" key={item.title}>
                <div className="exp-card__marker">
                  <span className="exp-card__dot" />
                  {index < text.journey.items.length - 1 && (
                    <span className="exp-card__line" />
                  )}
                </div>
                <div className="exp-card__content">
                  <div className="exp-card__header">
                    <h3 className="exp-card__position">{item.title}</h3>
                    <span className="exp-card__company">{item.meta}</span>
                  </div>
                  <div className="exp-card__meta">
                    <span className="exp-card__meta-item">{item.period}</span>
                  </div>
                  <div className="exp-card__bullets">
                    <ul>
                      <li className="exp-card__bullet">{item.description}</li>
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
      {tab === "education" && (
        <section className="resume-tab-section edu-section">
          <h2 className="section-title resume-section-title">
            <span className="resume-section-title__mark" aria-hidden="true" />
            <span>{ui.resume.education}</span>
          </h2>
          <div className="ma-edu-grid">
            <article>
              <strong>AWS Certified Cloud Practitioner</strong>
              <span>Amazon Web Services · CLF-C02</span>
            </article>
            <article>
              <strong>Fortinet Fundamentals</strong>
              <span>Foundation-level cybersecurity qualification</span>
            </article>
            <article>
              <strong>B.A. Japanese Language & Studies</strong>
              <span>Benha University · 2018–2022</span>
            </article>
            <article>
              <strong>Japanese Language Program</strong>
              <span>Tokyo Gobun Gakuin · 2024–2025</span>
            </article>
          </div>
        </section>
      )}
      {tab === "skills" && (
        <section className="resume-tab-section comp-section">
          <h2 className="section-title resume-section-title">
            <span className="resume-section-title__mark" aria-hidden="true" />
            <span>{ui.resume.skills}</span>
          </h2>
          <div className="ma-core-grid">
            {text.strengths.items.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      {tab === "tools" && (
        <section className="resume-tab-section tools-section">
          <h2 className="section-title resume-section-title">
            <span className="resume-section-title__mark" aria-hidden="true" />
            <span>{ui.resume.tools}</span>
          </h2>
          <div className="ma-tool-grid">
            {[
              ...new Set(
                text.strengths.items
                  .flatMap((item) => item.tags)
                  .concat([
                    "AWS",
                    "Synology NAS",
                    "Windows 11",
                    "VPN",
                    "GitHub",
                    "Adobe Acrobat",
                    "InDesign",
                    "Virtualization",
                  ]),
              ),
            ].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function BlogView() {
  const ui = useT(pageUi);
  const articles = [
    {
      title: "Arabic in InDesign: five mistakes I see every week",
      slug: "arabic-indesign-mistakes",
      description:
        "Practical checks for Arabic shaping, direction, typography, and export in multilingual layouts.",
    },
    {
      title: "How I’m building DTP Master",
      slug: "building-dtp-master",
      description:
        "How real production bottlenecks shaped a focused multilingual workflow product.",
    },
    {
      title: "Japanese ↔ Arabic: translation pitfalls nobody mentions",
      slug: "japanese-arabic-translation-pitfalls",
      description:
        "Common context, tone, naming, and formatting traps across Japanese and Arabic.",
    },
  ];
  return (
    <div className="ma-blog">
      <h1 className="title title--h1 first-title title__separate">
        {ui.blog.title}<span className="title--tone">.</span>
      </h1>
      <p className="ma-lede">{ui.blog.intro}</p>
      <div>
        {articles.map((article, index) => (
          <a
            href={`/writing/${article.slug}`}
            key={article.slug}
          >
            <small>{ui.blog.note} / 0{index + 1}</small>
            <h2>{article.title}</h2>
            <p>{article.description}</p>
            <span>{ui.blog.read}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

function ContactView() {
  const ui = useT(pageUi);
  const [message, setMessage] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = React.useState<string>(ui.contact.error);
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setErrorMessage(ui.contact.error);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          website: data.get("website"),
        }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null;
        if (payload?.error === "INVALID_INPUT" || payload?.error === "INPUT_TOO_LONG") {
          setErrorMessage(ui.contact.validationError);
        } else if (payload?.error === "RATE_LIMITED") {
          setErrorMessage(ui.contact.rateLimitError);
        } else if (payload?.error === "EMAIL_NOT_CONFIGURED" || payload?.error === "SEND_FAILED") {
          setErrorMessage(ui.contact.deliveryError);
        }
        throw new Error("Contact form request failed");
      }
      form.reset();
      setMessage("");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };
  return (
    <div className="content" data-v-d5644362="">
      <div className="contact-page" data-v-d5644362="">
        <div className="contact-hero reveal revealed">
          <h1 className="title title--h1 title__separate">
            {ui.contact.title}<span className="title--tone">.</span>
          </h1>
          <p className="contact-subtitle">{ui.contact.intro}</p>
          <div className="availability-badge">
            <span className="availability-badge__dot" />
            <span className="availability-badge__text">
              {ui.contact.availability}
            </span>
          </div>
        </div>
        <div className="contact-grid reveal revealed">
          <aside className="contact-info-card">
            <h3 className="contact-info-card__title">{ui.contact.collaborate}</h3>
            <div className="contact-info-card__row">
              <span className="contact-info-card__row-icon">
                <Icon name="mail" size={16} />
              </span>
              <a href="mailto:m@mahmoud.jp" className="contact-info-card__link">
                m@mahmoud.jp
              </a>
            </div>
            <div className="contact-info-card__row">
              <span className="contact-info-card__row-icon">
                <Icon name="map" size={16} />
              </span>
              <span className="contact-info-card__link">{ui.contact.location}</span>
            </div>
            <span className="contact-info-card__label">{ui.contact.fit}</span>
            <div className="contact-info-card__focus">
              <span className="contact-info-card__focus-icon" aria-hidden="true">
                <Icon name="infrastructure" />
              </span>
              <span className="contact-info-card__focus-copy">
                <strong>{ui.contact.focus}</strong>
              </span>
            </div>
            <p className="contact-info-card__hint">
              <Icon name="message" size={14} /> {ui.contact.response}
            </p>
          </aside>
          <div className="contact-form-card">
            <form onSubmit={submit}>
              <input
                className="operator-honeypot"
                name="website"
                type="text"
                hidden
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <div className="contact-form-row">
                <div className="contact-form-group">
                  <label className="contact-label" htmlFor="name">
                    {ui.contact.name}
                  </label>
                  <input
                    className="contact-input"
                    id="name"
                    name="name"
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder={ui.contact.name}
                  />
                </div>
                <div className="contact-form-group">
                  <label className="contact-label" htmlFor="email">
                    {ui.contact.email}
                  </label>
                  <input
                    className="contact-input"
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={200}
                    autoComplete="email"
                    placeholder={ui.contact.email}
                  />
                </div>
              </div>
              <div className="contact-form-group">
                <label className="contact-label" htmlFor="message">
                  {ui.contact.message}
                </label>
                <textarea
                  className="contact-input contact-input--textarea"
                  id="message"
                  name="message"
                  rows={5}
                  minLength={5}
                  maxLength={500}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={ui.contact.message}
                />
              </div>
              <div className="contact-charcounter">{message.length}/500</div>
              {status === "sent" && (
                <p className="operator-contact-status operator-contact-status--success" role="status">
                  {ui.contact.sent}
                </p>
              )}
              {status === "error" && (
                <p className="operator-contact-status operator-contact-status--error" role="alert">
                  {errorMessage}
                </p>
              )}
              <button className="contact-submit-btn" type="submit" disabled={status === "sending"}>
                <Icon name="send" size={16} />
                <span>{status === "sending" ? ui.contact.sending : ui.contact.send}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function TerminalView() {
  const [lines, setLines] = React.useState<string[]>([]);
  const [value, setValue] = React.useState("");
  const run = (event: React.FormEvent) => {
    event.preventDefault();
    const command = value.trim().toLowerCase();
    const output: Record<string, string> = {
      help: "about · skills · projects · contact · clear",
      about:
        "Mahmoud Adel — multilingual IT and infrastructure professional in Tokyo.",
      skills: "AWS · Windows · NAS · Backup · VPN · Automation",
      projects: "DTP Master · CloudOps Associate · Koryuu",
      contact: "m@mahmoud.jp",
    };
    setLines(
      command === "clear"
        ? []
        : [
            ...lines,
            `mahmoud@portfolio:~$ ${value}`,
            output[command] || "Command not found. Type 'help'.",
          ],
    );
    setValue("");
  };
  return (
    <div className="terminal-page">
      <div className="terminal">
        <div className="terminal__chrome">
          <div className="terminal__chrome-dots">
            <span className="terminal__chrome-dot terminal__chrome-dot--red" />
            <span className="terminal__chrome-dot terminal__chrome-dot--amber" />
            <span className="terminal__chrome-dot terminal__chrome-dot--green" />
          </div>
          <span className="terminal__chrome-label">terminal</span>
        </div>
        <div className="terminal__output">
          <div className="terminal__line terminal__line--accent">
            ╔══════════════════════════════════════════════════════╗
          </div>
          <div className="terminal__line terminal__line--accent">
            ║ Mahmoud Adel · Interactive Portfolio ║
          </div>
          <div className="terminal__line terminal__line--accent">
            ║ Type &apos;help&apos; to see available commands ║
          </div>
          <div className="terminal__line terminal__line--accent">
            ╚══════════════════════════════════════════════════════╝
          </div>
          {lines.map((line, index) => (
            <div className="terminal__line" key={index}>
              {line}
            </div>
          ))}
        </div>
        <form className="terminal__input-line" onSubmit={run}>
          <span className="terminal__prompt">mahmoud@portfolio:~$</span>
          <span className="terminal__input-wrap">
            <input
              className="terminal__input"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              autoComplete="off"
              spellCheck={false}
            />
          </span>
        </form>
      </div>
    </div>
  );
}

function InfrastructureTopologyView() {
  const { locale } = useLocale();
  const text = useT(careerCopy);
  const ui = useT(pageUi);
  const topologyNodes = {
    en: [
      ["GitHub", "source · CI trigger"],
      ["Next.js Build", "React 19 · App Router"],
      ["Vercel Edge", "mahmoud.jp · HTTPS"],
      ["User Browser", "desktop · tablet · mobile"],
      ["Serverless APIs", "CV · contact"],
      ["Observability", "Vercel Analytics"],
    ],
    ja: [
      ["GitHub", "ソース · CIトリガー"],
      ["Next.js ビルド", "React 19 · App Router"],
      ["Vercel Edge", "mahmoud.jp · HTTPS"],
      ["ユーザーブラウザー", "PC · タブレット · モバイル"],
      ["サーバーレスAPI", "履歴書 · 連絡"],
      ["監視", "Vercel Analytics"],
    ],
    ar: [
      ["GitHub", "الكود · تشغيل CI"],
      ["بناء Next.js", "React 19 · App Router"],
      ["Vercel Edge", "mahmoud.jp · HTTPS"],
      ["متصفح المستخدم", "كمبيوتر · تابلت · موبايل"],
      ["واجهات Serverless", "السيرة · التواصل"],
      ["المراقبة", "Vercel Analytics"],
    ],
  }[locale];
  const nodes = [
    {
      x: 50,
      y: 175,
      w: 165,
      h: 82,
      color: "#f59e0b",
      title: topologyNodes[0][0],
      sub: topologyNodes[0][1],
    },
    {
      x: 50,
      y: 335,
      w: 165,
      h: 82,
      color: "#f59e0b",
      title: topologyNodes[1][0],
      sub: topologyNodes[1][1],
    },
    {
      x: 355,
      y: 255,
      w: 190,
      h: 92,
      color: "#22c55e",
      title: topologyNodes[2][0],
      sub: topologyNodes[2][1],
    },
    {
      x: 730,
      y: 255,
      w: 170,
      h: 82,
      color: "#9ca3af",
      title: topologyNodes[3][0],
      sub: topologyNodes[3][1],
    },
    {
      x: 355,
      y: 485,
      w: 190,
      h: 82,
      color: "#06b6d4",
      title: topologyNodes[4][0],
      sub: topologyNodes[4][1],
    },
    {
      x: 690,
      y: 485,
      w: 190,
      h: 82,
      color: "#a855f7",
      title: topologyNodes[5][0],
      sub: topologyNodes[5][1],
    },
  ];
  return (
    <div
      data-v-6239d144=""
      className="infrastructure-page"
      id="report-container"
    >
      <div data-v-6239d144="" className="infra-header">
        <div data-v-6239d144="" className="infra-header-row">
          <div data-v-6239d144="" className="pulse-dot" />
          <h2 data-v-6239d144="" className="infra-h1">
            {ui.cloudLab.topologyTitle}
          </h2>
          <div data-v-6239d144="" className="toolbar">
            <button
              data-v-6239d144=""
              className="toolbar-toggle"
              title={ui.cloudLab.topologyOptions}
              aria-label={ui.cloudLab.topologyOptions}
            >
              ⋯
            </button>
          </div>
        </div>
        <p data-v-6239d144="" className="infra-subtitle">
          Next.js 16 · React 19 · Vercel Edge · GitHub · Serverless APIs ·
          Analytics
        </p>
      </div>
      <div data-v-6239d144="" className="diagram-container">
        <svg
          data-v-6239d144=""
          id="svg-diagram"
          viewBox="0 0 1000 740"
          role="img"
          aria-label={ui.cloudLab.topologyAria}
        >
          <defs data-v-6239d144="">
            <marker
              id="ma-arrow"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 10 3.5, 0 7" fill="#22c55e" />
            </marker>
            <pattern
              id="ma-grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                strokeWidth="0.5"
                className="grid-line"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ma-grid)" />
          <rect
            x="22"
            y="145"
            width="225"
            height="305"
            rx="10"
            fill="rgba(245,158,11,.04)"
            stroke="#f59e0b"
            strokeWidth="1"
            strokeDasharray="6,3"
          />
          <text x="34" y="165" fill="#f59e0b" fontSize="10" fontWeight="600">
            {ui.cloudLab.build}
          </text>
          <rect
            x="640"
            y="450"
            width="285"
            height="155"
            rx="10"
            fill="rgba(168,85,247,.04)"
            stroke="#a855f7"
            strokeWidth="1"
            strokeDasharray="6,3"
          />
          <text x="652" y="470" fill="#a855f7" fontSize="10" fontWeight="600">
            {ui.cloudLab.observability}
          </text>
          <path
            d="M215 216 H285 V286 H355"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2"
            strokeDasharray="5,4"
            markerEnd="url(#ma-arrow)"
          />
          <path
            d="M215 376 H285 V320 H355"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2"
            strokeDasharray="5,4"
            markerEnd="url(#ma-arrow)"
          />
          <path
            d="M545 301 H730"
            fill="none"
            stroke="#22c55e"
            strokeWidth="3"
            markerEnd="url(#ma-arrow)"
          />
          <path
            d="M450 347 V485"
            fill="none"
            stroke="#06b6d4"
            strokeWidth="2"
          />
          <path
            d="M545 526 H690"
            fill="none"
            stroke="#a855f7"
            strokeWidth="2"
          />
          <text x="635" y="292" fill="#22c55e" fontSize="8" textAnchor="middle">
            HTTPS · HTML · JS · CSS
          </text>
          {nodes.map((node) => (
            <g data-v-6239d144="" className="node-group" key={node.title}>
              <rect
                data-v-6239d144=""
                className="node-fill"
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="8"
                fill="#0f172a"
              />
              <rect
                data-v-6239d144=""
                className="node-bg"
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="8"
                fill={`${node.color}18`}
                stroke={node.color}
                strokeWidth="1.5"
              />
              <text
                data-v-6239d144=""
                className="node-title"
                x={node.x + node.w / 2}
                y={node.y + 34}
                fontSize="13"
                fontWeight="600"
                textAnchor="middle"
              >
                {node.title}
              </text>
              <text
                data-v-6239d144=""
                className="node-sub"
                x={node.x + node.w / 2}
                y={node.y + 56}
                fontSize="8"
                textAnchor="middle"
              >
                {node.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <div data-v-6239d144="" className="infra-cards">
        <article data-v-6239d144="" className="infra-card">
          <div data-v-6239d144="" className="infra-card-header">
            <div data-v-6239d144="" className="card-dot blue" />
            <h3>{ui.cloudLab.foundation}</h3>
          </div>
          <ul>
            {text.cloud.foundation.slice(0, 3).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article data-v-6239d144="" className="infra-card">
          <div data-v-6239d144="" className="infra-card-header">
            <div data-v-6239d144="" className="card-dot purple" />
            <h3>{ui.cloudLab.direction}</h3>
          </div>
          <ul>
            {text.cloud.direction.slice(0, 3).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  );
}

function CloudLabView() {
  const { locale } = useLocale();
  const ui = useT(pageUi);
  const intro =
    locale === "ja"
      ? "AWS認定を、実装・検証・記録されたクラウド運用スキルへ変えるための公開ビルドラボです。"
      : locale === "ar"
        ? "معمل بناء علني لتحويل شهادة AWS إلى مهارات كلاود عملية يتم تنفيذها واختبارها وتوثيقها."
        : "A public build lab for turning AWS certification into implemented, tested, and documented cloud operations skills.";
  const labs = [
    {
      number: "01",
      status: ui.cloudLab.statuses[0],
      tone: "next",
      title: ui.cloudLab.labTitles[0],
      description: ui.cloudLab.descriptions[0],
      tools: ["S3", "IAM", "Lifecycle", "Restore test"],
    },
    {
      number: "02",
      status: ui.cloudLab.statuses[1],
      tone: "queued",
      title: ui.cloudLab.labTitles[1],
      description: ui.cloudLab.descriptions[1],
      tools: ["VPC", "EC2 / ECS", "ALB", "CloudWatch"],
    },
    {
      number: "03",
      status: ui.cloudLab.statuses[2],
      tone: "queued",
      title: ui.cloudLab.labTitles[2],
      description: ui.cloudLab.descriptions[2],
      tools: ["Logs", "Metrics", "Alarms", "SNS"],
    },
    {
      number: "04",
      status: ui.cloudLab.statuses[3],
      tone: "active",
      title: ui.cloudLab.labTitles[3],
      description: ui.cloudLab.descriptions[3],
      tools: ["Product", "Scenarios", "Ops practice", "Documentation"],
    },
  ];
  return (
    <div className="cloud-lab-page">
      <header className="cloud-lab-hero">
        <div className="cloud-lab-kicker">
          <span aria-hidden="true" /> {ui.cloudLab.kicker}
        </div>
        <h1 className="title title--h1 first-title title__separate">
          {ui.cloudLab.title}<span className="title--tone">.</span>
        </h1>
        <p>{intro}</p>
        <div className="cloud-lab-progress">
          <span>{ui.cloudLab.roadmap}</span>
          <strong>{ui.cloudLab.progress}</strong>
        </div>
      </header>
      <section className="cloud-lab-grid" aria-label={ui.cloudLab.aria}>
        {labs.map((lab) => (
          <article className={`cloud-lab-card cloud-lab-card--${lab.tone}`} key={lab.number}>
            <div className="cloud-lab-card__top">
              <span className="cloud-lab-card__number">LAB / {lab.number}</span>
              <span className="cloud-lab-card__status"><i aria-hidden="true" />{lab.status}</span>
            </div>
            <h2>{lab.title}</h2>
            <p>{lab.description}</p>
            <div className="cloud-lab-card__tools">{lab.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
          </article>
        ))}
      </section>
      <p className="cloud-lab-note"><strong>{ui.cloudLab.evidenceLabel}</strong> {ui.cloudLab.evidence}</p>
      <details className="cloud-lab-topology">
        <summary>{ui.cloudLab.topology}</summary>
        <InfrastructureTopologyView />
      </details>
    </div>
  );
}

function DesignView() {
  const groups = [
    {
      title: "Surface & Background",
      items: [
        ["--c-bg", "#0d0e12"],
        ["--c-surface", "#16181f"],
        ["--c-surface-alt", "#1e2129"],
        ["--c-border", "#2a2e3a"],
      ],
    },
    {
      title: "Text",
      items: [
        ["--c-text", "#c8cdd8"],
        ["--c-heading", "#f0f1f5"],
        ["--c-muted", "#8b8fa3"],
      ],
    },
    {
      title: "Accent & State",
      items: [
        ["--c-accent", "#5b8def"],
        ["--c-accent-2", "#ff965d"],
        ["--c-success", "#34d399"],
        ["--c-warning", "#fbbf24"],
      ],
    },
  ];
  return (
    <div data-v-b3c9f5b2="" className="content ds-page">
      <div data-v-b3c9f5b2="" className="ds-hero reveal revealed">
        <h1
          data-v-b3c9f5b2=""
          className="title title--h1 first-title title__separate"
        >
          Design System
          <span data-v-b3c9f5b2="" className="title--tone">
            .
          </span>
        </h1>
        <p data-v-b3c9f5b2="" className="ds-lede">
          A live reference of the operator console tokens, components, and
          motion that render mahmoud.jp. Every swatch reads the current{" "}
          <code data-v-b3c9f5b2="">data-theme</code>; toggle the theme in the
          header to see it react.
        </p>
      </div>
      <section
        data-v-b3c9f5b2=""
        className="box reveal reveal-delay-1 revealed"
        aria-labelledby="ds-colors"
      >
        <header data-v-b3c9f5b2="" className="ds-section-head">
          <span data-v-b3c9f5b2="" className="ds-eyebrow">
            01 / Palette
          </span>
          <h2 data-v-b3c9f5b2="" id="ds-colors" className="section-title">
            Color System
          </h2>
          <p data-v-b3c9f5b2="" className="ds-section-lede">
            Tokens flip automatically between{" "}
            <code data-v-b3c9f5b2="">:root</code> and{" "}
            <code data-v-b3c9f5b2="">[data-theme=&quot;dark&quot;]</code>.
            Semantic tokens keep the interface consistent.
          </p>
        </header>
        <div data-v-b3c9f5b2="" className="ds-color-groups">
          {groups.map((group) => (
            <article
              data-v-b3c9f5b2=""
              className="ds-color-group"
              key={group.title}
            >
              <h3 data-v-b3c9f5b2="" className="ds-color-group__title">
                {group.title}
              </h3>
              <ul data-v-b3c9f5b2="" className="ds-color-grid">
                {group.items.map(([name, value]) => (
                  <li data-v-b3c9f5b2="" className="ds-color-card" key={name}>
                    <div
                      data-v-b3c9f5b2=""
                      className="ds-swatch"
                      aria-hidden="true"
                      style={{ background: `var(${name})` }}
                    />
                    <div data-v-b3c9f5b2="" className="ds-color-meta">
                      <code data-v-b3c9f5b2="" className="ds-color-token">
                        {name}
                      </code>
                      <code data-v-b3c9f5b2="" className="ds-color-value">
                        {value}
                      </code>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function View({
  active,
  select,
}: {
  active: ViewId;
  select: (v: ViewId) => void;
}) {
  if (active === "about") return <AboutView select={select} />;
  if (active === "portfolio") return <PortfolioView />;
  if (active === "resume") return <ResumeView />;
  if (active === "automation") return <AutomationView />;
  if (active === "blog") return <BlogView />;
  if (active === "contact") return <ContactView />;
  if (active === "terminal") return <TerminalView />;
  if (active === "infrastructure") return <CloudLabView />;
  return <DesignView />;
}

export function ExactOperatorHome() {
  const { locale, setLocale } = useLocale();
  const ui = useT(pageUi);
  const [active, setActive] = React.useState<ViewId>("about");
  const [dark, setDark] = React.useState(true);
  const [search, setSearch] = React.useState(false);
  const [cv, setCv] = React.useState(false);
  const commandRef = React.useRef<HTMLDivElement>(null);

  const closeSearch = React.useCallback(() => setSearch(false), []);
  const openSearch = React.useCallback(() => setSearch(true), []);
  const openCv = React.useCallback(() => setCv(true), []);
  const closeCv = React.useCallback(() => setCv(false), []);

  const select = React.useCallback((view: ViewId) => {
    setActive(view);
    setSearch(false);
    if (window.location.hash !== `#${view}`) {
      window.history.pushState(null, "", `#${view}`);
    }
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "auto" });
    });
  }, []);

  React.useEffect(() => {
    const syncViewFromUrl = () => {
      const nextView = viewFromHash(window.location.hash);
      setActive(nextView ?? "about");
      window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "auto" }));
    };
    syncViewFromUrl();
    window.addEventListener("hashchange", syncViewFromUrl);
    window.addEventListener("popstate", syncViewFromUrl);
    return () => {
      window.removeEventListener("hashchange", syncViewFromUrl);
      window.removeEventListener("popstate", syncViewFromUrl);
    };
  }, []);

  React.useEffect(() => {
    if (!search) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const panel = commandRef.current;
    const focusTimer = window.setTimeout(() => {
      panel?.querySelector<HTMLElement>("button")?.focus();
    }, 20);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSearch();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const focusable = Array.from(panel.querySelectorAll<HTMLElement>("button:not([disabled])"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus();
    };
  }, [search, closeSearch]);

  React.useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearch((v) => !v);
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);
  return (
    <>
      <link rel="stylesheet" href="/operator-reference/app-CUP3t_U9.css" />
      <link rel="stylesheet" href="/operator-reference/About-B6Q3IguE.css" />
      <link
        rel="stylesheet"
        href="/operator-reference/Portfolio-BYMfFENl.css"
      />
      <link rel="stylesheet" href="/operator-reference/Resume-B6wP4cg6.css" />
      <link rel="stylesheet" href="/operator-reference/Blog-BJNYO9aI.css" />
      <link rel="stylesheet" href="/operator-reference/Contact-BKEAWX63.css" />
      <link rel="stylesheet" href="/operator-reference/mahmoud.css" />
      <div
        className="mahmoud-console-site bg-triangles"
        data-theme={dark ? "dark" : "light"}
        dir={locale === "ar" ? "rtl" : "ltr"}
      >
        <a href="#main-content" className="skip-link">
          {ui.common.skip}
        </a>
        <main className="main">
          <div className="container gutter-top">
            <Header onCv={openCv} />
            <div className="row sticky-parent">
              <aside className="col-12 col-md-12 col-lg-2">
                <Rack
                  active={active}
                  select={select}
                  dark={dark}
                  setDark={setDark}
                  openSearch={openSearch}
                />
                <TabletRack
                  active={active}
                  select={select}
                  dark={dark}
                  setDark={setDark}
                  openSearch={openSearch}
                />
              </aside>
              <div className="col-12 col-md-12 col-lg-10">
                <div
                  id="main-content"
                  className="box box-content box-entrance box-entrance--content"
                >
                  <View active={active} select={select} />
                  <Footer select={select} />
                </div>
              </div>
            </div>
          </div>
        </main>
        <nav className="rack-mobile-dock">
          <div
            className="mobile-dock"
            role="navigation"
            aria-label={ui.common.mainNavigation}
          >
            <div className="mobile-dock__compact">
              {viewOrder.slice(0, 5).map((view) => (
                <a
                  key={view}
                  href={`#${view}`}
                  className={`mobile-dock__item${active === view ? " mobile-dock__item--active" : ""}`}
                  aria-current={active === view ? "page" : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    select(view);
                  }}
                >
                  <span className="mobile-dock__icon">
                    <Icon name={view} />
                  </span>
                  <span className="mobile-dock__label">
                    {labels[locale][view]}
                  </span>
                </a>
              ))}
              <button
                className="mobile-dock__more"
                aria-label={ui.common.moreNavigation}
                aria-haspopup="true"
                onClick={openSearch}
              >
                <span className="mobile-dock__more-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    width="16"
                    height="16"
                  >
                    <circle cx="12" cy="5" r="1.5" />
                    <circle cx="12" cy="12" r="1.5" />
                    <circle cx="12" cy="19" r="1.5" />
                  </svg>
                </span>
                <span className="mobile-dock__more-label">{ui.common.more}</span>
              </button>
            </div>
          </div>
        </nav>
        {search && (
          <div
            className="ma-command"
            role="dialog"
            aria-modal="true"
            onClick={closeSearch}
          >
            <div ref={commandRef} onClick={(e) => e.stopPropagation()}>
              <header>
                <Icon name="search" />
                <span>{ui.common.quickNavigation}</span>
                <kbd>ESC</kbd>
              </header>
              {viewOrder.map((view) => (
                <button key={view} onClick={() => select(view)}>
                  <Icon name={view} />
                  <span>{labels[locale][view]}</span>
                  <small>↵</small>
                </button>
              ))}
              <button
                onClick={() => {
                  closeSearch();
                  openCv();
                }}
              >
                <Icon name="resume" />
                <span>{ui.header.requestCv}</span>
                <small>↵</small>
              </button>
              <div className="ma-command__utilities">
                <span>{ui.common.language}</span>
                <div role="radiogroup" aria-label={ui.common.language} dir="ltr">
                  {(["en", "ja", "ar"] as Locale[]).map((code) => (
                    <button
                      type="button"
                      key={code}
                      aria-pressed={locale === code}
                      className={locale === code ? "is-active" : ""}
                      onClick={() => setLocale(code)}
                    >
                      {code === "ja" ? "JA" : code.toUpperCase()}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={dark}
                  aria-label={dark ? ui.common.switchToLight : ui.common.switchToDark}
                  onClick={() => setDark((value) => !value)}
                >
                  <Icon name={dark ? "moon" : "sun"} size={15} />
                  {dark ? ui.common.dark : ui.common.light}
                </button>
              </div>
            </div>
          </div>
        )}
        <RequestCvModal open={cv} onClose={closeCv} />
      </div>
    </>
  );
}
