/**
 * Componente para mostrar y comparar los resultados de ambos algoritmos
 */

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
      {/* Comparación General */}
      <div className="p-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg border-2 border-purple-300">
        <h3 className="text-xl font-bold mb-4">🏆 Comparación de Resultados</h3>
        <div className="text-center">
          <p className="text-2xl font-bold text-purple-700 mb-2">
            Ganador: <span className="text-purple-900">{comparison.ganador}</span>
          </p>
          <p className="text-lg text-gray-700">{comparison.razon}</p>
        </div>
      </div>

      {/* Resultados individuales */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* BFS */}
        <div className="p-6 bg-blue-50 rounded-lg border-2 border-blue-400">
          <h4 className="text-lg font-bold mb-4 text-blue-700">🔍 BFS (Búsqueda por Anchura)</h4>
          
          <div className="space-y-3">
            <div className="p-3 bg-white rounded border-l-4 border-blue-500">
              <p className="text-sm text-gray-600">Camino encontrado:</p>
              <p className="font-bold">
                {bfsEncontróCamino ? '✅ Sí' : '❌ No'}
              </p>
            </div>

            <div className="p-3 bg-white rounded border-l-4 border-blue-500">
              <p className="text-sm text-gray-600">Número de pasos:</p>
              <p className="font-bold text-2xl">
                {resultadoBFS.pasos === Infinity ? 'No disponible' : resultadoBFS.pasos}
              </p>
            </div>

            <div className="p-3 bg-white rounded border-l-4 border-blue-500">
              <p className="text-sm text-gray-600">Nodos explorados:</p>
              <p className="font-bold text-2xl">
                {resultadoBFS.ordenExploración.length}
              </p>
            </div>

            <div className="p-3 bg-white rounded border-l-4 border-blue-500">
              <p className="text-sm text-gray-600">Ruta:</p>
              <p className="font-mono text-xs mt-1 break-words">
                {resultadoBFS.camino.length > 0
                  ? resultadoBFS.camino.map(p => `(${p.x},${p.y})`).join(' → ')
                  : 'No hay ruta'}
              </p>
            </div>
          </div>

          <div className="mt-4 p-3 bg-blue-100 rounded text-sm">
            <p><strong>Característica:</strong> Garantiza el camino más corto en términos de número de pasos.</p>
          </div>
        </div>

        {/* DFS */}
        <div className="p-6 bg-red-50 rounded-lg border-2 border-red-400">
          <h4 className="text-lg font-bold mb-4 text-red-700">🔍 DFS (Búsqueda por Profundidad)</h4>
          
          <div className="space-y-3">
            <div className="p-3 bg-white rounded border-l-4 border-red-500">
              <p className="text-sm text-gray-600">Camino encontrado:</p>
              <p className="font-bold">
                {dfsEncontróCamino ? '✅ Sí' : '❌ No'}
              </p>
            </div>

            <div className="p-3 bg-white rounded border-l-4 border-red-500">
              <p className="text-sm text-gray-600">Número de pasos:</p>
              <p className="font-bold text-2xl">
                {resultadoDFS.pasos === Infinity ? 'No disponible' : resultadoDFS.pasos}
              </p>
            </div>

            <div className="p-3 bg-white rounded border-l-4 border-red-500">
              <p className="text-sm text-gray-600">Nodos explorados:</p>
              <p className="font-bold text-2xl">
                {resultadoDFS.ordenExploración.length}
              </p>
            </div>

            <div className="p-3 bg-white rounded border-l-4 border-red-500">
              <p className="text-sm text-gray-600">Ruta:</p>
              <p className="font-mono text-xs mt-1 break-words">
                {resultadoDFS.camino.length > 0
                  ? resultadoDFS.camino.map(p => `(${p.x},${p.y})`).join(' → ')
                  : 'No hay ruta'}
              </p>
            </div>
          </div>

          <div className="mt-4 p-3 bg-red-100 rounded text-sm">
            <p><strong>Característica:</strong> Más eficiente en memoria pero no garantiza el camino más corto.</p>
          </div>
        </div>
      </div>

      {/* Análisis visual */}
      <div className="p-6 bg-gray-50 rounded-lg border-2 border-gray-300">
        <h4 className="text-lg font-bold mb-4">📊 Análisis Visual</h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-white rounded">
            <p className="text-sm text-gray-600">Diferencia de pasos:</p>
            {bfsEncontróCamino && dfsEncontróCamino ? (
              <p className="font-bold text-2xl text-orange-600">
                {Math.abs(resultadoBFS.pasos - resultadoDFS.pasos)} pasos
              </p>
            ) : (
              <p className="font-bold text-gray-500">No comparable</p>
            )}
          </div>
          <div className="p-4 bg-white rounded">
            <p className="text-sm text-gray-600">Diferencia de nodos:</p>
            <p className="font-bold text-2xl text-blue-600">
              {Math.abs(resultadoBFS.ordenExploración.length - resultadoDFS.ordenExploración.length)} nodos
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};