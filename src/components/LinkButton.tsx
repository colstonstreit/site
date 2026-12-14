interface LinkButtonProps {
  text: string;
  link: string;
}

// Rendered as an anchor, not a <button>. The previous implementation used
// window.open() in an onClick handler, which broke ctrl/middle-click, "copy link
// address", and screen-reader semantics, and tripped popup blockers.
export default function LinkButton({ text, link }: LinkButtonProps) {
  return (
    <a className="linkButton" href={link} target="_blank" rel="noopener noreferrer">
      {text}
    </a>
  );
}
