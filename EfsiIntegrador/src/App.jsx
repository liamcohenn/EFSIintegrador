import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import EventosList from './pages/EventosList';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EventosList />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
