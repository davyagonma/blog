import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  CircularProgress
} from '@mui/material'
import {
  Description as PostIcon,
  Person as UserIcon,
  Comment as CommentIcon
} from '@mui/icons-material'
import { fetchStats } from '../store/slices/statsSlice'

const StatCard = ({ title, value, icon: Icon, color }) => (
  <Paper sx={{ p: 3, height: '100%' }}>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Box
        sx={{
          bgcolor: `${color}.light`,
          p: 2,
          borderRadius: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Icon sx={{ fontSize: 40, color: `${color}.main` }} />
      </Box>
      <Box>
        <Typography variant="h4" fontWeight="bold">
          {value}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {title}
        </Typography>
      </Box>
    </Box>
  </Paper>
)

export default function Dashboard() {
  const dispatch = useDispatch()
  const { users, posts, comments, isLoading } = useSelector((state) => state.stats)

  useEffect(() => {
    dispatch(fetchStats())
  }, [dispatch])

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Tableau de bord
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Vue d'ensemble de votre blog
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} sm={4}>
          <StatCard
            title="Articles"
            value={posts}
            icon={PostIcon}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard
            title="Utilisateurs"
            value={users}
            icon={UserIcon}
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard
            title="Commentaires"
            value={comments}
            icon={CommentIcon}
            color="warning"
          />
        </Grid>
      </Grid>
    </Container>
  )
}




