const API_URL = process.env.API_URL || 'http://localhost:3000/api'

function getAuthHeaders() {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  }
}

// Auth
export async function login(credentials) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  })
  
  if (!response.ok) {
    throw new Error('Erreur de connexion')
  }
  
  const result = await response.json()
  return result.data
}

export async function register(userData) {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  })
  
  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || 'Erreur d\'inscription')
  }
  
  const result = await response.json()
  return result.data
}

// Posts
export async function fetchPosts({ page = 1, limit = 9, search = '' } = {}) {
  let url = `${API_URL}/posts?page=${page}&limit=${limit}`
  
  if (search) {
    url += `&search=${encodeURIComponent(search)}`
  }
  
  const response = await fetch(url)
  console.log('Fetching posts from:', url)

  if (!response.ok) {
    console.error('Error fetching posts:', response.status, response.statusText)
    throw new Error('Erreur lors du chargement des articles')
  }

  const result = await response.json()
  console.log('Fetched posts result:', result)
  return result.data
}

export async function fetchPost(id) {
  const response = await fetch(`${API_URL}/posts/${id}`)
  
  if (!response.ok) {
    return null
  }
  
  const result = await response.json()
  return result.data
}

// Comments
export async function fetchComments(postId) {
  const response = await fetch(`${API_URL}/posts/${postId}/comments`)
  
  if (!response.ok) {
    return []
  }
  
  const result = await response.json()
  return result.data || []
}

export async function createComment(postId, data) {
  const response = await fetch(`${API_URL}/posts/${postId}/comments`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  })
  
  if (!response.ok) {
    throw new Error('Erreur lors de la création du commentaire')
  }
  
  const result = await response.json()
  return result.data
}




