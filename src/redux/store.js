import { configureStore } from "@reduxjs/toolkit";
import { todoSlice } from "../components/todo/todoSlice";
import { filterSlice } from "../components/filter/filterSlice";

export const store = configureStore({
  reducer: {
    todos: todoSlice.reducer,
    filter: filterSlice.reducer,
  },
});
