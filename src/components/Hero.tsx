import type { CSSProperties } from "react";
import PongCourt, { KEY_COUNT } from "./PongCourt";
import { CAT_ROWS } from "./PianoCat";
import { profile } from "../data/content";

export default function Hero() {
  return (
    <section id="top" className="hero" style={{ "--key-count": KEY_COUNT, "--cat-rows": CAT_ROWS } as CSSProperties}>
      <div className="heroContent">
        <p className="pixelLabel">PLAYER 1 · {profile.name.toUpperCase()}</p>
        <h1>{profile.headline}</h1>
        <p className="heroPitch">
          {profile.education}
          <span className="heroDivider" aria-hidden="true">
            {" · "}
          </span>
          {profile.pitch}
        </p>
        <div className="heroActions">
          <a className="button buttonPrimary" href={profile.resume} target="_blank" rel="noopener noreferrer">
            Resume (PDF)
          </a>
          <a className="button" href={`mailto:${profile.email}`}>
            Email me
          </a>
        </div>
        <p className="heroStatus">
          <span className="statusDot" aria-hidden="true" />
          {profile.status}
        </p>
      </div>
      <PongCourt />
    </section>
  );
}
