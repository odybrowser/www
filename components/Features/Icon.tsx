const icons = {
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="7.3" />
      <path d="m16 16 5 5" />
    </>
  ),
  tab: (
    <>
      <rect x="2" y="3.5" width="19" height="16" rx="3" />
      <path d="M2 8h19" />
      <circle cx="12.3" cy="14.4" r="3.8" />
      <path d="m15 17.2 5 4.6" />
    </>
  ),
  link: (
    <>
      <path
        d="m10.4 13.6 3.2-3.2m-5 1.4 4.6-5.1a4.7 4.7 0 0 1 6.9 6.4l-2.7 2.7m-2-3.6-4.6 5.1A4.7 4.7 0 1 1 3.9 11l2.7-2.7"
        transform="rotate(-8 12 12)"
      />
    </>
  ),
  play: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="m10 9 5 3-5 3Z" fill="currentColor" />
    </>
  ),
  share: (
    <>
      <path d="M12 15V2m-5 5 5-5 5 5M6 10H3v9q0 2 2 2h14q2 0 2-2v-9h-3" />
    </>
  ),
  arrow: (
    <>
      <path d="M4 12h16m-6-6 6 6-6 6" />
    </>
  ),
  list: (
    <>
      <path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1" />
    </>
  ),
  folder: (
    <>
      <path d="M2 6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Z" />
    </>
  ),
  undo: (
    <>
      <path d="M3 4v6h6M3 10a9 9 0 1 1 1 7M12 7v5l4 2" />
    </>
  ),
  archive: (
    <>
      <path d="M4 9v10q0 2 2 2h12q2 0 2-2V9M9 13h6" />
      <rect x="2" y="3" width="20" height="5" rx="1.5" />
    </>
  ),
  control: (
    <>
      <path d="M12 2 3 6v6c0 5 6 9 9 10 3-1 9-5 9-10V6L12 2Z" />
      <path d="m8.5 12 2.5 2.5 5-5" />
    </>
  ),
  route: (
    <>
      <path d="M4 4v12q0 4 4 4h10m-4-4 4 4-4 3M4 12l8-8h7m-4-3 4 3-4 4" />
    </>
  ),
  code: (
    <>
      <path d="m7 6-6 6 6 6m10 0 6-6-6-6M14 3l-4 18" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
  folder2: (
    <>
      <rect x="2" y="5" width="13" height="15" rx="2" />
      <path d="M18 5v15M22 5v15M6 8v9" />
    </>
  ),
  space: (
    <>
      <rect x="2" y="4" width="9" height="7" rx="2" />
      <rect x="14" y="4" width="8" height="7" rx="2" />
      <rect x="2" y="14" width="9" height="7" rx="2" />
      <rect x="14" y="14" width="8" height="7" rx="2" />
    </>
  ),
  save: (
    <>
      <path d="M12 2v13m-5-5 5 5 5-5M3 14v6h18v-6" />
    </>
  ),
};
export type IconName = keyof typeof icons;
export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}
export function Keys({ value }: { value: string }) {
  return (
    <span className="keys">
      {value.split(" ").map((key) => (
        <kbd key={key}>{key}</kbd>
      ))}
    </span>
  );
}
