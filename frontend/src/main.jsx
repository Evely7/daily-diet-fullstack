import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import RegisterUser from './pages/RegisterUser';
import MealsList from './pages/MealsList';
import MealView from './pages/MealView';
import NewMeal from './pages/NewMeal';
import EditMeal from './pages/EditMeal';
import Metrics from './pages/Metrics';

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: 10, borderBottom: '1px solid #ccc' }}>
        <Link to="/" style={{ marginRight: 10 }}>Home</Link>
        <Link to="/new" style={{ marginRight: 10 }}>Nova Refeição</Link>
        <Link to="/metrics">Métricas</Link>
      </nav>
      <Routes>
        <Route path="/" element={<MealsList />} />
        <Route path="/register" element={<RegisterUser />} />
        <Route path="/new" element={<NewMeal />} />
        <Route path="/meals/:id" element={<MealView />} />
        <Route path="/meals/:id/edit" element={<EditMeal />} />
        <Route path="/metrics" element={<Metrics />} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);
