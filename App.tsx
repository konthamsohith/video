import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './src/pages/Home';
import { Dashboard } from './src/pages/Dashboard';
import { EditorWorkspace } from './src/pages/EditorWorkspace';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/editor/:id" element={<EditorWorkspace />} />
      </Routes>
    </Router>
  );
}
