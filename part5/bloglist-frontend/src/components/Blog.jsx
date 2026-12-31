import { Box, Button, Card, CardContent, Link, Typography } from '@mui/material'

const Blog = ({ blog, user, handleLike, handleRemove }) => {
  if (!blog) {
    return null
  }

  return (
    <Card sx={{ marginBlock: 2 }} className='blog'>
      <CardContent>
        <Typography variant="h4">{blog.title}</Typography>
        <Typography variant="subtitle1">by {blog.author}</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'flex-start' }}>
          <Link href={blog.url}>{blog.url}</Link>
          <div>Added by: {blog.user?.name ?? 'No data'}</div>
          <div>
            likes: {blog.likes}
            {user && <Button sx={{ marginLeft: 1 }} variant="outlined" color="info" onClick={async () => handleLike(blog)}>like</Button>}
          </div>
          {(user?.username || '') === blog.user?.username && <Button color="error" variant="outlined" onClick={async () => handleRemove(blog)}>remove</Button>}
        </Box>
      </CardContent>
    </Card>
  )
}

export default Blog