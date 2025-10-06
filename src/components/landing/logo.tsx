import { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      {...props}
    >
      <path
        d="M40 0H8C3.582 0 0 3.582 0 8v32c0 4.418 3.582 8 8 8h32c4.418 0 8-3.582 8-8V8c0-4.418-4.418-8-8-8z"
        fill="#00f"
      ></path>
      <path
        d="M17.844 14.129l-3.615 19.336L26.3 33.5l11.442-19.339-3.95-1.428-7.519 12.693-6.429-11.3zM28 29.584l-4.571 7.712 15.315-9.108L28 29.584z"
        fill="#fff"
      ></path>
    </svg>
  );
}
