function ListaUsuarios({ usuarios }) {
  return (
    <ul className="lista-usuarios">
      {usuarios.map((u) => (
        <li key={u.id} className="usuario-item">
          <img
            src={u.urlImagen}
            alt={u.nombre}
            className="usuario-avatar"
          />
          <div className="usuario-info">
            <strong className="usuario-nombre">
              {u.nombre} {u.apellidos}
            </strong>
            <span className="usuario-fecha">{u.fechaNacimiento}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ListaUsuarios;