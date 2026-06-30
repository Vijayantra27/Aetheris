interface TopicInputProps {
  topic: string;
  setTopic: (value: string) => void;
}

export default function TopicInput({
  topic,
  setTopic,
}: TopicInputProps) {
  return (
    <input
      type="text"
      value={topic}
      onChange={(e) => setTopic(e.target.value)}
      placeholder="Enter a topic..."
      className="w-full rounded-lg border border-gray-300 p-4 outline-none focus:border-blue-600"
    />
  );
}