
import { useState } from 'react';

function ListaResizable() {

  const [isLarge, setIsLarge] = useState(false);


  const claseLista = isLarge ? 'lista-resizable lista-grande' : 'lista-resizable';

  return (
    // 3. MANTIK (Fragment): Buton ve listeyi
    //    bir kapsayıcıya almamız gerekiyor (Día 10'daki hata gibi).
    <>
      <button 
        className="btn btn-inactivo"
        onClick={() => setIsLarge(estado => !estado)}
      >
        {isLarge ? 'Hacer Pequeño' : 'Hacer Grande'}
      </button>

      <ul className={claseLista}>
        <li>Elemento A</li>
        <li>Elemento B</li>
        <li>Elemento C</li>
      </ul>
    </>
  );
}

export default ListaResizable;