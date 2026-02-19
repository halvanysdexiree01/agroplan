import * as SQLite from 'expo-sqlite';

// Base de datos principal
const db = SQLite.openDatabaseSync('agroplan.db');

/**
 * Crear tabla de tareas agrícolas
 */
export function createTareasTable() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS tareas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      descripcion TEXT,
      fecha TEXT NOT NULL
    );
  `);
}

/**
 * Insertar nueva tarea
 */
export function insertTarea(
  titulo: string,
  descripcion: string,
  fecha: string,
  callback?: () => void
) {
  db.runSync(
    `INSERT INTO tareas (titulo, descripcion, fecha) VALUES (?, ?, ?);`,
    [titulo, descripcion, fecha]
  );

  if (callback) callback();
}

/**
 * Actualizar tarea existente
 */
export function updateTarea(
  id: number,
  titulo: string,
  descripcion: string,
  fecha: string,
  callback?: () => void
) {
  db.runSync(
    `UPDATE tareas 
     SET titulo = ?, descripcion = ?, fecha = ?
     WHERE id = ?;`,
    [titulo, descripcion, fecha, id]
  );

  if (callback) callback();
}

/**
 * Obtener todas las tareas (para historial)
 */
export function getTodasLasTareas(
  callback: (data: any[]) => void
) {
  const result = db.getAllSync(
    `SELECT * FROM tareas ORDER BY fecha DESC;`
  );

  callback(result);
}

/**
 * Obtener tareas por fecha específica
 */
export function getTareasPorFecha(
  fecha: string,
  callback: (data: any[]) => void
) {
  const result = db.getAllSync(
    `SELECT * FROM tareas 
     WHERE fecha = ?
     ORDER BY id DESC;`,
    [fecha]
  );

  callback(result);
}

/**
 * Eliminar tarea
 */
export function deleteTarea(
  id: number,
  callback?: () => void
) {
  db.runSync(
    `DELETE FROM tareas WHERE id = ?;`,
    [id]
  );

  if (callback) callback();
}
