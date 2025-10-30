
import { useState } from 'react';

function BotonInteractivo() {

  const [esActivo, setEsActivo] = useState(false);

  const handleClick = () => {

    setEsActivo(estadoAnterior => !estadoAnterior);
  };


  const claseDelBoton = esActivo ? 'btn btn-activo' : 'btn btn-inactivo';
  const textoDelBoton = esActivo ? 'Activado' : 'Desactivado';

  return (
    <button 
      className={claseDelBoton} 
      onClick={handleClick}
    >
      {textoDelBoton}
    </button>
  );
}

export default BotonInteractivo;