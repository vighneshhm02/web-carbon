import { useEffect, useState } from 'react';

const Loader = ({ messages }) => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    if (!messages || messages.length === 0) {
      return () => {};
    }

    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 3000);

    return () => {
      clearInterval(interval);
    };
  }, [messages]);

  return (
    <div className="fixed inset-0 bg-gray-950 bg-opacity-90 flex flex-col items-center justify-center z-50">
      <div className="w-16 h-16 border-4 border-green-400 border-t-transparent rounded-full animate-spin" />
      <p className="text-green-300 text-lg mt-6 font-medium">
        {messages && messages.length > 0 ? messages[messageIndex] : 'Working...'}
      </p>
    </div>
  );
};

export default Loader;