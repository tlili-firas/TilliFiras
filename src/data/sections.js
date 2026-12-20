// One source of truth for the nav (top bar + mobile bottom bar) and scroll-spy.
export const sections = [
  { id: "intro", label: "Intro", icon: "history_edu" },
  { id: "arsenal", label: "Skills", icon: "architecture" },
  { id: "works", label: "Works", icon: "folder_open" },
  { id: "contact", label: "Contact", icon: "mail" },
];

export const sectionIds = sections.map((s) => s.id);
