import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";

import api from "../../api/axios";

export const loginUser=createAsyncThunk(
    "auth/login",
    async(credentials,{rejectWithValue})=>{
try{
    const response=await api.post(
        "auth/login/",
        credentials
    )
    return response.data
}catch(error){
    return rejectWithValue(
        error.response?.data||{
            detail:"unable to connect to server"
        }
    )
}
    })
const authSlice=createSlice({
    name:"auth",
    initialState:{
        user: null,
        access: null,
        refresh: null,
        loading: false,
        error: null,
        sessionExpired: false
    },
    reducers:{
        logout: (state, action) => {

            state.user = null;
            state.access = null;
            state.refresh = null;
            state.error = null;
            state.sessionExpired = Boolean(action.payload?.expired);

        }
    },
    extraReducers:(builder)=>{
        builder.addCase(loginUser.pending,(state)=>{
            state.loading = true;
                state.error = null;
                state.sessionExpired = false;
        }).addCase(loginUser.fulfilled,(state,action)=>{

                state.loading = false;
                state.sessionExpired = false;

                state.user = action.payload.user;
                state.access = action.payload.access;
                state.refresh = action.payload.refresh;
        }) .addCase(loginUser.rejected, (state, action) => {

                state.loading = false;
                state.error = action.payload;

            });
    }
})
export const {logout}=authSlice.actions

export default authSlice.reducer