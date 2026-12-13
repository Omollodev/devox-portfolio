import React from "react";
import logoLight from "../assests/images/optimized/logo-light-160.webp";
import logoDark from "../assests/images/optimized/logo-dark-160.webp";

/* Primary logo: the DevoxSec seal. The light and dark versions swap with the
   theme through CSS (see theme.css, .logo-seal). */
function Logo({ size = 40, decorative = false }) {
  const label = decorative ? { alt: "", "aria-hidden": "true" } : { alt: "DevoxSec logo" };
  return (
    <span className="logo-seal" style={{ width: size, height: size }}>
      <img className="logo-on-light" src={logoLight} width={size} height={size} {...label} />
      <img className="logo-on-dark" src={logoDark} width={size} height={size} alt="" aria-hidden="true" />
    </span>
  );
}

export default Logo;
