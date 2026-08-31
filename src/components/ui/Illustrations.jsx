export function DeviceIllustration() {
  return (
    <svg viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="400" height="220" rx="20" fill="#0b1220" />
      <rect
        x="120"
        y="90"
        width="160"
        height="46"
        rx="10"
        fill="#12203a"
        stroke="#253148"
      />
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={i}
          cx={140 + i * 14}
          cy={113}
          r="3"
          fill="#17e3c4"
          opacity={0.9 - i * 0.15}
        />
      ))}
      <rect
        x="230"
        y="103"
        width="34"
        height="20"
        rx="4"
        fill="#0b1220"
        stroke="#253148"
      />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M200 90 Q200 ${70 - i * 16} ${200 + (i - 1) * 26} ${58 - i * 6}`}
          stroke="#17e3c4"
          strokeWidth="2"
          opacity={0.7 - i * 0.15}
        />
      ))}
      <circle cx="200" cy="90" r="4" fill="#ff6a3d" />
    </svg>
  );
}

export function ChecklistIllustration() {
  return (
    <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect
        x="30"
        y="18"
        width="86"
        height="118"
        rx="10"
        fill="#12203a"
        stroke="#253148"
      />
      {[42, 60, 78, 96, 114].map((y) => (
        <g key={y}>
          <circle
            cx="46"
            cy={y}
            r="4"
            fill="#17e3c4"
            opacity={y === 114 ? 0.4 : 1}
          />
          <rect x="58" y={y - 3} width="46" height="6" rx="3" fill="#253148" />
        </g>
      ))}
      <g transform="translate(90 96) rotate(-40)">
        <rect x="0" y="0" width="10" height="46" rx="3" fill="#ff6a3d" />
        <path d="M0 46 L10 46 L5 58 Z" fill="#e05226" />
      </g>
    </svg>
  );
}

export function SignalIllustration() {
  return (
    <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="80" cy="80" r="60" fill="#12203a" stroke="#253148" />
      <circle
        cx="80"
        cy="80"
        r="40"
        stroke="#17e3c4"
        strokeWidth="2"
        opacity="0.4"
      />
      <circle
        cx="80"
        cy="80"
        r="20"
        stroke="#17e3c4"
        strokeWidth="2"
        opacity="0.7"
      />
      <circle cx="80" cy="80" r="6" fill="#17e3c4" />
    </svg>
  );
}
