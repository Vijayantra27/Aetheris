interface BadgeProps {
  title: string;
}

export default function Badge({
  title,
}: BadgeProps) {
  return (
    <span className="rounded-full bg-blue-100 px-4 py-1 text-sm font-medium text-blue-700">
      {title}
    </span>
  );
}