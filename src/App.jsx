import { useState } from 'react';
import { bfs, dfs, primeroAlMejor } from './algoritmos/buscarAlgoritmo';
import { SearchTree } from './componentes/arbolCreado';
import { Results } from './componentes/resultado';
import { InputForm } from './componentes/formulario';
import { Grid } from './componentes/grid';


/**
 * Componente principal de la aplicación
 * Gestiona todo el flujo de la búsqueda del tesoro
 */
function App() {
  // Configuración del juego
  const GRID_SIZE = 5;
  
  // Obstáculos fijos en la cuadrícula
  // Estos están predefinidos y no cambian
  const OBSTÁCULOS = [
    { x: 1, y: 1 },
    { x: 1, y: 3 },
    { x: 3, y: 2 },
    { x: 4, y: 4 }
  ];

  // Estados
  const [inicio, setInicio] = useState(null);
  const [objetivo, setObjetivo] = useState(null);
  const [resultadoBFS, setResultadoBFS] = useState(null);
  const [resultadoDFS, setResultadoDFS] = useState(null);
  const [resultadoPAM, setResultadoPAM] = useState(null);

  // Función para manejar la búsqueda
  const handleSearch = (inicioUser, objetivoUser) => {
    setInicio(inicioUser);
    setObjetivo(objetivoUser);

    // Ejecutar ambos algoritmos
    const bfsResult = bfs(inicioUser, objetivoUser, GRID_SIZE, OBSTÁCULOS);
    const dfsResult = dfs(inicioUser, objetivoUser, GRID_SIZE, OBSTÁCULOS);
    const pamResult = primeroAlMejor(inicioUser, objetivoUser, GRID_SIZE, OBSTÁCULOS);

    setResultadoBFS(bfsResult);
    setResultadoDFS(dfsResult);
    setResultadoPAM(pamResult);
  };

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Encabezado */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            BÚSQUEDA DEL TESORO
          </h1>
        </header>

        {/* Formulario de entrada */}
        <div className="mb-8">
          <InputForm 
            gridSize={GRID_SIZE}
            obstáculos={OBSTÁCULOS}
            onSearch={handleSearch}
          />
        </div>

        {/* Resultados */}
        {inicio && objetivo && resultadoBFS && resultadoDFS && resultadoPAM ? (
          <div className="space-y-8">
            {/* Comparación de resultados */}
            <Results 
              resultadoBFS={resultadoBFS}
              resultadoDFS={resultadoDFS}
              resultadoPAM={resultadoPAM}
            />

            {/* Cuadrículas de visualización */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Grid BFS */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <Grid
                  gridSize={GRID_SIZE}
                  inicio={inicio}
                  objetivo={objetivo}
                  obstáculos={OBSTÁCULOS}
                  camino={resultadoBFS.camino}
                  ordenExploración={resultadoBFS.ordenExploración}
                  algoritmo="BFS"
                />
              </div>

              {/* Grid DFS */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <Grid
                  gridSize={GRID_SIZE}
                  inicio={inicio}
                  objetivo={objetivo}
                  obstáculos={OBSTÁCULOS}
                  camino={resultadoDFS.camino}
                  ordenExploración={resultadoDFS.ordenExploración}
                  algoritmo="DFS"
                />
              </div>

              {/* Grid Primero al Mejor */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <Grid
                  gridSize={GRID_SIZE}
                  inicio={inicio}
                  objetivo={objetivo}
                  obstáculos={OBSTÁCULOS}
                  camino={resultadoPAM.camino}
                  ordenExploración={resultadoPAM.ordenExploración}
                  algoritmo="Primero al Mejor"
                />
              </div>
            </div>

            {/* Árboles de búsqueda */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Árbol BFS */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <SearchTree 
                  árbolBúsqueda={resultadoBFS.árbolBúsqueda}
                  gridSize={GRID_SIZE}
                  titulo="BFS"
                />
              </div>

              {/* Árbol DFS */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <SearchTree 
                  árbolBúsqueda={resultadoDFS.árbolBúsqueda}
                  gridSize={GRID_SIZE}
                  titulo="DFS"
                />
              </div>

              {/* Árbol Primero al Mejor */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <SearchTree 
                  árbolBúsqueda={resultadoPAM.árbolBúsqueda}
                  gridSize={GRID_SIZE}
                  titulo="Primero al Mejor"
                />
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default App;