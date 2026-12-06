import type { ReactNode } from "react";

export type PersonalConceptId =
  | "bridge"
  | "voices"
  | "print-cloud"
  | "recovery"
  | "route"
  | "precision"
  | "quiet"
  | "kintsugi"
  | "automation"
  | "journey";

function Frame({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 1000 560"
      preserveAspectRatio="xMidYMid slice"
      className="background-concept__art"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ma-blue" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#78a6ff"/><stop offset="1" stopColor="#315fca"/>
        </linearGradient>
        <linearGradient id="ma-cyan" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#71f1ed"/><stop offset="1" stopColor="#069cb7"/>
        </linearGradient>
        <linearGradient id="ma-warm" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffc36b"/><stop offset="1" stopColor="#ff715b"/>
        </linearGradient>
      </defs>
      {children}
    </svg>
  );
}

export function PersonalConceptArt({ id }: { id: PersonalConceptId }) {
  if (id === "bridge") return (
    <Frame>
      <g fill="none" strokeLinecap="round">
        <path d="M-40 205C55 205 73 46 190 46s138 132 226 132" stroke="#17325f" strokeWidth="34"/>
        <path d="M-40 205C55 205 73 46 190 46s138 132 226 132" stroke="url(#ma-blue)" strokeWidth="9"/>
        <path d="M-12 250C82 250 107 97 202 97s113 97 184 97" stroke="#32d5c9" strokeWidth="4" strokeDasharray="2 15"/>
        <circle cx="190" cy="46" r="12" fill="#ffb45c" stroke="#0d0e12" strokeWidth="6"/>
        <circle cx="416" cy="178" r="10" fill="#34d399" stroke="#0d0e12" strokeWidth="6"/>
      </g>
      <g transform="translate(1000 560) rotate(180)" fill="none" strokeLinecap="round">
        <path d="M-28 174C63 174 90 52 180 52s121 102 210 102" stroke="#17325f" strokeWidth="30"/>
        <path d="M-28 174C63 174 90 52 180 52s121 102 210 102" stroke="url(#ma-cyan)" strokeWidth="8"/>
        <circle cx="180" cy="52" r="10" fill="#ff715b" stroke="#0d0e12" strokeWidth="5"/>
      </g>
    </Frame>
  );

  if (id === "voices") return (
    <Frame>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-28 42c86 0 55 126 151 126 70 0 72-76 139-76 42 0 63 25 92 62" stroke="#ff866f" strokeWidth="17"/>
        <path d="M-20 86c78 0 61 118 144 118 67 0 81-70 139-70" stroke="#ffb45c" strokeWidth="6"/>
        <path d="M26 0v120M26 58h70M96 18v142M96 91h74" stroke="#34d3e0" strokeWidth="10"/>
        <path d="M194 18h110M249 18v116M206 77h86" stroke="#6f92f3" strokeWidth="7"/>
      </g>
      <g transform="translate(1000 560) rotate(180) scale(.82)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-28 42c86 0 55 126 151 126 70 0 72-76 139-76 42 0 63 25 92 62" stroke="#34d3e0" strokeWidth="16"/>
        <path d="M22 0v124M22 62h72M94 20v138" stroke="#6f92f3" strokeWidth="9"/>
        <path d="M176 34h102M227 34v104" stroke="#ffb45c" strokeWidth="7"/>
      </g>
    </Frame>
  );

  if (id === "print-cloud") return (
    <Frame>
      <g>
        <path d="M0 112V18h94M0 168v74h74" fill="none" stroke="#dbe7ff" strokeWidth="4"/>
        <circle cx="67" cy="87" r="48" fill="none" stroke="#5b8def" strokeWidth="5"/><circle cx="67" cy="87" r="31" fill="none" stroke="#34d3e0" strokeWidth="5"/><circle cx="67" cy="87" r="14" fill="#ffb45c"/>
        <g fill="none" strokeWidth="5" strokeLinecap="round">
          <path d="M119 87h84l36 36h83" stroke="#5b8def"/><path d="M107 123h61l31 31h89" stroke="#ff7a6b"/><path d="M107 51h112l26-26h72" stroke="#34d3e0"/>
        </g>
        <path d="M291 98c8-30 54-34 69-8 29-1 42 34 20 51h-92c-23-15-14-42 3-43Z" fill="url(#ma-cyan)"/>
      </g>
      <g transform="translate(1000 560) rotate(180) scale(.78)">
        <path d="M0 112V18h94M0 168v74h74" fill="none" stroke="#dbe7ff" strokeWidth="4"/>
        <circle cx="67" cy="87" r="48" fill="none" stroke="#ff7a6b" strokeWidth="5"/><circle cx="67" cy="87" r="29" fill="none" stroke="#ffb45c" strokeWidth="5"/>
        <path d="M118 87h105l31 31h72" fill="none" stroke="#34d3e0" strokeWidth="5"/>
      </g>
    </Frame>
  );

  if (id === "recovery") return (
    <Frame>
      <g transform="translate(48 32)" fill="none" strokeLinecap="round">
        <path d="M171 48a120 120 0 1 0 18 167" stroke="#17325f" strokeWidth="32"/>
        <path d="M171 48a120 120 0 1 0 18 167" stroke="url(#ma-blue)" strokeWidth="10"/>
        <path d="m170 18 14 45-46-8" fill="#78a6ff" stroke="#78a6ff" strokeWidth="4"/>
        <path d="m88 151 31 30 61-72" stroke="#34d399" strokeWidth="14"/>
        <circle cx="48" cy="45" r="8" fill="#ffb45c"/><circle cx="241" cy="202" r="8" fill="#34d3e0"/>
      </g>
      <g transform="translate(1000 560) rotate(180) scale(.68)" fill="none" strokeLinecap="round">
        <path d="M171 48a120 120 0 1 0 18 167" stroke="#17325f" strokeWidth="32"/><path d="M171 48a120 120 0 1 0 18 167" stroke="#34d3e0" strokeWidth="10"/>
        <path d="m170 18 14 45-46-8" fill="#34d3e0" stroke="#34d3e0" strokeWidth="4"/><path d="m88 151 31 30 61-72" stroke="#ffb45c" strokeWidth="14"/>
      </g>
    </Frame>
  );

  if (id === "route") return (
    <Frame>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-20 188h86l48-74h92l41 47h106" stroke="#152b50" strokeWidth="28"/>
        <path d="M-20 188h86l48-74h92l41 47h106" stroke="#34d3e0" strokeWidth="7"/>
        <path d="M-20 232h111l38-47h89l54 58h91" stroke="#ff7a6b" strokeWidth="6"/>
        {[66,114,206,247,353].map((x, i) => <circle key={x} cx={x} cy={[188,114,114,161,161][i]} r="11" fill={i === 1 ? "#ffb45c" : "#0d0e12"} stroke="#dbe7ff" strokeWidth="5"/>)}
      </g>
      <g transform="translate(1000 560) rotate(180) scale(.76)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-20 188h86l48-74h92l41 47h106" stroke="#152b50" strokeWidth="28"/><path d="M-20 188h86l48-74h92l41 47h106" stroke="#6f92f3" strokeWidth="7"/>
        <path d="M-20 232h111l38-47h89" stroke="#ffb45c" strokeWidth="6"/>
      </g>
    </Frame>
  );

  if (id === "precision") return (
    <Frame>
      <g fill="none">
        <path d="M0 28h292M0 72h242M0 116h334M0 160h208M0 204h276" stroke="#1b3155" strokeWidth="2"/>
        <path d="M34 0v246M86 0v246M138 0v246M190 0v246M242 0v246" stroke="#152744" strokeWidth="2"/>
        <path d="M0 20V0h20M306 0h20v20M0 220v20h20" stroke="#ffb45c" strokeWidth="6"/>
        <rect x="49" y="42" width="88" height="88" rx="10" stroke="#5b8def" strokeWidth="6"/><circle cx="93" cy="86" r="15" fill="#34d3e0"/>
        <path d="M137 86h86l31 31h91" stroke="#34d3e0" strokeWidth="5"/><circle cx="345" cy="117" r="8" fill="#34d399"/>
      </g>
      <g transform="translate(1000 560) rotate(180) scale(.8)" fill="none">
        <path d="M0 28h292M0 72h242M0 116h334M0 160h208" stroke="#1b3155" strokeWidth="2"/><path d="M34 0v200M86 0v200M138 0v200M190 0v200" stroke="#152744" strokeWidth="2"/>
        <path d="M0 20V0h20M306 0h20v20" stroke="#ff7a6b" strokeWidth="6"/><rect x="52" y="44" width="84" height="84" rx="9" stroke="#34d3e0" strokeWidth="6"/>
      </g>
    </Frame>
  );

  if (id === "quiet") return (
    <Frame>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-18 136h96l25-74 44 154 38-111 31 31h122" stroke="#152b50" strokeWidth="22"/>
        <path d="M-18 136h96l25-74 44 154 38-111 31 31h122" stroke="url(#ma-blue)" strokeWidth="6"/>
        <circle cx="338" cy="136" r="14" fill="#34d399" stroke="#0d0e12" strokeWidth="7"/>
        <path d="M15 256h160" stroke="#263754" strokeWidth="4" strokeDasharray="2 14"/>
      </g>
      <g transform="translate(1000 560) rotate(180) scale(.72)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-18 136h96l25-74 44 154 38-111 31 31h122" stroke="#152b50" strokeWidth="22"/><path d="M-18 136h96l25-74 44 154 38-111 31 31h122" stroke="#34d3e0" strokeWidth="6"/>
        <circle cx="338" cy="136" r="14" fill="#34d399" stroke="#0d0e12" strokeWidth="7"/>
      </g>
    </Frame>
  );

  if (id === "kintsugi") return (
    <Frame>
      <g>
        <path d="M0 0h162l22 83-51 65 31 103H0Z" fill="#172238"/>
        <path d="M162 0h108l-18 72-68 11Z" fill="#20345a"/>
        <path d="m0 192 79-31 54-13 31 103-79 54H0Z" fill="#142c3d"/>
        <path d="m184 83-51 65 31 103 55-31 33-148Z" fill="#27385e"/>
        <path d="M162 0l22 83-51 65m51-65 68-11m-119 76 31 103-79 54" fill="none" stroke="#ffbd62" strokeWidth="7" strokeLinecap="round"/>
        <circle cx="184" cy="83" r="9" fill="#fff1b8"/>
      </g>
      <g transform="translate(1000 560) rotate(180) scale(.72)">
        <path d="M0 0h162l22 83-51 65 31 103H0Z" fill="#172238"/><path d="M162 0h108l-18 72-68 11Z" fill="#20345a"/><path d="m0 192 79-31 54-13 31 103-79 54H0Z" fill="#142c3d"/>
        <path d="M162 0l22 83-51 65m51-65 68-11m-119 76 31 103-79 54" fill="none" stroke="#ffbd62" strokeWidth="7" strokeLinecap="round"/>
      </g>
    </Frame>
  );

  if (id === "automation") return (
    <Frame>
      <g>
        {[18, 78, 138].map((y, i) => <g key={y}><rect x="-24" y={y} width="142" height="42" rx="21" fill={i === 0 ? "#243e72" : i === 1 ? "#165a6b" : "#60432d"}/><circle cx="91" cy={y + 21} r="7" fill={i === 2 ? "#ffb45c" : "#dbe7ff"}/></g>)}
        <path d="M118 39h49v60h41M118 99h49M118 159h49V99" fill="none" stroke="#657da8" strokeWidth="5"/>
        <rect x="208" y="76" width="94" height="48" rx="24" fill="url(#ma-blue)"/>
        <path d="m239 99 13 13 24-29" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M302 100h78" stroke="#34d399" strokeWidth="7"/><circle cx="380" cy="100" r="11" fill="#34d399"/>
      </g>
      <g transform="translate(1000 560) rotate(180) scale(.74)">
        <rect x="-24" y="32" width="142" height="42" rx="21" fill="#243e72"/><rect x="-24" y="92" width="142" height="42" rx="21" fill="#165a6b"/>
        <path d="M118 53h50v60h40" fill="none" stroke="#657da8" strokeWidth="5"/><rect x="208" y="88" width="94" height="48" rx="24" fill="url(#ma-cyan)"/>
        <path d="m239 111 13 13 24-29" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
    </Frame>
  );

  return (
    <Frame>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="-12" y="24" width="102" height="128" rx="12" fill="#263654" stroke="#6f92f3" strokeWidth="5"/>
        <path d="M12 57h52M12 78h40M12 99h59" stroke="#dbe7ff" strokeWidth="5"/>
        <path d="M90 88h54l30-30h58" stroke="#ffb45c" strokeWidth="6"/><circle cx="232" cy="58" r="10" fill="#ffb45c"/>
        <rect x="146" y="118" width="82" height="58" rx="10" fill="#163e57" stroke="#34d3e0" strokeWidth="5"/>
        <path d="M166 140h42M166 155h30" stroke="#34d3e0" strokeWidth="4"/>
        <path d="M228 147h57l27-39h73" stroke="#5b8def" strokeWidth="7"/>
        <path d="M336 84c7-25 44-29 56-7 24-1 35 27 17 41h-76c-19-11-12-33 3-34Z" fill="url(#ma-blue)" stroke="none"/>
        <path d="M384 108h73l38-54" stroke="#34d399" strokeWidth="7"/><circle cx="495" cy="54" r="11" fill="#34d399"/>
      </g>
      <g transform="translate(1000 560) rotate(180) scale(.68)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="-12" y="24" width="102" height="128" rx="12" fill="#263654" stroke="#6f92f3" strokeWidth="5"/>
        <path d="M12 57h52M12 78h40M12 99h59" stroke="#dbe7ff" strokeWidth="5"/><path d="M90 88h54l30-30h58" stroke="#ff7a6b" strokeWidth="6"/>
        <rect x="146" y="118" width="82" height="58" rx="10" fill="#163e57" stroke="#34d3e0" strokeWidth="5"/><path d="M228 147h80l34-45" stroke="#34d399" strokeWidth="7"/>
      </g>
    </Frame>
  );
}
