import { useEffect } from 'react';

function CargadorUsuarios({ peticionActiva, onUsuariosCargados }) {
  useEffect(() => {
    if (peticionActiva === 0) return;

    fetch('http://localhost:3000/api/usuarios')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`La API respondió con estado ${res.status}`);
        }
        return res.json();
      })
      .then((datos) => onUsuariosCargados(datos))
      .catch((error) => {
        console.error('No se pudieron cargar los usuarios:', error);
      });
  }, [peticionActiva, onUsuariosCargados]);

  return null;
}

export default CargadorUsuarios;