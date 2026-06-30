interface AudioPlayerProps {
  src: string;
}

export default function AudioPlayer({
  src,
}: AudioPlayerProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-4 text-xl font-semibold">
        AI Voice Response
      </h2>

      <audio
        controls
        className="w-full"
      >
        <source
          src={src}
          type="audio/mpeg"
        />

        Your browser does not support audio.

      </audio>

    </div>
  );
}