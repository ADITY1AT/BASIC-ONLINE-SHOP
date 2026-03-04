import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    user: null,
    jwtToken: null,
    isAuthenticated: false,
};

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginStart: (state) => {
            // Logic for loading state could go here if needed
        },
        loginSuccess: (state, action) => {
            state.user = action.payload.user || null;
            state.jwtToken = action.payload.token;
            state.isAuthenticated = true;
        },
        loginFailure: (state) => {
            state.user = null;
            state.jwtToken = null;
            state.isAuthenticated = false;
        },
        logout: (state) => {
            state.user = null;
            state.jwtToken = null;
            state.isAuthenticated = false;
        },
    },
});

export const { loginStart, loginSuccess, loginFailure, logout } = authSlice.actions;
export default authSlice.reducer;
