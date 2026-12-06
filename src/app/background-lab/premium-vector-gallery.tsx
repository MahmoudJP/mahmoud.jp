"use client";

import { useState, type ReactNode } from "react";

type PremiumId = "cloud-city" | "control-plane" | "recovery-vault" | "tokyo-grid" | "career-migration" | "automation-engine";

const options: Array<{ id: PremiumId; name: string; note: string }> = [
  { id: "cloud-city", name: "01 — Cloud City", note: "مدينة Infrastructure مصغرة: منصات، racks، compute blocks وطبقات واضحة بدل أيقونة Cloud تقليدية." },
  { id: "control-plane", name: "02 — Control Plane", note: "نواة تشغيل محاطة بطبقات services مستقلة؛ يعبر عن الإدارة والمراقبة والتوسع." },
  { id: "recovery-vault", name: "03 — Recovery Vault", note: "نظام حماية متعدد الطبقات مع نسخ متطابقة ونقطة استعادة؛ مستمد من خبرتك في الـbackup والـrecovery." },
  { id: "tokyo-grid", name: "04 — Tokyo Grid", note: "شبكة حضرية Isometric منظمة وكثيفة، مستوحاة من دقة طوكيو بدون استخدام رموز يابانية مباشرة." },
  { id: "career-migration", name: "05 — Career Migration", note: "الجزء العلوي يبدأ من registration وprecision، والسفلي ينتهي إلى بنية Cloud؛ انتقالك المهني داخل تصميم واحد." },
  { id: "automation-engine", name: "06 — Automation Engine", note: "مدخلات متفرقة تدخل إلى محرك مركزي ثم تخرج كوحدات مرتبة؛ فكرة الـautomation بشكل بصري واضح." },
];

function Frame({ id, children }: { id: PremiumId; children: ReactNode }) {
  return (
    <svg viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid slice" className="background-concept__art" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-warm`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFD166"/><stop offset="0.48" stopColor="#FF8A3D"/><stop offset="1" stopColor="#F4515B"/></linearGradient>
        <linearGradient id={`${id}-cyan`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#47F0E7"/><stop offset="1" stopColor="#0785A4"/></linearGradient>
        <linearGradient id={`${id}-blue`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#83A5FF"/><stop offset="0.5" stopColor="#4E7DE1"/><stop offset="1" stopColor="#193B80"/></linearGradient>
        <linearGradient id={`${id}-dark`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#252D3D"/><stop offset="1" stopColor="#10141D"/></linearGradient>
      </defs>
      {children}
    </svg>
  );
}

function IsoBlock({ x, y, scale = 1, accent = "#20D4D6", levels = 3 }: { x: number; y: number; scale?: number; accent?: string; levels?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 24L42 0L84 24L42 48Z" fill="#2A3448" stroke={accent} strokeWidth="2"/>
      <path d="M0 24L42 48V118L0 94Z" fill="#111722" stroke="#33415A" strokeWidth="2"/>
      <path d="M84 24L42 48V118L84 94Z" fill="#1B2740" stroke={accent} strokeWidth="2"/>
      {Array.from({ length: levels }, (_, i) => <g key={i}><path d={`M49 ${57 + i * 18}L76 ${42 + i * 18}`} stroke="#65708A" strokeWidth="4" strokeLinecap="round"/><circle cx="73" cy={44 + i * 18} r="3" fill={i === 0 ? accent : "#7E8AA4"}/></g>)}
    </g>
  );
}

function CloudCity({ id }: { id: PremiumId }) {
  return (
    <Frame id={id}>
      <g transform="translate(-52 -2)">
        <path d="M0 138L176 38L354 140L178 242Z" fill="#111722" stroke="#34415A" strokeWidth="5"/>
        <path d="M0 138V176L178 278V242Z" fill="#0A0D13"/>
        <path d="M354 140V178L178 278V242Z" fill="#17233A"/>
        <path d="M35 136L177 56L320 138L178 221Z" fill="#19243A" stroke="#20D4D6" strokeOpacity="0.55" strokeWidth="3"/>
        <IsoBlock x={42} y={66} scale={0.72} accent="#FF8A3D" levels={3}/>
        <IsoBlock x={126} y={84} scale={0.92} accent="#20D4D6" levels={4}/>
        <IsoBlock x={222} y={73} scale={0.68} accent="#5B8DEF" levels={3}/>
        <g fill="#111722" strokeWidth="3"><path d="M42 181L61 170L80 181L61 192Z" stroke="#FFD166"/><path d="M245 184L264 173L283 184L264 195Z" stroke="#20D4D6"/><path d="M174 217L193 206L212 217L193 228Z" stroke="#7FA3F0"/></g>
      </g>
      <g transform="translate(1000 560) rotate(180) scale(.82)">
        <g transform="translate(-52 -2)">
          <path d="M0 138L176 38L354 140L178 242Z" fill="#111722" stroke="#34415A" strokeWidth="5"/>
          <path d="M0 138V176L178 278V242Z" fill="#0A0D13"/><path d="M354 140V178L178 278V242Z" fill="#17233A"/>
          <path d="M35 136L177 56L320 138L178 221Z" fill="#19243A" stroke="#FF8A3D" strokeOpacity="0.58" strokeWidth="3"/>
          <IsoBlock x={60} y={82} scale={0.74} accent="#20D4D6" levels={3}/><IsoBlock x={157} y={72} scale={0.86} accent="#FF8A3D" levels={4}/>
        </g>
      </g>
    </Frame>
  );
}

function ControlPlane({ id }: { id: PremiumId }) {
  return (
    <Frame id={id}>
      <g transform="translate(36 34)">
        <circle cx="70" cy="74" r="138" fill="#10141D" stroke="#1F2B41" strokeWidth="34"/>
        <circle cx="70" cy="74" r="112" fill="none" stroke={`url(#${id}-cyan)`} strokeWidth="22" strokeDasharray="132 38 54 26" transform="rotate(-22 70 74)"/>
        <circle cx="70" cy="74" r="78" fill="none" stroke={`url(#${id}-warm)`} strokeWidth="17" strokeDasharray="78 24 120 30" transform="rotate(34 70 74)"/>
        <circle cx="70" cy="74" r="45" fill={`url(#${id}-dark)`} stroke="#F2F4F8" strokeWidth="4"/>
        <path d="M49 64H91M49 77H91M49 90H77" stroke="#7F8BA6" strokeWidth="6" strokeLinecap="round"/>
        {[[-55,-8],[151,-18],[181,91],[-48,155]].map(([x,y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect width="58" height="34" rx="9" fill="#151B27" stroke={["#FF8A3D","#20D4D6","#7FA3F0","#FFD166"][i]} strokeWidth="4"/><rect x="10" y="12" width="25" height="6" rx="3" fill="#65708A"/></g>)}
      </g>
      <g transform="translate(1000 560) rotate(180)"><g transform="translate(36 34) scale(.78)">
        <circle cx="70" cy="74" r="138" fill="#10141D" stroke="#1F2B41" strokeWidth="34"/><circle cx="70" cy="74" r="112" fill="none" stroke={`url(#${id}-blue)`} strokeWidth="22" strokeDasharray="132 38 54 26" transform="rotate(-22 70 74)"/><circle cx="70" cy="74" r="78" fill="none" stroke={`url(#${id}-warm)`} strokeWidth="17" strokeDasharray="78 24 120 30" transform="rotate(34 70 74)"/><circle cx="70" cy="74" r="45" fill="#151B27" stroke="#20D4D6" strokeWidth="4"/>
      </g></g>
    </Frame>
  );
}

function RecoveryVault({ id }: { id: PremiumId }) {
  const bolts = [[94,10],[151,34],[178,90],[151,148],[94,174],[37,148],[10,90],[37,34]];
  return (
    <Frame id={id}>
      <g transform="translate(-22 3)">
        <path d="M94 0L161 27L188 94L161 161L94 188L27 161L0 94L27 27Z" fill="#10141D" stroke="#2C3850" strokeWidth="14"/>
        <path d="M94 25L143 45L163 94L143 143L94 163L45 143L25 94L45 45Z" fill="#182235" stroke={`url(#${id}-warm)`} strokeWidth="9"/>
        <path d="M94 52L124 64L136 94L124 124L94 136L64 124L52 94L64 64Z" fill="#0D0E12" stroke="#20D4D6" strokeWidth="7"/>
        <path d="M72 96L88 111L119 72" fill="none" stroke="#F2F4F8" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
        {bolts.map(([cx,cy]) => <rect key={`${cx}-${cy}`} x={cx-5} y={cy-5} width="10" height="10" rx="2" fill="#7E8AA4"/>)}
        <path d="M145 15L124 57L142 76L119 109L132 128L109 175" fill="none" stroke="#FFD166" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
        <g transform="translate(145 132)"><ellipse cx="42" cy="15" rx="42" ry="15" fill="#27344B" stroke="#7FA3F0" strokeWidth="4"/><path d="M0 15V63C0 72 19 79 42 79S84 72 84 63V15" fill="#151B27" stroke="#7FA3F0" strokeWidth="4"/><ellipse cx="42" cy="63" rx="42" ry="15" fill="#1B2639" stroke="#20D4D6" strokeWidth="4"/></g>
      </g>
      <g transform="translate(1000 560) rotate(180) scale(.82)"><g transform="translate(-22 3)"><path d="M94 0L161 27L188 94L161 161L94 188L27 161L0 94L27 27Z" fill="#10141D" stroke="#2C3850" strokeWidth="14"/><path d="M94 25L143 45L163 94L143 143L94 163L45 143L25 94L45 45Z" fill="#182235" stroke={`url(#${id}-cyan)`} strokeWidth="9"/><path d="M94 52L124 64L136 94L124 124L94 136L64 124L52 94L64 64Z" fill="#0D0E12" stroke="#FF8A3D" strokeWidth="7"/><path d="M72 96L88 111L119 72" fill="none" stroke="#F2F4F8" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/></g></g>
    </Frame>
  );
}

function TokyoGrid({ id }: { id: PremiumId }) {
  const cells = Array.from({ length: 21 }, (_, i) => ({ x: (i % 5) * 55, y: Math.floor(i / 5) * 33 + (i % 5) * 27, h: 18 + ((i * 13) % 48) }));
  return (
    <Frame id={id}>
      <g transform="translate(-48 5)">
        <path d="M0 125L168 28L364 141L196 239Z" fill="#111722" stroke="#33415A" strokeWidth="5"/>
        {cells.map(({x,y,h}, i) => <g key={i} transform={`translate(${x} ${y})`}><path d={`M0 ${h}L23 ${h-13}L46 ${h}L23 ${h+13}Z`} fill={["#1A2944","#174E63","#244A96","#6B3B33"][i%4]}/><path d={`M0 ${h}L23 ${h+13}V${h+28}L0 ${h+15}Z`} fill="#0C111A"/><path d={`M46 ${h}L23 ${h+13}V${h+28}L46 ${h+15}Z`} fill={i%3===0?"#20D4D6":"#27344E"}/></g>)}
        <path d="M79 106L166 56L253 106L166 157Z" fill="none" stroke="#FF8A3D" strokeWidth="7"/>
        <path d="M118 105L166 78L214 105L166 133Z" fill="#0D0E12" stroke="#F2F4F8" strokeWidth="4"/>
      </g>
      <g transform="translate(1000 560) rotate(180) scale(.78)"><g transform="translate(-48 5)"><path d="M0 125L168 28L364 141L196 239Z" fill="#111722" stroke="#33415A" strokeWidth="5"/>{cells.slice(0,16).map(({x,y,h}, i) => <g key={i} transform={`translate(${x} ${y})`}><path d={`M0 ${h}L23 ${h-13}L46 ${h}L23 ${h+13}Z`} fill={["#174E63","#244A96","#6B3B33","#1A2944"][i%4]}/><path d={`M0 ${h}L23 ${h+13}V${h+28}L0 ${h+15}Z`} fill="#0C111A"/><path d={`M46 ${h}L23 ${h+13}V${h+28}L46 ${h+15}Z`} fill={i%3===0?"#FF8A3D":"#27344E"}/></g>)}</g></g>
    </Frame>
  );
}

function CareerMigration({ id }: { id: PremiumId }) {
  return (
    <Frame id={id}>
      <g transform="translate(-25 15)">
        <path d="M0 18H180M18 0V180M0 148H32M148 0V32" stroke="#F2F4F8" strokeWidth="5"/>
        <circle cx="82" cy="78" r="59" fill="#111722" stroke="#F4515B" strokeWidth="9"/><circle cx="82" cy="78" r="40" fill="none" stroke="#20D4D6" strokeWidth="8"/><circle cx="82" cy="78" r="18" fill="#FFD166"/><circle cx="82" cy="78" r="7" fill="#111722"/>
        <g transform="translate(116 106)"><path d="M0 20L35 0L70 20L35 40Z" fill="#7FA3F0"/><path d="M0 20L35 40V86L0 66Z" fill="#10141D"/><path d="M70 20L35 40V86L70 66Z" fill="#244A96"/><path d="M43 49L62 38M43 61L62 50M43 73L62 62" stroke="#20D4D6" strokeWidth="4"/></g>
        <path d="M162 126L218 93L268 122L320 91" fill="none" stroke={`url(#${id}-warm)`} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/><path d="M309 75L334 83L327 108" fill="none" stroke="#FFD166" strokeWidth="7" strokeLinecap="round"/>
      </g>
      <g transform="translate(1000 560) rotate(180)"><g transform="translate(-8 18)"><path d="M0 116L118 48L237 116L118 184Z" fill="#111722" stroke="#33415A" strokeWidth="5"/><IsoBlock x={26} y={60} scale={0.72} accent="#20D4D6" levels={3}/><IsoBlock x={119} y={62} scale={0.78} accent="#FF8A3D" levels={3}/><path d="M214 92L267 62L318 91" fill="none" stroke="#7FA3F0" strokeWidth="8" strokeLinecap="round"/></g></g>
    </Frame>
  );
}

function AutomationEngine({ id }: { id: PremiumId }) {
  const teeth = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <Frame id={id}>
      <g transform="translate(-28 8)">
        {([[0,26,"#F4515B"],[8,92,"#FFD166"],[-4,158,"#20D4D6"]] as const).map(([x,y,color], i) => <g key={i} transform={`translate(${x} ${y})`}><rect width="112" height="45" rx="12" fill="#151B27" stroke={color} strokeWidth="5"/><rect x="15" y="15" width="42" height="7" rx="3" fill="#65708A"/><rect x="79" y="12" width="18" height="18" rx="5" fill={color}/></g>)}
        <g transform="translate(145 118)">{teeth.map((angle) => <rect key={angle} x="-9" y="-78" width="18" height="32" rx="5" fill="#34415A" transform={`rotate(${angle})`}/>)}<circle r="62" fill={`url(#${id}-blue)`} stroke="#111722" strokeWidth="10"/><circle r="31" fill="#111722" stroke="#F2F4F8" strokeWidth="7"/><path d="M-13 1L-2 13L18 -13" fill="none" stroke="#20D4D6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/></g>
        <g transform="translate(221 55)"><rect width="112" height="42" rx="11" fill="#151B27" stroke="#20D4D6" strokeWidth="5"/><rect y="55" width="112" height="42" rx="11" fill="#151B27" stroke="#7FA3F0" strokeWidth="5"/><rect y="110" width="112" height="42" rx="11" fill="#151B27" stroke="#FF8A3D" strokeWidth="5"/>{[0,55,110].map((y,i)=><g key={y}><rect x="15" y={y+15} width="50" height="7" rx="3" fill="#65708A"/><rect x="84" y={y+13} width="14" height="14" rx="4" fill={["#20D4D6","#7FA3F0","#FF8A3D"][i]}/></g>)}</g>
      </g>
      <g transform="translate(1000 560) rotate(180) scale(.78)"><g transform="translate(-28 8)"><g transform="translate(145 118)">{teeth.map((angle) => <rect key={angle} x="-9" y="-78" width="18" height="32" rx="5" fill="#34415A" transform={`rotate(${angle})`}/>)}<circle r="62" fill={`url(#${id}-cyan)`} stroke="#111722" strokeWidth="10"/><circle r="31" fill="#111722" stroke="#FF8A3D" strokeWidth="7"/></g></g></g>
    </Frame>
  );
}

function PremiumArt({ id }: { id: PremiumId }) {
  if (id === "cloud-city") return <CloudCity id={id}/>;
  if (id === "control-plane") return <ControlPlane id={id}/>;
  if (id === "recovery-vault") return <RecoveryVault id={id}/>;
  if (id === "tokyo-grid") return <TokyoGrid id={id}/>;
  if (id === "career-migration") return <CareerMigration id={id}/>;
  return <AutomationEngine id={id}/>;
}

function MiniSite() {
  return (
    <div className="background-concept__site">
      <div className="background-concept__header"><span className="background-concept__dots"><i/><i/><i/></span><span>mahmoud.jp</span></div>
      <div className="background-concept__layout">
        <aside><div className="background-concept__badge">AWS<br/><strong>CLOUD</strong></div><span className="is-active">ABOUT <i/></span><span>WORK <i/></span><span>RESUME <i/></span><span>CLOUD LAB <i/></span></aside>
        <section><small>SYSTEMS · CLOUD · AUTOMATION</small><h2>About Me<span>.</span></h2><div className="background-concept__rule"/><p>Cloud infrastructure, automation, and reliable systems.</p><div className="background-concept__lines"><i/><i/><i/></div></section>
      </div>
    </div>
  );
}

function AppliedPreview({ id }: { id: PremiumId }) {
  return <div className="background-concept-preview"><PremiumArt id={id}/><MiniSite/></div>;
}

export function PremiumVectorGallery() {
  const [selected, setSelected] = useState<PremiumId>(options[0].id);
  const current = options.find((option) => option.id === selected) ?? options[0];
  const selectOption = (id: PremiumId) => {
    setSelected(id);
    requestAnimationFrame(() => document.getElementById("premium-vector-stage")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <>
      <section id="premium-vector-stage" className="vector-gallery__stage premium-vector-stage" aria-live="polite">
        <div className="premium-vector-stage__compare">
          <div className="premium-vector-stage__panel"><span>VECTOR ARTWORK</span><div className="premium-vector-stage__art"><PremiumArt id={current.id}/></div></div>
          <div className="premium-vector-stage__panel"><span>APPLIED TO SITE</span><AppliedPreview id={current.id}/></div>
        </div>
        <div className="vector-gallery__stage-copy"><span>الاختيار الحالي</span><h2>{current.name}</h2><p>{current.note}</p></div>
      </section>

      <div className="background-concepts-grid background-concepts-grid--selector premium-vector-options">
        {options.map((option) => (
          <button key={option.id} type="button" className={`background-concept-card vector-option${selected === option.id ? " is-selected" : ""}`} onClick={() => selectOption(option.id)} aria-pressed={selected === option.id}>
            <AppliedPreview id={option.id}/>
            <span className="background-concept-card__copy"><strong>{option.name}</strong><small>{option.note}</small></span>
          </button>
        ))}
      </div>
    </>
  );
}
