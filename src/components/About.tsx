import SectionHeading from "./SectionHeading";
import PixelIcon from "./PixelIcon";
import { aboutParagraphs, inventory } from "../data/content";

export default function About() {
  return (
    <section id="about" className="section about">
      <SectionHeading label="CHARACTER SHEET" title="About" />
      {aboutParagraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 40)}>{paragraph}</p>
      ))}
      {inventory.length > 0 && (
        <div className="inventory">
          <p className="pixelLabel">INVENTORY</p>
          <ul className="inventorySlots">
            {inventory.map(({ label, detail, ariaLabel, icon, link }) => (
              <li key={link}>
                <a
                  className="inventorySlot"
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={ariaLabel}
                >
                  <span className="inventoryIcon">
                    <PixelIcon icon={icon} />
                  </span>
                  <span className="inventoryText">
                    <span className="inventoryLabel">{label}</span>
                    <span className="inventoryDetail">{detail}</span>
                  </span>
                  <span className="inventoryArrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
