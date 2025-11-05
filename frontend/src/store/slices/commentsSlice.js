import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { commentsAPI } from '../../services/api'

export const fetchAllComments = createAsyncThunk(
  'comments/fetchAll',
  async () => {
    const response = await commentsAPI.getAll()
    return response.data.data
  }
)

export const deleteComment = createAsyncThunk(
  'comments/delete',
  async ({ postId, commentId }) => {
    await commentsAPI.delete(postId, commentId)
    return commentId
  }
)

const commentsSlice = createSlice({
  name: 'comments',
  initialState: {
    comments: [],
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllComments.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchAllComments.fulfilled, (state, action) => {
        state.isLoading = false
        state.comments = action.payload
      })
      .addCase(fetchAllComments.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error?.message || 'Failed to fetch comments'
      })
      .addCase(deleteComment.fulfilled, (state, action) => {
        state.comments = state.comments.filter(c => c._id !== action.payload)
      })
  },
})

export default commentsSlice.reducer




