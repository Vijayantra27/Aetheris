interface VoiceStatusProps {
  status: string;
}

export default function VoiceStatus({
  status,
}: VoiceStatusProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-3 text-xl font-semibold">
        Voice Status
      </h2>

      <p className="font-medium text-blue-600">
        {status}
      </p>

    </div>
  );
}