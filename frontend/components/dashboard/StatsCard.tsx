interface StatsCardProps {
  title: string;
  value: number | string;
}

export default function StatsCard({
  title,
  value,
}: StatsCardProps) {
  return (
    <div className="rounded-xl bg-blue-600 p-6 text-white shadow">

      <h2 className="text-lg">
        {title}
      </h2>

      <h1 className="mt-3 text-4xl font-bold">
        {value}
      </h1>

    </div>
  );
}