import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { statsAPI } from '../../services/api'

export const fetchStats = createAsyncThunk(
  'stats/fetch',
  async () => {
    const response = await statsAPI.getStats()
    return response.data.data
  }
)

const statsSlice = createSlice({
  name: 'stats',
  initialState: {
    users: 0,
    posts: 0,
    comments: 0,
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStats.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchStats.fulfilled, (state, action) => {
        state.isLoading = false
        state.users = action.payload.users
        state.posts = action.payload.posts
        state.comments = action.payload.comments
      })
      .addCase(fetchStats.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error?.message || 'Failed to fetch stats'
      })
  },
})

export default statsSlice.reducer




