/**
 * Módulo que contiene los algoritmos de búsqueda BFS y DFS
 * Ambos retornan: { camino, pasos, árbolBúsqueda, ordenExploración }
 */

// Función auxiliar para obtener vecinos válidos
const getNeighbors = (position, grid, obstacles) => {
  const { x, y } = position;
  const neighbors = [];
  const directions = [
    { x: 0, y: -1, name: 'arriba' },    // arriba
    { x: 1, y: 0, name: 'derecha' },    // derecha
    { x: 0, y: 1, name: 'abajo' },      // abajo
    { x: -1, y: 0, name: 'izquierda' }  // izquierda
  ];

  for (const dir of directions) {
    const newX = x + dir.x;
    const newY = y + dir.y;

    // Validar que esté dentro del grid
    if (newX >= 0 && newX < grid && newY >= 0 && newY < grid) {
      // Validar que no sea un obstáculo
      const isObstacle = obstacles.some(obs => obs.x === newX && obs.y === newY);
      if (!isObstacle) {
        neighbors.push({ x: newX, y: newY, direction: dir.name });
      }
    }
  }

  return neighbors;
};

/**
 * BFS - Búsqueda por Anchura
 * Explora nivel por nivel, garantiza encontrar el camino más corto
 */
export const bfs = (inicio, objetivo, gridSize, obstacles) => {
  const cola = [{ posicion: inicio, camino: [inicio], pasos: 0, parent: null }];
  const visitados = new Set([`${inicio.x},${inicio.y}`]);
  const árbolBúsqueda = {};
  const ordenExploración = [];

  while (cola.length > 0) {
    const nodo = cola.shift();
    const { posicion, camino, pasos } = nodo;
    console.log(`Explorando BFS: (${posicion.x},${posicion.y}), pasos: ${pasos}`);

    // Registrar en el árbol de búsqueda
    const posKey = `${posicion.x},${posicion.y}`;
    árbolBúsqueda[posKey] = {
      posicion,
      vecinos: [],
      pasos,
      esObjetivo: posicion.x === objetivo.x && posicion.y === objetivo.y
    };

    // Registrar orden de exploración
    ordenExploración.push(posicion);

    // ¿Encontramos el objetivo?
    if (posicion.x === objetivo.x && posicion.y === objetivo.y) {
      return {
        camino,
        pasos: pasos,
        árbolBúsqueda,
        ordenExploración,
        algoritmo: 'BFS'
      };
    }

    // Obtener vecinos
    const neighbors = getNeighbors(posicion, gridSize, obstacles);

    for (const neighbor of neighbors) {
      const neighborKey = `${neighbor.x},${neighbor.y}`;
      if (!visitados.has(neighborKey)) {
        visitados.add(neighborKey);
        const nuevoCamino = [...camino, neighbor];

        // Agregar al árbol
        árbolBúsqueda[posKey].vecinos.push(neighborKey);

        cola.push({
          posicion: neighbor,
          camino: nuevoCamino,
          pasos: pasos + 1,
          parent: posKey
        });
      }
    }
  }

  // No se encontró camino
  return {
    camino: [],
    pasos: Infinity,
    árbolBúsqueda,
    ordenExploración,
    algoritmo: 'BFS'
  };
};

/**
 * DFS - Búsqueda por Profundidad
 * Explora lo más profundo posible antes de retroceder
 */
export const dfs = (inicio, objetivo, gridSize, obstacles) => {
  const pila = [{ posicion: inicio, camino: [inicio], pasos: 0, parent: null }];
  const visitados = new Set([`${inicio.x},${inicio.y}`]);
  const árbolBúsqueda = {};
  const ordenExploración = [];

  while (pila.length > 0) {
    const nodo = pila.pop();
    const { posicion, camino, pasos } = nodo;
    console.log(`Posición DFS: (${posicion.x},${posicion.y}), pasos: ${pasos}`);

    // Registrar en el árbol de búsqueda
    const posKey = `${posicion.x},${posicion.y}`;
    árbolBúsqueda[posKey] = {
      posicion,
      vecinos: [],
      pasos,
      esObjetivo: posicion.x === objetivo.x && posicion.y === objetivo.y
    };

    // Registrar orden de exploración
    ordenExploración.push(posicion);

    // ¿Encontramos el objetivo?
    if (posicion.x === objetivo.x && posicion.y === objetivo.y) {
      return {
        camino,
        pasos: pasos,
        árbolBúsqueda,
        ordenExploración,
        algoritmo: 'DFS'
      };
    }

    // Obtener vecinos
    const neighbors = getNeighbors(posicion, gridSize, obstacles);

    for (const neighbor of neighbors) {
      const neighborKey = `${neighbor.x},${neighbor.y}`;
      if (!visitados.has(neighborKey)) {
        visitados.add(neighborKey);
        const nuevoCamino = [...camino, neighbor];

        // Agregar al árbol
        árbolBúsqueda[posKey].vecinos.push(neighborKey);

        pila.push({
          posicion: neighbor,
          camino: nuevoCamino,
          pasos: pasos + 1,
          parent: posKey
        });
      }
    }
  }

  // No se encontró camino
  return {
    camino: [],
    pasos: Infinity,
    árbolBúsqueda,
    ordenExploración,
    algoritmo: 'DFS'
  };
};