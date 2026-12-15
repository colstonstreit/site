import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer id="contact" className="siteFooter">
      <div className="footerMain">
        <h2>Your serve.</h2>
        <p className="footerNote">I'm open to new roles. Email is the best way to reach me.</p>
        <a className="footerEmail" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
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
