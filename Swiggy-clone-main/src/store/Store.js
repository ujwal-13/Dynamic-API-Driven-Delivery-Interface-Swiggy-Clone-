import { configureStore } from "@reduxjs/toolkit";
import counterSlice from './Slicer'

export const store= configureStore({
    reducer: {
        cartslice: counterSlice
    }
})