import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../store/Reducers/UserSlice"

export const store = configureStore({
    reducer: {
      user : userReducer
    },
  });
