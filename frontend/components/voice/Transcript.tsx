interface TranscriptProps {
  transcript: string;
}

export default function Transcript({
  transcript,
}: TranscriptProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-4 text-xl font-semibold">
        Live Transcript
      </h2>

      <div className="min-h-[120px] rounded-lg bg-gray-100 p-4">

        <p className="text-gray-700">
          {transcript || "Transcript will appear here..."}
        </p>

      </div>

    </div>
  );
}