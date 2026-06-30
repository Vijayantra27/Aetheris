interface GenerateButtonProps {
  onClick: () => void;
  loading?: boolean;
}

export default function GenerateButton({
  onClick,
  loading = false,
}: GenerateButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="rounded-lg bg-blue-600 px-8 py-3 text-white hover:bg-blue-700 disabled:bg-gray-400"
    >
      {loading ? "Generating..." : "Generate Lesson"}
    </button>
  );
}