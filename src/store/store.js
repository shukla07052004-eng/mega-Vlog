import {configureStore} from "@reduxjs/toolkit";
// import articleReducer from "./articleSlice";
import authslice from "./authSlice";

const store = configureStore({
    reducer: {
        auth: authslice,
    }
});

export default store;