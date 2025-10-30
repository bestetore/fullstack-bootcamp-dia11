// src/App.jsx
import './App.css';
import BotonInteractivo from './components/BotonInteractivo.jsx';
import CajaInteractiva from './components/CajaInteractiva.jsx';
import ListaClickable from './components/ListaClickable.jsx';
import ListaHover from './components/ListaHover.jsx';
import ListaResizable from './components/ListaResizable.jsx';

function App() {
  return (
    <div>
      <h1>Día 11: UseState + Clases</h1>
      
      {/* --- Nivel 1 Kartları --- */}
      <div className="card">
        <h2>Nivel 1, Görev 1: Botón Dinámico</h2>
        <p>Este botón cambia su clase CSS y texto al hacer clic.</p>
        <BotonInteractivo />
      </div>

      <div className="card">
        <h2>Nivel 1, Görev 2: Caja Interactiva</h2>
        <p>Cambia de color con 'hover' y de borde con 'click'.</p>
        <CajaInteractiva />
      </div>

      <hr />
      
      {/* --- Nivel 2 Kartları --- */}
      <h2>Nivel 2: Comportamientos Dinámicos</h2>
      
      <div className="card">
        <h2>Nivel 2, Görev 1: Lista (State en Hijo)</h2>
        <p>Cada <code>&lt;li&gt;</code> maneja su propio estado.</p>
        <ListaClickable />
      </div>
      
      <div className="card">
        <h2>Nivel 2, Görev 2: Lista (State en Padre)</h2>
        <p>Pasa el mouse sobre la lista <code>&lt;ul&gt;</code>.</p>
        <ListaHover />
      </div>

      <div className="card">
        <h2>Nivel 2, Görev 3: Lista Resizable (Botón)</h2>
        <p>Controla el tamaño de la lista con el botón.</p>
        <ListaResizable />
      </div>

    </div>
  );
}

export default App;