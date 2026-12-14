import { EmailIcon, GitHubIcon, LinkedInIcon } from "./Icons";
import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="siteFooter">
      <h2>Contact</h2>
      <p>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
      <nav className="socialLinks" aria-label="Profiles">
        <GitHubIcon dest={profile.github} />
        <LinkedInIcon dest={profile.linkedIn} />
        <EmailIcon dest={profile.email} />
      </nav>
    </footer>
  );
}
