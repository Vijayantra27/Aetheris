export default function VoiceWave() {
  return (
    <div className="flex items-end justify-center gap-1">

      {Array.from({ length: 20 }).map((_, index) => (
        <div
          key={index}
          className="h-10 w-1 animate-pulse rounded bg-green-500"
        />
      ))}

    </div>
  );
}