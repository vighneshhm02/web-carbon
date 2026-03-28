import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { scanURL, getHistory } from '../api/carbon.js';
import URLInput from '../components/URLInput.jsx';
import Loader from '../components/Loader.jsx';
import HistoryTable from '../components/HistoryTable.jsx';

const Home = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [loaderMessages, setLoaderMessages] = useState([]);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const data = await getHistory();
        setHistory(data);
      } catch (err) {
        setError('Unable to load scan history right now.');
      }
    };

    loadHistory();
  }, []);

  const handleSubmit = async (url) => {
    try {
      setError('');
      setLoading(true);
      setLoaderMessages([
        'Launching headless browser...',
        'Crawling page resources...',
        'Measuring data transfer...',
        'Calculating carbon footprint...',
        'Generating sustainability score...'
      ]);

      const result = await scanURL(url);
      navigate(`/results/${result._id}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Scan failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-10">
      <div className="max-w-6xl mx-auto">
        <section className="text-center py-10">
          <h1 className="text-5xl font-black text-green-400">WebCarbon</h1>
          <p className="text-gray-300 mt-3 mb-8">Measure the carbon footprint of any website</p>
          <URLInput onSubmit={handleSubmit} loading={loading} />
          {error ? (
            <div className="mt-4 max-w-3xl mx-auto bg-red-900/30 border border-red-700 text-red-300 px-4 py-3 rounded-lg">
              {error}
            </div>
          ) : null}
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Recent Scans</h2>
          <HistoryTable history={history} onRowClick={(id) => navigate(`/results/${id}`)} />
        </section>
      </div>

      {loading ? <Loader messages={loaderMessages} /> : null}
    </div>
  );
};

export default Home;