export function Monogram() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 52 32"
      fill="currentColor"
      className="w-10 text-primary">
      <path
        fillRule="evenodd"
        d="M0 30 12 2h7l12 28h-7.5l-2.2-5.8H9.4L7.1 30Zm11.6-11.5h7.5l-3.75-9.2Z"
      />
      <path d="M26 2h7v11L43 2h9L39 15.4 52 30h-9.5L33 18.5V30L26 13.5Z" />
    </svg>
  );
}

export function PageTitle({ children }: { children: React.ReactNode }) {
  return <h1 className="page-title">{children}</h1>;
}
