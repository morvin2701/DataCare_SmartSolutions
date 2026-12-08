const PATHS = {
  boxes: (
    <>
      <rect x="2.5" y="12.5" width="9" height="8.5" rx="1" />
      <rect x="12.5" y="12.5" width="9" height="8.5" rx="1" />
      <rect x="7.5" y="3" width="9" height="8.5" rx="1" />
      <path d="M12 3v3M7 12.5v3M17 12.5v3" />
    </>
  ),
  shirt: <path d="M8 3 3 7l2.5 3.5L8 9v12h8V9l2.5 1.5L21 7l-5-4a4 4 0 0 1-8 0Z" />,
  ring: (
    <>
      <circle cx="12" cy="15" r="6" />
      <path d="M9.5 4h5L16 6.2 12 9 8 6.2Z" />
    </>
  ),
  laptop: (
    <>
      <rect x="4" y="5" width="16" height="11" rx="1.5" />
      <path d="M2 19.5h20" />
    </>
  ),
  factory: (
    <>
      <path d="M3 21V10l6 4v-4l6 4V4h4v17Z" />
      <path d="M7 17.5h2M12 17.5h2" />
    </>
  ),
  book: (
    <>
      <path d="M12 6C10 4.5 7 4 4 4v15c3 0 6 .5 8 2 2-1.500 5-2 8-2V4c-3 0-6 .5-8 2Z" />
      <path d="M12 6v15" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.500" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.500 7 8.500 6.500L20.500 7" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.200-7-11.500a7 7 0 0 1 14 0C19 14.800 12 21 12 21Z" />
      <circle cx="12" cy="9.500" r="2.500" />
    </>
  ),
  phone: (
    <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  ),
  chat: <path d="M21 11.500a8.500 8.500 0 0 1-12.600 7.400L3 20.500l1.600-5A8.500 8.500 0 1 1 21 11.500Z" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.500 2.500 3.800 5.500 3.800 9s-1.300 6.500-3.800 9c-2.500-2.500-3.800-5.500-3.800-9S9.500 5.500 12 3Z" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.500 2" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  sync: (
    <>
      <path d="M20 11a8 8 0 0 0-14.500-4.500L4 8" />
      <path d="M4 4v4h4M4 13a8 8 0 0 0 14.500 4.500L20 16" />
      <path d="M20 20v-4h-4" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.500" />
      <path d="m16 16 4.500 4.500" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="4.500" width="14" height="16.500" rx="2" />
      <path d="M9 4.500V3h6v1.500M8.500 11l2 2 4-4M8.500 16.500h7" />
    </>
  ),
  printer: (
    <>
      <path d="M7 8V3.500h10V8" />
      <rect x="3" y="8" width="18" height="9" rx="2" />
      <path d="M7 14h10v6.500H7z" fill="none" />
      <circle cx="17.500" cy="11.500" r="0.900" fill="currentColor" stroke="none" />
    </>
  ),
  wifi: (
    <>
      <path d="M2.500 9a14 14 0 0 1 19 0M5.800 12.500a9.500 9.500 0 0 1 12.400 0M9.200 16a5 5 0 0 1 5.600 0" />
      <circle cx="12" cy="19.500" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4.500 6v5.500c0 4.800 3.200 8.300 7.500 9.500 4.300-1.200 7.500-4.700 7.500-9.500V6Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  wrench: (
    <path d="M14.500 4.500a4.500 4.500 0 0 0-4.600 6.100L3.500 17a2 2 0 1 0 2.800 2.800l6.400-6.400a4.500 4.500 0 0 0 6.100-4.600l-2.800 2.800-2.800-.700-.700-2.800Z" />
  ),
  roll: (
    <>
      <circle cx="8.500" cy="12" r="5.500" />
      <circle cx="8.500" cy="12" r="1.500" />
      <path d="M14 7.500h7v9h-7" />
    </>
  ),
  headset: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="13" width="4" height="6" rx="1.500" />
      <rect x="17" y="13" width="4" height="6" rx="1.500" />
      <path d="M19 19v.500a2 2 0 0 1-2 2h-3" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.500" />
      <path d="M2.500 20a6.500 6.500 0 0 1 13 0" />
      <path d="M16 5a3.500 3.500 0 0 1 0 6.500M17.500 14.500a6 6 0 0 1 4 5.500" />
    </>
  ),
  file: (
    <>
      <path d="M6 3h8l5 5v13H6z" />
      <path d="M14 3v5h5M9 13h6M9 17h6" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.500" />
      <circle cx="12" cy="12" r="4.500" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  code: <path d="m8 8-4.500 4L8 16M16 8l4.500 4L16 16M13.500 5l-3 14" />,
  truck: (
    <>
      <path d="M2.500 6h11v10h-11zM13.500 9.500h4l3 3.500v3h-7z" />
      <circle cx="7" cy="17.500" r="1.800" />
      <circle cx="17" cy="17.500" r="1.800" />
    </>
  ),
}

export function Icon({ name, size = 20, className = '', strokeWidth = 1.7 }) {
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  )
}

/* The antenna pattern of an RFID inlay: two pads, a meander and the chip. */
const MEANDER = 'M14 25h6V11h8v30h8V11h8v14h6V11h8v30h8V11h8v14h14'

export function TagInlay({ className = '', ...rest }) {
  return (
    <svg className={`inlay ${className}`} viewBox="0 0 200 50" fill="none" aria-hidden="true" {...rest}>
      <g stroke="#1D5FD0" strokeWidth="2.600" strokeLinejoin="round" strokeLinecap="round">
        <rect x="2" y="8" width="12" height="34" rx="2" fill="#D9E5F9" />
        <rect x="186" y="8" width="12" height="34" rx="2" fill="#D9E5F9" />
        <path className="inlay-line" d={MEANDER} />
        <path className="inlay-line" d={MEANDER} transform="translate(200 0) scale(-1 1)" />
        <rect x="88" y="13" width="24" height="24" rx="4" fill="#fff" />
      </g>
      <rect x="96" y="21" width="8" height="8" rx="1" fill="#0E2B4B" />
    </svg>
  )
}

const NAVY = '#0E2B4B'
const BLUE = '#1D5FD0'
const LIGHT = '#98B7EC'
const FILL = '#D9E5F9'

const ART = {
  printer: (
    <>
      <rect x="35" y="10" width="50" height="46" rx="6" fill="#fff" />
      <rect x="42" y="18" width="20" height="17" rx="2.500" fill={FILL} />
      <circle cx="73" cy="21" r="2.200" fill={BLUE} stroke="none" />
      <path d="M68 29h10M68 34h10" stroke={LIGHT} />
      <path d="M29 56h62" strokeWidth="3.400" />
      <g className="art-feed">
        <rect x="43" y="57" width="34" height="23" rx="2.500" fill="#fff" />
        <path d="M50 70h4v-6h4v9h4v-9h4v6h4" stroke={BLUE} strokeWidth="1.800" />
      </g>
    </>
  ),
  handheld: (
    <>
      <path d="m51 40-6 36h19l5-36" fill="#fff" />
      <rect x="36" y="8" width="42" height="32" rx="6" fill="#fff" />
      <rect x="42" y="14" width="30" height="17" rx="2.500" fill={FILL} />
      <path d="M47 20h14M47 25h9" stroke={BLUE} strokeWidth="1.800" />
      <circle cx="57" cy="35.500" r="1.200" fill={NAVY} stroke="none" />
      <path className="art-wave w1" d="M85 15a13 13 0 0 1 0 18" stroke={BLUE} />
      <path className="art-wave w2" d="M91 9a21 21 0 0 1 0 30" stroke={BLUE} />
    </>
  ),
  fixed: (
    <>
      <path d="M40 28v-8h6v8M52 28v-8h6v8M64 28v-8h6v8M76 28v-8h6v8" />
      <rect x="24" y="28" width="72" height="34" rx="6" fill="#fff" />
      <circle className="art-led l1" cx="35" cy="39" r="2.200" fill={BLUE} stroke="none" />
      <circle className="art-led l2" cx="42.500" cy="39" r="2.200" fill={LIGHT} stroke="none" />
      <circle className="art-led l3" cx="50" cy="39" r="2.200" fill={LIGHT} stroke="none" />
      <path d="M34 51h52" strokeDasharray="2.500 4" />
      <path d="M34 62v9M86 62v9" />
    </>
  ),
  tag: (
    <>
      <rect x="14" y="24" width="92" height="42" rx="5" fill="#fff" />
      <svg x="22" y="35" width="76" height="19" viewBox="0 0 200 50">
        <g stroke={BLUE} strokeWidth="5" fill="none">
          <rect x="2" y="8" width="12" height="34" rx="2" fill={FILL} />
          <rect x="186" y="8" width="12" height="34" rx="2" fill={FILL} />
          <path d={MEANDER} />
          <path d={MEANDER} transform="translate(200 0) scale(-1 1)" />
          <rect x="88" y="13" width="24" height="24" rx="4" fill="#fff" />
        </g>
        <rect x="95" y="20" width="10" height="10" fill={NAVY} />
      </svg>
    </>
  ),
}

export function ProductArt({ name }) {
  return (
    <svg
      className={`art art-${name}`}
      viewBox="0 0 120 90"
      fill="none"
      stroke={NAVY}
      strokeWidth="2.400"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ART[name]}
    </svg>
  )
}

/* Open rings taken from the small "c" in the logo. */
export function SignalRings({ cx, cy, radii, width, height, className = '' }) {
  return (
    <svg
      className={`rings ${className}`}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      {radii.map((r, i) => {
        const c = 2 * Math.PI * r
        return (
          <circle
            key={r}
            className="ring"
            cx={cx}
            cy={cy}
            r={r}
            stroke="#98B7EC"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={`${(c * 0.800).toFixed(1)} ${(c * 0.200).toFixed(1)}`}
            transform={`rotate(36 ${cx} ${cy})`}
            style={{ '--i': i }}
          />
        )
      })}
      <circle className="ring-core" cx={cx} cy={cy} r="7" fill="#fff" />
    </svg>
  )
}

export function LogoMark({ className = 'logo-mark' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" className="logo-tile" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path className="logo-letter" d="M13 20h8.500a12 12 0 0 1 0 24H13z" strokeWidth="5.500" />
        <path className="logo-letter" d="M52 24.500a12 12 0 1 0 0 15" strokeWidth="5.500" />
        <path d="M49.500 29.500a4.600 4.600 0 1 0 0 5" stroke="#98B7EC" strokeWidth="3" />
      </g>
    </svg>
  )
}

export function Logo({ reversed = false }) {
  return (
    <span className={`logo ${reversed ? 'logo-reversed' : ''}`}>
      <LogoMark />
      <span className="logo-text">
        <span className="logo-name">
          Data<span>Care</span>
        </span>
        <span className="logo-sub">Smart Solutions</span>
      </span>
    </span>
  )
}
