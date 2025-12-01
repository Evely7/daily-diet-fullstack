import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function RegisterUser() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/users', { name, email });
      localStorage.setItem('userId', res.data.id);
      alert('Usuário criado e salvo localmente.');
      nav('/');
    } catch (err) {
      alert(err?.response?.data?.error || 'Erro');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Registrar Usuário</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome:</label><br/>
          <input value={name} onChange={e=>setName(e.target.value)} required />
        </div>
        <div>
          <label>Email:</label><br/>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        </div>
        <button type="submit">Criar</button>
      </form>
    </div>
  );
}
