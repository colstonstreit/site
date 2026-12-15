import { useCallback, useEffect, useRef, useState } from "react";
import { sections } from "../data/sections";
import { useMenuDismiss } from "../hooks/useMenuDismiss";

/** Compact nav bar that slides in once the hero has scrolled out of view. */
export default function StickyNav() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Show the bar only while the hero is off screen.
  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const observer = new IntersectionObserver((entries) => {
      const heroInView = entries.some((e) => e.isIntersecting);
      setVisible(!heroInView);
      if (heroInView) setOpen(false);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  // Scroll-spy: the section crossing a band near the top of the viewport is active.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const { id } of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    // The footer is too short to reach the band, so mark it at the bottom of the page.
    const onScroll = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) setActive("contact");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const close = useCallback(() => setOpen(false), []);
  useMenuDismiss(open, close, barRef, toggleRef);

  const links = sections.map(({ id, label }) => (
    <a
      key={id}
      href={`#${id}`}
      aria-current={active === id ? "location" : undefined}
      onClick={close}
    >
      {label}
    </a>
  ));

  return (
    <div ref={barRef} className="stickyNav" data-visible={visible} inert={!visible}>
      <div className="stickyBar container">
        <a className="logo" href="#top" aria-label="Back to top">
          CS
        </a>
        <nav className="stickyLinks" aria-label="Sections">
          {links}
        </nav>
        <button
          ref={toggleRef}
          type="button"
          className="menuToggle"
          aria-expanded={open}
          aria-controls="sticky-menu"
          aria-label="Sections menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <nav id="sticky-menu" className="dropMenu" aria-label="Sections" hidden={!open}>
        {links}
      </nav>
    </div>
  );
}
