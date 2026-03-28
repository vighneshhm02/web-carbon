import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  Cell,
  ResponsiveContainer
} from 'recharts';

const BreakdownChart = ({ metrics }) => {
  const data = [
    { name: 'Images', value: metrics.imageSize },
    { name: 'Fonts', value: metrics.fontSize },
    {
      name: 'Other',
      value: Math.max(0, metrics.totalBytes - metrics.imageSize - metrics.fontSize)
    }
  ].filter((entry) => entry.value > 0);

  const colorMap = {
    Images: '#f59e0b',
    Fonts: '#8b5cf6',
    Other: '#6b7280'
  };

  return (
    <div className="bg-gray-800 rounded-2xl p-6 shadow-xl h-full">
      <h2 className="text-white text-lg font-semibold mb-4">Payload Breakdown</h2>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={colorMap[entry.name]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `${(value / 1024).toFixed(2)} KB`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-6 text-sm">
        <div className="bg-gray-900 rounded-lg p-3">
          <p className="text-gray-400">Total Size (KB)</p>
          <p className="text-white font-semibold">{(metrics.totalBytes / 1024).toFixed(2)}</p>
        </div>
        <div className="bg-gray-900 rounded-lg p-3">
          <p className="text-gray-400">Total Requests</p>
          <p className="text-white font-semibold">{metrics.totalRequests}</p>
        </div>
        <div className="bg-gray-900 rounded-lg p-3">
          <p className="text-gray-400">Third-party Scripts</p>
          <p className="text-white font-semibold">{metrics.thirdPartyScripts}</p>
        </div>
        <div className="bg-gray-900 rounded-lg p-3">
          <p className="text-gray-400">Response Time (ms)</p>
          <p className="text-white font-semibold">{metrics.responseTime}</p>
        </div>
      </div>
    </div>
  );
};

export default BreakdownChart;