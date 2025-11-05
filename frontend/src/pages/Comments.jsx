import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Container,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  CircularProgress
} from '@mui/material'
import { Delete as DeleteIcon } from '@mui/icons-material'
import {
  fetchAllComments,
  deleteComment
} from '../store/slices/commentsSlice'

export default function Comments() {
  const dispatch = useDispatch()
  const { comments, isLoading } = useSelector((state) => state.comments)
  const [deleteId, setDeleteId] = useState(null)
  const [openDialog, setOpenDialog] = useState(false)

  useEffect(() => {
    dispatch(fetchAllComments())
  }, [dispatch])

  const handleDelete = () => {
    if (deleteId) {
      dispatch(deleteComment({ postId: deleteId.postId, commentId: deleteId.commentId }))
      setOpenDialog(false)
      setDeleteId(null)
    }
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Gestion des Commentaires
      </Typography>

      {isLoading ? (
        <Box display="flex" justifyContent="center" py={4}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper} sx={{ mt: 3 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Texte</TableCell>
                <TableCell>Auteur</TableCell>
                <TableCell>Article</TableCell>
                <TableCell>Date</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {comments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5}>
                    <Typography color="text.secondary" align="center" py={2}>
                      Aucun commentaire trouvé
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                comments.map((comment) => (
                  <TableRow key={comment._id}>
                    <TableCell>{comment.text}</TableCell>
                    <TableCell>{comment.author?.username || 'Inconnu'}</TableCell>
                    <TableCell>{comment.post?.title || 'Article supprimé'}</TableCell>
                    <TableCell>
                      {new Date(comment.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell align="right">
                      <IconButton
                        color="error"
                        onClick={() => {
                          setDeleteId({ postId: comment.post?._id, commentId: comment._id })
                          setOpenDialog(true)
                        }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Confirmer la suppression</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Êtes-vous sûr de vouloir supprimer ce commentaire ?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Annuler</Button>
          <Button onClick={handleDelete} color="error" variant="contained">
            Supprimer
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  )
}




