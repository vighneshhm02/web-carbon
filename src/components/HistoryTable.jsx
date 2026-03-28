const gradeColorMap = {
  A: 'bg-green-500/20 text-green-300',
  B: 'bg-lime-500/20 text-lime-300',
  C: 'bg-yellow-500/20 text-yellow-300',
  D: 'bg-orange-500/20 text-orange-300',
  E: 'bg-red-500/20 text-red-300',
  F: 'bg-red-800/30 text-red-400'
};

const truncateURL = (url) => {
  if (url.length <= 40) {
    return url;
  }
  return `${url.slice(0, 40)}...`;
};

const HistoryTable = ({ history, onRowClick }) => {
  if (!history || history.length === 0) {
    return (
      <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-xl p-8">
        <p className="text-gray-400 text-center">No scans yet. Enter a URL above to get started.</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-900 text-gray-300 text-sm">
            <tr>
              <th className="px-4 py-3">URL</th>
              <th className="px-4 py-3">Grade</th>
              <th className="px-4 py-3">CO₂ (g)</th>
              <th className="px-4 py-3">Score</th>
              <th className="px-4 py-3">Scanned At</th>
            </tr>
          </thead>
          <tbody>
            {history.map((scan) => (
              <tr
                key={scan._id}
                className="cursor-pointer hover:bg-gray-700 border-t border-gray-700"
                onClick={() => onRowClick(scan._id)}
              >
                <td className="px-4 py-3 text-gray-200">{truncateURL(scan.url)}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex px-2 py-1 rounded-full text-xs font-bold ${gradeColorMap[scan.grade] || 'bg-gray-700 text-gray-200'}`}
                  >
                    {scan.grade}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-200">{scan.co2?.grams ?? 0}</td>
                <td className="px-4 py-3 text-gray-200">{scan.score}</td>
                <td className="px-4 py-3 text-gray-400">
                  {new Date(scan.scannedAt).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HistoryTable;