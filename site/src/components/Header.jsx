'use client'

import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { useState } from 'react'

export function Header() {
  const { user, logout } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/?search=${encodeURIComponent(searchQuery)}`
    }
  }

  return (
    <header className="bg-white shadow-sm">
      <div className="container-custom py-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <Link href="/" className="text-2xl font-bold text-primary-600">
            Mon Blog
          </Link>

          <form onSubmit={handleSearch} className="flex-1 max-w-md mx-4">
            <input
              type="text"
              placeholder="Rechercher des articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </form>

          <nav className="flex items-center gap-4">
            <Link
              href="/"
              className="text-gray-700 hover:text-primary-600 transition"
            >
              Accueil
            </Link>
            
            {user ? (
              <>
                <Link
                  href="/profile"
                  className="text-gray-700 hover:text-primary-600 transition"
                >
                  Profil
                </Link>
                <button
                  onClick={logout}
                  className="text-gray-700 hover:text-primary-600 transition"
                >
                  Déconnexion
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-gray-700 hover:text-primary-600 transition"
                >
                  Connexion
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 transition"
                >
                  Inscription
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}




