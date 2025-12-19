# 📋 Task Manager App (React Native)

A cross-platform **Task Management Application** built with **React Native**, implementing authentication, offline-first data handling, theming, and notifications. This project was developed as part of a **Take-Home Assignment** with production-level architecture and best practices.

---

## 🚀 Features Implemented

### ✅ 1. Authentication

- Firebase Authentication (Email & Password)
- Sign Up / Login flow
- Persistent user session

### ✅ 2. Task Management

- Add, Edit, Delete tasks
- Mark tasks as Complete / Incomplete
- Task details screen
- Redux Toolkit used for state management

### ✅ 3. Offline Support

- Local data storage using **SQLite**
- Tasks are saved locally first
- Automatic sync to Firebase Firestore when internet is available

### ✅ 4. Push Notifications

- Local push notifications for task reminders
- Notification scheduling service implemented
- (Bonus-ready) Firebase Cloud Messaging structure prepared

### ✅ 5. Theming (Dark / Light Mode)

- Custom ThemeContext
- Light & Dark mode support
- Theme toggle from header
- Fully dynamic colors (background, text, inputs)
- No hardcoded colors

### ✅ 6. Navigation

- React Navigation (Native Stack)
- Auth Stack (Login / Signup)
- App Stack (Task List, Task Detail, Add/Edit Task)

### ✅ 7. State Management

- Redux Toolkit
- Modular slices
- Clean async action handling

### ✅ 8. Performance Optimizations

- FlatList with keyExtractor
- Optimized re-renders
- Lazy-loaded screens

---

## 🏗 Architecture Overview

```
src/
│── components/        # Reusable UI components
│── navigation/        # Auth & App navigators
│── screens/           # Screen components
│── store/             # Redux store & slices
│── db/                # SQLite database logic
│── services/          # Firebase & notification services
│── theme/             # ThemeContext (Dark / Light)
│── utils/             # Helpers
```

**Architecture Style:**

- Modular
- Scalable
- Production-ready

---

## 🛠 Tech Stack & Libraries

- **React Native**
- **TypeScript**
- **Redux Toolkit**
- **React Navigation**
- **Firebase Authentication**
- **Firebase Firestore**
- **SQLite**
- **AsyncStorage**
- **React Native Push Notifications**

---

## ⚙ Environment Configuration

The app supports multiple environments:

```
.env.dev
.env.staging
.env.prod
```

Example:

```
FIREBASE_API_KEY=xxxx
FIREBASE_PROJECT_ID=xxxx
```

---

## ▶ How to Run the App

### 1️⃣ Install Dependencies

```
npm install
```

### 2️⃣ Start Metro

```
npm start
```

### 3️⃣ Run on Android

```
npm run android
```

### 4️⃣ Firebase Setup

- Add `google-services.json` to `android/app`
- Enable Email/Password authentication
- Create Firestore database

---

## 🧪 Known Limitations

- Conflict resolution for offline sync is basic
- Push notifications are local only (FCM optional)
- UI animations are minimal

---

## 🎯 Assignment Completion Status

| Requirement          | Status       |
| -------------------- | ------------ |
| Authentication       | ✅ Completed |
| Task CRUD            | ✅ Completed |
| Offline Storage      | ✅ Completed |
| Sync to Firestore    | ✅ Completed |
| Push Notifications   | ✅ Completed |
| Multi-Env Config     | ✅ Completed |
| Dark / Light Theme   | ✅ Completed |
| Redux Toolkit        | ✅ Completed |
| Navigation Structure | ✅ Completed |

✅ **All core requirements are fulfilled**

---

## 👨‍💻 Author

**Debjyoti Sarkar**

✨ _This project demonstrates real-world React Native development practices and is suitable for production-level discussions._
