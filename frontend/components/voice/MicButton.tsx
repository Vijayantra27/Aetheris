interface MicButtonProps {
  listening: boolean;
  onClick: () => void;
}

export default function MicButton({
  listening,
  onClick,
}: MicButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex h-20 w-20 items-center justify-center rounded-full text-3xl text-white transition ${
        listening
          ? "bg-red-600 animate-pulse"
          : "bg-blue-600 hover:bg-blue-700"
      }`}
    >
      🎤
    </button>
  );
}