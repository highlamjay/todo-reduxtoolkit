import { createSlice } from "@reduxjs/toolkit";

export const filterSlice = createSlice({
  name: "filter",
  initialState: {
    text: "",
    status: "All",
    priority: "",
  },
  reducers: {
    setTextFilter: (state, action) => {
      state.text = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.status = action.payload;
    },
    setPriorityFilter: (state, action) => {
      state.priority = action.payload;
    },
  },
});
