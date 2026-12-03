import { useState } from 'react'
import CargadorUsuarios from './componentes/CargadorUsuarios';
import BotonCargarUsuarios from './componentes/BotonCargarUsuarios'
import ListaUsuarios from './componentes/ListaUsuarios'
import './App.css'

function App() {

const [usuarios, setUsuarios] = useState([]);
const [peticionActiva, setPeticionActiva] = useState(0);
 

  return (
    <main>
      <div className="cabecera">

   
      <h2>Listado de usuarios</h2>
      <BotonCargarUsuarios alPulsar={() => setPeticionActiva((n) => n + 1)} />
      
      </div>

      <CargadorUsuarios
        peticionActiva={peticionActiva}
        onUsuariosCargados={setUsuarios}
      />
      <ListaUsuarios usuarios={usuarios} />
    </main>
  );
}

export default App
