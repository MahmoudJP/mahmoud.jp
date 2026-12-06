"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  Cloud,
  Command,
  DatabaseBackup,
  FileText,
  Globe2,
  HardDrive,
  Home,
  Layers3,
  Mail,
  Moon,
  Network,
  PanelsTopLeft,
  Search,
  Send,
  ServerCog,
  Sun,
  Sparkles,
  Wrench,
} from "lucide-react";
import { LocaleToggle } from "@/components/LocaleToggle";
import { RequestCvModal } from "@/components/RequestCvModal";
import { careerCopy } from "@/components/HomeCareer";
import { type Locale, useLocale, useT } from "@/lib/i18n";

const strengthIcons = [Wrench, DatabaseBackup, Network, Sparkles];
const evidenceIcons = [ServerCog, HardDrive, Wrench, Sparkles];
type ViewId = "about" | "portfolio" | "resume" | "cloud" | "writing" | "contact";
type ResumeTab = "experience" | "certifications" | "core" | "tools";

function SocialIcon({ type }: { type: "linkedin" | "github" }) {
  return type === "linkedin" ? (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58v-2.23c-3.34.72-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23A11.5 11.5 0 0 1 12 5.8c1.02 0 2.05.14 3.01.4 2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.3c0 .32.19.69.8.57A12 12 0 0 0 12 0Z" />
    </svg>
  );
}

const ui: Record<Locale, {
  console: string;
  operator: string;
  system: string;
  availability: string;
  available: string;
  timezone: string;
  response: string;
  about: string;
  portfolio: string;
  resume: string;
  cloud: string;
  writing: string;
  contact: string;
  stats: string;
  scope: string;
  doing: string;
  outcomes: string;
  journey: string;
  languages: string;
  connect: string;
  cv: string;
  footer: string;
}> = {
  en: {
    console: "operator console",
    operator: "operator/01",
    system: "system status",
    availability: "status",
    available: "available",
    timezone: "timezone",
    response: "response",
    about: "About",
    portfolio: "Portfolio",
    resume: "Resume",
    cloud: "Cloud Path",
    writing: "Writing",
    contact: "Contact",
    stats: "STATS",
    scope: "SCOPE",
    doing: "What I'm Doing",
    outcomes: "Operational Evidence",
    journey: "Career Journey",
    languages: "Working Languages",
    connect: "Let’s connect",
    cv: "Request CV",
    footer: "Built in Tokyo · Arabic / 日本語 / English",
  },
  ja: {
    console: "オペレーターコンソール",
    operator: "operator/01",
    system: "システムステータス",
    availability: "状態",
    available: "転職活動中",
    timezone: "タイムゾーン",
    response: "返信目安",
    about: "概要",
    portfolio: "ポートフォリオ",
    resume: "経歴",
    cloud: "クラウド志向",
    writing: "記事",
    contact: "連絡先",
    stats: "実績",
    scope: "対応領域",
    doing: "現在取り組んでいること",
    outcomes: "業務上の成果",
    journey: "キャリア",
    languages: "使用言語",
    connect: "お問い合わせ",
    cv: "CVをリクエスト",
    footer: "東京で制作 · Arabic / 日本語 / English",
  },
  ar: {
    console: "لوحة المشغّل",
    operator: "operator/01",
    system: "حالة النظام",
    availability: "الحالة",
    available: "متاح للفرص",
    timezone: "التوقيت",
    response: "الرد",
    about: "عني",
    portfolio: "المشاريع",
    resume: "الخبرة",
    cloud: "مسار الكلاود",
    writing: "الكتابة",
    contact: "تواصل",
    stats: "أرقام",
    scope: "النطاق",
    doing: "ما أعمل عليه",
    outcomes: "أدلة من العمل",
    journey: "المسار المهني",
    languages: "لغات العمل",
    connect: "خلّينا نتواصل",
    cv: "اطلب السيرة الذاتية",
    footer: "صُنع في طوكيو · العربية / 日本語 / English",
  },
};

function SectionTitle({ eyebrow, children }: { eyebrow?: string; children: React.ReactNode }) {
  return (
    <div className="operator-section-title">
      {eyebrow ? <p>{eyebrow}</p> : null}
      <h2>{children}</h2>
      <span aria-hidden />
    </div>
  );
}

export function OperatorHome() {
  const text = useT(careerCopy);
  const { locale } = useLocale();
  const labels = ui[locale];
  const [cvOpen, setCvOpen] = React.useState(false);
  const [activeView, setActiveView] = React.useState<ViewId>("about");
  const [resumeTab, setResumeTab] = React.useState<ResumeTab>("experience");
  const [commandOpen, setCommandOpen] = React.useState(false);
  const [lightMode, setLightMode] = React.useState(false);
  const [form, setForm] = React.useState({ name: "", email: "", message: "", website: "" });
  const [formStatus, setFormStatus] = React.useState<"idle" | "sending" | "sent" | "error">("idle");

  const nav = [
    { id: "about" as const, label: labels.about, icon: Home },
    { id: "portfolio" as const, label: labels.portfolio, icon: PanelsTopLeft },
    { id: "resume" as const, label: labels.resume, icon: FileText },
    { id: "writing" as const, label: labels.writing, icon: BookOpen },
    { id: "contact" as const, label: labels.contact, icon: Mail },
    { id: "cloud" as const, label: labels.cloud, icon: Cloud },
  ];

  const contactText = locale === "ar"
    ? { title: "تواصل.", intro: "لو عندك فرصة مناسبة أو حابب نتكلم، ابعت لي رسالة.", collaborate: "خلّينا نتعاون", name: "الاسم بالكامل", email: "البريد الإلكتروني", message: "رسالتك", send: "إرسال الرسالة", sending: "جاري الإرسال...", sent: "تم الإرسال بنجاح", error: "حصل خطأ — ابعت لي على الإيميل مباشرة" }
    : locale === "ja"
      ? { title: "お問い合わせ。", intro: "ポジションのご相談やご質問がありましたら、お気軽にご連絡ください。", collaborate: "一緒に働きましょう", name: "お名前", email: "メールアドレス", message: "メッセージ", send: "送信する", sending: "送信中...", sent: "送信しました", error: "送信できませんでした。メールでご連絡ください。" }
      : { title: "Contact.", intro: "Have an opportunity in mind or just want to connect? Send me a message.", collaborate: "Let’s collaborate", name: "Full Name", email: "Email Address", message: "Your Message", send: "Send Message", sending: "Sending...", sent: "Message sent", error: "Couldn’t send — email me directly" };

  const writingArticles = locale === "ar" ? [
    ["العربية في InDesign: ٥ أخطاء أشوفها كل أسبوع", "arabic-indesign-mistakes"],
    ["كيف أبني DTP Master", "building-dtp-master"],
    ["ياباني ⇔ عربي: المطبّات اللي محدش بيتكلم فيها", "japanese-arabic-translation-pitfalls"],
  ] : locale === "ja" ? [
    ["InDesignでのアラビア語：毎週目にする5つのミス", "arabic-indesign-mistakes"],
    ["DTP Masterの作り方", "building-dtp-master"],
    ["日本語 ⇔ アラビア語：翻訳の落とし穴", "japanese-arabic-translation-pitfalls"],
  ] : [
    ["Arabic in InDesign: the 5 mistakes I see every week", "arabic-indesign-mistakes"],
    ["How I’m building DTP Master", "building-dtp-master"],
    ["Japanese ↔ Arabic: the translation pitfalls nobody talks about", "japanese-arabic-translation-pitfalls"],
  ];

  const selectView = (id: ViewId) => {
    setActiveView(id);
    setCommandOpen(false);
    window.scrollTo(0, 0);
  };

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }
      if (event.key === "Escape") setCommandOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const submitContact = async (event: React.FormEvent) => {
    event.preventDefault();
    if (formStatus === "sending") return;
    setFormStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("send failed");
      setFormStatus("sent");
      setForm({ name: "", email: "", message: "", website: "" });
    } catch {
      setFormStatus("error");
    }
  };

  return (
    <main className={`operator-page${lightMode ? " is-light" : ""}`} dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className="operator-shape operator-shape--one" aria-hidden />
      <div className="operator-shape operator-shape--two" aria-hidden />
      <div className="operator-shape operator-shape--three" aria-hidden />

      <div className="operator-shell">
        <motion.header
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="operator-console"
        >
          <div className="operator-windowbar">
            <div className="operator-dots" aria-hidden>
              <i /><i /><i />
            </div>
            <span>{labels.console}</span>
          </div>

          <div className="operator-console__body">
            <div className="operator-identity">
              <div className="operator-avatar" aria-label="Mahmoud Adel initials">
                <span>MA</span>
              </div>
              <div>
                <h1>Mahmoud Adel</h1>
                <p>{text.profile.subtitle}</p>
                <small>{labels.operator}</small>
              </div>
            </div>

            <div className="operator-status">
              <p className="operator-label">{labels.system}</p>
              <dl>
                <div><dt>{labels.availability}</dt><dd><i />{labels.available}</dd></div>
                <div><dt>{labels.timezone}</dt><dd>JST · GMT+9</dd></div>
                <div><dt>{labels.response}</dt><dd>&lt; 24h</dd></div>
              </dl>
            </div>

            <div className="operator-actions">
              <button type="button" onClick={() => setCvOpen(true)}>
                <FileText /> {labels.cv}
              </button>
              <a href="mailto:m@mahmoud.jp"><Mail /> m@mahmoud.jp</a>
              <div>
                <a href="https://www.linkedin.com/in/mahmoud-adel-jp" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><SocialIcon type="linkedin" /></a>
                <a href="https://github.com/MahmoudJP" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><SocialIcon type="github" /></a>
              </div>
            </div>
          </div>
        </motion.header>

        <div className="operator-layout">
          <aside className="operator-sidebar">
            <div className="operator-palette" aria-hidden><i /><i /><i /><i /></div>
            <nav aria-label="Main navigation">
              {nav.map((item) => (
                <button key={item.id} type="button" onClick={() => selectView(item.id)} className={activeView === item.id ? "is-active" : ""}>
                  <item.icon />
                  <span>{item.label}</span>
                  <i />
                </button>
              ))}
            </nav>
            <div className="operator-rack-dots" aria-hidden>••••••••</div>
            <div className="operator-sidebar__meta">
              <button className="operator-search" type="button" onClick={() => setCommandOpen(true)}><Search />Search <kbd><Command />K</kbd></button>
              <LocaleToggle />
              <button className="operator-theme" type="button" onClick={() => setLightMode((value) => !value)}>{lightMode ? <Sun /> : <Moon />}{lightMode ? "Light" : "Dark"}</button>
              <span><Globe2 /> Tokyo, JP</span>
            </div>
          </aside>

          <motion.article key={`${activeView}-${locale}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }} className="operator-content operator-content--panel">
            {activeView === "about" && <>
              <section className="operator-intro">
                <SectionTitle eyebrow={text.overview.kicker}>{locale === "en" ? "About Me." : labels.about}</SectionTitle>
                <p className="operator-signal">◆ {text.eyebrow} · AWS Certified</p>
                <div className="operator-copy"><p>{text.intro}</p><p>{text.overview.intro}</p></div>
              </section>
              <section className="operator-block">
                <div className="operator-tabs"><span className="is-active">{labels.stats}</span><span>{labels.scope}</span></div>
                <div className="operator-stats">{text.overview.stats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span><small>{stat.detail}</small></div>)}</div>
              </section>
              <section className="operator-block">
                <SectionTitle eyebrow={text.strengths.kicker}>{labels.doing}</SectionTitle>
                <p className="operator-section-lede">{text.strengths.intro}</p>
                <div className="operator-capabilities">{text.strengths.items.map((item, index) => { const Icon = strengthIcons[index]; return <div key={item.title} className={`operator-capability tone-${index}`}><span className="operator-icon"><Icon /></span><div><h3>{item.title}</h3><p>{item.description}</p><div>{item.tags.map((tag) => <small key={tag}>{tag}</small>)}</div></div></div>; })}</div>
              </section>
              <section className="operator-block operator-languages">
                <SectionTitle eyebrow={text.languages.kicker}>{labels.languages}</SectionTitle><p>{text.languages.intro}</p>
                <div>{text.languages.items.map((item) => <span key={item.language}><strong>{item.language}</strong><small>{item.level}</small></span>)}</div>
              </section>
            </>}

            {activeView === "portfolio" && <>
              <section className="operator-intro">
                <SectionTitle eyebrow={text.projects.kicker}>{locale === "en" ? "Cloud & Product Portfolio." : text.projects.title}</SectionTitle>
                <div className="operator-copy"><p>{text.projects.intro}</p></div>
                <div className="operator-filter-row"><span className="is-active">All <b>3</b></span><span>🚀 Projects <b>3</b></span><span>🏆 Certifications <b>2</b></span></div>
              </section>
              <section className="operator-project-gallery">
                {text.projects.items.map((project, index) => <a key={project.title} href={project.href} target="_blank" rel="noopener noreferrer" className={`operator-gallery-card card-${index}`}><div className="operator-project-visual"><span>{index === 0 ? "DTP" : index === 1 ? "AWS" : "KORYUU"}</span><i /><i /><i /></div><div><small>🚀 {project.label}</small><h3>{project.title}</h3><p>{project.description}</p><strong>{text.projects.cta}<ArrowUpRight /></strong></div></a>)}
              </section>
              <section className="operator-block"><SectionTitle eyebrow={text.evidence.kicker}>{labels.outcomes}</SectionTitle><div className="operator-evidence">{text.evidence.items.map((item, index) => { const Icon = evidenceIcons[index]; return <div key={item.title}><Icon /><p>{item.metric}</p><h3>{item.title}</h3><span>{item.description}</span></div>; })}</div></section>
            </>}

            {activeView === "resume" && <>
              <section className="operator-intro"><SectionTitle>{locale === "ar" ? "السيرة المهنية." : locale === "ja" ? "職務経歴。" : "Resume."}</SectionTitle></section>
              <section className="operator-resume-area">
                <div className="operator-resume-tabs">{(["experience", "certifications", "core", "tools"] as ResumeTab[]).map((tab, index) => <button key={tab} type="button" className={resumeTab === tab ? "is-active" : ""} onClick={() => setResumeTab(tab)}>{["EXP.", "CERT.", "CORE.", "TOOL."][index]}</button>)}</div>
                {resumeTab === "experience" && <div className="operator-resume-panel"><h3>◆ {labels.journey}</h3><div className="operator-timeline">{text.journey.items.map((item) => <div key={`${item.period}-${item.title}`}><time>{item.period}</time><section><h3>{item.title}</h3><strong>{item.meta}</strong><p>{item.description}</p></section></div>)}</div></div>}
                {resumeTab === "certifications" && <div className="operator-cert-grid">{text.profile.items.slice(0, 2).map((item, index) => <div key={item.label}><span>{index === 0 ? <Award /> : <Layers3 />}</span><small>{item.label}</small><h3>{item.value}</h3><p>{index === 0 ? text.cloud.foundation[0] : text.cloud.foundation[1]}</p></div>)}</div>}
                {resumeTab === "core" && <div className="operator-capabilities">{text.strengths.items.map((item, index) => { const Icon = strengthIcons[index]; return <div key={item.title} className={`operator-capability tone-${index}`}><span className="operator-icon"><Icon /></span><div><h3>{item.title}</h3><p>{item.description}</p></div></div>; })}</div>}
                {resumeTab === "tools" && <div className="operator-tool-rack">{[...text.strengths.items.flatMap((item) => item.tags), ...text.cloud.foundation].map((tool) => <span key={tool}>{tool}</span>)}</div>}
              </section>
            </>}

            {activeView === "cloud" && <>
              <section className="operator-intro"><SectionTitle eyebrow={text.cloud.kicker}>{text.cloud.title}</SectionTitle><div className="operator-copy"><p>{text.cloud.body}</p></div><p className="operator-callout">{text.cloud.honesty}</p></section>
              <section className="operator-block"><div className="operator-cloud__grid">{[{ title: text.cloud.foundationTitle, items: text.cloud.foundation, icon: Award }, { title: text.cloud.directionTitle, items: text.cloud.direction, icon: Cloud }].map((group) => <div key={group.title}><h3><group.icon />{group.title}</h3><ul>{group.items.map((item) => <li key={item}><Check />{item}</li>)}</ul></div>)}</div></section>
              <section className="operator-block"><SectionTitle eyebrow={text.evidence.kicker}>{labels.outcomes}</SectionTitle><div className="operator-evidence">{text.evidence.items.map((item, index) => { const Icon = evidenceIcons[index]; return <div key={item.title}><Icon /><p>{item.metric}</p><h3>{item.title}</h3><span>{item.description}</span></div>; })}</div></section>
            </>}

            {activeView === "writing" && <>
              <section className="operator-intro"><SectionTitle>{locale === "ar" ? "الكتابة." : locale === "ja" ? "記事。" : "Writing."}</SectionTitle><div className="operator-copy"><p>{locale === "ar" ? "ملاحظات عملية عن اللغات، الإنتاج متعدد اللغات، وبناء الأدوات من مشاكل حقيقية." : locale === "ja" ? "言語、多言語制作、実務課題からのプロダクト開発について。" : "Practical notes on language, multilingual production, and building useful tools from real problems."}</p></div></section>
              <section className="operator-writing-grid">{writingArticles.map(([title, slug], index) => <a key={slug} href={`/writing/${slug}`}><span>0{index + 1}</span><small>{index === 1 ? "BUILD LOG" : "FIELD NOTES"}</small><h3>{title}</h3><p>{index === 1 ? "Product decisions, workflow design, and lessons from building a focused tool." : "Clear, practical lessons drawn from real multilingual production work."}</p><strong>Read article<ArrowUpRight /></strong></a>)}</section>
            </>}

            {activeView === "contact" && <>
              <section className="operator-intro"><SectionTitle>{contactText.title}</SectionTitle><div className="operator-copy"><p>{contactText.intro}</p></div><span className="operator-available">● {labels.available}</span></section>
              <section className="operator-contact-page">
                <div className="operator-contact-card"><h3>{contactText.collaborate}</h3><a href="mailto:m@mahmoud.jp"><Mail />m@mahmoud.jp</a><p><Globe2 />Tokyo, Japan</p><small>FIND ME ON</small><div><a href="https://www.linkedin.com/in/mahmoud-adel-jp" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><SocialIcon type="linkedin" /></a><a href="https://github.com/MahmoudJP" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><SocialIcon type="github" /></a></div><span>▢ Usually responds within 24 hours</span></div>
                <form onSubmit={submitContact}><input className="operator-honeypot" tabIndex={-1} autoComplete="off" value={form.website} onChange={(event) => setForm({ ...form, website: event.target.value })} aria-hidden /><div><label>{contactText.name}<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder={contactText.name} /></label><label>{contactText.email}<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder={contactText.email} /></label></div><label>{contactText.message}<textarea required maxLength={500} value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder={contactText.message} /><small>{form.message.length}/500</small></label><button type="submit" disabled={formStatus === "sending"}><Send />{formStatus === "sending" ? contactText.sending : contactText.send}</button>{formStatus === "sent" && <p className="is-success">{contactText.sent}</p>}{formStatus === "error" && <p className="is-error">{contactText.error}</p>}</form>
              </section>
            </>}

            <footer className="operator-footer">
              <span>{labels.footer}</span>
              <span>© {new Date().getFullYear()} Mahmoud Adel</span>
            </footer>
          </motion.article>
        </div>
      </div>

      <nav className="operator-mobile-nav" aria-label="Mobile navigation">
        {nav.slice(0, 5).map((item) => (
          <button key={item.id} type="button" onClick={() => selectView(item.id)} className={activeView === item.id ? "is-active" : ""}><item.icon /><span>{item.label}</span></button>
        ))}
      </nav>

      {commandOpen && <div className="operator-command" role="dialog" aria-modal="true" aria-label="Quick navigation" onClick={() => setCommandOpen(false)}><div onClick={(event) => event.stopPropagation()}><header><Search /><span>Quick navigation</span><kbd>ESC</kbd></header>{nav.map((item) => <button key={item.id} type="button" onClick={() => selectView(item.id)}><item.icon /><span>{item.label}</span><small>↵</small></button>)}</div></div>}

      <RequestCvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </main>
  );
}
