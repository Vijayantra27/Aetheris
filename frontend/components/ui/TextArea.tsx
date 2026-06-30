interface TextAreaProps {
  placeholder?: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => void;
}

export default function TextArea({
  placeholder,
  value,
  onChange,
}: TextAreaProps) {
  return (
    <textarea
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      className="h-40 w-full rounded-lg border border-gray-300 p-4 outline-none focus:border-blue-500"
    />
  );
}