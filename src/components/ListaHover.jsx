
import { useState } from 'react';

function ListaHover() {

  const [isHovered, setIsHovered] = useState(false);

  const claseLista = isHovered ? 'lista-hover lista-hover-activa' : 'lista-hover';

  return (

    <ul
      className={claseLista}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <li>Elemento 1</li>
      <li>Elemento 2</li>
      <li>Elemento 3</li>
    </ul>
  );
}

export default ListaHover;