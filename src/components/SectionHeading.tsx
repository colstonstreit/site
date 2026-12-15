interface SectionHeadingProps {
  label: string;
  title: string;
}

export default function SectionHeading({ label, title }: SectionHeadingProps) {
  return (
    <div className="sectionHeading">
      <span className="pixelLabel">{label}</span>
      <h2>{title}</h2>
    </div>
  );
}
