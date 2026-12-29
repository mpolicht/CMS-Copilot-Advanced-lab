export function Cover() {
  return (
    <svg className="cover" viewBox="0 0 480 292" aria-hidden="true" fill="none">
      <defs>
        <pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="currentColor" opacity=".36" />
        </pattern>
        <linearGradient id="paper" x2=".85" y2="1">
          <stop stopColor="#fff2ce" />
          <stop offset="1" stopColor="#d9e0e1" />
        </linearGradient>
        <linearGradient id="folder" x1=".25" x2=".55" y2="1">
          <stop stopColor="#ffda88" />
          <stop offset=".35" stopColor="#ffbc4d" />
          <stop offset="1" stopColor="#e88e21" />
        </linearGradient>
        <linearGradient id="dial" x2=".7" y2="1">
          <stop stopColor="#2c4963" />
          <stop offset="1" stopColor="#0a192c" />
        </linearGradient>
      </defs>
      <rect x="16" y="14" width="450" height="260" fill="url(#dots)" opacity=".65" />
      <g stroke="currentColor" opacity=".5">
        <circle cx="255" cy="145" r="136" strokeDasharray="2 6" />
        <circle cx="255" cy="145" r="119" />
        <path d="M16 100H466M20 223H453M71 24v244M410 24v239" strokeDasharray="4 7" />
        <path
          d="M59 100h24m-12-12v24m329 111h20m-10-10v20M37 223h14m-7-7v14M402 54h16m-8-8v16"
          strokeWidth="2"
        />
      </g>
      <path d="M99 242h298l-51 13H83z" fill="#061224" opacity=".18" />
      <g transform="rotate(-9 224 152)" strokeLinejoin="round">
        <rect
          x="104"
          y="85"
          width="235"
          height="148"
          rx="12"
          fill="#13283f"
          stroke="#65809b"
          strokeWidth="2"
        />
        <path d="M113 221h132m-125 5h110" stroke="#59758a" strokeWidth="2" />
        <path
          d="M107 215 95 63q-1-11 10-11h64q6 0 10 5l14 16h113q13 0 14 14l9 128z"
          fill="#d38323"
          stroke="#ffcb71"
          strokeWidth="2"
        />
        <path d="M117 178V79h188v106z" fill="#aac0d2" stroke="#182d41" strokeWidth="2" />
        <g className="case-paper" transform="rotate(6 209 96)">
          <path d="M132 170V50q0-6 6-6h148l20 21v114z" fill="url(#paper)" stroke="#273b4f" strokeWidth="2" />
          <path d="M286 44v22h20" fill="#abbcca" stroke="#708697" strokeWidth="1.5" />
          <path d="M147 61h42m-42 9h82m-82 9h62" stroke="#536679" strokeWidth="4" />
          <rect x="246" y="58" width="22" height="22" rx="4" stroke="#6f8192" strokeWidth="2" />
          <path d="m251 68 5 5 9-11" stroke="#243953" strokeWidth="3" />
        </g>
        <path
          d="M105 207 86 103q-2-11 10-11h84l14 14h126q12 0 14 12l15 89q2 12-12 12H119q-12 0-14-12Z"
          fill="url(#folder)"
          stroke="#ffd992"
          strokeWidth="2"
        />
        <path d="m99 122 208 1M112 205l125 1" stroke="#9e601f" strokeWidth="1.6" opacity=".55" />
        <g transform="translate(113 139) skewX(10)" fill="#192b40">
          <rect width="85" height="40" rx="4" fill="#ffe2a1" stroke="#cc842d" />
          <text x="10" y="21" fontFamily="var(--mono)" fontWeight="bold" fontSize="17">
            PA-001
          </text>
          <path d="M11 28h61v2H11z" />
          <path d="M107 6v24m4-24v24m7-24v24m4-24v24m10-24v24" stroke="#764516" strokeWidth="2" />
        </g>
      </g>
      <g transform="translate(323 183)">
        <circle cy="6" r="70" fill="#071629" stroke="#455f7c" strokeWidth="2" />
        <circle r="70" fill="url(#dial)" stroke="#a3b6c5" strokeWidth="2" />
        <circle r="61" stroke="#07192c" strokeWidth="5" />
        <circle r="61" stroke="#ffbc50" strokeWidth="5" strokeDasharray="274 390" transform="rotate(-90)" />
        {Array.from({ length: 60 }, (_, index) => (
          <path
            key={index}
            transform={`rotate(${index * 6})`}
            d={index % 5 ? "M0-54v3" : "M0-54v8"}
            stroke={index % 5 ? "#99b0c7" : "#f5edd9"}
            strokeWidth={index % 5 ? 1.2 : 2.7}
          />
        ))}
        <path
          d="m-22-15 22 15 21-34"
          stroke="#fff2d4"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path className="second-hand" d="M-11-5 40 20" stroke="#ffbb50" strokeWidth="2" />
        <circle r="5.5" fill="#ffba4b" stroke="#13273e" strokeWidth="2" />
      </g>
      <g fill="var(--accent)">
        <path d="m319 13 3 10 11 3-11 3-3 11-3-11-10-3 10-3zM61 112l3 7 7 3-7 2-3 8-2-8-8-2 8-3z" />
        <circle cx="432" cy="144" r="3.3" />
        <circle cx="104" cy="55" r="2.8" />
      </g>
      <g stroke="#ffbe55" strokeWidth="1.8" strokeDasharray="4 6" strokeLinecap="round">
        <path d="M98 130H78q-30 0-30 30v24M330 101h32q32 0 32-27" />
      </g>
      <g className="code-tile">
        <g transform="translate(354 19) rotate(9 36 36)">
          <rect x="1" y="5" width="76" height="66" rx="14" fill="#0a192c" stroke="#64829e" />
          <rect width="76" height="66" rx="14" fill="url(#dial)" stroke="#94abc3" strokeWidth="1.5" />
          <path
            d="M23 25 13 33l10 8m30-16 10 8-10 8M43 17 33 49"
            stroke="#ffd083"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="4"
          />
        </g>
      </g>
      <g className="check-tile">
        <g transform="translate(23 170) rotate(-10 34 35)">
          <rect x="1" y="5" width="78" height="61" rx="12" fill="#0b192a" stroke="#728aa6" />
          <rect width="78" height="61" rx="12" fill="url(#dial)" stroke="#9eb3c8" strokeWidth="1.5" />
          <path
            d="m13 18 5 5 9-10m-14 28 5 5 9-10"
            stroke="#ffbe55"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M37 19h26M37 42h19" stroke="#e0eaf4" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
