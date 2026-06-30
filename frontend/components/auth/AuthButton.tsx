interface AuthButtonProps {
  text: string;
  onClick?: () => void;
}

export default function AuthButton({
  text,
  onClick,
}: AuthButtonProps) {
  return (
    <button
      onClick={onClick}
      className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
    >
      {text}
    </button>
  );
}