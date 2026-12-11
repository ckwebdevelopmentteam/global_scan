export function HeroIllustrations({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 180 218"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="20" y="13" width="146" height="192" rx="13" fill="#f9f8f6" />
      <rect x="10" y="5" width="146" height="192" rx="13" fill="white" stroke="#e2dfd8" strokeWidth="1.5" />
      <g fontFamily="Arial, sans-serif">
        <text x="27" y="27" fill="#353d31" fontSize="9" fontWeight="700" letterSpacing="0.5">GLOBAL SCANS</text>
        <text x="27" y="36" fill="#8f9b8a" fontSize="4.8" letterSpacing="0.8">SCANS &amp; DIAGNOSTIC CENTRE</text>
        <path d="M27 43H139" stroke="#e8e6e0" />
        <text x="27" y="56" fill="#505a43" fontSize="7" fontWeight="700">MRI SCAN REPORT</text>
        <text x="27" y="66" fill="#889283" fontSize="5.5">PATIENT: SAMPLE</text>
        <text x="96" y="66" fill="#889283" fontSize="5.5">ID: GS-001</text>
      </g>

      <rect x="27" y="73" width="53" height="65" rx="3" fill="#1f2319" />
      <svg x="29" y="75" width="49" height="61" viewBox="245 75 175 215" preserveAspectRatio="xMidYMid slice">
        <image href="/animations/body-scan-still.webp" width="666" height="1374" style={{ filter: "invert(1)" }} />
      </svg>
      <rect x="86" y="73" width="53" height="65" rx="3" fill="#1f2319" />
      <svg x="88" y="75" width="49" height="61" viewBox="195 280 290 360" preserveAspectRatio="xMidYMid slice">
        <image href="/animations/body-scan-still.webp" width="666" height="1374" style={{ filter: "invert(1)" }} />
      </svg>
      <g fill="#e0ddd6" fontFamily="Arial, sans-serif" fontSize="3.5">
        <text x="31" y="81">MR · 01</text>
        <text x="90" y="81">MR · 02</text>
      </g>

      <g fontFamily="Arial, sans-serif">
        <text x="27" y="151" fill="#62715b" fontSize="5.5" fontWeight="700">EXAMINATION</text>
        <text x="27" y="160" fill="#879182" fontSize="5.5">MRI · Coronal image series</text>
        <path d="M27 167H139" stroke="#eeece8" />
        <text x="27" y="177" fill="#85917f" fontSize="5.2">Diagnostic image preview</text>
        <text x="27" y="187" fill="#97a193" fontSize="4.4" letterSpacing="0.2">SAMPLE · NOT A PATIENT REPORT</text>
      </g>
    </svg>
  );
}
