import * as SQLite from "expo-sqlite";

let db;

export const initDB = async () => {
  db = await SQLite.openDatabaseAsync("emprendedores.db");

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS emprendedores (
      id TEXT PRIMARY KEY NOT NULL,
      nombre TEXT,
      categoria TEXT,
      imagen TEXT
    );
  `);
};

export const insertEmprendedor = async ({
  id,
  nombre,
  categoria,
  imagen = null,
}) => {
  if (!db) return;

  await db.runAsync(
    `INSERT OR REPLACE INTO emprendedores (id, nombre, categoria, imagen)
     VALUES (?, ?, ?, ?);`,
    [id, nombre, categoria, imagen]
  );
};

export const fetchEmprendedoresLocal = async () => {
  if (!db) return [];

  const result = await db.getAllAsync(
    `SELECT * FROM emprendedores;`
  );
  return result;
};
