
import { useState } from 'react';

function ItemClickable() {

  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked(estadoAnterior => !estadoAnterior);
  };

  const clase = isClicked ? 'item item-clicked' : 'item';
  const texto = isClicked ? '¡Clickeado! (Click para revertir)' : 'Haz Clic en Mí';

  return (
    <li className={clase} onClick={handleClick}>
      {texto}
    </li>
  );
}

export default ItemClickable;