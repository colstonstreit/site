import SectionHeading from "./SectionHeading";
import { debugLog } from "../data/content";

export default function DebugLog() {
  return (
    <section id="hardest-problems" className="section">
      <SectionHeading label="BOSS FIGHTS" title="Hardest problems solved" />
      <div className="cardGrid">
        {debugLog.map(({ id, category, title, cause, fix }) => (
          <article key={id} className="card debugCard">
            <span className="monoAccent">
              #{id} · {category}
            </span>
            <h3>{title}</h3>
            <dl>
              <div>
                <dt>cause</dt>
                <dd>{cause}</dd>
              </div>
              <div>
                <dt>fix</dt>
                <dd>{fix}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
