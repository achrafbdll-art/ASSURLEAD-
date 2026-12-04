interface GoogleCircleIconProps {
  size?: number;
}

export function GoogleCircleIcon({ size = 16 }: GoogleCircleIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#EA4335"
        d="M12 5.04c1.68 0 3.19.58 4.38 1.71l3.27-3.27C17.66 1.62 15.08.6 12 .6 7.41.6 3.45 3.24 1.53 7.08l3.82 2.96C6.27 7.18 8.9 5.04 12 5.04z"
      />
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.45c-.28 1.5-1.12 2.77-2.39 3.62l3.71 2.88c2.17-2 3.72-4.94 3.72-8.69z"
      />
      <path
        fill="#FBBC05"
        d="M5.35 14.32A6.99 6.99 0 0 1 4.98 12c0-.8.14-1.58.37-2.32L1.53 6.72A11.38 11.38 0 0 0 .4 12c0 1.84.44 3.58 1.13 5.28l3.82-2.96z"
      />
      <path
        fill="#34A853"
        d="M12 23.4c3.24 0 5.96-1.07 7.95-2.9l-3.71-2.88c-1.07.72-2.44 1.15-4.24 1.15-3.1 0-5.73-2.14-6.65-5l-3.82 2.96C3.45 20.76 7.41 23.4 12 23.4z"
      />
    </svg>
  );
}
