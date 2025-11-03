import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios'; // Your Axios instance

// User model
interface User {
  id: string;
  name: string;
  email: string;
  first_name:string
  // Add more fields if needed
}

// State type
interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  deleteSuccess:boolean;
  forgotMsg:string
}

// Initial state
const initialState: AuthState = {
  user: null,
  token: null,
  loading: false,
  deleteSuccess:false,
  error: null,
  forgotMsg:''
};

// ✅ Login API thunk
const loginUser = createAsyncThunk<
  { user: User; token: string },
  { email: string; password: string },
  { rejectValue: string }
>('auth/loginUser', async (credentials, { rejectWithValue }) => {
  console.log(credentials)
  try {
    const response = await api.post('auth/login', credentials);
    const token = response.data.token;

    if (!token) {
      throw new Error('Authorization token missing in response');
    }

    return {
      user: response.data.user,
      token,
    };
  } catch (error: any) {
    console.log( error?.response.data.message?.[0])
    const msg =
      error?.response.data.message?.[0] as string || error?.message as string || 'Login failed';
    return rejectWithValue(msg);
  }
});


 const forgotPassword = createAsyncThunk<
  string,
  { email: string },
  { rejectValue: string }
>('auth/forgotPassword', async ({ email }, { rejectWithValue }) => {
  try {
    const res = await api.post('auth/forgot_password', { email });
    // Assuming API returns msg like "Reset link sent"
    return res.data?.message || 'Password reset email sent';
  } catch (error: any) {
    //  console.log(err?.response?.data)
     const msg =
      error?.response.data.message?.[0] as string || error?.message as string || 'Failed to send reset email';
    return rejectWithValue(msg);
  }
});

//otp
 const resetPasswordOTP = createAsyncThunk<
  void, // nothing returned from API body
  { token: string; password: string; password_confirmation: string },
  { rejectValue: string }
>('auth/resetPassword', async (data, { rejectWithValue }) => {
  try {
    await api.post('auth/reset_password', data);
    return;
  } catch (error: any) {
    
    // console.log(error[0])
    console.log(error?.response?.data[0])
    const msg =
      error?.response?.data[0] as string ||
      error?.message as string ||
      'Reset password failed';
    return rejectWithValue(msg);
  }
});


// ✅ Signup API thunk
const registerUser = createAsyncThunk<
  { user: User; token: string },
  {
    first_name: string;
    last_name: string;
    email: string;
    password: string;
    password_confirmation: string;
    phone: string;
  },
  { rejectValue: string }
>('auth/registerUser', async (userData, { rejectWithValue }) => {
  try {
    const response = await api.post('auth/register', { user: userData });
    const token = response.data.token;

    if (!token) {
      throw new Error('Authorization token missing in response');
    }

    return {
      user: response.data.user,
      token,
    };
  } catch (error: any) {
     const msg =
      error?.response.data.message?.[0] as string || error?.message as string ||  'Signup failed';
    return rejectWithValue(msg);
  }
});

//change pass
 const changePassword = createAsyncThunk<
  any,
  { current_password: string; new_password: string; password_confirmation: string },
  { rejectValue: string }
>("auth/changePassword", async (payload, { rejectWithValue, getState }) => {
  try {
    const res = await api.post( "users/change_password",payload);

    return res.data;
  } catch (error: any) {
    console.log(error?.response?.data.message)
    let msg = 'Reset password failed';

  const apiMsg = error?.response?.data?.message;

  if (Array.isArray(apiMsg)) {
    msg = apiMsg[0]; // take the first message
  } else if (typeof apiMsg === 'string') {
    msg = apiMsg;
  }

  return rejectWithValue(msg);
  }
});

/// delete_account
export const deleteAccount = createAsyncThunk<
  void,
  void,
  { rejectValue: string }
>(
  "auth/deleteAccount",
  async (_, { rejectWithValue }) => {
    try {
      await api.post("auth/delete_account"); // token already inside api headers
    } catch (error: any) {
      let msg = "Account deletion failed";

      const apiMsg = error?.response?.data?.message;
      if (Array.isArray(apiMsg)) msg = apiMsg[0];
      else if (typeof apiMsg === "string") msg = apiMsg;
      else if (error?.message) msg = error.message;

      return rejectWithValue(msg);
    }
  }
);

// ✅ Restore token from AsyncStorage thunk
const loginFromStorage = createAsyncThunk<
  { user: User | null; token: string },
  string
>('auth/loginFromStorage', async (token) => {
  return { user: null, token };
});

// ✅ Redux slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.loading = false;
      state.error = null;
    },
    setToken: (state, action) => {
    state.token = action.payload;
    state.user = { id: '1', name: 'Test User', email: 'test@example.com' ,first_name:''}; 
    // you can hardcode or keep null for now
  },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as any;
        state.user = null;
        state.token = null;
      })
      //otp

       .addCase(resetPasswordOTP.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(resetPasswordOTP.fulfilled, state => {
        state.loading = false;
      })
      .addCase(resetPasswordOTP.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Something went wrong';
      })

      //forgot

       .addCase(forgotPassword.pending, (state) => {
        state.loading = true;
        state.error = '';
        state.forgotMsg = '';
      })
      .addCase(forgotPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.forgotMsg = action.payload;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      //changepass

       .addCase(changePassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Signup
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as any;
      })
      ///delete account

       .addCase(deleteAccount.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteAccount.fulfilled, state => {
        state.loading = false;
        state.deleteSuccess = true;
      })
      .addCase(deleteAccount.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Unknown error";
      })

      // Restore
      .addCase(loginFromStorage.fulfilled, (state, action) => {
        state.token = action.payload.token;
        state.user = action.payload.user;
      });
  },
});

// ✅ Exports
export const { logout,setToken } = authSlice.actions;
export { loginUser, registerUser, loginFromStorage,forgotPassword,resetPasswordOTP ,changePassword};
export default authSlice.reducer;
