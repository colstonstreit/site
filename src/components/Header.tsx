import { useCallback, useRef, useState } from "react";
import { sections } from "../data/sections";
import { useMenuDismiss } from "../hooks/useMenuDismiss";

export default function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useMenuDismiss(open, close, headerRef, toggleRef);

  const links = sections.map(({ id, label }) => (
    <a key={id} href={`#${id}`} onClick={close}>
      {label}
    </a>
  ));

  return (
    <header ref={headerRef} className="siteHeader">
      <div className="siteHeaderBar container">
        <a className="logo" href="#top" aria-label="Back to top">
          CS
        </a>
        <nav className="siteNav" aria-label="Sections">
          {links}
        </nav>
        <button
          ref={toggleRef}
          type="button"
          className="menuToggle"
          aria-expanded={open}
          aria-controls="header-menu"
          aria-label="Sections menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <nav id="header-menu" className="dropMenu headerMenu" aria-label="Sections" hidden={!open}>
        {links}
      </nav>
    </header>
  );
}
