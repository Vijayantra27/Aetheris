interface DashboardCardProps {
  title: string;
  value: string;
  children?: React.ReactNode;
}

export default function DashboardCard({
  title,
  value,
  children,
}: DashboardCardProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="text-lg font-semibold">
        {title}
      </h2>

      <h1 className="mt-3 text-3xl font-bold text-blue-600">
        {value}
      </h1>

      {children}

    </div>
  );
}