/**
 * Componente para visualizar el árbol de búsqueda generado
 * Muestra los nodos como círculos y sus conexiones
 */

import { coordToLetter } from '../utils/coordenadas';

export const SearchTree = ({ árbolBúsqueda, gridSize, titulo = 'Árbol' }) => {

  if (!árbolBúsqueda || Object.keys(árbolBúsqueda).length === 0) {
    return <div className="text-gray-500">No hay árbol de búsqueda que mostrar</div>;
  }

  // Convertir árbol a lista
  const nodos = Object.entries(árbolBúsqueda).map(([key, datos]) => {
    const [x, y] = key.split(',').map(Number);
    return {
      id: key,
      x,
      y,
      ...datos
    };
  });

  const canvasWidth = 700;

  // calcular profundidad máxima del árbol
  const profundidadMax = Math.max(...nodos.map(n => n.pasos));

  // cada nivel usa 100px de altura
  const canvasHeight = (profundidadMax + 2) * 120;
  const radius = 22;

  // Agrupar nodos por nivel (pasos)
  const niveles = {};

  nodos.forEach(nodo => {
    if (!niveles[nodo.pasos]) {
      niveles[nodo.pasos] = [];
    }
    niveles[nodo.pasos].push(nodo);
  });

  // Crear posiciones en el canvas
  const nodosConPosición = [];

  Object.entries(niveles).forEach(([nivel, nodosNivel]) => {

    const espacioX = canvasWidth / (nodosNivel.length + 1);

    nodosNivel.forEach((nodo, index) => {
      nodosConPosición.push({
        ...nodo,
        canvasX: espacioX * (index + 1),
        canvasY: 80 + nivel * 120
      });
    });

  });

  return (
    <div className="flex flex-col gap-4">

      <h3 className="text-lg font-bold">{titulo}</h3>
      <div className="border-2 border-gray-300 rounded h-[450px] overflow-auto bg-white">
      <svg
        width={canvasWidth}
        height={canvasHeight}
      >
        {/* Dibujar líneas de conexión primero */}
        {nodosConPosición.map((nodo) =>
          nodo.vecinos.map((vecinoId) => {
            const vecino = nodosConPosición.find(n => n.id === vecinoId);
            if (!vecino) return null;
            return (
              <line
                key={`line-${nodo.id}-${vecinoId}`}
                x1={nodo.canvasX}
                y1={nodo.canvasY}
                x2={vecino.canvasX}
                y2={vecino.canvasY}
                stroke="#999"
                strokeWidth="2"
              />
            );
          })
        )}

        {/* Dibujar nodos */}
        {nodosConPosición.map((nodo) => (

          <g key={nodo.id}>

            {/* Nodo */}
            <circle
              cx={nodo.canvasX}
              cy={nodo.canvasY}
              r={radius}
              fill={nodo.esObjetivo ? '#fbbf24' : '#93c5fd'}
              stroke={nodo.esObjetivo ? '#f59e0b' : '#3b82f6'}
              strokeWidth="2"
            />

            {/* Letra dentro del nodo */}
            <text
              x={nodo.canvasX}
              y={nodo.canvasY}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="14"
              fontWeight="bold"
              fill="#000"
            >
              {coordToLetter(nodo.x, nodo.y)}
            </text>

          </g>
        ))}

      </svg>
      </div>

      <div className="p-4 bg-gray-100 rounded">
        <h4 className="font-bold mb-2">Información del árbol:</h4>
        <ul className="text-sm space-y-1">
          <li><strong>Total de nodos explorados:</strong> {nodos.length}</li>
          <li><strong>Nodo objetivo:</strong> {nodos.find(n => n.esObjetivo) ? coordToLetter(nodos.find(n => n.esObjetivo).x, nodos.find(n => n.esObjetivo).y) : 'N/A'}</li>
          <li><strong>Profundidad máxima:</strong> {Math.max(...nodos.map(n => n.pasos))}</li>
        </ul>
      </div>
    </div>
  );
};