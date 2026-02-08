type Props = {
  topics: string[];
  onSelect: (topic: string) => void;
};

export function RecentTopics({ topics, onSelect }: Props) {
  if (topics.length === 0) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 mt-6">
      <h3 className="text-sm font-semibold text-slate-600 mb-2">
        Recent topics
      </h3>
      <div className="flex flex-wrap gap-2">
        {topics.map((t, i) => (
          <button
            key={i}
            onClick={() => onSelect(t)}
            className="px-3 py-1 text-sm bg-slate-100 hover:bg-slate-200 rounded-full"
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}