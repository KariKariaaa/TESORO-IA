/**
 * Componente para visualizar el árbol de búsqueda generado
 * Muestra los nodos como círculos y sus conexiones
 */

export const SearchTree = ({ árbolBúsqueda, gridSize }) => {
  if (!árbolBúsqueda || Object.keys(árbolBúsqueda).length === 0) {
    return <div className="text-gray-500">No hay árbol de búsqueda que mostrar</div>;
  }

  // Convertir el árbol a un formato más visual
  const nodos = Object.entries(árbolBúsqueda).map(([key, datos]) => {
    const [x, y] = key.split(',').map(Number);
    return {
      id: key,
      x,
      y,
      ...datos
    };
  });

  // Calcular posiciones en el canvas (distribución simple)
  const canvasWidth = 800;
  const canvasHeight = 600;
  const radius = 20;

  // Crear un layout simple basado en el nivel de profundidad
  const nodosConPosición = nodos.map((nodo, index) => ({
    ...nodo,
    canvasX: (index % 6) * 120 + 50,
    canvasY: Math.floor(index / 6) * 100 + 50
  }));

  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-lg font-bold">Árbol de Búsqueda</h3>
      
      <svg width={canvasWidth} height={canvasHeight} className="border-2 border-gray-300 bg-white rounded">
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
            {/* Círculo del nodo */}
            <circle
              cx={nodo.canvasX}
              cy={nodo.canvasY}
              r={radius}
              fill={nodo.esObjetivo ? '#fbbf24' : '#93c5fd'}
              stroke={nodo.esObjetivo ? '#f59e0b' : '#3b82f6'}
              strokeWidth="2"
            />
            {/* Coordenadas dentro del nodo */}
            <text
              x={nodo.canvasX}
              y={nodo.canvasY}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="12"
              fontWeight="bold"
              fill="#000"
            >
              ({nodo.x},{nodo.y})
            </text>
          </g>
        ))}
      </svg>

      <div className="p-4 bg-gray-100 rounded">
        <h4 className="font-bold mb-2">Información del árbol:</h4>
        <ul className="text-sm space-y-1">
          <li><strong>Total de nodos explorados:</strong> {nodos.length}</li>
          <li><strong>Nodo objetivo:</strong> ({nodos.find(n => n.esObjetivo)?.x},{nodos.find(n => n.esObjetivo)?.y})</li>
          <li><strong>Profundidad máxima:</strong> {Math.max(...nodos.map(n => n.pasos))}</li>
        </ul>
      </div>
    </div>
  );
};