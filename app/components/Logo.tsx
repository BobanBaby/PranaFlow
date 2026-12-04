export function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="64" height="64" rx="16" fill="#065F46" />
      <path
        d="M32 14C27.5 22 25 27.5 25 32.5C25 36.6 28.1 40 32 40C35.9 40 39 36.6 39 32.5C39 27.5 36.5 22 32 14Z"
        fill="#ECFDF5"
      />
      <path
        d="M17 26C19.5 32.5 23 36.5 27.5 38.2C24.5 34.5 23.2 29.8 23.5 24.5C20.8 24.7 18.6 25.2 17 26Z"
        fill="#A7F3D0"
      />
      <path
        d="M47 26C44.5 32.5 41 36.5 36.5 38.2C39.5 34.5 40.8 29.8 40.5 24.5C43.2 24.7 45.4 25.2 47 26Z"
        fill="#A7F3D0"
      />
      <path
        d="M18 45C22.5 47.5 27 48.5 32 48.5C37 48.5 41.5 47.5 46 45"
        stroke="#6EE7B7"
        strokeWidth="2.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
