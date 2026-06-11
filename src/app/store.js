import { configureStore } from "@reduxjs/toolkit";

import todoReducer from "../features/totdos/TodoSlice.js";

export const store = configureStore(
    {
        reducer : {
            todos : todoReducer,
        },
    }
);
