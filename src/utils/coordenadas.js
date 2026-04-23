/**
 * Utilidades para convertir entre coordenadas (x,y) y letras
 * Para una cuadrícula de 5x5:
 * A B C D E
 * F G H I J
 * K L M N O
 * P Q R S T
 * U V W X Y
 */

/**
 * Convierte coordenadas (x, y) a una letra
 * @param {number} x - Coordenada X (0-4)
 * @param {number} y - Coordenada Y (0-4)
 * @returns {string} Letra correspondiente (A-Y)
 */
export const coordToLetter = (x, y) => {
  const index = y * 5 + x;
  return String.fromCharCode(65 + index); // 65 es el código ASCII de 'A'
};

/**
 * Convierte una letra a coordenadas (x, y)
 * @param {string} letter - Letra (A-Y)
 * @returns {object} Objeto con propiedades x e y
 */
export const letterToCoord = (letter) => {
  const index = letter.charCodeAt(0) - 65; // 65 es el código ASCII de 'A'
  const x = index % 5;
  const y = Math.floor(index / 5);
  return { x, y };
};

/**
 * Genera todas las letras disponibles para una cuadrícula
 * @param {number} gridSize - Tamaño de la cuadrícula (ej: 5 para 5x5)
 * @returns {array} Array de todas las letras disponibles
 */
export const generateAllLetters = (gridSize) => {
  const letters = [];
  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      letters.push(coordToLetter(x, y));
    }
  }
  return letters;
};

/**
 * Verifica si una posición (x, y) es un obstáculo
 * @param {object} pos - Objeto con propiedades x e y
 * @param {array} obstáculos - Array de obstáculos
 * @returns {boolean} True si es un obstáculo
 */
export const isObstacle = (pos, obstáculos) => {
  return obstáculos.some(obs => obs.x === pos.x && obs.y === pos.y);
};

/**
 * Obtiene las letras correspondientes de los obstáculos
 * @param {array} obstáculos - Array de obstáculos con coordenadas
 * @returns {array} Array de letras
 */
export const getObstacleLetters = (obstáculos) => {
  return obstáculos.map(obs => coordToLetter(obs.x, obs.y));
};

/**
 * Calcula el costo de una posición basado en el orden alfabético
 * A = 1, B = 2, C = 3, ... Y = 25
 * @param {number} x - Coordenada X
 * @param {number} y - Coordenada Y
 * @returns {number} Costo de la posición
 */
export const getCost = (x, y) => {
  const index = y * 5 + x;
  return index + 1; // A=1, B=2, etc.
};
