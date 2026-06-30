export default function VoiceControls() {
  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-5 text-xl font-semibold">
        Voice Controls
      </h2>

      <div className="flex gap-4">

        <button className="flex-1 rounded-lg bg-green-600 py-3 text-white">
          🎤 Start
        </button>

        <button className="flex-1 rounded-lg bg-red-600 py-3 text-white">
          ⏹ Stop
        </button>

      </div>

    </div>
  );
}