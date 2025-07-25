import { createSelector } from "@reduxjs/toolkit";

export const searchTextSelector = (state) => state.filter.text;
export const statusSelector = (state) => state.filter.status;
export const prioritySelector = (state) => state.filter.priority;
export const todosSelector = (state) => state.todos.todos;

export const todoRemainingSelector = createSelector(
  todosSelector,
  searchTextSelector,
  statusSelector,
  prioritySelector,
  (todos, searchText, status, priority) => {
    return todos.filter((todo) => {
      const matchesText = todo.name
        .toLowerCase()
        .includes(searchText.toLowerCase());
      const matchesStatus =
        status === "All" ||
        (status === "Completed" && todo.isCompleted) ||
        (status === "Pending" && !todo.isCompleted);
      const matchesPriority = !priority || todo.priority === priority;

      return matchesText && matchesStatus && matchesPriority;
    });
  }
);
