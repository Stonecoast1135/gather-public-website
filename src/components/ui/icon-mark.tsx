type IconName =
  | "business"
  | "organization"
  | "volunteer"
  | "school"
  | "support"
  | "food"
  | "route"
  | "record"
  | "care"
  | "community";

const paths: Record<IconName, React.ReactNode> = {
  business: <path d="M5 21V9l7-4 7 4v12M8 21v-7h8v7M8 10h.01M12 10h.01M16 10h.01" />,
  organization: <path d="M4 20h16M6 20v-9h12v9M9 15h6M8 8l4-4 4 4" />,
  volunteer: <path d="M12 21s-7-4.1-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.9-7 10-7 10Z" />,
  school: <path d="m3 10 9-5 9 5-9 5-9-5Zm4 2.5V18c3 2 7 2 10 0v-5.5M21 10v6" />,
  support: <path d="M12 21s-7-4.1-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.9-7 10-7 10Zm0-9V8m-2 2h4" />,
  food: <path d="M7 4v7M4 4v4a3 3 0 0 0 6 0V4M7 11v9M16 4c2 2 2 6 0 8v8M16 4v8h3" />,
  route: <path d="M5 18c0-4 4-4 4-8s-4-4-4-7M19 6c0 4-4 4-4 8s4 4 4 7M5 3h.01M19 6h.01M19 21h.01" />,
  record: <path d="M7 4h10l2 2v14H5V6l2-2Zm2 5h6M9 13h6M9 17h4" />,
  care: <path d="M4 15c3-1 5-1 8 1 3-3 5-4 8-3M5 15l2 5h10l3-7M12 4v8M8 8h8" />,
  community: <path d="M8 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 0 6ZM3 21v-2a5 5 0 0 1 10 0v2M11 21v-2a5 5 0 0 1 10 0v2" />,
};

export function IconMark({ name }: { name: IconName }) {
  return (
    <span aria-hidden="true" className="icon-mark">
      <svg viewBox="0 0 24 24">{paths[name]}</svg>
    </span>
  );
}
