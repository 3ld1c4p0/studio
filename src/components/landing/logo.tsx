import React from 'react';

const LogoSvg = ({ className, alt }: { className?: string; alt?: string }) => (
  <svg
    className={className}
    width="200"
    height="40"
    viewBox="0 0 200 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label={alt}
  >
    <path
      d="M19.1671 3.5134C21.7821 3.5134 23.3671 4.5434 23.3671 7.2434V32.2034C23.3671 34.9034 21.7821 35.9334 19.1671 35.9334H5.49207C2.87707 35.9334 1.29207 34.9034 1.29207 32.2034V7.2434C1.29207 4.5434 2.87707 3.5134 5.49207 3.5134H19.1671Z"
      stroke="hsl(var(--foreground))"
      strokeWidth="3"
    ></path>
    <path
      d="M12.449 11.8381V27.6781"
      stroke="hsl(var(--foreground))"
      strokeWidth="3"
    ></path>
    <path
      d="M12.4485 19.7581H5.73352"
      stroke="hsl(var(--foreground))"
      strokeWidth="3"
    ></path>
    <path
      d="M12.4485 19.7581H19.1635"
      stroke="hsl(var(--foreground))"
      strokeWidth="3"
    ></path>
    <text
      x="40"
      y="27"
      fontFamily="var(--font-inter), sans-serif"
      fontSize="24"
      fontWeight="bold"
      fill="hsl(var(--foreground))"
    >
      ADAM
    </text>
  </svg>
);

export function Logo({ className }: { className?: string }) {
  return (
    <div className="adam-logo-container">
      <LogoSvg
        className={className}
        alt="ADAM Gráfica - Estrategia, Diseño y Conversión Digital"
      />
    </div>
  );
}
