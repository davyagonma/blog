import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { postsAPI } from '../../services/api'

export const fetchPosts = createAsyncThunk(
  'posts/fetchAll',
  async (params = {}) => {
    const response = await postsAPI.getAll(params)
    return response.data.data
  }
)

export const fetchPostById = createAsyncThunk(
  'posts/fetchById',
  async (id) => {
    const response = await postsAPI.getById(id)
    return response.data.data
  }
)

export const createPost = createAsyncThunk(
  'posts/create',
  async (data) => {
    const response = await postsAPI.create(data)
    return response.data.data
  }
)

export const updatePost = createAsyncThunk(
  'posts/update',
  async ({ id, data }) => {
    const response = await postsAPI.update(id, data)
    return response.data.data
  }
)

export const updateCurrentPost = createAsyncThunk(
  'posts/updateCurrent',
  async ({ id, data }) => {
    const response = await postsAPI.update(id, data)
    return response.data.data
  }
)

export const deletePost = createAsyncThunk(
  'posts/delete',
  async (id) => {
    await postsAPI.delete(id)
    return id
  }
)

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    posts: [],
    currentPost: null,
    isLoading: false,
    error: null,
  },
  reducers: {
    clearCurrentPost: (state) => {
      state.currentPost = null
    },
    setCurrentPost: (state, action) => {
      state.currentPost = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.isLoading = false
        state.posts = action.payload.posts
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error?.message || 'Failed to fetch posts'
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.posts.unshift(action.payload)
      })
      .addCase(updatePost.fulfilled, (state, action) => {
        const index = state.posts.findIndex(p => p._id === action.payload._id)
        if (index !== -1) {
          state.posts[index] = action.payload
        }
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.posts = state.posts.filter(p => p._id !== action.payload)
      })
      .addCase(fetchPostById.pending, (state) => {
        state.isLoading = true
      })
      .addCase(fetchPostById.fulfilled, (state, action) => {
        state.currentPost = action.payload
        state.isLoading = false
      })
      .addCase(fetchPostById.rejected, (state) => {
        state.isLoading = false
      })
  },
})

export const { clearCurrentPost, setCurrentPost } = postsSlice.actions
export default postsSlice.reducer

