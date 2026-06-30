interface TopicSuggestionsProps {
  topics: string[];
  onSelect: (topic: string) => void;
}

export default function TopicSuggestions({
  topics,
  onSelect,
}: TopicSuggestionsProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-5 text-xl font-semibold">
        Suggested Topics
      </h2>

      <div className="flex flex-wrap gap-3">

        {topics.map((topic) => (
          <button
            key={topic}
            onClick={() => onSelect(topic)}
            className="rounded-full bg-blue-100 px-4 py-2 text-blue-700 hover:bg-blue-600 hover:text-white"
          >
            {topic}
          </button>
        ))}

      </div>

    </div>
  );
}