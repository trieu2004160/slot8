# Task Manager App - Setup Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Development Server**
   ```bash
   npm start
   ```

3. **Run the App**
   - Scan the QR code with Expo Go app on your phone
   - Or press `a` for Android emulator
   - Or press `i` for iOS simulator

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- For device testing: Expo Go app from App Store/Google Play

## Project Features

✅ **Redux State Management** - Complete task CRUD operations  
✅ **Context API** - Light/Dark theme switching  
✅ **React Navigation** - Smooth screen transitions  
✅ **AsyncStorage** - Persistent data storage  
✅ **Form Validation** - Input validation and error handling  
✅ **Bonus Features** - Delete tasks, task counters, completion toggle  

## File Structure Overview

```
Task Manager App/
├── App.js                    # Main app entry point
├── package.json              # Dependencies and scripts
├── src/
│   ├── components/           # Reusable UI components
│   ├── context/             # React Context providers
│   ├── screens/             # App screens/pages
│   ├── store/               # Redux store and slices
│   └── utils/               # Utility functions
└── assets/                  # Images and icons
```

## Key Technologies

- **React Native** with Expo
- **Redux Toolkit** for state management
- **React Navigation** for routing
- **AsyncStorage** for persistence
- **Context API** for theming

## Testing the App

1. **Add Tasks**: Use the "Add Task" button to create new tasks
2. **Toggle Completion**: Tap the checkbox to mark tasks complete/incomplete
3. **Delete Tasks**: Tap the trash icon to remove tasks
4. **Switch Themes**: Tap the sun/moon icon to toggle light/dark mode
5. **Persistence**: Close and reopen the app to verify data persistence

The app is ready to run and demonstrates all required features plus bonus functionality!
