interface LessonCardProps {
  title: string;
  children: React.ReactNode;
}

export default function LessonCard({
  title,
  children,
}: LessonCardProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-5 text-2xl font-semibold">
        {title}
      </h2>

      {children}

    </div>
  );
}