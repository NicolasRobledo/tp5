import React, { useRef, useState, useEffect } from 'react';
import { 
  Container, 
  Card, 
  Form, 
  Alert, 
  Image,
  Badge,
  Button,
  Stack
} from 'react-bootstrap';

const TP2 = () => {
  const [vistaPrevia, setVistaPrevia] = useState('');
  const [metadatos, setMetadatos] = useState(null);
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });
  const [estaArrastrando, setEstaArrastrando] = useState(false);
  const [esTemaOscuro, setEsTemaOscuro] = useState(false);
  
  const entradaArchivoRef = useRef(null);
  const TAM_MAXIMO = 10 * 1024 * 1024;

  // Detectar si el body tiene clase bg-dark
  useEffect(() => {
    setEsTemaOscuro(document.body.classList.contains('bg-dark'));
  }, []);

  const manejarArchivo = (archivo) => {
    if (!archivo.type?.startsWith('image/')) {
      return setMensaje({ texto: 'El archivo seleccionado no es una imagen.', tipo: 'danger' });
    }

    if (archivo.size > TAM_MAXIMO) {
      return setMensaje({ texto: 'La imagen supera el máximo permitido (10 MB).', tipo: 'danger' });
    }

    const lector = new FileReader();
    lector.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        setVistaPrevia(e.target.result);
        setMetadatos({
          nombre: archivo.name,
          tamaño: (archivo.size / 1024).toFixed(1),
          dimensiones: `${img.naturalWidth}×${img.naturalHeight}px`
        });
        setMensaje({ texto: 'Imagen cargada correctamente.', tipo: 'success' });
      };
      img.src = e.target.result;
    };
    lector.onerror = () => setMensaje({ texto: 'Error al leer el archivo.', tipo: 'danger' });
    lector.readAsDataURL(archivo);
  };

  const manejarDrop = (e) => {
    e.preventDefault();
    setEstaArrastrando(false);
    const archivo = e.dataTransfer.files[0];
    if (archivo) manejarArchivo(archivo);
  };

  const limpiarImagen = () => {
    setVistaPrevia('');
    setMetadatos(null);
    setMensaje({ texto: '', tipo: '' });
  };

  return (
    <Container className="py-4">
      <div className="text-center mb-4">
        <h1>Cargador de Imágenes</h1>
        <p className={esTemaOscuro ? "text-light" : "text-muted"}>
          Arrastra o selecciona una imagen (máx. 10MB)
        </p>
      </div>

      <Card className="shadow-sm">
        <Card.Body className="p-4">
          {mensaje.texto && (
            <Alert variant={mensaje.tipo === 'danger' && esTemaOscuro ? 'warning' : mensaje.tipo} className="mb-3">
              {mensaje.texto}
            </Alert>
          )}

          {/* Zona de arrastre */}
          <div
            className={`
              border border-dashed rounded p-5 text-center 
              ${estaArrastrando ? 'border-primary bg-primary bg-opacity-10' : esTemaOscuro ? 'border-light' : 'border-secondary'}
              cursor-pointer
            `}
            onClick={() => entradaArchivoRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setEstaArrastrando(true);
            }}
            onDragLeave={() => setEstaArrastrando(false)}
            onDrop={manejarDrop}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && entradaArchivoRef.current?.click()}
            tabIndex={0}
            role="button"
          >
            <div className="mb-3">
              <i className={`bi bi-image fs-1 ${esTemaOscuro ? 'text-light' : 'text-muted'}`}></i>
            </div>
            <h5 className={esTemaOscuro ? 'text-light' : 'text-muted'}>
              {estaArrastrando ? 'Suelta la imagen aquí' : 'Arrastra una imagen o haz clic'}
            </h5>
            <small className={esTemaOscuro ? 'text-light' : 'text-muted'}>
              JPG, PNG, GIF, WEBP (máximo 10MB)
            </small>
            
            <Form.Control
              type="file"
              ref={entradaArchivoRef}
              onChange={(e) => e.target.files?.[0] && manejarArchivo(e.target.files[0])}
              accept="image/*"
              className="d-none"
            />
          </div>

          {/* Botón de selección alternativa */}
          <div className="text-center mt-3">
            <Button 
              variant={esTemaOscuro ? 'outline-light' : 'outline-primary'} 
              onClick={() => entradaArchivoRef.current?.click()}
            >
              <i className="bi bi-folder2-open me-2"></i>
              Seleccionar archivo
            </Button>
          </div>

          {/* Vista previa */}
          {vistaPrevia && (
            <div className="mt-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className={esTemaOscuro ? 'text-light mb-0' : 'mb-0'}>Vista previa</h5>
                <Button variant="outline-danger" size="sm" onClick={limpiarImagen}>
                  <i className="bi bi-x-circle me-1"></i>
                  Eliminar
                </Button>
              </div>
              
              <div className="text-center">
                <Image 
                  src={vistaPrevia} 
                  alt="Vista previa" 
                  fluid 
                  rounded 
                  className="shadow-sm"
                  style={{ maxHeight: '250px' }}
                />
              </div>

              {metadatos && (
                <Stack direction="horizontal" gap={2} className="flex-wrap mt-3">
                  <Badge bg={esTemaOscuro ? 'secondary' : 'light'} text={esTemaOscuro ? 'light' : 'dark'}>
                    <i className="bi bi-file-text me-1"></i>
                    {metadatos.nombre}
                  </Badge>
                  <Badge bg={esTemaOscuro ? 'secondary' : 'light'} text={esTemaOscuro ? 'light' : 'dark'}>
                    <i className="bi bi-hdd me-1"></i>
                    {metadatos.tamaño} KB
                  </Badge>
                  <Badge bg={esTemaOscuro ? 'secondary' : 'light'} text={esTemaOscuro ? 'light' : 'dark'}>
                    <i className="bi bi-arrows-fullscreen me-1"></i>
                    {metadatos.dimensiones}
                  </Badge>
                </Stack>
              )}
            </div>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default TP2;

