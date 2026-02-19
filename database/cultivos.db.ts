import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('agroplan.db');

/**
 * Crear tabla de cultivos
 */
export const createCultivosTable = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS cultivos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      tipo TEXT,
      fechaInicio TEXT
    );
  `);
};

/**
 * Insertar cultivo
 */
export const insertCultivo = (
  nombre: string,
  tipo: string,
  fechaInicio: string,
  callback?: () => void
) => {
  db.runSync(
    'INSERT INTO cultivos (nombre, tipo, fechaInicio) VALUES (?, ?, ?);',
    [nombre, tipo, fechaInicio]
  );
  callback && callback();
};

/**
 * Actualizar cultivo
 */
export const updateCultivo = (
  id: number,
  nombre: string,
  tipo: string,
  fechaInicio: string,
  callback?: () => void
) => {
  db.runSync(
    'UPDATE cultivos SET nombre = ?, tipo = ?, fechaInicio = ? WHERE id = ?;',
    [nombre, tipo, fechaInicio, id]
  );
  callback && callback();
};

/**
 * Obtener cultivos
 */
export const getCultivos = (
  callback: (rows: any[]) => void
) => {
  const result = db.getAllSync(
    'SELECT * FROM cultivos;'
  );
  callback(result);
};

/**
 * Eliminar cultivo
 */
export const deleteCultivo = (
  id: number,
  callback?: () => void
) => {
  db.runSync(
    'DELETE FROM cultivos WHERE id = ?;',
    [id]
  );
  callback && callback();
};
