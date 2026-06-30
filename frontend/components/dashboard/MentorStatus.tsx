interface MentorStatusProps {
  online: boolean;
}

export default function MentorStatus({
  online,
}: MentorStatusProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-5 text-xl font-semibold">
        AI Mentor
      </h2>

      <div className="flex items-center gap-3">

        <div
          className={`h-4 w-4 rounded-full ${
            online
              ? "bg-green-500"
              : "bg-red-500"
          }`}
        />

        <span>
          {online ? "Online" : "Offline"}
        </span>

      </div>

    </div>
  );
}