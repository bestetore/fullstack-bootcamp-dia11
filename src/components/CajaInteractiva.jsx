
import { useState } from 'react';

function CajaInteractiva() {

  const [isHovered, setIsHovered] = useState(false); // Mouse için
  const [isClicked, setIsClicked] = useState(false); // Tıklama için


  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);


  const handleClick = () => setIsClicked(estadoAnterior => !estadoAnterior);

 
  let clases = 'caja'; 

  if (isHovered) {
    clases += ' hovered'; 
  }

  if (isClicked) {
    clases += ' clicked'; 
  }


  return (
    <div 
      className={clases}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      <p>¡Interactúa conmigo!</p>
      <p>{isHovered ? 'Mouse sobre mí' : 'Mouse fuera'}</p>
      <p>{isClicked ? 'Clickeado' : 'No clickeado'}</p>
    </div>
  );
}

export default CajaInteractiva;