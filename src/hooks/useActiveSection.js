import { useEffect, useState } from "react";

// Returns the id of the section currently crossing the middle of the screen.
// The tiny rootMargin band (45%-50% from the top) acts like a "reading line":
// whichever section is under it is the active one. This is more reliable than
// "50% of the section visible", which never triggers for very tall sections.
export default function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids]);

  return [active, setActive];
}
