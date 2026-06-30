interface SessionHeaderProps {
  topic: string;
}

export default function SessionHeader({
  topic,
}: SessionHeaderProps) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white p-5 shadow">

      <div>

        <h1 className="text-3xl font-bold">
          AI Mentor Classroom
        </h1>

        <p className="text-gray-500">
          {topic || "No Topic Selected"}
        </p>

      </div>

      <button className="rounded-lg bg-red-500 px-5 py-3 text-white hover:bg-red-600">
        End Session
      </button>

    </div>
  );
}