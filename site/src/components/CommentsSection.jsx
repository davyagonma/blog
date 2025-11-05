'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from './Button'
import { Input } from './Input'
import { formatDate } from '@/lib/utils'
import { fetchComments, createComment } from '@/lib/api'

export function CommentsSection({ postId }) {
  const { user } = useAuth()
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    loadComments()
  }, [postId])

  const loadComments = async () => {
    try {
      const data = await fetchComments(postId)
      setComments(data)
    } catch (error) {
      console.error('Erreur lors du chargement des commentaires:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!user || !newComment.trim()) return

    setSubmitting(true)
    try {
      await createComment(postId, { text: newComment })
      setNewComment('')
      loadComments()
    } catch (error) {
      console.error('Erreur lors de l\'ajout du commentaire:', error)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className="mt-12">Chargement des commentaires...</div>
  }

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Commentaires ({comments.length})
      </h2>

      {user && (
        <form onSubmit={handleSubmit} className="mb-8">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Ajouter un commentaire..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 mb-4"
            rows={3}
            required
          />
          <Button type="submit" disabled={submitting}>
            {submitting ? 'Envoi...' : 'Publier'}
          </Button>
        </form>
      )}

      {!user && (
        <div className="mb-8 p-4 bg-blue-50 text-blue-700 rounded-lg">
          <a href="/login" className="underline">
            Connectez-vous
          </a>{' '}
          pour poster un commentaire.
        </div>
      )}

      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            Aucun commentaire pour le moment.
          </p>
        ) : (
          comments.map((comment) => (
            <div key={comment._id} className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <span className="font-semibold text-gray-900">
                  {comment.author?.username || 'Inconnu'}
                </span>
                <span className="text-sm text-gray-500">
                  {formatDate(comment.createdAt)}
                </span>
              </div>
              <p className="text-gray-700">{comment.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}




