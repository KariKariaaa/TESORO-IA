/**
 * Componente para mostrar y comparar los resultados de los tres algoritmos
 */

import { coordToLetter } from '../utils/coordenadas';

export const Results = ({ resultadoBFS, resultadoDFS, resultadoPAM }) => {
  const compare = (bfs, dfs, pam) => {
    const resultados = [
      { valor: bfs.pasos, nombre: 'BFS' },
      { valor: dfs.pasos, nombre: 'DFS' },
      { valor: pam.pasos, nombre: 'Primero al Mejor' }
    ];

    const encontrados = resultados.filter(r => r.valor !== Infinity);
    
    if (encontrados.length === 0) {
      return { ganador: 'Ninguno', razon: 'Ningún algoritmo encontró camino' };
    }

    const minimo = Math.min(...encontrados.map(r => r.valor));
    const ganadores = encontrados.filter(r => r.valor === minimo);

    if (ganadores.length > 1) {
      return { 
        ganador: ganadores.map(g => g.nombre).join(' y '), 
        razon: `Empatados con ${minimo} pasos`
      };
    }

    return { 
      ganador: ganadores[0].nombre, 
      razon: `Encontró el camino en ${minimo} pasos (el mejor resultado)`
    };
  };

  const comparison = compare(resultadoBFS, resultadoDFS, resultadoPAM);
  const bfsEncontróCamino = resultadoBFS.pasos !== Infinity;
  const dfsEncontróCamino = resultadoDFS.pasos !== Infinity;
  const pamEncontróCamino = resultadoPAM.pasos !== Infinity;

  return (
    <div className="space-y-6">
      {/* Resultados individuales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* BFS */}
        <div className="p-6 bg-white rounded-lg border-2 border-gray-300">
          <h4 className="text-lg font-bold mb-4">BFS</h4>
          
          <div className="space-y-3">
            <div className="p-3 bg-white rounded">
              <p className="text-sm text-gray-600">Camino encontrado:</p>
              <p className="font-bold">
                {bfsEncontróCamino ? 'Sí' : 'No'}
              </p>
            </div>

            <div className="p-3 bg-white rounded">
              <p className="text-sm text-gray-600">Número de pasos:</p>
              <p className="font-bold text-2xl">
                {resultadoBFS.pasos === Infinity ? 'No disponible' : resultadoBFS.pasos}
              </p>
            </div>

            <div className="p-3 bg-white rounded">
              <p className="text-sm text-gray-600">Nodos explorados:</p>
              <p className="font-bold text-2xl">
                {resultadoBFS.ordenExploración.length}
              </p>
            </div>

            <div className="p-3 bg-white rounded">
              <p className="text-sm text-gray-600">Ruta:</p>
              <p className="font-mono text-lg font-bold mt-1 break-words">
                {resultadoBFS.camino.length > 0
                  ? resultadoBFS.camino.map(p => coordToLetter(p.x, p.y)).join(' → ')
                  : 'No hay ruta'}
              </p>
            </div>
          </div>
        </div>

        {/* DFS */}
        <div className="p-6 bg-white rounded-lg border-2 border-gray-300">
          <h4 className="text-lg font-bold mb-4">DFS</h4>
          
          <div className="space-y-3">
            <div className="p-3 bg-white rounded">
              <p className="text-sm text-gray-600">Camino encontrado:</p>
              <p className="font-bold">
                {dfsEncontróCamino ? 'Sí' : 'No'}
              </p>
            </div>

            <div className="p-3 bg-white rounded">
              <p className="text-sm text-gray-600">Número de pasos:</p>
              <p className="font-bold text-2xl">
                {resultadoDFS.pasos === Infinity ? 'No disponible' : resultadoDFS.pasos}
              </p>
            </div>

            <div className="p-3 bg-white rounded">
              <p className="text-sm text-gray-600">Nodos explorados:</p>
              <p className="font-bold text-2xl">
                {resultadoDFS.ordenExploración.length}
              </p>
            </div>

            <div className="p-3 bg-white rounded">
              <p className="text-sm text-gray-600">Ruta:</p>
              <p className="font-mono text-lg font-bold mt-1 break-words">
                {resultadoDFS.camino.length > 0
                  ? resultadoDFS.camino.map(p => coordToLetter(p.x, p.y)).join(' → ')
                  : 'No hay ruta'}
              </p>
            </div>
          </div>
        </div>

        {/* Primero al Mejor */}
        <div className="p-6 bg-white rounded-lg border-2 border-gray-300">
          <h4 className="text-lg font-bold mb-4">Primero al Mejor</h4>
          
          <div className="space-y-3">
            <div className="p-3 bg-white rounded">
              <p className="text-sm text-gray-600">Camino encontrado:</p>
              <p className="font-bold">
                {pamEncontróCamino ? 'Sí' : 'No'}
              </p>
            </div>

            <div className="p-3 bg-white rounded">
              <p className="text-sm text-gray-600">Número de pasos:</p>
              <p className="font-bold text-2xl">
                {resultadoPAM.pasos === Infinity ? 'No disponible' : resultadoPAM.pasos}
              </p>
            </div>

            <div className="p-3 bg-white rounded">
              <p className="text-sm text-gray-600">Nodos explorados:</p>
              <p className="font-bold text-2xl">
                {resultadoPAM.ordenExploración.length}
              </p>
            </div>

            <div className="p-3 bg-white rounded">
              <p className="text-sm text-gray-600">Ruta:</p>
              <p className="font-mono text-lg font-bold mt-1 break-words">
                {resultadoPAM.camino.length > 0
                  ? resultadoPAM.camino.map(p => coordToLetter(p.x, p.y)).join(' → ')
                  : 'No hay ruta'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};