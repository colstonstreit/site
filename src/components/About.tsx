import SectionHeading from "./SectionHeading";
import { aboutLinks, aboutParagraphs } from "../data/content";

export default function About() {
  return (
    <section id="about" className="section about">
      <SectionHeading label="CHARACTER SHEET" title="About" />
      {aboutParagraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 40)}>{paragraph}</p>
      ))}
      {aboutLinks.length > 0 && (
        <div className="aboutLinks">
          {aboutLinks.map(({ text, link }) => (
            <a key={link} href={link} target="_blank" rel="noopener noreferrer">
              {text} →
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
