import firestore from '@react-native-firebase/firestore';
import {Task} from '../store/slices/taskSlice';
import {insertTaskToDB} from '../db/sqlite';

const TASK_COLLECTION = 'tasks';

/**
 * 🔁 Two-way sync between SQLite and Firestore
 * Offline-first, last-write-wins strategy
 */
export const syncTasksWithFirestore = async (
  userId: string,
  localTasks: Task[],
) => {
  const ref = firestore()
    .collection('users')
    .doc(userId)
    .collection(TASK_COLLECTION);

  const snapshot = await ref.get();

  const remoteTasks: Record<string, Task> = {};

  snapshot.forEach(doc => {
    remoteTasks[doc.id] = doc.data() as Task;
  });

  // 🔼 Local → Firestore
  for (const task of localTasks) {
    const remote = remoteTasks[task.id];

    if (!remote || task.updatedAt > remote.updatedAt) {
      await ref.doc(task.id).set(task);
    }
  }

  // 🔽 Firestore → Local
  for (const id in remoteTasks) {
    await insertTaskToDB(remoteTasks[id]);
  }
};
