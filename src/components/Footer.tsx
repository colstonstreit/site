import { useEffect, useRef, useState } from "react";
import { profile } from "../data/content";

export default function Footer() {
  const [started, setStarted] = useState(false);
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  const revealRef = useRef<HTMLDivElement>(null);

  // The START button disappears once pressed, so hand keyboard focus to what replaced it.
  useEffect(() => {
    if (started) revealRef.current?.focus();
  }, [started]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
    window.setTimeout(() => setCopied("idle"), 2000);
  }

  return (
    <footer id="contact" className="siteFooter">
      <div className="footerMain">
        <h2 className="footerHeading">
          PLAYER 2, PRESS START
          <span className="blinkCursor" aria-hidden="true" />
        </h2>
        <p className="footerNote">I'd love to hear from you. Feel free to email me or send me a message on LinkedIn anytime.</p>
        {started ? (
          <div className="footerReveal" ref={revealRef} tabIndex={-1} aria-live="polite">
            <p className="pixelLabel">PLAYER 2 JOINED!</p>
            <div className="footerEmailRow">
              <a className="footerEmail" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <button type="button" className="copyButton" onClick={() => void copyEmail()}>
                {copied === "done" ? "copied!" : copied === "failed" ? "copy failed" : "copy"}
              </button>
            </div>
          </div>
        ) : (
          // A real mailto link, so it opens a draft; pressing it also reveals the address
          // for visitors with no mail app set up.
          <a
            className="startButton"
            href={`mailto:${profile.email}`}
            onClick={() => setStarted(true)}
            aria-label="Start: email me"
          >
            START
          </a>
        )}
      </div>
      <div className="footerMeta">
        <nav className="footerLinks" aria-label="Profiles">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            github
          </a>
          <a href={profile.linkedIn} target="_blank" rel="noopener noreferrer">
            linkedin
          </a>
        </nav>
        <p className="footerUpdated">
          last updated <time dateTime={profile.lastUpdated}>{profile.lastUpdated}</time>
        </p>
      </div>
    </footer>
  );
}
