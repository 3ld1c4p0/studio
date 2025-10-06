import * as React from 'react';

export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 200 50"
    width="200"
    height="50"
    {...props}
  >
    <path
      d="M11.64,39.29,6.33,35.73V25.26H28.91V22H0V39.14l11.64,8.32,12.29-8.5V28.52h-9v7.19l-3.29,2.58Z"
      fill="hsl(var(--primary))"
    />
    <path
      d="M28.84,18.73V0l-12.22,8.5L5,0V18.73H8.79V7.19l7.73,5,7.58-5v11.54Z"
      fill="hsl(var(--primary))"
    />
    <text
      x="40"
      y="35"
      fontFamily="sans-serif"
      fontSize="30"
      fill="hsl(var(--foreground))"
      fontWeight="bold"
    >
      ADAM
    </text>
  </svg>
);