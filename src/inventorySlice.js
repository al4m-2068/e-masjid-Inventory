import { createSlice } from "@reduxjs/toolkit";

export const inventorySlice = createSlice({
    name: 'inventory',
    initialState: [],
    reducers: {
        addItem: (state, action) => {
            if (state.some(saved => saved.namaBarang == action.payload.namaBarang)) {
                const savedItem = state.find(saved => saved.namaBarang == action.payload.namaBarang)
                savedItem.kuantitas += action.payload.kuantitas
            } else {
                state.push(action.payload)
            }
        }
    }
})

export const { addItem } = inventorySlice.actions