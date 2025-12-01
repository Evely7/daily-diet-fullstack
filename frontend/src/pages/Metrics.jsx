import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Metrics() {
  const [metrics, setMetrics] = useState(null);

  useEffect(() => {
    api.get('/meals/metrics').then(res => setMetrics(res.data)).catch(err => {
      console.error(err);
      alert('Erro ao buscar métricas. Verifique se está registrado.');
    });
  }, []);

  if (!metrics) return <div style={{ padding: 20 }}>Carregando métricas...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Métricas</h2>
      <ul>
        <li>Total de refeições: {metrics.totalMeals}</li>
        <li>Dentro da dieta: {metrics.totalInDiet}</li>
        <li>Fora da dieta: {metrics.totalOutDiet}</li>
        <li>Melhor sequência dentro da dieta: {metrics.bestStreakInDiet}</li>
      </ul>
    </div>
  );
}
