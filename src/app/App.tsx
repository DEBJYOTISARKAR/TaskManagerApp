import React, {useEffect} from 'react';
import {StatusBar} from 'react-native';
import {Provider, useDispatch, useSelector} from 'react-redux';
import NetInfo from '@react-native-community/netinfo';
import {onAuthStateChanged} from '@react-native-firebase/auth';

import {store, RootState, AppDispatch} from '../store';
import RootNavigator from '../navigation/RootNavigator';
import {initDB} from '../db/sqlite';
import {loadTasks} from '../store/slices/taskSlice';
import {syncTasksWithFirestore} from '../services/taskSyncService';
import {auth} from '../services/firebase';
import {createNotificationChannel} from '../services/notificationService';
import {ThemeProvider} from '../theme/ThemeProvider';
import {setUser} from '../store/slices/authSlice';

/* ---------------- INNER APP ---------------- */

const AppContainer = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {user} = useSelector((state: RootState) => state.auth);
  const {tasks} = useSelector((state: RootState) => state.tasks);

  // Init SQLite + load local tasks
  useEffect(() => {
    (async () => {
      await initDB();
      dispatch(loadTasks());
    })();
  }, [dispatch]);

  // Firebase auth listener (FIXED)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, firebaseUser => {
      dispatch(setUser(firebaseUser));
    });

    return unsubscribe;
  }, [dispatch]);

  // Sync tasks when internet returns
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected && user) {
        syncTasksWithFirestore(user.uid, tasks);
      }
    });

    return unsubscribe;
  }, [user, tasks]);

  // Notifications
  useEffect(() => {
    createNotificationChannel();
  }, []);

  return (
    <>
      <StatusBar barStyle="dark-content" />
      <RootNavigator />
    </>
  );
};

/* ---------------- APP ENTRY ---------------- */

const App = () => {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <AppContainer />
      </ThemeProvider>
    </Provider>
  );
};

export default App;
