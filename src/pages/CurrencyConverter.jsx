import React, { useState, useEffect } from 'react';

const CurrencyConverter = () => {
  const [cotizaciones, setCotizaciones] = useState([]); // array vacío inicial
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const BANDERA_USA = 'https://flagcdn.com/us.svg';

  useEffect(() => {
    const fetchCotizaciones = async () => {
      try {
        setLoading(true);
        const res = await fetch('https://dolarapi.com/v1/dolares');
        if (!res.ok) throw new Error('Error en la respuesta de la API');
        const data = await res.json();
        setCotizaciones(data); // llenamos el array con los datos de la API
        setError(null);
      } catch (err) {
        console.error(err);
        setError('No se pudieron cargar las cotizaciones');
        setCotizaciones([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCotizaciones();
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Cotización del Dólar vs Peso Argentino</h2>

      {error && <div className="alert alert-warning text-center">{error}</div>}

      {loading && (
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
          <p className="mt-2">Cargando cotizaciones...</p>
        </div>
      )}

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
        {cotizaciones.map((c) => (
          <div key={c.casa} className="col">
            <div className="card h-100 shadow-sm text-center">
              <img
                src={BANDERA_USA}
                className="card-img-top mx-auto mt-3"
                alt="Dólar"
                style={{ width: '80px', height: '50px', objectFit: 'cover' }}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/80x50?text=Flag';
                }}
              />
              <div className="card-body">
                <h5 className="card-title">{c.nombre}</h5>
                <p className="card-text text-success">
                  Compra: {c.compra.toLocaleString()} ARS
                </p>
                <p className="card-text text-danger">
                  Venta: {c.venta.toLocaleString()} ARS
                </p>
                <small className="text-muted">
                  Actualizado: {new Date(c.fechaActualizacion).toLocaleString()}
                </small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CurrencyConverter;
