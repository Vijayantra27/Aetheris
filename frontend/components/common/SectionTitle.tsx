interface SectionTitleProps {
  title: string;
}

export default function SectionTitle({
  title,
}: SectionTitleProps) {
  return (
    <h2 className="mb-6 text-2xl font-bold">
      {title}
    </h2>
  );
}