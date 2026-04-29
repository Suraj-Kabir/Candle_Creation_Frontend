import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  registerState: {},
  userData: {},
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setApiUserData(state, action) {
      console.log(action.payload);
      state.userData = action.payload;
    },
    tempStoreRegisterData: (state, action) => {
      state.registerState = action.payload;
    },
  },
});

export const { setApiUserData, tempStoreRegisterData } = userSlice.actions;
export default userSlice.reducer;
