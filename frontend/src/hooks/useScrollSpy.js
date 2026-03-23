import { useEffect, useState } from "react";

export function useScrollSpy(ids = []) {
  const [activeId, setActiveId] = useState(ids[0] || "hero");

  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveId(entry.target.id);
      });
    }, { threshold: 0.45, rootMargin: "-20% 0px -35% 0px" });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}
