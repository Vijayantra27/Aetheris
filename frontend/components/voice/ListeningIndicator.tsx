interface ListeningIndicatorProps {
  listening: boolean;
}

export default function ListeningIndicator({
  listening,
}: ListeningIndicatorProps) {
  return (
    <div className="flex items-center gap-3">

      <div
        className={`h-4 w-4 rounded-full ${
          listening
            ? "animate-ping bg-green-500"
            : "bg-gray-400"
        }`}
      />

      <span className="font-medium">
        {listening
          ? "Listening..."
          : "Microphone Off"}
      </span>

    </div>
  );
}