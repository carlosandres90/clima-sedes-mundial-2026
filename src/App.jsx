import React, { useState } from 'react';
import { SEDES_2026 } from './sedes';

const App = () => {
  const [clima, setClima] = useState(null);
  const [loading, setLoading] = useState(false);

  const consultarClima = async (lat, lon) => {
    setLoading(true);
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
    // Usamos /api para que Vercel redirija y evite el CORS
    const url = `/api/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=es`;

    try {
      const resp = await fetch(url);
      const data = await resp.json();
      setClima(data);
    } catch (error) {
      console.error("Error al obtener clima", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Dashboard Sedes Mundial 2026</h1>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '20px' }}>
        {SEDES_2026.map((sede) => (
          <button key={sede.nombre} onClick={() => consultarClima(sede.lat, sede.lon)}>
            {sede.nombre}
          </button>
        ))}
      </div>

      {loading && <p>Cargando clima...</p>}

      {clima && (
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '10px' }}>
          <h2>Clima en {clima.name}</h2>
          <p>Temperatura: {clima.main.temp}°C</p>
          <p>Condición: {clima.weather[0].description}</p>
        </div>
      )}
    </div>
  );
};

export default App;