import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Posts from './pages/Posts'
import PostForm from './pages/PostForm'
import Users from './pages/Users'
import Comments from './pages/Comments'

function App() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated)

  return (
    <Routes>
      <Route path="/login" element={
        isAuthenticated ? <Navigate to="/dashboard" /> : <Login />
      } />
      
      <Route element={<Layout />}>
        <Route path="/dashboard" element={
          isAuthenticated ? <Dashboard /> : <Navigate to="/login" />
        } />
        <Route path="/posts" element={
          isAuthenticated ? <Posts /> : <Navigate to="/login" />
        } />
        <Route path="/posts/new" element={
          isAuthenticated ? <PostForm /> : <Navigate to="/login" />
        } />
        <Route path="/posts/edit/:id" element={
          isAuthenticated ? <PostForm /> : <Navigate to="/login" />
        } />
        <Route path="/users" element={
          isAuthenticated ? <Users /> : <Navigate to="/login" />
        } />
        <Route path="/comments" element={
          isAuthenticated ? <Comments /> : <Navigate to="/login" />
        } />
        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Route>
    </Routes>
  )
}

export default App




