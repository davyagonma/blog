import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { usersAPI } from '../../services/api'

export const fetchUsers = createAsyncThunk(
  'users/fetchAll',
  async () => {
    const response = await usersAPI.getAll()
    return response.data.data
  }
)

export const updateUser = createAsyncThunk(
  'users/update',
  async ({ id, data }) => {
    const response = await usersAPI.update(id, data)
    return response.data.data
  }
)

export const deleteUser = createAsyncThunk(
  'users/delete',
  async (id) => {
    await usersAPI.delete(id)
    return id
  }
)

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    users: [],
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.isLoading = false
        state.users = action.payload
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error?.message || 'Failed to fetch users'
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        const index = state.users.findIndex(u => u._id === action.payload._id)
        if (index !== -1) {
          state.users[index] = action.payload
        }
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter(u => u._id !== action.payload)
      })
  },
})

export default usersSlice.reducer




