import { useState } from 'react'
import { TextField, Button } from '@mui/material'

const BlogForm = ({ addBlog, handleNottification }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const handleCreateBlog = async (event) => {
    event.preventDefault()

    if (title === '' || author === '' || url === '') {
      handleNottification('Please provide all information', true)
      return
    }

    const success = await addBlog({ title, author, url })
    if (success) {
      setTitle('')
      setAuthor('')
      setUrl('')
    }
  }

  return (
    <form onSubmit={handleCreateBlog} style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
      <div>
        <TextField
          label="title"
          value={title}
          onChange={({ target }) => setTitle(target.value)}
        />
      </div>
      <div>
        <TextField
          label="author"
          value={author}
          onChange={({ target }) => setAuthor(target.value)}
        />
      </div>
      <div>
        <TextField
          label="url"
          value={url}
          onChange={({ target }) => setUrl(target.value)}
        />
      </div>
      <Button type='submit' variant="contained" >Create</Button>
    </form>
  )
}

export default BlogForm