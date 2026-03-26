import { createSlice } from "@reduxjs/toolkit";

const taskSlice = createSlice({
  name: "tasks",
  initialState: [],
  reducers: {

    addTask: (state, action) => {
      state.push({
        id: Date.now(),
        text: action.payload.text,
        dueDate: action.payload.dueDate,
        createdAt: new Date().toISOString(),
        completed: false
      });
    },
    editTask: (state, action) => {
      const { id, newText } = action.payload;

      const task = state.find(t => t.id === id);

      if (task) {
        task.text = newText;
      }
    },

    deleteTask: (state, action) => {
      return state.filter(task => task.id !== action.payload);
    },



  }
});
export const { addTask, deleteTask, toggleTask, editTask } = taskSlice.actions;
export default taskSlice.reducer;