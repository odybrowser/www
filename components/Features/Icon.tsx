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
  folder: (
    <>
      <path d="M2 6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Z" />
    </>
  ),
  archive: (
    <>
      <path d="M4 9v10q0 2 2 2h12q2 0 2-2V9M9 13h6" />
      <rect x="2" y="3" width="20" height="5" rx="1.5" />
    </>
  ),
};
type IconName = keyof typeof icons;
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
