import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import postsReducer from './slices/postsSlice'
import usersReducer from './slices/usersSlice'
import commentsReducer from './slices/commentsSlice'
import statsReducer from './slices/statsSlice'

export default configureStore({
  reducer: {
    auth: authReducer,
    posts: postsReducer,
    users: usersReducer,
    comments: commentsReducer,
    stats: statsReducer,
  },
})


