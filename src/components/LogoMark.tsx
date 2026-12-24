interface LogoMarkProps {
  className?: string;
}

export function LogoMark({ className = 'w-7 h-7' }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gm-navy-bg" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B3258" />
          <stop offset="100%" stopColor="#0C182B" />
        </linearGradient>
        <linearGradient id="gm-silver" x1="7" y1="6" x2="29" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F2F6FA" />
          <stop offset="52%" stopColor="#CBD6E4" />
          <stop offset="100%" stopColor="#94A8C2" />
        </linearGradient>
      </defs>

      {/* Smooth navy rounded badge with faint silver rim */}
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="8"
        fill="url(#gm-navy-bg)"
        stroke="#C4D0DF"
        strokeOpacity="0.4"
        strokeWidth="1"
      />

      {/* Stylized left & right hemispheres in brushed silver */}
      <path
        d="M18 8.2C13.7 8.2 10.5 10.6 9.8 14.2C7.6 15 6.1 17 6.1 19.5C6.1 22.4 8.2 24.8 11 25.3C11.8 27.8 14.2 29.4 17 29.4H18V8.2Z"
        stroke="url(#gm-silver)"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M18 8.2C22.3 8.2 25.5 10.6 26.2 14.2C28.4 15 29.9 17 29.9 19.5C29.9 22.4 27.8 24.8 25 25.3C24.2 27.8 21.8 29.4 19 29.4H18V8.2Z"
        stroke="url(#gm-silver)"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />

      {/* Subtle internal gyri lines */}
      <path
        d="M12.8 15.2C14.3 15.2 15.3 16.4 15.3 17.8"
        stroke="#DCE5F0"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M23.2 15.2C21.7 15.2 20.7 16.4 20.7 17.8"
        stroke="#DCE5F0"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M11.8 21.1C13.4 20.2 15.2 20.9 15.9 22.5"
        stroke="#B8C7DA"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M24.2 21.1C22.6 20.2 20.8 20.9 20.1 22.5"
        stroke="#B8C7DA"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Crisp silver center spark node */}
      <circle cx="18" cy="18.6" r="1.4" fill="#EEF2F7" />
    </svg>
  );
}
