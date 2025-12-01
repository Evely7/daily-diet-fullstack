import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function NewMeal() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [inDiet, setInDiet] = useState(true);
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const iso = new Date(date + 'T' + time).toISOString();
    try {
      await api.post('/meals', { name, description, date: iso, inDiet });
      nav('/');
    } catch (err) {
      alert(err?.response?.data?.error || 'Erro');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Nova Refeição</h2>
      <form onSubmit={handleSubmit}>
        <div><label>Nome:</label><br/><input value={name} onChange={e=>setName(e.target.value)} required /></div>
        <div><label>Descrição:</label><br/><textarea value={description} onChange={e=>setDescription(e.target.value)} /></div>
        <div>
          <label>Data:</label><br/>
          <input type="date" value={date} onChange={e=>setDate(e.target.value)} required />
          <input type="time" value={time} onChange={e=>setTime(e.target.value)} required />
        </div>
        <div>
          <label>Dentro da dieta?</label><br/>
          <label><input type="radio" checked={inDiet===true} onChange={()=>setInDiet(true)} /> Sim</label>
          <label style={{ marginLeft:10 }}><input type="radio" checked={inDiet===false} onChange={()=>setInDiet(false)} /> Não</label>
        </div>
        <button type="submit">Criar</button>
      </form>
    </div>
  );
}
