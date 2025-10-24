// src/components/Servicios.jsx
import React from "react";
import { habitaciones } from "../data/habitaciones"; // Importa el array de objetos

function Servicios() {
  return (
    <div className="container py-5">
      <h2 className="mb-4 text-center">Nuestros Servicios / Habitaciones</h2>
      <div className="row g-4">
        {habitaciones.map((hab) => (
          <div key={hab.id} className="col-md-4">
            <div className="card h-100 shadow-sm">
              {/* Carousel de imágenes */}
              <div
                id={`carousel-${hab.id}`}
                className="carousel slide"
                data-bs-ride="carousel"
              >
                {hab.imagenes.length > 1 && (
                  <div className="carousel-indicators">
                    {hab.imagenes.map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        data-bs-target={`#carousel-${hab.id}`}
                        data-bs-slide-to={index}
                        className={index === 0 ? "active" : ""}
                        aria-current={index === 0 ? "true" : undefined}
                        aria-label={`Slide ${index + 1}`}
                      ></button>
                    ))}
                  </div>
                )}

                <div className="carousel-inner">
                  {hab.imagenes.map((img, index) => (
                    <div
                      key={index}
                      className={`carousel-item ${index === 0 ? "active" : ""}`}
                    >
                      <img
                        src={img}
                        className="d-block w-100"
                        alt={`${hab.nombre} ${index + 1}`}
                      />
                    </div>
                  ))}
                </div>

                {hab.imagenes.length > 1 && (
                  <>
                    <button
                      className="carousel-control-prev"
                      type="button"
                      data-bs-target={`#carousel-${hab.id}`}
                      data-bs-slide="prev"
                    >
                      <span
                        className="carousel-control-prev-icon"
                        aria-hidden="true"
                      ></span>
                      <span className="visually-hidden">Previous</span>
                    </button>
                    <button
                      className="carousel-control-next"
                      type="button"
                      data-bs-target={`#carousel-${hab.id}`}
                      data-bs-slide="next"
                    >
                      <span
                        className="carousel-control-next-icon"
                        aria-hidden="true"
                      ></span>
                      <span className="visually-hidden">Next</span>
                    </button>
                  </>
                )}
              </div>

              {/* Información de la habitación */}
              <div className="card-body">
                <h5 className="card-title">{hab.nombre}</h5>
                <p className="card-text">{hab.descripcion}</p>
                <p className="card-text fw-bold">{hab.precio}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

     
    </div>
  );
}

export default Servicios;
