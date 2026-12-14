import { EmailIcon, GitHubIcon, LinkedInIcon } from "./Icons";
import { profile } from "../data/content";

export default function Header() {
  return (
    <header className="siteHeader">
      <div>
        <h1>{profile.name}</h1>
        <p className="tagline">{profile.tagline}</p>
      </div>
      <nav className="socialLinks" aria-label="Contact and profiles">
        <GitHubIcon dest={profile.github} />
        <LinkedInIcon dest={profile.linkedIn} />
        <EmailIcon dest={profile.email} />
      </nav>
    </header>
  );
}
