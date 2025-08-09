// Tabla hash con encadenamiento (arrays como buckets)
// Tamaño fijo: 6
const size = 6;

// Inicializamos las buckets como arrays vacíos
const table = Array.from({ length: size }, () => []);

// Función de hash: k mod size
function hash(key) {
  return key % size; // nota: para positivos esta fórmula es suficiente
}

// Inserta (key, value) al final de la lista en la bucket correspondiente
function insert(key, value) {
  const idx = hash(key);
  // push añade al final (mantiene orden de inserción dentro del bucket)
  table[idx].push({ key, value });
  console.log(`Insertado ${key} -> ${value} en índice ${idx}`);
}

// Función para imprimir la tabla en formato legible
function printTable() {
  console.log("\nTabla hash (encadenamiento):");
  for (let i = 0; i < table.length; i++) {
    const bucket = table[i];
    if (bucket.length === 0) {
      console.log(`${i}: -`);
    } else {
      const chain = bucket.map(entry => `(${entry.key},${entry.value})`).join(" -> ");
      console.log(`${i}: ${chain}`);
    }
  }
}

// Datos a insertar (orden dado)
const datos = [
  [6, "A"],
  [12, "B"],
  [5, "C"],
  [8, "D"],
  [15, "E"],
  [9, "F"],
  [14, "G"],
  [3, "H"],
  [10, "I"],
  [11, "J"],
];

// Insertamos todos los datos
for (const [k, v] of datos) insert(k, v);

// Imprimimos tabla final
printTable();
