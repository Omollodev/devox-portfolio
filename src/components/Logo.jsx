import React from "react";

/* Primary logo: rhombus with the broken D. The lines follow the theme text
   colour; the coral arc stays. */
function Logo({ size = 40, decorative = false }) {
  return (
    <svg
      viewBox="0 0 96 96"
      width={size}
      height={size}
      {...(decorative
        ? { "aria-hidden": "true", focusable: "false" }
        : { role: "img", "aria-label": "DevoxSec logo" })}
    >
      <path
        d="M48 5L91 48L48 91L5 48Z"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <g
        transform="translate(48 48.5) scale(.9) translate(-45.7 -47.3)"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M43.7 32.25H29.4V67.1H42.2C53.4 67.1 60.4 61.9 62.1 54"
          stroke="var(--ink)"
          strokeWidth="6.8"
        />
        <path
          d="M46.5 27.75C58.5 27.75 66.75 35.25 66.75 46.1"
          stroke="#e8473c"
          strokeWidth="6"
        />
      </g>
    </svg>
  );
}

export default Logo;
