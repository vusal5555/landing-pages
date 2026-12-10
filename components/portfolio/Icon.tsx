import type { ProjectIcon } from "@/data/portfolio";

const paths: Record<ProjectIcon | "arrow" | "external" | "chevron" | "play" | "terminal" | "spark" | "check" | "code" | "shield" | "menu" | "close" | "reset" | "linkedin" | "youtube", React.ReactNode> = {
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4m8-4v4M3 10h18m-13 5h2m4 0h2" /></>,
  route: <><circle cx="6" cy="12" r="2" /><circle cx="18" cy="5" r="2" /><circle cx="18" cy="19" r="2" /><path d="M8 12h2a3 3 0 0 0 3-3V8a3 3 0 0 1 3-3m-8 7h2a3 3 0 0 1 3 3v1a3 3 0 0 0 3 3" /></>,
  message: <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.5-3A7.5 7.5 0 0 1 5 11.5v-1A6.5 6.5 0 0 1 11.5 4h2a6.5 6.5 0 0 1 6.5 6.5zM9 10h7m-7 4h5" />,
  tag: <><path d="M3 4h8l10 10-7 7L4 11z" /><circle cx="8" cy="8" r="1" /></>,
  layers: <path d="m12 3 9 5-9 5-9-5zm9 9-9 5-9-5m18 4-9 5-9-5" />,
  file: <path d="M6 3h8l4 4v14H6zm8 0v5h4M9 12h6m-6 4h6" />,
  search: <><circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 5 5" /></>,
  layout: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18m-12 0v11" /></>,
  activity: <path d="M3 12h4l3-7 4 14 3-7h4" />,
  image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8" cy="9" r="1.5" /><path d="m4 18 5-4 3 2 4-5 5 6" /></>,
  video: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m10 9 5 3-5 3z" /></>,
  pen: <path d="m5 15 9-9 4 4-9 9-5 1zm9-9 2-2 4 4-2 2M4 20h16" />,
  database: <><ellipse cx="12" cy="6" rx="8" ry="3" /><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  external: <path d="M6 18 18 6M8 6h10v10" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  play: <path d="m8 5 11 7-11 7z" />,
  terminal: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m7 9 3 3-3 3m6 0h4" /></>,
  spark: <path d="M12 2c1 6 3 9 10 10-7 1-9 4-10 10-1-6-3-9-10-10 7-1 9-4 10-10Z" />,
  check: <path d="m5 12 4 4L19 6" />,
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 16" />,
  shield: <path d="m12 3 7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6zm-3 9 2 2 4-4" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  reset: <path d="M4 4v5h5M4 9a8 8 0 1 1 1 9" />,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 10v7m0-10v.1m4 9.9v-7m0 3a2.5 2.5 0 0 1 5 0v4" /></>,
  youtube: <><rect x="3" y="6" width="18" height="12" rx="3" /><path d="m10 9 5 3-5 3z" /></>,
};

export type IconName = keyof typeof paths;

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
