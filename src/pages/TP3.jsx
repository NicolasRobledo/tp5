import React, { useState } from "react";
import emailjs from "@emailjs/browser";

const TP3 = () => {
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nombre || !form.email || !form.mensaje) {
      alert("Por favor, complete todos los campos.");
      return;
    }

    setIsSubmitting(true);

emailjs.send(
  "service_m96hs2n",   // Service ID
  "template_1jbnu0a",  // Template ID
  form,                 // Datos a enviar
  "m_bzGgP-My8vdGMAx"  // Public Key
      )
      .then(() => {
        setSent(true);
        setForm({ nombre: "", email: "", mensaje: "" });
        setIsSubmitting(false);
      })
      .catch((err) => {
        console.error(err);
        alert("Error al enviar el mensaje");
        setIsSubmitting(false);
      });
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="text-center mb-4">
            <h1 className="text-primary">TP3</h1>
            <p className="text-muted">Formulario de contacto</p>
          </div>

          {sent && (
            <div className="alert alert-success text-center" role="alert">
              Mensaje enviado correctamente
            </div>
          )}

          <div className="card shadow-sm">
            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-medium">Nombre</label>
                  <input
                    type="text"
                    className="form-control"
                    name="nombre"
                    value={form.nombre}
                    onChange={handleChange}
                  />
                </div>
                
                <div className="mb-3">
                  <label className="form-label fw-medium">Correo</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
                
                <div className="mb-4">
                  <label className="form-label fw-medium">Mensaje</label>
                  <textarea
                    className="form-control"
                    name="mensaje"
                    rows="4"
                    value={form.mensaje}
                    onChange={handleChange}
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  className="btn btn-primary w-100 py-2"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
       {/* Mapa con marcador */}
      <h3 className="mt-5 mb-3 text-center">Nuestra Ubicación</h3>
      <div className="map-container mb-5" style={{ height: "400px" }}>
        <iframe
          src="https://www.google.com/maps?q=-24.7868,-65.41212&hl=es&z=15&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Ubicación del Hotel"
        ></iframe>
      </div>
    </div>
    
  );
};

export default TP3;
