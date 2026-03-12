/**
 * Componente para visualizar la cuadrícula del mapa
 * Muestra:
 * - Posición inicial (verde)
 * - Objetivo/Tesoro (oro)
 * - Obstáculos (gris)
 * - Camino encontrado (azul)
 * - Orden de exploración (rojo claro)
 */

import { coordToLetter } from '../utils/coordenadas';

export const Grid = ({ 
  gridSize, 
  inicio, 
  objetivo, 
  obstáculos, 
  camino = [], 
  ordenExploración = [],
  algoritmo = '' 
}) => {
  const cellSize = 60;

  // Función para determinar el color de una celda
  const getCellColor = (x, y) => {
    // Verificar si es un obstáculo
    if (obstáculos.some(obs => obs.x === x && obs.y === y)) {
      return 'bg-gray-400';
    }

    // Verificar si es el inicio
    if (inicio.x === x && inicio.y === y) {
      return 'bg-green-500';
    }

    // Verificar si es el objetivo
    if (objetivo.x === x && objetivo.y === y) {
      return 'bg-yellow-400';
    }

    // Verificar si está en el camino
    if (camino.some(pos => pos.x === x && pos.y === y)) {
      return 'bg-blue-500';
    }

    // Verificar si está en el orden de exploración
    if (ordenExploración.some(pos => pos.x === x && pos.y === y)) {
      return 'bg-red-200';
    }

    // Celda vacía
    return 'bg-white border border-gray-300';
  };

  // Función para obtener el número de paso (para mostrar orden)
  const getStepNumber = (x, y) => {
    const stepIndex = ordenExploración.findIndex(pos => pos.x === x && pos.y === y);
    if (stepIndex !== -1) {
      return stepIndex + 1;
    }
    return null;
  };

  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-lg font-bold">{algoritmo}</h3>
      <div 
        className="inline-block"
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${gridSize}, ${cellSize}px)`,
          gap: '0'
        }}
      >
        {Array.from({ length: gridSize }).map((_, y) =>
          Array.from({ length: gridSize }).map((_, x) => {
            const letra = coordToLetter(x, y);
            const stepNumber = getStepNumber(x, y);
            return (
              <div
                key={`${x}-${y}`}
                className={`flex flex-col items-center justify-center font-bold cursor-default transition-colors relative ${getCellColor(x, y)}`}
                style={{ width: `${cellSize}px`, height: `${cellSize}px` }}
              >
                {/* Mostrar número de paso si está en orden de exploración */}
                {stepNumber && (
                  <span className="absolute text-black text-xs bg-white rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {stepNumber}
                  </span>
                )}

                {/* Mostrar ícono para inicio */}
                {inicio.x === x && inicio.y === y && (
                  <span className="absolute text-2xl"></span>
                )}

                {/* Mostrar ícono para objetivo */}
                {objetivo.x === x && objetivo.y === y && (
                  <span className="absolute text-2xl"></span>
                )}

                {/* Mostrar ícono para obstáculo */}
                {obstáculos.some(obs => obs.x === x && obs.y === y) && (
                  <span className="absolute text-2xl"></span>
                )}

                {/* Mostrar letra cuando no hay ícono */}
                {!(inicio.x === x && inicio.y === y) &&
                !(objetivo.x === x && objetivo.y === y) &&
                !obstáculos.some(obs => obs.x === x && obs.y === y) && (
                  <span className="text-lg font-bold text-gray-700">{letra}</span>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Leyenda */}
      <div className="mt-4 p-4 bg-gray-100 rounded">
        <h4 className="font-bold mb-2">Leyenda:</h4>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-green-500 rounded"></div>
            <span>Inicio</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-yellow-400 rounded"></div>
            <span>Objetivo</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-500 rounded"></div>
            <span>Camino encontrado</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-red-200 rounded"></div>
            <span>Nodos explorados</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-400 rounded"></div>
            <span>Obstáculo</span>
          </div>
        </div>
      </div>
    </div>
  );
};