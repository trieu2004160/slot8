# Task Manager App

A comprehensive React Native task management application built with Redux, Context API, React Navigation, and AsyncStorage.

## Features

### Core Features
- ✅ **Task List Screen** - View all tasks in an organized list
- ✅ **Add Task Screen** - Create new tasks with title and description
- ✅ **Redux State Management** - Global state management for tasks
- ✅ **Theme Context** - Light/Dark mode support with Context API
- ✅ **AsyncStorage** - Persistent task storage
- ✅ **React Navigation** - Smooth navigation between screens

### Bonus Features
- ✅ **Delete Tasks** - Remove tasks with confirmation dialog
- ✅ **Task Counters** - Display total, completed, and pending task counts
- ✅ **Task Completion Toggle** - Mark tasks as complete/incomplete
- ✅ **Form Validation** - Input validation for task creation
- ✅ **Responsive Design** - Beautiful UI that works in both light and dark modes

## Technology Stack

- **React Native** - Mobile app framework
- **Redux Toolkit** - State management
- **React Navigation** - Navigation library
- **AsyncStorage** - Local data persistence
- **Context API** - Theme management
- **Expo** - Development platform

## Project Structure

```
src/
├── components/
│   ├── TaskItem.js          # Individual task component
│   └── TaskCounter.js       # Task statistics component
├── context/
│   └── ThemeContext.js      # Theme management context
├── screens/
│   ├── TaskListScreen.js    # Main task list view
│   └── AddTaskScreen.js     # Task creation form
├── store/
│   ├── store.js            # Redux store configuration
│   ├── taskSlice.js        # Task state management
│   └── middleware.js       # AsyncStorage persistence middleware
└── utils/
    └── storage.js          # AsyncStorage utility functions
```

## Key Features Explained

### Redux State Management
- **Actions**: Add, toggle completion, delete, and load tasks
- **Selectors**: Get all tasks, completed tasks, pending tasks, and task counts
- **Middleware**: Automatic persistence to AsyncStorage

### Theme Context
- **Light/Dark Mode**: Toggle between themes
- **Persistent Preferences**: Theme choice saved to AsyncStorage
- **Dynamic Styling**: All components adapt to current theme

### AsyncStorage Integration
- **Automatic Saving**: Tasks saved whenever state changes
- **App Initialization**: Tasks loaded when app starts
- **Error Handling**: Graceful handling of storage errors

### Form Validation
- **Title Validation**: Required, 3-100 characters
- **Description Validation**: Optional, max 500 characters
- **Real-time Feedback**: Character counts and error messages

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Development Server**
   ```bash
   npm start
   ```

3. **Run on Device/Simulator**
   ```bash
   npm run android  # For Android
   npm run ios      # For iOS
   ```

## Usage

### Adding Tasks
1. Tap the "Add Task" button on the main screen
2. Enter a task title (required)
3. Optionally add a description
4. Tap "Save Task" to create the task

### Managing Tasks
- **Complete/Uncomplete**: Tap the checkbox next to any task
- **Delete**: Tap the trash icon and confirm deletion
- **View Details**: Task shows title, description, and creation date

### Theme Toggle
- Tap the sun/moon icon in the header to switch between light and dark modes
- Your preference is automatically saved

## App Screenshots

The app features a clean, modern design with:
- **Task counters** showing total, completed, and pending tasks
- **Intuitive task items** with checkboxes and delete buttons
- **Smooth animations** and responsive touch feedback
- **Consistent theming** across all screens
- **Form validation** with helpful error messages

## Technical Implementation

### State Management Flow
1. User actions dispatch Redux actions
2. Reducers update the global state
3. Middleware automatically saves to AsyncStorage
4. Components re-render with new state

### Theme Management
1. ThemeContext provides theme state and toggle function
2. Components consume theme via useTheme hook
3. Theme preference persisted to AsyncStorage
4. StatusBar adapts to current theme

### Data Persistence
1. Tasks automatically saved on every state change
2. App loads saved tasks on startup
3. Graceful fallback to empty array if no saved data
4. Error handling for storage operations

This app demonstrates best practices for React Native development including proper state management, context usage, navigation, and data persistence.
