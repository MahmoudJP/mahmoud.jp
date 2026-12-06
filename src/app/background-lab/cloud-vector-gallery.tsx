"use client";

import { useState, type ReactNode } from "react";

type VectorOptionId =
  | "cubes"
  | "pixels"
  | "frames"
  | "capsules"
  | "hex"
  | "crystal"
  | "terraces"
  | "folds";

const options: Array<{ id: VectorOptionId; name: string; note: string }> = [
  { id: "cubes", name: "01 — Modular Cubes", note: "وحدات Isometric متماسكة تعبر عن بناء البنية التحتية طبقة فوق طبقة." },
  { id: "pixels", name: "02 — Pixel Cascade", note: "كتل رقمية صغيرة تتحرك من الزحام إلى التنظيم؛ خفيفة وواضحة." },
  { id: "frames", name: "03 — Layered Frames", note: "إطارات متداخلة بعمق هادئ تشبه بيئات وأنظمة داخل بعضها." },
  { id: "capsules", name: "04 — Floating Capsules", note: "وحدات ناعمة منفصلة توحي بالخدمات والـcontainers بدون أيقونات مباشرة." },
  { id: "hex", name: "05 — Hex Fabric", note: "نسيج سداسي مترابط بصريًا، تقني لكن بعيد عن رسومات الشبكات المعتادة." },
  { id: "crystal", name: "06 — Faceted Crystal", note: "أسطح حادة متعددة الأوجه تعطي حضورًا قويًا وفخمًا حول الكروت." },
  { id: "terraces", name: "07 — Cloud Terraces", note: "طبقات عريضة صاعدة تمثل التوسع والاستقرار بدون رسم Cloud حرفية." },
  { id: "folds", name: "08 — Folded Planes", note: "شرائح ورقية هندسية مطوية تربط دقة شغلك السابقة بمسارك التقني الجديد." },
];

function ArtFrame({ id, children }: { id: VectorOptionId; children: ReactNode }) {
  return (
    <svg viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid slice" className="background-concept__art" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-blue`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#7098F1"/><stop offset="1" stopColor="#234DA8"/></linearGradient>
        <linearGradient id={`${id}-cyan`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#20D4D6"/><stop offset="1" stopColor="#087E9D"/></linearGradient>
        <linearGradient id={`${id}-warm`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFC14E"/><stop offset="0.48" stopColor="#FF8A3D"/><stop offset="1" stopColor="#F45B57"/></linearGradient>
      </defs>
      {children}
    </svg>
  );
}

function CubeCluster({ id, flip = false }: { id: VectorOptionId; flip?: boolean }) {
  return (
    <g transform={flip ? "translate(1000 560) rotate(180)" : undefined}>
      <g transform="translate(-18 18)">
        {[[0,0],[74,42],[0,84],[74,126]].map(([x,y], index) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <path d="M48 0L96 27L48 54L0 27Z" fill={index % 2 ? `url(#${id}-warm)` : `url(#${id}-cyan)`}/>
            <path d="M0 27L48 54V108L0 81Z" fill={index % 2 ? "#A63D42" : "#0A4964"}/>
            <path d="M96 27L48 54V108L96 81Z" fill={index % 2 ? "#E46B3C" : `url(#${id}-blue)`}/>
          </g>
        ))}
      </g>
    </g>
  );
}

function VectorArt({ id }: { id: VectorOptionId }) {
  if (id === "cubes") return <ArtFrame id={id}><CubeCluster id={id}/><CubeCluster id={id} flip/></ArtFrame>;

  if (id === "pixels") return (
    <ArtFrame id={id}>
      <g transform="translate(-14 12)">
        {Array.from({ length: 22 }, (_, i) => {
          const row = Math.floor(i / 5); const col = i % 5; const size = 24 + ((i * 7) % 17);
          const colors = ["#FF704F", "#FFB648", "#18C9CC", "#315DB7", "#17284B"];
          return <rect key={i} x={col * 39 + row * 10} y={row * 44} width={size} height={size} rx="7" fill={colors[(i + row) % colors.length]} opacity={0.95 - row * 0.08}/>;
        })}
      </g>
      <g transform="translate(1000 560) rotate(180)">
        {Array.from({ length: 18 }, (_, i) => {
          const row = Math.floor(i / 5); const col = i % 5; const size = 22 + ((i * 5) % 15);
          const colors = ["#20D4D6", "#315DB7", "#FFB648", "#F45B57", "#17284B"];
          return <rect key={i} x={col * 39 + row * 10 - 14} y={row * 44 + 12} width={size} height={size} rx="7" fill={colors[(i + 2) % colors.length]} opacity={0.94 - row * 0.08}/>;
        })}
      </g>
    </ArtFrame>
  );

  if (id === "frames") return (
    <ArtFrame id={id}>
      <g transform="translate(-42 -38) rotate(-7 120 120)">
        <rect x="0" y="0" width="258" height="214" rx="42" fill="#121722" stroke="#F45B57" strokeWidth="26"/>
        <rect x="34" y="34" width="190" height="146" rx="31" fill="#0D0E12" stroke="#FFB648" strokeWidth="22"/>
        <rect x="66" y="64" width="126" height="88" rx="23" fill="#121722" stroke="#20D4D6" strokeWidth="18"/>
        <rect x="96" y="90" width="68" height="40" rx="13" fill={`url(#${id}-blue)`}/>
      </g>
      <g transform="translate(1000 560) rotate(180)"><g transform="translate(-42 -38) rotate(-7 120 120)">
        <rect x="0" y="0" width="258" height="214" rx="42" fill="#121722" stroke="#20D4D6" strokeWidth="26"/>
        <rect x="34" y="34" width="190" height="146" rx="31" fill="#0D0E12" stroke="#315DB7" strokeWidth="22"/>
        <rect x="66" y="64" width="126" height="88" rx="23" fill="#121722" stroke="#FFB648" strokeWidth="18"/>
        <rect x="96" y="90" width="68" height="40" rx="13" fill="#F45B57"/>
      </g></g>
    </ArtFrame>
  );

  if (id === "capsules") return (
    <ArtFrame id={id}>
      <g transform="translate(-54 14) rotate(-16 130 130)">
        <rect x="0" y="0" width="238" height="58" rx="29" fill={`url(#${id}-warm)`}/>
        <rect x="34" y="72" width="250" height="58" rx="29" fill="#111722" stroke="#20D4D6" strokeWidth="8"/>
        <rect x="-18" y="144" width="220" height="58" rx="29" fill={`url(#${id}-blue)`}/>
        <rect x="56" y="216" width="180" height="28" rx="14" fill="#20D4D6"/>
      </g>
      <g transform="translate(1000 560) rotate(180)"><g transform="translate(-54 14) rotate(-16 130 130)">
        <rect x="0" y="0" width="238" height="58" rx="29" fill={`url(#${id}-cyan)`}/>
        <rect x="34" y="72" width="250" height="58" rx="29" fill="#111722" stroke="#FF8A3D" strokeWidth="8"/>
        <rect x="-18" y="144" width="220" height="58" rx="29" fill={`url(#${id}-blue)`}/>
      </g></g>
    </ArtFrame>
  );

  if (id === "hex") return (
    <ArtFrame id={id}>
      <g transform="translate(-24 -18)">
        {[[70,55],[145,98],[70,141],[145,184],[220,141],[220,55],[295,98]].map(([x,y], i) => {
          const colors = ["#F45B57", "#FFB648", "#20D4D6", "#142A4C", "#315DB7"];
          return <path key={`${x}-${y}`} d={`M${x} ${y-39}L${x+34} ${y-20}V${y+20}L${x} ${y+39}L${x-34} ${y+20}V${y-20}Z`} fill={colors[i % colors.length]} stroke="#0D0E12" strokeWidth="8"/>;
        })}
      </g>
      <g transform="translate(1000 560) rotate(180)"><g transform="translate(-24 -18)">
        {[[70,55],[145,98],[70,141],[145,184],[220,141],[220,55]].map(([x,y], i) => {
          const colors = ["#20D4D6", "#315DB7", "#FFB648", "#142A4C", "#F45B57"];
          return <path key={`${x}-${y}`} d={`M${x} ${y-39}L${x+34} ${y-20}V${y+20}L${x} ${y+39}L${x-34} ${y+20}V${y-20}Z`} fill={colors[i % colors.length]} stroke="#0D0E12" strokeWidth="8"/>;
        })}
      </g></g>
    </ArtFrame>
  );

  if (id === "crystal") return (
    <ArtFrame id={id}>
      <g transform="translate(-34 -18)">
        <path d="M0 0H182L266 78L218 274L80 226L0 154Z" fill="#142A4C"/>
        <path d="M0 0L126 104L80 226L0 154Z" fill="#0A7B96"/>
        <path d="M182 0L126 104L266 78Z" fill="#FF9A40"/>
        <path d="M126 104L218 274L80 226Z" fill="#315DB7"/>
        <path d="M126 104L266 78L218 274Z" fill="#F45B57"/>
        <path d="M0 0L126 104L182 0Z" fill="#20D4D6"/>
      </g>
      <g transform="translate(1000 560) rotate(180)"><g transform="translate(-34 -18)">
        <path d="M0 0H182L266 78L218 274L80 226L0 154Z" fill="#142A4C"/>
        <path d="M0 0L126 104L80 226L0 154Z" fill="#315DB7"/>
        <path d="M182 0L126 104L266 78Z" fill="#20D4D6"/>
        <path d="M126 104L218 274L80 226Z" fill="#FF9A40"/>
        <path d="M126 104L266 78L218 274Z" fill="#0A7B96"/>
      </g></g>
    </ArtFrame>
  );

  if (id === "terraces") return (
    <ArtFrame id={id}>
      <g transform="translate(-95 -22)">
        <path d="M0 48Q0 0 48 0H306Q354 0 354 48V78H0Z" fill="#F45B57"/>
        <path d="M28 122Q28 74 76 74H330Q378 74 378 122V152H28Z" fill="#FFB648"/>
        <path d="M0 196Q0 148 48 148H282Q330 148 330 196V226H0Z" fill="#20D4D6"/>
        <path d="M44 270Q44 222 92 222H300Q348 222 348 270V300H44Z" fill={`url(#${id}-blue)`}/>
      </g>
      <g transform="translate(1000 560) rotate(180)"><g transform="translate(-95 -22)">
        <path d="M0 48Q0 0 48 0H306Q354 0 354 48V78H0Z" fill="#20D4D6"/>
        <path d="M28 122Q28 74 76 74H330Q378 74 378 122V152H28Z" fill="#315DB7"/>
        <path d="M0 196Q0 148 48 148H282Q330 148 330 196V226H0Z" fill="#FFB648"/>
        <path d="M44 270Q44 222 92 222H300Q348 222 348 270V300H44Z" fill="#F45B57"/>
      </g></g>
    </ArtFrame>
  );

  return (
    <ArtFrame id={id}>
      <g transform="translate(-46 -30)">
        <path d="M0 0H212L302 90L90 126Z" fill="#FF744E"/>
        <path d="M90 126L302 90L250 212L30 236Z" fill="#FFB648"/>
        <path d="M30 236L250 212L334 296L116 322Z" fill="#20D4D6"/>
        <path d="M116 322L334 296L278 392L56 406Z" fill="#315DB7"/>
        <path d="M90 126L250 212L30 236Z" fill="#AC453E" opacity="0.72"/>
        <path d="M116 322L278 392L56 406Z" fill="#132D58"/>
      </g>
      <g transform="translate(1000 560) rotate(180)"><g transform="translate(-46 -30)">
        <path d="M0 0H212L302 90L90 126Z" fill="#20D4D6"/>
        <path d="M90 126L302 90L250 212L30 236Z" fill="#315DB7"/>
        <path d="M30 236L250 212L334 296L116 322Z" fill="#FFB648"/>
        <path d="M116 322L334 296L278 392L56 406Z" fill="#F45B57"/>
        <path d="M90 126L250 212L30 236Z" fill="#0A596D" opacity="0.8"/>
      </g></g>
    </ArtFrame>
  );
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

function Preview({ id }: { id: VectorOptionId }) {
  return <div className="background-concept-preview"><VectorArt id={id}/><MiniSite/></div>;
}

export function CloudVectorGallery() {
  const [selected, setSelected] = useState<VectorOptionId>(options[0].id);
  const current = options.find((option) => option.id === selected) ?? options[0];
  const selectOption = (id: VectorOptionId) => {
    setSelected(id);
    requestAnimationFrame(() => document.getElementById("vector-gallery-stage")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <>
      <section id="vector-gallery-stage" className="vector-gallery__stage" aria-live="polite">
        <div className="vector-gallery__stage-preview"><Preview id={current.id}/></div>
        <div className="vector-gallery__stage-copy"><span>الاختيار الحالي</span><h2>{current.name}</h2><p>{current.note}</p></div>
      </section>

      <div className="background-concepts-grid background-concepts-grid--selector">
        {options.map((option) => (
          <button key={option.id} type="button" className={`background-concept-card vector-option${selected === option.id ? " is-selected" : ""}`} onClick={() => selectOption(option.id)} aria-pressed={selected === option.id}>
            <Preview id={option.id}/>
            <span className="background-concept-card__copy"><strong>{option.name}</strong><small>{option.note}</small></span>
          </button>
        ))}
      </div>
    </>
  );
}
