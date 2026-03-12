/**
 * Componente para que el usuario ingrese la posición inicial y el objetivo
 */

import { letterToCoord, generateAllLetters, getObstacleLetters } from '../utils/coordenadas';

export const InputForm = ({ 
  gridSize, 
  obstáculos, 
  onSearch, 
  ausenciaDeInicio = false,
  ausenciaDeObjetivo = false 
}) => {
  // Generar todas las letras disponibles
  const todasLasLetras = generateAllLetters(gridSize);
  const letrasDeObstáculos = getObstacleLetters(obstáculos);
  const letrasDisponibles = todasLasLetras.filter(letra => !letrasDeObstáculos.includes(letra));

  const handleSubmit = (e) => {
    e.preventDefault();
    const inicio = letterToCoord(e.target.inicioLetra.value);
    const objetivo = letterToCoord(e.target.objetivoLetra.value);

    // Validaciones
    if (inicio.x === objetivo.x && inicio.y === objetivo.y) {
      alert('El inicio y el objetivo no pueden ser el mismo punto');
      return;
    }

    if (obstáculos.some(obs => obs.x === inicio.x && obs.y === inicio.y)) {
      alert('El inicio no puede estar en un obstáculo');
      return;
    }

    if (obstáculos.some(obs => obs.x === objetivo.x && obs.y === objetivo.y)) {
      alert('El objetivo no puede estar en un obstáculo');
      return;
    }

    onSearch(inicio, objetivo);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md border-2 border-gray-300">
      <h3 className="text-lg font-bold mb-4">Selecciona tu Posición</h3>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Grid de 2 columnas para inicio y objetivo */}
        <div className="grid grid-cols-2 gap-4">
          {/* Sección de Inicio */}
          <div className="p-4 rounded">
            <h4 className="font-bold text-purple-700 mb-3">Ubicación del Personaje</h4>
            <div>
              <select
                name="inicioLetra"
                defaultValue="A"
                required
                className="w-full px-4 py-2 border-2 border-purple-300 rounded focus:outline-none focus:border-purple-500 text-sm"
              >
                {letrasDisponibles.map(letra => (
                  <option key={letra} value={letra}>
                    {letra}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Sección de Objetivo */}
          <div className="p-4 rounded">
            <h4 className="font-bold text-purple-700 mb-3">Ubicación del Tesoro</h4>
            <div>
              <select
                name="objetivoLetra"
                defaultValue="Y"
                required
                className="w-full px-4 py-2 border-2 border-purple-300 rounded focus:outline-none focus:border-purple-500 text-sm"
              >
                {letrasDisponibles.map(letra => (
                  <option key={letra} value={letra}>
                    {letra}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Información de obstáculos */}
        <div className="p-4 bg-gray-100 rounded">
          <h4 className="font-bold mb-2">Obstáculos fijos: </h4>
          <div className="text-sm text-gray-700 font-mono">
            {letrasDeObstáculos.join(', ')}
          </div>
        </div>

        {/* Información de la cuadrícula visual */}
        <div className="p-4 rounded text-sm">
          <h4 className="font-bold mb-2">Cuadrícula de letras:</h4>

          <div className="grid grid-cols-5 w-fit border border-gray-400 mb-2">
            {todasLasLetras.map((letra) => (
              <div
                key={letra}
                className={`w-15 h-15 flex items-center justify-center font-bold text-lg text-gray-700 border border-gray-400 ${
                  letrasDeObstáculos.includes(letra)
                    ? "bg-gray-400 text-white"
                    : "bg-white"
                }`}
              >
                {letra}
              </div>
            ))}
          </div>
        </div>

        {/* Botón */}
        <button
          type="submit"
          className="w-full py-3 bg-purple-500 text-white font-bold rounded-lg hover:bg-purple-700 transition-all text-lg"
        >
          Buscar Camino
        </button>
      </form>

      {/* Mensajes de error */}
      {ausenciaDeInicio && (
        <div className="mt-4 p-3 bg-red-100 text-red-700 rounded border-l-4 border-red-500">
          Por favor, selecciona una posición inicial válida
        </div>
      )}
      {ausenciaDeObjetivo && (
        <div className="mt-4 p-3 bg-red-100 text-red-700 rounded border-l-4 border-red-500">
          Por favor, selecciona una posición de objetivo válida
        </div>
      )}
    </div>
  );
};