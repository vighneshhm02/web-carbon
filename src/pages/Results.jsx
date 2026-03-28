import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getScanById } from '../api/carbon.js';
import ScoreCard from '../components/ScoreCard.jsx';
import BreakdownChart from '../components/BreakdownChart.jsx';
import SuggestionsList from '../components/SuggestionsList.jsx';

const Results = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadResult = async () => {
      try {
        setLoading(true);
        const data = await getScanById(id);
        setResult(data);
        setError('');
      } catch (err) {
        setError('Scan not found');
      } finally {
        setLoading(false);
      }
    };

    loadResult();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-green-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center px-4">
        <p className="text-2xl font-semibold mb-4">Scan not found</p>
        <button
          type="button"
          className="bg-green-500 hover:bg-green-400 text-black font-bold px-6 py-3 rounded-lg"
          onClick={() => navigate('/')}
        >
          ← Analyze Another Site
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-8">
      <div className="max-w-5xl mx-auto">
        <button
          type="button"
          className="text-green-400 hover:text-green-300 font-semibold mb-4"
          onClick={() => navigate('/')}
        >
          ← Analyze Another Site
        </button>

        <p className="text-xl text-gray-300 break-all mb-6">{result.url}</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ScoreCard
            grade={result.grade}
            score={result.score}
            co2={result.co2.grams}
            source={result.co2.source}
            isCDN={result.metrics.isCDN}
            isGreenHosting={result.metrics.isGreenHosting}
          />
          <BreakdownChart metrics={result.metrics} />
          <SuggestionsList suggestions={result.suggestions} />
        </div>

        <div className="mt-6 bg-gray-800 rounded-2xl shadow-xl p-6">
          <h2 className="text-lg font-semibold mb-4">Raw Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div className="bg-gray-900 rounded-lg p-3">
              <p className="text-gray-400">Total Bytes</p>
              <p className="text-white font-semibold">{result.metrics.totalBytes}</p>
            </div>
            <div className="bg-gray-900 rounded-lg p-3">
              <p className="text-gray-400">Total Requests</p>
              <p className="text-white font-semibold">{result.metrics.totalRequests}</p>
            </div>
            <div className="bg-gray-900 rounded-lg p-3">
              <p className="text-gray-400">Third-party Scripts</p>
              <p className="text-white font-semibold">{result.metrics.thirdPartyScripts}</p>
            </div>
            <div className="bg-gray-900 rounded-lg p-3">
              <p className="text-gray-400">Image Size</p>
              <p className="text-white font-semibold">{result.metrics.imageSize}</p>
            </div>
            <div className="bg-gray-900 rounded-lg p-3">
              <p className="text-gray-400">Font Size</p>
              <p className="text-white font-semibold">{result.metrics.fontSize}</p>
            </div>
            <div className="bg-gray-900 rounded-lg p-3">
              <p className="text-gray-400">Response Time (ms)</p>
              <p className="text-white font-semibold">{result.metrics.responseTime}</p>
            </div>
            <div className="bg-gray-900 rounded-lg p-3">
              <p className="text-gray-400">CDN Detected</p>
              <p className="text-white font-semibold">{result.metrics.isCDN ? 'Yes' : 'No'}</p>
            </div>
            <div className="bg-gray-900 rounded-lg p-3">
              <p className="text-gray-400">Green Hosting</p>
              <p className="text-white font-semibold">
                {result.metrics.isGreenHosting ? 'Yes' : 'No'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;