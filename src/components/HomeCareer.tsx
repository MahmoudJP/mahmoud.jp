"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Check,
  Cloud,
  DatabaseBackup,
  ExternalLink,
  FileText,
  Globe2,
  HardDrive,
  Languages,
  MapPin,
  Network,
  ServerCog,
  Sparkles,
  Wrench,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { Contact } from "@/components/sections/Contact";
import { RequestCvModal } from "@/components/RequestCvModal";
import { type Locale, useLocale, useT } from "@/lib/i18n";

type Copy = {
  eyebrow: string;
  status: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  buttons: { experience: string; projects: string; cv: string; linkedin: string };
  profile: {
    label: string;
    title: string;
    subtitle: string;
    targetLabel: string;
    target: string;
    preferenceLabel: string;
    preference: string;
    items: { label: string; value: string }[];
  };
  proof: { label: string; value: string }[];
  overview: {
    kicker: string;
    title: string;
    intro: string;
    stats: { value: string; label: string; detail: string }[];
  };
  strengths: {
    kicker: string;
    title: string;
    intro: string;
    items: { title: string; description: string; tags: string[] }[];
  };
  evidence: {
    kicker: string;
    title: string;
    intro: string;
    items: { metric: string; title: string; description: string }[];
  };
  cloud: {
    kicker: string;
    title: string;
    body: string;
    honesty: string;
    foundationTitle: string;
    foundation: string[];
    directionTitle: string;
    direction: string[];
  };
  journey: {
    kicker: string;
    title: string;
    items: { period: string; title: string; meta: string; description: string }[];
  };
  projects: {
    kicker: string;
    title: string;
    intro: string;
    cta: string;
    items: { label: string; title: string; description: string; href: string }[];
  };
  languages: {
    kicker: string;
    title: string;
    intro: string;
    items: { language: string; level: string }[];
  };
};

export const careerCopy: Record<Locale, Copy> = {
  en: {
    eyebrow: "Tokyo-based · Arabic / 日本語 / English",
    status: "Open to junior Cloud / Infrastructure opportunities",
    headline: "I keep systems reliable—and I’m building my future",
    headlineAccent: "in the cloud.",
    intro:
      "An AWS-certified multilingual professional with hands-on experience in Windows troubleshooting, backup and recovery, NAS, VPN, hardware support, and workflow automation inside a Japanese company.",
    buttons: {
      experience: "See my IT experience",
      projects: "View technical projects",
      cv: "Request CV",
      linkedin: "LinkedIn",
    },
    profile: {
      label: "Professional snapshot",
      title: "Mahmoud Adel",
      subtitle: "IT Support & Infrastructure · AWS Certified",
      targetLabel: "Target",
      target: "Cloud / Infrastructure Engineer",
      preferenceLabel: "Preferred environment",
      preference: "Tokyo · Remote / Hybrid · Structured growth",
      items: [
        { label: "Certification", value: "AWS Certified Cloud Practitioner" },
        { label: "Hands-on work", value: "Windows · NAS · Backup · VPN" },
        { label: "Working languages", value: "Arabic · Japanese · English" },
      ],
    },
    proof: [
      { label: "Based in", value: "Tokyo, Japan" },
      { label: "Current direction", value: "Cloud & Infrastructure" },
      { label: "Working style", value: "Practical · Multilingual · Self-directed" },
    ],
    overview: {
      kicker: "Professional overview",
      title: "A practical route into Cloud & Infrastructure.",
      intro:
        "My official role is multilingual DTP and localization. In practice, I also support the systems, devices, backups, and workflows that keep the team working. I’m now turning that responsibility into a focused infrastructure career.",
      stats: [
        { value: "2025/09", label: "Joined SHAMS", detail: "Tokyo-based Japanese workplace" },
        { value: "AWS", label: "Certified", detail: "Certified foundation, active study" },
        { value: "20–30 min", label: "saved per PDF", detail: "through workflow automation" },
        { value: "3", label: "working languages", detail: "Arabic · Japanese · English" },
      ],
    },
    strengths: {
      kicker: "Infrastructure experience",
      title: "What I already handle in real work.",
      intro:
        "These are practical responsibilities from a working environment—not invented cloud experience or tutorial-only claims.",
      items: [
        {
          title: "Windows & user support",
          description:
            "Troubleshooting Windows, software, and hardware; setting up PCs; replacing storage; and helping colleagues resolve day-to-day technical issues.",
          tags: ["Windows 11", "PC setup", "Troubleshooting"],
        },
        {
          title: "Backup, NAS & recovery",
          description:
            "Managing Synology NAS storage, external-drive backups, full-system clones, and recovery checks for critical work environments.",
          tags: ["Synology NAS", "Macrium", "Recovery"],
        },
        {
          title: "VPN & work environments",
          description:
            "Configuring secure project access, validating work environments, and resolving connectivity issues that block the team.",
          tags: ["VPN", "Access setup", "Validation"],
        },
        {
          title: "Automation & documentation",
          description:
            "Turning repetitive work into safer workflows, documenting decisions, and using AI to accelerate research and troubleshooting.",
          tags: ["Automation", "AI-assisted work", "Documentation"],
        },
      ],
    },
    evidence: {
      kicker: "Selected evidence",
      title: "Outcomes, not just keywords.",
      intro:
        "A few examples of how I approach reliability, recovery, and operational improvement.",
      items: [
        {
          metric: "Recovery verified",
          title: "Windows business continuity",
          description:
            "Created full clones of important Japanese and Arabic Windows 11 work environments and tested them in separate environments to reduce downtime risk.",
        },
        {
          metric: "NAS + external backup",
          title: "Business data protection",
          description:
            "Manage data on a Synology DS218j and maintain external HDD backups so important production files remain recoverable.",
        },
        {
          metric: "Device restored",
          title: "Hands-on hardware recovery",
          description:
            "Diagnosed a failed workstation, reseated and cleaned RAM, renewed thermal paste, restored the device, and cloned its critical work environments.",
        },
        {
          metric: "20–30 min / file",
          title: "PDF workflow automation",
          description:
            "Built an Adobe Acrobat Action Wizard workflow for repeated security and output settings, improving speed, consistency, and error control.",
        },
      ],
    },
    cloud: {
      kicker: "Cloud direction",
      title: "Built on honest foundations, aimed at long-term depth.",
      body:
        "Infrastructure became the part of my work I kept choosing: diagnosing failures, protecting data, restoring environments, improving workflows, and helping people use systems reliably. AWS is the next deliberate step—not a disconnected career change.",
      honesty:
        "I do not claim production AWS experience yet. I bring a certified AWS foundation, real operational responsibility, and the discipline to grow from support and operations into cloud build and design.",
      foundationTitle: "Foundation today",
      foundation: [
        "AWS Certified Cloud Practitioner (CLF-C02)",
        "Fortinet cybersecurity fundamentals certification",
        "Windows, backup, NAS, VPN, recovery, and virtualization basics",
      ],
      directionTitle: "Where I’m going",
      direction: [
        "Cloud support and infrastructure operations",
        "AWS monitoring, security, backup, and automation",
        "A structured path from operations to build and design",
      ],
    },
    journey: {
      kicker: "Career journey",
      title: "Language work became systems work.",
      items: [
        {
          period: "2025/09 — Present",
          title: "Multilingual DTP, Arabic QA & Internal IT Support",
          meta: "SHAMS Co., Ltd. · Tokyo",
          description:
            "Multilingual production alongside Windows troubleshooting, NAS and backup management, recovery validation, VPN setup, equipment research, and workflow improvement.",
        },
        {
          period: "2021/05 — 2024/05",
          title: "Arabic Translator & Interpreter",
          meta: "Various Translation & Interpreting Projects",
          description:
            "Japanese-to-Arabic translation and interpreting for documents, official contexts, and international events.",
        },
        {
          period: "Independent",
          title: "Founder & Product Builder",
          meta: "Koryuu · Tokyo",
          description:
            "Building focused tools from real multilingual, learning, and operational problems while developing stronger technical depth.",
        },
      ],
    },
    projects: {
      kicker: "Selected technical projects",
      title: "Projects that show how I think and learn.",
      intro:
        "The products live on Koryuu. Here, they support the professional story: finding a real problem, structuring it, and building a useful system around it.",
      cta: "View all projects",
      items: [
        {
          label: "Workflow automation",
          title: "DTP Master",
          description:
            "A multilingual production workspace shaped by the quality checks, comparisons, and delivery tasks I handle in real work.",
          href: "https://koryuu.com/apps/dtp-master/",
        },
        {
          label: "Cloud learning system",
          title: "CloudOps Associate",
          description:
            "A bilingual AWS learning workspace for lessons, exams, labs, and incident practice while I deepen my operations knowledge.",
          href: "https://koryuu.com/apps/cloudops-associate/",
        },
        {
          label: "Product studio",
          title: "Koryuu",
          description:
            "The shared home for focused software products, utilities, and experiments built from problems worth solving.",
          href: "https://koryuu.com/",
        },
      ],
    },
    languages: {
      kicker: "Multilingual advantage",
      title: "Technical work across three languages.",
      intro:
        "I work inside a Japanese company and can move between users, documents, and technical context without losing clarity.",
      items: [
        { language: "Arabic", level: "Native language" },
        { language: "Japanese", level: "Daily professional communication in a Japanese workplace" },
        { language: "English", level: "Advanced professional communication" },
      ],
    },
  },
  ja: {
    eyebrow: "東京 · العربية / 日本語 / English",
    status: "クラウド／インフラ分野でのキャリアを志望",
    headline: "現場を支えるIT経験を、",
    headlineAccent: "クラウドのキャリアへ。",
    intro:
      "日本企業でWindowsトラブル対応、バックアップ・復旧、NAS、VPN、ハードウェア対応、業務自動化を経験してきた、AWS認定資格を持つ多言語人材です。",
    buttons: {
      experience: "IT実務経験を見る",
      projects: "技術プロジェクト",
      cv: "履歴書をリクエスト",
      linkedin: "LinkedIn",
    },
    profile: {
      label: "プロフィール概要",
      title: "Mahmoud Adel",
      subtitle: "社内IT・インフラ実務 · AWS認定",
      targetLabel: "志望職種",
      target: "クラウド／インフラエンジニア",
      preferenceLabel: "希望環境",
      preference: "東京 · リモート／ハイブリッド · 成長できる環境",
      items: [
        { label: "資格", value: "AWS認定クラウドプラクティショナー" },
        { label: "実務", value: "Windows · NAS · Backup · VPN" },
        { label: "業務言語", value: "アラビア語 · 日本語 · 英語" },
      ],
    },
    proof: [
      { label: "拠点", value: "東京、日本" },
      { label: "キャリアの軸", value: "クラウド & インフラ" },
      { label: "強み", value: "実行力 · 多言語 · 自走力" },
    ],
    overview: {
      kicker: "プロフィール",
      title: "実務経験からつながる、クラウド／インフラへの道。",
      intro:
        "主業務は多言語DTP・ローカライズですが、実際にはチームの業務を支えるPC、システム、バックアップ、復旧、作業環境にも継続して関わっています。今後はこの経験をインフラの専門性として伸ばしたいと考えています。",
      stats: [
        { value: "2025/09", label: "SHAMS入社", detail: "東京の日本企業で勤務" },
        { value: "AWS", label: "認定資格取得", detail: "基礎を取得し、継続学習中" },
        { value: "20〜30分", label: "PDF1件あたり短縮", detail: "業務自動化による改善" },
        { value: "3", label: "業務言語", detail: "アラビア語・日本語・英語" },
      ],
    },
    strengths: {
      kicker: "インフラ実務経験",
      title: "実際の業務で担当してきたこと。",
      intro:
        "クラウド経験を誇張せず、実際の職場で任されてきた技術業務をまとめています。",
      items: [
        {
          title: "Windows・ユーザーサポート",
          description:
            "Windows、ソフトウェア、ハードウェアの問題切り分け、PC設定、Windows 11導入、ストレージ交換、社員からの技術相談に対応。",
          tags: ["Windows 11", "PC設定", "トラブル対応"],
        },
        {
          title: "バックアップ・NAS・復旧",
          description:
            "Synology NASの業務データ管理、外付けHDDへのバックアップ、重要環境のフルクローン作成、別環境での起動・復旧確認を実施。",
          tags: ["Synology NAS", "Macrium", "復旧確認"],
        },
        {
          title: "VPN・業務環境",
          description:
            "顧客案件向けの安全な接続環境を設定し、業務に必要なアクセスや作業環境の動作確認、接続トラブルの解決を担当。",
          tags: ["VPN", "アクセス設定", "動作確認"],
        },
        {
          title: "自動化・ドキュメント",
          description:
            "反復作業を安全で再現可能なフローに変え、調査・判断を分かりやすく記録。AIも技術調査や問題解決に活用。",
          tags: ["業務自動化", "AI活用", "ドキュメント"],
        },
      ],
    },
    evidence: {
      kicker: "実績例",
      title: "キーワードではなく、実際の成果。",
      intro: "信頼性、復旧、業務改善に取り組んだ具体例です。",
      items: [
        {
          metric: "復旧動作まで確認",
          title: "Windows業務継続対策",
          description:
            "重要な日本語・アラビア語Windows 11業務環境をフルクローン化し、別環境での起動・復旧まで確認。停止リスク低減に貢献しました。",
        },
        {
          metric: "NAS + 外付けバックアップ",
          title: "業務データ保護",
          description:
            "Synology DS218j上のデータを管理し、外付けHDDへのバックアップを継続。重要な制作データの復旧性を支えています。",
        },
        {
          metric: "端末を復旧",
          title: "ハードウェアトラブル対応",
          description:
            "故障端末を診断し、RAMの清掃・再装着、サーマルペースト交換、動作復旧、重要環境のクローン作成まで実施しました。",
        },
        {
          metric: "1ファイル約20〜30分短縮",
          title: "PDF処理の自動化",
          description:
            "Adobe Acrobat Action Wizardでセキュリティ・出力設定を自動化し、作業時間、設定ミス、ばらつきを削減しました。",
        },
      ],
    },
    cloud: {
      kicker: "クラウドへの方向性",
      title: "正直な基礎から、長期的な専門性へ。",
      body:
        "障害の切り分け、データ保護、環境復旧、業務改善、利用者支援など、現職で自然に選んできた仕事はインフラにつながっています。AWSは突然の方向転換ではなく、その延長にある意図的な次の一歩です。",
      honesty:
        "AWS本番環境での実務経験はまだありません。だからこそ、認定資格で得た基礎、実際の運用責任、継続学習を土台に、サポート・運用から構築・設計へ着実に成長したいと考えています。",
      foundationTitle: "現在の基礎",
      foundation: [
        "AWS認定クラウドプラクティショナー（CLF-C02）",
        "Fortinet認定サイバーセキュリティファンダメンタルズ",
        "Windows、バックアップ、NAS、VPN、復旧、仮想環境の基礎",
      ],
      directionTitle: "目指すキャリア",
      direction: [
        "クラウドサポート・インフラ運用",
        "AWSの監視、セキュリティ、バックアップ、自動化",
        "運用から構築・設計へ進める環境",
      ],
    },
    journey: {
      kicker: "職務経歴",
      title: "言語の仕事から、システムを支える仕事へ。",
      items: [
        {
          period: "2025/09 — 現在",
          title: "多言語DTP・アラビア語QA・社内ITサポート",
          meta: "株式会社シャムス · 東京",
          description:
            "多言語制作に加え、Windowsトラブル対応、NAS・バックアップ管理、復旧確認、VPN設定、IT機器調査、業務改善を担当。",
        },
        {
          period: "2021/05 — 2024/05",
          title: "アラビア語翻訳・通訳",
          meta: "多様な翻訳・通訳プロジェクト",
          description:
            "日本語からアラビア語への翻訳、官公庁関連を含む文書対応、国際イベント等での通訳に従事。",
        },
        {
          period: "個人開発",
          title: "Koryuu創業者・プロダクトビルダー",
          meta: "Koryuu · 東京",
          description:
            "多言語、学習、業務上の実課題から着想したツールを開発しながら、技術力を継続的に高めています。",
        },
      ],
    },
    projects: {
      kicker: "技術プロジェクト",
      title: "考え方と学び方が伝わるプロジェクト。",
      intro:
        "製品の詳細はKoryuuに集約し、ここでは課題発見、構造化、実用的な仕組みづくりの証拠として紹介します。",
      cta: "全プロジェクトを見る",
      items: [
        {
          label: "業務ワークフロー",
          title: "DTP Master",
          description:
            "実務で行う品質確認、比較、納品作業から設計した、多言語制作向けワークスペース。",
          href: "https://koryuu.com/apps/dtp-master/",
        },
        {
          label: "クラウド学習システム",
          title: "CloudOps Associate",
          description:
            "AWS運用知識を深めるための、二言語対応レッスン、模擬試験、ラボ、インシデント演習環境。",
          href: "https://koryuu.com/apps/cloudops-associate/",
        },
        {
          label: "プロダクトスタジオ",
          title: "Koryuu",
          description:
            "解決する価値のある実課題から生まれた製品、ユーティリティ、実験をまとめる場所。",
          href: "https://koryuu.com/",
        },
      ],
    },
    languages: {
      kicker: "多言語対応力",
      title: "3言語で技術と人をつなぐ。",
      intro:
        "日本企業で日常業務を行いながら、利用者、文書、技術的な背景の間を正確につなぐことができます。",
      items: [
        { language: "アラビア語", level: "母語" },
        { language: "日本語", level: "日本企業で日常業務・社内コミュニケーションに使用" },
        { language: "英語", level: "高度な業務コミュニケーション" },
      ],
    },
  },
  ar: {
    eyebrow: "طوكيو · العربية / 日本語 / English",
    status: "أستهدف فرص Cloud / Infrastructure للمستوى المبتدئ",
    headline: "أحوّل خبرتي في دعم الأنظمة إلى مسار مهني",
    headlineAccent: "في السحابة.",
    intro:
      "متخصص متعدد اللغات ومعتمد من AWS، أمتلك خبرة عملية داخل شركة يابانية في Windows، والنسخ الاحتياطي والاستعادة، وNAS، وVPN، ودعم الأجهزة، وأتمتة مسارات العمل.",
    buttons: {
      experience: "شاهد خبرتي التقنية",
      projects: "المشاريع التقنية",
      cv: "اطلب السيرة الذاتية",
      linkedin: "LinkedIn",
    },
    profile: {
      label: "ملخص مهني",
      title: "Mahmoud Adel",
      subtitle: "دعم IT وبنية تحتية · معتمد من AWS",
      targetLabel: "المسار المستهدف",
      target: "Cloud / Infrastructure Engineer",
      preferenceLabel: "بيئة العمل المفضلة",
      preference: "طوكيو · Remote / Hybrid · نمو مهني منظم",
      items: [
        { label: "الشهادة", value: "AWS Certified Cloud Practitioner" },
        { label: "الخبرة العملية", value: "Windows · NAS · Backup · VPN" },
        { label: "لغات العمل", value: "العربية · اليابانية · الإنجليزية" },
      ],
    },
    proof: [
      { label: "الموقع", value: "طوكيو، اليابان" },
      { label: "المسار الحالي", value: "Cloud & Infrastructure" },
      { label: "أسلوب العمل", value: "عملي · متعدد اللغات · ذاتي التعلم" },
    ],
    overview: {
      kicker: "نظرة مهنية",
      title: "طريق عملي ومنطقي إلى Cloud & Infrastructure.",
      intro:
        "عملي الأساسي هو DTP متعدد اللغات والـLocalization، لكنني أتحمل أيضًا مسؤوليات متكررة في الأجهزة والأنظمة والنسخ الاحتياطي والاستعادة وبيئة عمل الفريق. الآن أحوّل هذه المسؤولية إلى تخصص مهني واضح في البنية التحتية.",
      stats: [
        { value: "2025/09", label: "الانضمام إلى SHAMS", detail: "بيئة عمل يابانية في طوكيو" },
        { value: "AWS", label: "معتمد", detail: "أساس معتمد ودراسة مستمرة" },
        { value: "20–30 دقيقة", label: "توفير لكل ملف PDF", detail: "من خلال أتمتة سير العمل" },
        { value: "3", label: "لغات عمل", detail: "العربية · اليابانية · الإنجليزية" },
      ],
    },
    strengths: {
      kicker: "خبرة البنية التحتية",
      title: "ما أتعامل معه فعليًا في العمل.",
      intro:
        "مسؤوليات حقيقية من بيئة عمل قائمة، من غير ادعاء خبرة Cloud Production غير موجودة.",
      items: [
        {
          title: "Windows ودعم المستخدمين",
          description:
            "تشخيص مشاكل Windows والبرامج والأجهزة، تجهيز الكمبيوترات، تثبيت Windows 11، تغيير وحدات التخزين، ومساعدة الزملاء في المشاكل التقنية.",
          tags: ["Windows 11", "PC setup", "Troubleshooting"],
        },
        {
          title: "Backup وNAS والاستعادة",
          description:
            "إدارة بيانات العمل على Synology NAS، والنسخ إلى أقراص خارجية، وإنشاء نسخ كاملة للأنظمة المهمة، واختبار الإقلاع والاستعادة.",
          tags: ["Synology NAS", "Macrium", "Recovery"],
        },
        {
          title: "VPN وبيئات العمل",
          description:
            "إعداد الوصول الآمن للمشاريع، والتحقق من بيئات العمل، وحل مشاكل الاتصال التي تمنع المستخدمين من إنجاز أعمالهم.",
          tags: ["VPN", "Access setup", "Validation"],
        },
        {
          title: "الأتمتة والتوثيق",
          description:
            "تحويل الخطوات اليدوية المتكررة إلى مسارات أكثر ثباتًا وأمانًا، مع توثيق واضح واستخدام AI في البحث وحل المشاكل.",
          tags: ["Automation", "AI-assisted work", "Documentation"],
        },
      ],
    },
    evidence: {
      kicker: "أمثلة موثقة",
      title: "نتائج حقيقية، وليست مجرد كلمات تقنية.",
      intro: "أمثلة على طريقتي في رفع الاعتمادية والاستعداد للاستعادة وتحسين التشغيل.",
      items: [
        {
          metric: "تم اختبار الاستعادة",
          title: "استمرارية عمل Windows",
          description:
            "أنشأت نسخًا كاملة لبيئات Windows 11 اليابانية والعربية المهمة، واختبرت تشغيلها واستعادتها في بيئات منفصلة لتقليل خطر توقف العمل.",
        },
        {
          metric: "NAS + نسخة خارجية",
          title: "حماية بيانات العمل",
          description:
            "أدير البيانات على Synology DS218j وأحافظ على نسخ خارجية لضمان إمكانية استعادة ملفات الإنتاج المهمة.",
        },
        {
          metric: "إعادة الجهاز للعمل",
          title: "إصلاح Hardware عملي",
          description:
            "شخّصت جهازًا متعطلًا، ونظفت وأعدت تركيب RAM، وغيّرت Thermal Paste، ثم أعدت الجهاز للعمل وأنشأت نسخة من بيئاته المهمة.",
        },
        {
          metric: "20–30 دقيقة لكل ملف",
          title: "أتمتة معالجة PDF",
          description:
            "أنشأت Workflow في Adobe Acrobat Action Wizard لإعدادات الحماية والإخراج المتكررة، فقل الوقت والخطأ اليدوي واختلاف النتائج.",
        },
      ],
    },
    cloud: {
      kicker: "الاتجاه نحو السحابة",
      title: "أساس صادق، وهدف طويل المدى.",
      body:
        "أكثر أجزاء عملي التي انجذبت إليها كانت تشخيص الأعطال، وحماية البيانات، واستعادة البيئات، وتحسين المسارات، ومساعدة الناس على استخدام الأنظمة بثبات. لذلك AWS ليست تغييرًا منفصلًا، بل الخطوة التالية الطبيعية.",
      honesty:
        "لا أدّعي امتلاك خبرة AWS Production حتى الآن. ما أملكه هو أساس AWS معتمد، ومسؤوليات تشغيلية حقيقية، واستعداد للنمو من الدعم والتشغيل إلى البناء والتصميم.",
      foundationTitle: "الأساس الحالي",
      foundation: [
        "AWS Certified Cloud Practitioner (CLF-C02)",
        "Fortinet Cybersecurity Fundamentals",
        "Windows وBackup وNAS وVPN وRecovery وأساسيات Virtualization",
      ],
      directionTitle: "المسار المستهدف",
      direction: [
        "Cloud support وInfrastructure operations",
        "المراقبة والأمان والنسخ الاحتياطي والأتمتة على AWS",
        "مسار منظم من التشغيل إلى البناء والتصميم",
      ],
    },
    journey: {
      kicker: "المسيرة المهنية",
      title: "بدأت باللغة، وتوسعت إلى دعم الأنظمة.",
      items: [
        {
          period: "2025/09 — الآن",
          title: "DTP متعدد اللغات وArabic QA ودعم IT داخلي",
          meta: "株式会社シャムス · طوكيو",
          description:
            "إنتاج متعدد اللغات مع دعم Windows، وإدارة NAS والنسخ الاحتياطي، واختبار الاستعادة، وإعداد VPN، والبحث عن المعدات، وتحسين مسارات العمل.",
        },
        {
          period: "2021/05 — 2024/05",
          title: "مترجم عربي تحريري وفوري",
          meta: "مشاريع متنوعة في الترجمة التحريرية والفورية",
          description:
            "ترجمة من اليابانية إلى العربية ومستندات رسمية وترجمة فورية في فعاليات دولية.",
        },
        {
          period: "عمل مستقل",
          title: "مؤسس وباني منتجات",
          meta: "Koryuu · طوكيو",
          description:
            "بناء أدوات من مشاكل حقيقية في العمل متعدد اللغات والتعلم والتشغيل، مع تطوير عمق تقني مستمر.",
        },
      ],
    },
    projects: {
      kicker: "مشاريع تقنية مختارة",
      title: "مشاريع توضّح طريقة تفكيري وتعلّمي.",
      intro:
        "التفاصيل الكاملة للمنتجات موجودة على Koryuu. هنا تظهر كدليل على اكتشاف المشكلة وتنظيمها وبناء نظام مفيد حولها.",
      cta: "عرض كل المشاريع",
      items: [
        {
          label: "أتمتة مسار العمل",
          title: "DTP Master",
          description:
            "مساحة عمل للإنتاج متعدد اللغات، مبنية من مهام الفحص والمقارنة والتسليم التي أتعامل معها في العمل الحقيقي.",
          href: "https://koryuu.com/apps/dtp-master/",
        },
        {
          label: "نظام تعلم Cloud",
          title: "CloudOps Associate",
          description:
            "مساحة ثنائية اللغة لدروس AWS والاختبارات والـLabs وتدريب الحوادث أثناء تعميق معرفتي بالتشغيل.",
          href: "https://koryuu.com/apps/cloudops-associate/",
        },
        {
          label: "استوديو المنتجات",
          title: "Koryuu",
          description:
            "البيت المشترك لمنتجات وأدوات وتجارب مبنية من مشاكل حقيقية تستحق الحل.",
          href: "https://koryuu.com/",
        },
      ],
    },
    languages: {
      kicker: "الميزة متعددة اللغات",
      title: "عمل تقني عبر ثلاث لغات.",
      intro:
        "أعمل داخل شركة يابانية وأستطيع الربط بوضوح بين المستخدمين والمستندات والسياق التقني.",
      items: [
        { language: "العربية", level: "اللغة الأم" },
        { language: "اليابانية", level: "تواصل مهني يومي داخل بيئة عمل يابانية" },
        { language: "الإنجليزية", level: "تواصل مهني متقدم" },
      ],
    },
  },
};

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.52 },
};

const strengthIcons = [Wrench, DatabaseBackup, Network, Sparkles];
const evidenceIcons = [ServerCog, HardDrive, Wrench, Sparkles];
const proofIcons = [MapPin, Cloud, Languages];

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 font-mono text-xs uppercase tracking-[0.26em] text-cyan-300/80">
      {children}
    </p>
  );
}

export function HomeCareer() {
  const text = useT(careerCopy);
  const { locale } = useLocale();
  const [cvOpen, setCvOpen] = React.useState(false);

  return (
    <>
      <Navbar />
      <main className="overflow-hidden">
        <section className="relative px-5 pb-14 pt-28 sm:px-8 lg:px-12">
          <div className="relative mx-auto grid min-h-[calc(100svh-9rem)] max-w-7xl items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="copy-surface copy-surface--hero max-w-3xl"
            >
              <div className="mb-7 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.07] px-3 py-1.5 text-xs font-medium text-cyan-100">
                  <Globe2 className="h-3.5 w-3.5" />
                  {text.eyebrow}
                </span>
                <span className="inline-flex items-center gap-2 text-xs text-slate-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
                  {text.status}
                </span>
              </div>

              <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.05em] text-white sm:text-6xl lg:text-[5rem]">
                {text.headline}{" "}
                <span className="text-gradient-cultural">{text.headlineAccent}</span>
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                {text.intro}
              </p>

              <div className="mt-9 flex flex-wrap gap-2.5">
                <a href="#experience" className="button-primary">
                  <ArrowDown className="h-4 w-4" />
                  {text.buttons.experience}
                </a>
                <a href="#projects" className="button-secondary">
                  <Cloud className="h-4 w-4" />
                  {text.buttons.projects}
                </a>
                <button
                  type="button"
                  onClick={() => setCvOpen(true)}
                  className="button-secondary cursor-pointer"
                >
                  <FileText className="h-4 w-4" />
                  {text.buttons.cv}
                </button>
                <a
                  href="https://www.linkedin.com/in/mahmoud-adel-jp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-secondary"
                >
                  <ExternalLink className="h-4 w-4" />
                  {text.buttons.linkedin}
                </a>
              </div>
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, x: locale === "ar" ? -28 : 28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12, duration: 0.65 }}
              className="relative"
            >
              <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-cyan-400/10 via-transparent to-indigo-500/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#05070c] p-6 shadow-2xl shadow-black/50 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300/75">
                    {text.profile.label}
                  </p>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-cyan-300/15 to-indigo-400/10 text-sm font-semibold text-white">
                    MA
                  </span>
                </div>
                <h2 className="mt-8 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {text.profile.title}
                </h2>
                <p className="mt-2 text-sm font-medium text-cyan-200">{text.profile.subtitle}</p>

                <div className="mt-8 grid gap-3">
                  {text.profile.items.map((item, index) => {
                    const Icon = [Award, ServerCog, Languages][index];
                    return (
                      <div key={item.label} className="flex items-start gap-3 rounded-2xl border border-white/7 bg-white/[0.025] p-4">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-300/[0.08] text-cyan-200">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-xs text-slate-500">{item.label}</p>
                          <p className="mt-1 text-sm font-medium leading-6 text-slate-100">{item.value}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 grid gap-4 border-t border-white/8 pt-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-slate-500">{text.profile.targetLabel}</p>
                    <p className="mt-1 text-sm font-medium leading-6 text-white">{text.profile.target}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">{text.profile.preferenceLabel}</p>
                    <p className="mt-1 text-sm font-medium leading-6 text-white">{text.profile.preference}</p>
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>

          <div className="relative mx-auto mt-8 grid max-w-7xl gap-3 sm:grid-cols-3">
            {text.proof.map((item, index) => {
              const Icon = proofIcons[index];
              return (
                <div key={item.label} className={`proof-card proof-card--${index}`}>
                  <p className="proof-card__label">
                    <Icon className="h-3.5 w-3.5" />
                    {item.label}
                  </p>
                  <p className="proof-card__value">{item.value}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section id="experience" className="section-shell star-surface accent-build scroll-mt-20">
          <motion.div {...reveal} className="section-heading copy-surface">
            <Kicker>{text.overview.kicker}</Kicker>
            <h2>{text.overview.title}</h2>
            <p>{text.overview.intro}</p>
          </motion.div>
          <div className="mx-auto mt-8 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {text.overview.stats.map((stat, index) => (
              <motion.article
                key={stat.label}
                {...reveal}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bento-card p-6"
              >
                <p className="font-mono text-3xl font-semibold tracking-[-0.05em] text-white">{stat.value}</p>
                <h3 className="mt-5 text-base font-semibold text-slate-100">{stat.label}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{stat.detail}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section-shell star-surface accent-projects">
          <motion.div {...reveal} className="section-heading copy-surface">
            <Kicker>{text.strengths.kicker}</Kicker>
            <h2>{text.strengths.title}</h2>
            <p>{text.strengths.intro}</p>
          </motion.div>
          <div className="mx-auto mt-10 grid max-w-7xl gap-4 md:grid-cols-2">
            {text.strengths.items.map((item, index) => {
              const Icon = strengthIcons[index];
              return (
                <motion.article
                  key={item.title}
                  {...reveal}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="bento-card p-6 sm:p-8"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.07] text-cyan-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-7 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{item.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1 text-xs text-slate-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="section-shell star-surface accent-about">
          <motion.div {...reveal} className="section-heading copy-surface">
            <Kicker>{text.evidence.kicker}</Kicker>
            <h2>{text.evidence.title}</h2>
            <p>{text.evidence.intro}</p>
          </motion.div>
          <div className="mx-auto mt-10 grid max-w-7xl gap-4 lg:grid-cols-2">
            {text.evidence.items.map((item, index) => {
              const Icon = evidenceIcons[index];
              return (
                <motion.article
                  key={item.title}
                  {...reveal}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="copy-surface grid gap-5 p-6 sm:grid-cols-[auto_1fr] sm:p-8"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-300/15 bg-indigo-300/[0.07] text-indigo-200">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-300/75">{item.metric}</p>
                    <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{item.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section id="cloud" className="section-shell star-surface accent-build scroll-mt-20">
          <motion.div {...reveal} className="copy-surface mx-auto max-w-7xl overflow-hidden p-7 sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
              <div>
                <Kicker>{text.cloud.kicker}</Kicker>
                <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
                  {text.cloud.title}
                </h2>
                <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300">{text.cloud.body}</p>
                <p className="mt-6 rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.05] p-5 text-sm leading-7 text-cyan-50/85">
                  {text.cloud.honesty}
                </p>
              </div>
              <div className="grid gap-4">
                {[
                  { title: text.cloud.foundationTitle, items: text.cloud.foundation, icon: Award },
                  { title: text.cloud.directionTitle, items: text.cloud.direction, icon: Cloud },
                ].map((group) => (
                  <div key={group.title} className="rounded-2xl border border-white/8 bg-white/[0.025] p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-300/[0.08] text-indigo-200">
                        <group.icon className="h-5 w-5" />
                      </span>
                      <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                    </div>
                    <ul className="mt-5 grid gap-3">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-400">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-cyan-300" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        <section id="journey" className="section-shell star-surface accent-about scroll-mt-20">
          <motion.div {...reveal} className="section-heading copy-surface">
            <Kicker>{text.journey.kicker}</Kicker>
            <h2>{text.journey.title}</h2>
          </motion.div>
          <div className="copy-surface mx-auto mt-10 max-w-5xl p-6 sm:p-8">
            {text.journey.items.map((item, index) => (
              <motion.article
                key={item.title}
                {...reveal}
                transition={{ duration: 0.5, delay: index * 0.04 }}
                className="grid gap-3 border-b border-white/7 py-7 last:border-0 sm:grid-cols-[180px_1fr]"
              >
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-cyan-300/75">{item.period}</p>
                <div>
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                    <p className="text-sm text-slate-500">{item.meta}</p>
                  </div>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">{item.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="projects" className="section-shell star-surface accent-projects scroll-mt-20">
          <motion.div {...reveal} className="section-heading copy-surface">
            <Kicker>{text.projects.kicker}</Kicker>
            <h2>{text.projects.title}</h2>
            <p>{text.projects.intro}</p>
          </motion.div>
          <div className="mx-auto mt-10 grid max-w-7xl gap-4 lg:grid-cols-3">
            {text.projects.items.map((project, index) => {
              const ProjectIcon = [ServerCog, Cloud, Sparkles][index];
              return (
                <motion.article
                  key={project.title}
                  {...reveal}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="bento-card flex min-h-72 flex-col p-6 sm:p-8"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="project-label">{project.label}</span>
                    <ProjectIcon className="h-5 w-5 text-cyan-200" />
                  </div>
                  <h3 className="mt-9 text-2xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{project.description}</p>
                  <a href={project.href} target="_blank" rel="noopener noreferrer" className="project-link mt-auto pt-7">
                    {project.title}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </motion.article>
              );
            })}
          </div>
          <div className="mx-auto mt-6 flex max-w-7xl justify-end">
            <Link href="/projects" className="button-secondary">
              {text.projects.cta}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <section className="section-shell star-surface accent-writing">
          <motion.div {...reveal} className="copy-surface mx-auto max-w-7xl p-7 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
              <div>
                <Kicker>{text.languages.kicker}</Kicker>
                <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">{text.languages.title}</h2>
                <p className="mt-5 text-base leading-8 text-slate-400">{text.languages.intro}</p>
              </div>
              <div className="grid gap-3">
                {text.languages.items.map((item) => (
                  <div key={item.language} className="flex flex-col justify-between gap-2 rounded-2xl border border-white/8 bg-white/[0.025] p-5 sm:flex-row sm:items-center">
                    <p className="font-semibold text-white">{item.language}</p>
                    <p className="text-sm leading-6 text-slate-400 sm:text-end">{item.level}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        <section className="star-surface">
          <Contact />
        </section>
      </main>
      <Footer />
      <BackToTop />
      <RequestCvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  );
}
