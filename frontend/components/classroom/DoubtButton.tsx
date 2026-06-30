interface DoubtButtonProps {
  onClick: () => void;
}

export default function DoubtButton({
  onClick,
}: DoubtButtonProps) {
  return (
    <button
      onClick={onClick}
      className="w-full rounded-xl bg-yellow-500 py-4 text-lg font-semibold text-white hover:bg-yellow-600"
    >
      ✋ I Have a Doubt
    </button>
  );
}