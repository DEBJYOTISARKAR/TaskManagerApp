import SQLite from 'react-native-sqlite-storage';
import {Task} from '../types/Task';

SQLite.enablePromise(true);

let db: SQLite.SQLiteDatabase;

export const initDB = async () => {
  db = await SQLite.openDatabase({
    name: 'tasks.db',
    location: 'default',
  });

  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      completed INTEGER
    );
  `);
};

/* ---------- READ ---------- */
export const getTasksFromDB = async (): Promise<Task[]> => {
  const results = await db.executeSql('SELECT * FROM tasks');
  const rows = results[0].rows;

  const tasks: Task[] = [];
  for (let i = 0; i < rows.length; i++) {
    tasks.push({
      id: rows.item(i).id,
      title: rows.item(i).title,
      description: rows.item(i).description,
      completed: rows.item(i).completed === 1,
    });
  }

  return tasks;
};

/* ---------- CREATE ---------- */
export const insertTaskToDB = async (task: Task) => {
  await db.executeSql(
    `INSERT OR REPLACE INTO tasks (id, title, description, completed)
     VALUES (?, ?, ?, ?)`,
    [task.id, task.title, task.description ?? '', task.completed ? 1 : 0],
  );
};

/* ---------- UPDATE ---------- */
export const updateTaskInDB = async (task: Task) => {
  await db.executeSql(
    `UPDATE tasks
     SET title = ?, description = ?, completed = ?
     WHERE id = ?`,
    [task.title, task.description ?? '', task.completed ? 1 : 0, task.id],
  );
};

/* ---------- DELETE ---------- */
export const deleteTaskFromDB = async (id: string) => {
  await db.executeSql('DELETE FROM tasks WHERE id = ?', [id]);
};
