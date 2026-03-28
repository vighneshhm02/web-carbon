import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Results from './pages/Results.jsx';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/results/:id" element={<Results />} />
    </Routes>
  );
};

export default App;