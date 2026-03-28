const gradeColorMap = {
  A: 'text-green-400',
  B: 'text-lime-400',
  C: 'text-yellow-400',
  D: 'text-orange-400',
  E: 'text-red-400',
  F: 'text-red-700'
};

const ScoreCard = ({ grade, score, co2, source, isCDN, isGreenHosting }) => {
  const gradeColor = gradeColorMap[grade] || 'text-gray-300';

  return (
    <div className="bg-gray-800 rounded-2xl p-8 text-center shadow-xl h-full">
      <div className={`text-9xl font-black ${gradeColor}`}>{grade}</div>
      <p className="text-2xl text-white font-bold mt-4">{score}/100</p>
      <p className="text-gray-300 mt-2">{co2}g CO₂ per visit</p>
      <p className="text-xs text-gray-500 mt-3">
        {source === 'api' ? 'Via Website Carbon API' : 'Via Estimated Formula'}
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {isCDN ? (
          <span className="bg-blue-900 text-blue-200 text-xs px-3 py-1 rounded-full">
            CDN Detected ✓
          </span>
        ) : null}
        {isGreenHosting ? (
          <span className="bg-green-900 text-green-200 text-xs px-3 py-1 rounded-full">
            Green Hosting ✓
          </span>
        ) : null}
      </div>
    </div>
  );
};

export default ScoreCard;