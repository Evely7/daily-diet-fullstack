import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

export default function MealsList() {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    fetchMeals();
  }, []);

  const fetchMeals = async () => {
    try {
      const res = await api.get('/meals');
      setMeals(res.data);
    } catch (err) {
      console.error(err);
      alert('Erro ao buscar refeições. Talvez precise se registrar (Register).');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Refeições</h2>
      <div style={{ marginBottom: 10 }}>
        <Link to="/register">Registrar usuário</Link> | <Link to="/new">Nova Refeição</Link>
      </div>
      {meals.length === 0 ? <p>Nenhuma refeição encontrada.</p> :
        <ul>
          {meals.map(m => (
            <li key={m.id} style={{ marginBottom: 8 }}>
              <strong>{m.name}</strong> — {new Date(m.date).toLocaleString()} — {m.inDiet ? 'dentro' : 'fora'} da dieta
              {' '}<Link to={`/meals/${m.id}`}>Ver</Link>
            </li>
          ))}
        </ul>
      }
    </div>
  );
}
