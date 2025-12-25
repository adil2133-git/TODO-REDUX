import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
    name: 'todo',
    initialState: {
        todos: [],
    },
    reducers: {
        addTodo: (state, action) => {
            state.todos.push(action.payload)
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload);
        },
        editTodo: (state, action) => {
            const {id, text} = action.payload
            const todo = state.todos.find((t) => t.id === id)
            if(todo) {
                todo.text = text
            }
        }
        
    },
})

export const { addTodo, removeTodo, editTodo } = todoSlice.actions
export default todoSlice.reducer