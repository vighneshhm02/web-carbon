import { useState } from 'react';

const URLInput = ({ onSubmit, loading }) => {
  const [url, setURL] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    try {
      new URL(url);
      setError('');
      await onSubmit(url);
    } catch (err) {
      setError('Please enter a valid URL including https://');
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="flex flex-col md:flex-row gap-3">
        <input
          type="text"
          className="flex-1 bg-gray-800 border border-gray-600 text-white rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
          placeholder="https://example.com"
          value={url}
          onChange={(event) => setURL(event.target.value)}
        />
        <button
          type="button"
          className="bg-green-500 hover:bg-green-400 text-black font-bold px-6 py-3 rounded-lg disabled:opacity-60 disabled:cursor-not-allowed"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Scanning...' : 'Scan Website'}
        </button>
      </div>
      {error ? <p className="text-red-400 mt-2 text-sm">{error}</p> : null}
    </div>
  );
};

export default URLInput;