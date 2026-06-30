interface AuthCardProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export default function AuthCard({
  title,
  subtitle,
  children,
}: AuthCardProps) {
  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">

      <div className="mb-8 text-center">

        <h1 className="text-3xl font-bold">
          {title}
        </h1>

        <p className="mt-2 text-gray-500">
          {subtitle}
        </p>

      </div>

      {children}

    </div>
  );
}