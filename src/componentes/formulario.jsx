/**
 * Componente para que el usuario ingrese la posición inicial y el objetivo
 */

export const InputForm = ({ 
  gridSize, 
  obstáculos, 
  onSearch, 
  ausenciaDeInicio = false,
  ausenciaDeObjetivo = false 
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const inicio = {
      x: parseInt(e.target.inicioX.value),
      y: parseInt(e.target.inicioY.value)
    };
    const objetivo = {
      x: parseInt(e.target.objetivoX.value),
      y: parseInt(e.target.objetivoY.value)
    };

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
      <h3 className="text-lg font-bold mb-4">🗺️ Configurar búsqueda</h3>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Grid de 2 columnas para inicio y objetivo */}
        <div className="grid grid-cols-2 gap-4">
          {/* Sección de Inicio */}
          <div className="p-4 bg-green-50 rounded border-l-4 border-green-500">
            <h4 className="font-bold text-green-700 mb-3">🚶 Posición Inicial</h4>
            <div className="space-y-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">X (0-{gridSize - 1}):</label>
                <input
                  type="number"
                  name="inicioX"
                  min="0"
                  max={gridSize - 1}
                  defaultValue="0"
                  required
                  className="w-full px-3 py-2 border-2 border-green-300 rounded focus:outline-none focus:border-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Y (0-{gridSize - 1}):</label>
                <input
                  type="number"
                  name="inicioY"
                  min="0"
                  max={gridSize - 1}
                  defaultValue="0"
                  required
                  className="w-full px-3 py-2 border-2 border-green-300 rounded focus:outline-none focus:border-green-500"
                />
              </div>
            </div>
          </div>

          {/* Sección de Objetivo */}
          <div className="p-4 bg-yellow-50 rounded border-l-4 border-yellow-500">
            <h4 className="font-bold text-yellow-700 mb-3">💎 Posición Objetivo</h4>
            <div className="space-y-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">X (0-{gridSize - 1}):</label>
                <input
                  type="number"
                  name="objetivoX"
                  min="0"
                  max={gridSize - 1}
                  defaultValue={gridSize - 1}
                  required
                  className="w-full px-3 py-2 border-2 border-yellow-300 rounded focus:outline-none focus:border-yellow-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Y (0-{gridSize - 1}):</label>
                <input
                  type="number"
                  name="objetivoY"
                  min="0"
                  max={gridSize - 1}
                  defaultValue={gridSize - 1}
                  required
                  className="w-full px-3 py-2 border-2 border-yellow-300 rounded focus:outline-none focus:border-yellow-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Información de obstáculos */}
        <div className="p-4 bg-gray-100 rounded">
          <h4 className="font-bold mb-2">🪨 Obstáculos fijos:</h4>
          <div className="text-sm text-gray-700">
            {obstáculos.map((obs, i) => (
              <p key={i}>
                Obstáculo {i + 1}: <span className="font-mono">({obs.x}, {obs.y})</span>
              </p>
            ))}
          </div>
        </div>

        {/* Botón */}
        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all text-lg"
        >
          🔎 Buscar Tesoro
        </button>
      </form>

      {/* Mensajes de error */}
      {ausenciaDeInicio && (
        <div className="mt-4 p-3 bg-red-100 text-red-700 rounded border-l-4 border-red-500">
          ⚠️ Por favor, ingresa una posición inicial válida
        </div>
      )}
      {ausenciaDeObjetivo && (
        <div className="mt-4 p-3 bg-red-100 text-red-700 rounded border-l-4 border-red-500">
          ⚠️ Por favor, ingresa una posición de objetivo válida
        </div>
      )}
    </div>
  );
};