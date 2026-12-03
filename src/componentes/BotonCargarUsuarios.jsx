function BotonCargarUsuarios({ alPulsar, texto = 'Mostrar usuarios' }) {
  return (
    <button type="button" className="btn-cargar" onClick={alPulsar}>
      {texto}
    </button>
  );
}

export default BotonCargarUsuarios;