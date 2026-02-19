import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('agroplan.db');

/**
 * Crear tabla de finanzas
 */
export const createFinanzasTable = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS finanzas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      concepto TEXT NOT NULL,
      monto REAL NOT NULL,
      tipo TEXT NOT NULL
    );
  `);
};

/**
 * Insertar movimiento financiero
 */
export const insertFinanza = (
  concepto: string,
  monto: number,
  tipo: string,
  callback?: () => void
) => {
  db.runSync(
    'INSERT INTO finanzas (concepto, monto, tipo) VALUES (?, ?, ?);',
    [concepto, monto, tipo]
  );
  callback && callback();
};

/**
 * Actualizar movimiento financiero
 */
export const updateFinanza = (
  id: number,
  concepto: string,
  monto: number,
  tipo: string,
  callback?: () => void
) => {
  db.runSync(
    'UPDATE finanzas SET concepto = ?, monto = ?, tipo = ? WHERE id = ?;',
    [concepto, monto, tipo, id]
  );
  callback && callback();
};

/**
 * Obtener movimientos financieros
 */
export const getFinanzas = (
  callback: (rows: any[]) => void
) => {
  const result = db.getAllSync(
    'SELECT * FROM finanzas;'
  );
  callback(result);
};

/**
 * Eliminar movimiento
 */
export const deleteFinanza = (
  id: number,
  callback?: () => void
) => {
  db.runSync(
    'DELETE FROM finanzas WHERE id = ?;',
    [id]
  );
  callback && callback();
};
