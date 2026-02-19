/**
 * Base de datos del módulo Parcela
 * Manejo de imagen del terreno y marcadores
 * SQLite local – compatible con Expo Go
 *
 * NOTA ACADÉMICA:
 * En Expo (API moderna), los valores parametrizados
 * NO deben usarse con execSync, sino con runSync.
 * Usar execSync con parámetros provoca inserciones NULL.
 */

import { openDatabaseSync } from 'expo-sqlite';

// Base de datos versionada 
const db = openDatabaseSync('agroplan.db');

/**
 * Crea las tablas del módulo Parcela
 */

export function createParcelaTables() {
  // Tabla de imagen del terreno (solo una imagen)
  db.execSync(`
    CREATE TABLE IF NOT EXISTS parcela_imagen (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      uri TEXT NOT NULL
    );
  `);

  // Tabla de marcadores
  db.execSync(`
    CREATE TABLE IF NOT EXISTS parcela_marcadores (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      x REAL NOT NULL,
      y REAL NOT NULL,
      texto TEXT NOT NULL
    );
  `);
}

/**
 * Guarda la imagen del terreno
 */
export function saveParcelaImage(uri: string) {
  if (typeof uri !== 'string' || uri.trim() === '') {
    return;
  }

  // Elimina imagen previa
  db.execSync(`DELETE FROM parcela_imagen;`);

  // Inserta imagen válida (API correcta)
  db.runSync(
    `INSERT INTO parcela_imagen (uri) VALUES (?);`,
    [uri]
  );
}

/**
 * Obtiene la imagen del terreno
 */
export function getParcelaImage(
  callback: (uri: string | null) => void
) {
  const result =
    db.getAllSync<{ uri: string }>(
      `SELECT uri FROM parcela_imagen LIMIT 1;`
    );

  if (result.length > 0) {
    callback(result[0].uri);
  } else {
    callback(null);
  }
}

/**
 * Inserta un marcador sobre la imagen
 */
export function insertMarcador(
  x: number,
  y: number,
  texto: string
) {
  if (
    typeof x !== 'number' ||
    typeof y !== 'number' ||
    texto.trim() === ''
  ) {
    return;
  }

  // Inserción correcta con parámetros
  db.runSync(
    `INSERT INTO parcela_marcadores (x, y, texto)
     VALUES (?, ?, ?);`,
    [x, y, texto]
  );
}

/**
 * Obtiene todos los marcadores
 */
export function getMarcadores(
  callback: (data: any[]) => void
) {
  const result =
    db.getAllSync(
      `SELECT * FROM parcela_marcadores;`
    );

  callback(result);
}


/**
 * Actualiza texto de marcador
 */
export function updateMarcador(
  id: number,
  texto: string
) {
  if (texto.trim() === '') return;

  db.runSync(
    `UPDATE parcela_marcadores
     SET texto = ?
     WHERE id = ?;`,
    [texto, id]
  );
}

/**
 * Elimina marcador
 */
export function deleteMarcador(id: number) {
  db.runSync(
    `DELETE FROM parcela_marcadores
     WHERE id = ?;`,
    [id]
  );
}
