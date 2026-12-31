import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import blogService from './services/blogs'
import loginService from './services/login'
import Nottificaton from './components/Nottificaton'
import Togglable from './components/Togglable'
import BlogForm from './components/BlogForm'
import Home from './components/Home'
import Login from './components/Login'
import { Link, Route, Routes, useMatch, useNavigate } from 'react-router-dom'
import CreateBlog from './components/CreateBlog'
import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'

const getUserFromLocalStorage = () => {
  const loggedInUserJSON = window.localStorage.getItem('loggedInUser')
  if (loggedInUserJSON) {
    return JSON.parse(loggedInUserJSON)
  }
  return null
}

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(getUserFromLocalStorage())

  const match = useMatch('/blogs/:id')
  const blog = match ? blogs.find(b => b.id === match.params.id) : null
  const navigate = useNavigate()

  const [nottificaitonMessage, setNottificaitonMessage] = useState(null)
  const [isError, setIsError] = useState(false)

  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs(blogs)
    )
  }, [])

  useEffect(() => {
    // sign in here
    const loggedInUser = getUserFromLocalStorage()
    if (loggedInUser) {
      setUser(loggedInUser)
      blogService.setToken(loggedInUser.token)
    }
  }, [])

  const handleLogin = async (username, password) => {
    try {
      const user = await loginService.login({ username, password })
      window.localStorage.setItem('loggedInUser', JSON.stringify(user))
      setUser(user)
      blogService.setToken(user.token)
      handleNottification(`${user.name} successfully logged in !`, false)
    } catch {
      handleNottification('Wrong username or password', true)
      throw new Error()
    }
  }

  const handleLogout = async () => {
    window.localStorage.removeItem('loggedInUser')
    setUser(null)
    navigate('/')
  }

  const resetNottification = (time = 5000) => {
    setTimeout(() => {
      setNottificaitonMessage(null)
    }, time)
  }

  const handleNottification = (message, isError, time) => {
    setIsError(isError)
    setNottificaitonMessage(message)
    resetNottification(time && time)
  }

  const addBlog = async (blogInfo) => {
    try {
      const newBlog = await blogService.createBlog(blogInfo)
      setBlogs(blogs.concat(newBlog))
      handleNottification(`a new blog "${newBlog.title}"! by ${newBlog.author} added`, false)
      navigate('/')
      return true
    } catch (error) {
      handleNottification(`Couldn't create new blog: ${error}`, true)
      return false
    }
  }

  const handleLike = async (blog) => {
    if (user === null) {
      handleNottification('You must be logged in to like a blog', true)
      return
    }

    try {
      const updatedBlog = await blogService.updateLikes({ ...blog, likes: blog.likes + 1 })
      setBlogs(blogs.map(b => b.id === updatedBlog.id ? updatedBlog : b))
      handleNottification(`Likes of blog: ${blog.title} updated!`, false)
    } catch (error) {
      handleNottification(`Couldn't update likes: ${error}`, true)
    }
  }

  const handleRemove = async (blog) => {
    if (!window.confirm(`Remove blog ${blog.title}! By ${blog.author}`)) return

    try {
      await blogService.deleteBlog(blog.id)
      setBlogs(blogs.filter(b => b.id !== blog.id))
      handleNottification('Blog removed!', false)
      navigate('/')
    } catch (error) {
      handleNottification(`Couldn't remove blog: ${error}`, true)
    }
  }

  const style = { '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' }, marginInline: 0.5 }

  return (
    <Container>
      <AppBar position="static" sx={{ padding: '10px' }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Blog App
          </Typography>
          <Box>
            <Button component={Link} to="/" color='inherit' sx={style}>blogs</Button>
            {user
              && (<Button component={Link} to="/new-blog" color='inherit' sx={style}>new blog</Button>)}
            {user
              ? <Button variant="outlined" onClick={handleLogout} color="inherit" sx={style}>logout</Button>
              : <Button component={Link} to="/login" color='inherit' sx={style}>login</Button>
            }
          </Box>
        </Toolbar>
      </AppBar>

      <Nottificaton message={nottificaitonMessage} isError={isError} />

      <Routes>
        <Route path='/blogs/:id' element={
          <Blog
            blog={blog}
            user={user}
            handleLike={handleLike}
            handleRemove={handleRemove}
          />} />
        <Route path="/" element={
          <Home
            sortedBlogs={sortedBlogs}
            handleLike={handleLike}
            handleRemove={handleRemove}
            user={user}
          />
        }/>
        <Route path="/login" element={
          <Login handleLogin={handleLogin} user={user} />
        } />
        {user &&
          <Route path="/new-blog" element={
            <CreateBlog addBlog={addBlog} handleNottification={handleNottification} />
          } />
        }
      </Routes>
    </Container>
  )
}

export default App