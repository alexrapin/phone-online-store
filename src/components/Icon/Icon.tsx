// One consistent set of inline SVG icons (24×24 grid, 1.75px stroke).
// Icons inherit `currentColor`, so they follow text colour and theme.

const paths = {
  home: (
    <>
      <path d="M3.5 10.5 12 3.75l8.5 6.75" />
      <path d="M5.5 9v10.25h13V9" />
      <path d="M10 19.25v-5.5h4v5.5" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.75" />
      <path d="m20.25 20.25-4.5-4.5" />
    </>
  ),
  heart: (
    <path d="M12 20.25s-7.75-4.6-7.75-10.4A4.35 4.35 0 0 1 12 7.2a4.35 4.35 0 0 1 7.75 2.65c0 5.8-7.75 10.4-7.75 10.4Z" />
  ),
  bag: (
    <>
      <path d="M5.25 8.25h13.5l-1 11.5H6.25l-1-11.5Z" />
      <path d="M8.75 10.5V7a3.25 3.25 0 0 1 6.5 0v3.5" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  'chevron-left': <path d="m14.5 6-6 6 6 6" />,
  'chevron-right': <path d="m9.5 6 6 6-6 6" />,
  'chevron-down': <path d="m6 9.5 6 6 6-6" />,
  'chevron-up': <path d="m6 14.5 6-6 6 6" />,
  'arrow-left': (
    <>
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </>
  ),
  'arrow-right': (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  minus: <path d="M5 12h14" />,
  trash: (
    <>
      <path d="M4.5 7h15" />
      <path d="M9.5 7V4.75h5V7" />
      <path d="M6.5 7l.9 12.25h9.2L17.5 7" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  truck: (
    <>
      <path d="M2.75 6.25h11v10H2.75z" />
      <path d="M13.75 9.75h4l3.5 3.5v3h-7.5" />
      <circle cx="7" cy="17.25" r="1.75" />
      <circle cx="17.25" cy="17.25" r="1.75" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.25 19.25 6v5.5c0 4.5-3.1 8-7.25 9.25C7.85 19.5 4.75 16 4.75 11.5V6L12 3.25Z" />
      <path d="m8.75 12 2.25 2.25 4.25-4.5" />
    </>
  ),
  refresh: (
    <>
      <path d="M19.5 12A7.5 7.5 0 0 1 6.2 16.75" />
      <path d="M4.5 12a7.5 7.5 0 0 1 13.3-4.75" />
      <path d="M18 3.75v3.75h-3.75" />
      <path d="M6 20.25V16.5h3.75" />
    </>
  ),
  github: (
    <path d="M12 3.25a8.75 8.75 0 0 0-2.77 17.05c.44.08.6-.19.6-.42v-1.5c-2.44.53-2.95-1.17-2.95-1.17-.4-1.01-.97-1.28-.97-1.28-.8-.54.06-.53.06-.53.88.06 1.34.9 1.34.9.78 1.34 2.05.95 2.55.73.08-.57.3-.95.55-1.17-1.95-.22-3.99-.97-3.99-4.33 0-.96.34-1.74.9-2.35-.09-.22-.39-1.11.08-2.32 0 0 .74-.24 2.4.9a8.3 8.3 0 0 1 4.38 0c1.67-1.14 2.4-.9 2.4-.9.48 1.21.18 2.1.09 2.32.56.61.9 1.39.9 2.35 0 3.37-2.05 4.1-4 4.32.31.27.6.8.6 1.62v2.4c0 .23.15.5.6.42A8.75 8.75 0 0 0 12 3.25Z" />
  ),
} as const;

export type IconName = keyof typeof paths;

type Props = {
  name: IconName;
  size?: number;
  filled?: boolean;
  className?: string;
};

export function Icon({ name, size = 20, filled = false, className }: Props) {
  const isBrand = name === 'github';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isBrand || filled ? 'currentColor' : 'none'}
      stroke={isBrand ? 'none' : 'currentColor'}
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}
