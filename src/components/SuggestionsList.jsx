const SuggestionsList = ({ suggestions }) => {
  return (
    <div className="bg-gray-800 rounded-2xl p-6 shadow-xl h-full">
      <h2 className="text-white text-lg font-semibold mb-4">Suggestions</h2>
      <ul>
        {suggestions.map((suggestion) => {
          const isGreat = suggestion.startsWith('Great job');
          return (
            <li
              key={suggestion}
              className="flex items-start gap-3 py-2 border-b border-gray-700 last:border-0 text-gray-200"
            >
              <span className={isGreat ? 'text-green-400' : 'text-yellow-400'}>
                {isGreat ? '✓' : '⚠'}
              </span>
              <span>{suggestion}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default SuggestionsList;