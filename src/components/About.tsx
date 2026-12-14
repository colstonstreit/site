import LinkButton from "./LinkButton";
import { aboutLinks, aboutParagraphs } from "../data/content";

export default function About() {
  return (
    <section className="about">
      <h2>About Me</h2>
      {aboutParagraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 40)}>{paragraph}</p>
      ))}
      {aboutLinks.length > 0 && (
        <div className="linkButtons">
          {aboutLinks.map(({ text, link }) => (
            <LinkButton key={link} text={text} link={link} />
          ))}
        </div>
      )}
    </section>
  );
}
