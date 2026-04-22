import { configureStore } from "@reduxjs/toolkit";
import { inventorySlice } from "./inventorySlice";

export const store = configureStore({
    reducer: {
        inventory: inventorySlice.reducer
    }
}) 