import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "./taskSlice";
import { taskPersistenceMiddleware } from "./middleware";

export const store = configureStore({
  reducer: {
    tasks: taskReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }).concat(taskPersistenceMiddleware),
});

export default store;
