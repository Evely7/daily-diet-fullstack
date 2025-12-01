import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useParams, Link, useNavigate } from 'react-router-dom';

export default function MealView() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    api.get(`/meals/${id}`)
      .then(res => setMeal(res.data))
      .catch(err => {
        alert(err?.response?.data?.error || 'Erro');
        nav('/');
      });
  }, [id]);

  const handleDelete = async () => {
    if (!confirm('Apagar essa refeição?')) return;
    await api.delete(`/meals/${id}`);
    nav('/');
  };

  if (!meal) return <div>Carregando...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>{meal.name}</h2>

      {}
      <p><strong>Usuário:</strong> {meal.user?.name || "Não informado"}</p>

      <p>{meal.description}</p>
      <p>Data: {new Date(meal.date).toLocaleString()}</p>
      <p>Estado: {meal.inDiet ? 'Dentro da dieta' : 'Fora da dieta'}</p>
      <div>
        <Link to={`/meals/${id}/edit`}>Editar</Link> |{' '}
        <button onClick={handleDelete}>Apagar</button>
      </div>
    </div>
  );
}
