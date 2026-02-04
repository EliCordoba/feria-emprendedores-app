import { configureStore } from "@reduxjs/toolkit";
import emprendedoresReducer from "./emprendedoresSlice";

const store = configureStore({
reducer: {
    emprendedores: emprendedoresReducer,
},
});

export default store;


