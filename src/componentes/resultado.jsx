/**
 * Componente para mostrar y comparar los resultados de ambos algoritmos
 */

import { coordToLetter } from '../utils/coordenadas';

export const Results = ({ resultadoBFS, resultadoDFS }) => {
  const compare = (bfs, dfs) => {
    if (bfs.pasos === Infinity && dfs.pasos === Infinity) {
      return { ganador: 'Empate', razon: 'Ninguno encontró camino' };
    }
    if (bfs.pasos === Infinity) {
      return { ganador: 'DFS', razon: 'BFS no encontró camino' };
    }
    if (dfs.pasos === Infinity) {
      return { ganador: 'BFS', razon: 'DFS no encontró camino' };
    }
    if (bfs.pasos < dfs.pasos) {
      return { ganador: 'BFS', razon: `Encontró el camino en ${bfs.pasos} pasos vs ${dfs.pasos} de DFS` };
    }
    if (dfs.pasos < bfs.pasos) {
      return { ganador: 'DFS', razon: `Encontró el camino en ${dfs.pasos} pasos vs ${bfs.pasos} de BFS` };
    }
    return { ganador: 'Empate', razon: 'Ambos encontraron el camino en el mismo número de pasos' };
  };

  const comparison = compare(resultadoBFS, resultadoDFS);
  const bfsEncontróCamino = resultadoBFS.pasos !== Infinity;
  const dfsEncontróCamino = resultadoDFS.pasos !== Infinity;

  return (
    <div className="space-y-6">
      {/* Resultados individuales */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* BFS */}
        <div className="p-6 bg-white rounded-lg border-2 border-purple-400">
          <h4 className="text-lg font-bold mb-4 text-purple-700">BFS (Búsqueda por Anchura)</h4>
          
          <div className="space-y-3">
            <div className="p-3 bg-white rounded ">
              <p className="text-sm text-gray-600">Camino encontrado:</p>
              <p className="font-bold">
                {bfsEncontróCamino ? 'Sí' : 'No'}
              </p>
            </div>

            <div className="p-3 bg-white rounded ">
              <p className="text-sm text-gray-600">Número de pasos:</p>
              <p className="font-bold text-2xl">
                {resultadoBFS.pasos === Infinity ? 'No disponible' : resultadoBFS.pasos}
              </p>
            </div>

            <div className="p-3 bg-white rounded ">
              <p className="text-sm text-gray-600">Nodos explorados:</p>
              <p className="font-bold text-2xl">
                {resultadoBFS.ordenExploración.length}
              </p>
            </div>

            <div className="p-3 bg-white rounded ">
              <p className="text-sm text-gray-600">Ruta:</p>
              <p className="font-mono text-lg font-bold mt-1 break-words text-purple-600">
                {resultadoBFS.camino.length > 0
                  ? resultadoBFS.camino.map(p => coordToLetter(p.x, p.y)).join(' → ')
                  : 'No hay ruta'}
              </p>
            </div>
          </div>
        </div>

        {/* DFS */}
        <div className="p-6 bg-white rounded-lg border-2 border-purple-400">
          <h4 className="text-lg font-bold mb-4 text-purple-700">DFS (Búsqueda por Profundidad)</h4>
          
          <div className="space-y-3">
            <div className="p-3 bg-white rounded ">
              <p className="text-sm text-gray-600">Camino encontrado:</p>
              <p className="font-bold">
                {dfsEncontróCamino ? 'Sí' : 'No'}
              </p>
            </div>

            <div className="p-3 bg-white rounded ">
              <p className="text-sm text-gray-600">Número de pasos:</p>
              <p className="font-bold text-2xl">
                {resultadoDFS.pasos === Infinity ? 'No disponible' : resultadoDFS.pasos}
              </p>
            </div>

            <div className="p-3 bg-white rounded ">
              <p className="text-sm text-gray-600">Nodos explorados:</p>
              <p className="font-bold text-2xl">
                {resultadoDFS.ordenExploración.length}
              </p>
            </div>

            <div className="p-3 bg-white rounded ">
              <p className="text-sm text-gray-600">Ruta:</p>
              <p className="font-mono text-lg font-bold mt-1 break-words text-purple-600">
                {resultadoDFS.camino.length > 0
                  ? resultadoDFS.camino.map(p => coordToLetter(p.x, p.y)).join(' → ')
                  : 'No hay ruta'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};