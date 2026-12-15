const text = { fill: '#a9b4cc', fontSize: 11 }

export default function Visual({ kind }) {
  if (kind === 'vision')
    return (
      <svg viewBox="0 0 320 200" className="w-full" role="img" aria-label="Illustration: a detected product tracked across a counting line">
        <line x1="190" y1="20" x2="190" y2="180" stroke="#5ed3e6" strokeDasharray="5 5" />
        <path d="M30 130 C90 130 130 95 215 95" fill="none" stroke="#4c8dff" strokeWidth="2" />
        <rect x="215" y="65" width="55" height="70" rx="8" fill="#26314d" />
        <rect x="205" y="55" width="75" height="90" fill="none" stroke="#8b7cf6" strokeWidth="2" />
        <text x="205" y="47" {...text}>product</text>
        <text x="182" y="195" textAnchor="end" {...text}>counting line</text>
        <rect className="scan" x="30" y="30" width="2" height="130" fill="#4c8dff" opacity=".4" />
      </svg>
    )
  return (
    <svg viewBox="0 0 320 200" className="w-full" role="img" aria-label="Illustration: document passages retrieved to answer a question">
      {[30, 80, 130].map((y, i) => (
        <g key={y}>
          <rect x="20" y={y} width="90" height="40" rx="6" fill="#121a2e" stroke={i === 1 ? '#5ed3e6' : '#26314d'} />
          <path d={`M32 ${y + 15}h60M32 ${y + 26}h42`} stroke="#a9b4cc" opacity=".6" />
          <path d={`M110 ${y + 20}C150 ${y + 20} 160 100 200 100`} fill="none" stroke={i === 1 ? '#5ed3e6' : '#26314d'} strokeWidth="2" />
        </g>
      ))}
      <rect x="200" y="70" width="100" height="60" rx="12" fill="#8b7cf6" opacity=".2" />
      <text x="250" y="104" textAnchor="middle" {...text}>answer</text>
      <text x="20" y="190" {...text}>retrieved passages</text>
    </svg>
  )
}
