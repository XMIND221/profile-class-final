import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MovieList from './components/MovieList';
import MovieDescription from './components/MovieDescription';

function App() {
  return (
    <Router>
      <div className="App">
        <h1>🎬 Mon App de Films</h1>
        <Routes>
          <Route path="/" element={<MovieList />} />
          <Route path="/description/:id" element={<MovieDescription />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
