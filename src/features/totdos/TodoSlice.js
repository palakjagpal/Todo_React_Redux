//The structure of the state is : 

// {    todos :        
//     {
//            id : 1,
//            text : "Programming",
//            completed : false
//        }
//    ]
//s}


//createSlice: This is a powerful utility function from Redux Toolkit. It automatically generates action creators and action types based on the reducers you define, saving you from writing a lot of boilerplate code.

//initialState: This defines what the state looks like when the application first loads. Here, it is an object containing a single todos array, which starts empty.

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    todos : [],
};

//name: This string ("todos") is used as a prefix for the generated action types. For example, the addTodo action will internally have the type "todos/addTodo".
//initialState: Passes in the empty array we defined above.
//reducers: This is an object where you define the functions that dictate how the state can be updated

//In standard Redux, you are never allowed to directly mutate state (like using .push()). However, Redux Toolkit uses a library called Immer under the hood. Immer lets you write code that looks like it's mutating the state directly, but it safely translates those changes into proper, immutable updates behind the scenes.

const todoSlice =  createSlice(
    {
        name : "todos",
        initialState,
        reducers : {

            //This takes whatever data you pass into it (the action.payload, which would be a new to-do object) and adds it to the end of the todos array.
            addTodo : (state, action) => {
                state.todos.push(
                    {
                        id : Date.now(),
                        task : action.payload,
                        completed : false,
                    }
                )
            },

            //This expects the action.payload to be the ID of a specific to-do. It uses the .filter() method to create a brand new array that includes only the to-dos that do not match that ID, effectively deleting the target item.
            deleteTodo : (state, action) => {
                state.todos = state.todos.filter(
                    (todo) => todo.id !== action.payload
                );
            },

            //This also expects the action.payload to be a to-do ID. It uses .find() to locate the specific to-do object in the array. If it finds it, it flips the boolean value of its completed property (e.g., from false to true).
            toggleTodo : (state, action) => {
                const todo = state.todos.find(
                    (todo) => todo.id === action.payload
                );
                if(todo){
                    todo.completed = !todo.completed;
                }
            },
        },
    },
);

/*todoSlice.actions: Redux Toolkit automatically created action creator functions for your reducers. You export them here so you can import them into your React components and dispatch them (e.g., dispatch(addTodo(newTodo))).*/ 
export const {
    addTodo, deleteTodo, toggleTodo
} = todoSlice.actions;

/*todoSlice.reducer: You export the main reducer function by default. You will need to import this into your central Redux store file so the store knows how to handle the todos state.*/
export default todoSlice.reducer;