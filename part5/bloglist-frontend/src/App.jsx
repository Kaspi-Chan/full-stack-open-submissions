import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import blogService from './services/blogs'
import loginService from './services/login'
import Nottificaton from './components/Nottificaton'
import Togglable from './components/Togglable'
import BlogForm from './components/BlogForm'
import Home from './components/Home'
import Login from './components/Login'
import { Link, Route, Routes, useNavigate } from 'react-router-dom'


const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  const [nottificaitonMessage, setNottificaitonMessage] = useState(null)
  const [isError, setIsError] = useState(false)

  const [showBlogForm, setShowBlogForm] = useState(false)
  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs(blogs)
    )
  }, [])

  useEffect(() => {
    // sign in here
    const loggedInUser = window.localStorage.getItem('loggedInUser')
    if (loggedInUser) {
      const user = JSON.parse(loggedInUser)
      setUser(user)
      blogService.setToken(user.token)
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
      setShowBlogForm(false)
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

  const padding = {
    padding: 5
  }

  return (
    <div>
      <Nottificaton message={nottificaitonMessage} isError={isError} />

      <div>
        <Link style={padding} to="/">blogs</Link>
        {
          user 
          ? <button onClick={handleLogout}>logout</button> 
          : <Link style={padding} to="/login">login</Link>
        }
      </div>

      <Routes>
        <Route path='/blogs/:id' element={<Blog 
        blogs={blogs} user={user} handleLike={handleLike} handleRemove={handleRemove} />} />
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
      </Routes>

      {/* <Togglable
          label="create new blog"
          visible={showBlogForm}
          setVisible={setShowBlogForm}>
          <h2>Create new</h2>
          <BlogForm addBlog={addBlog} handleNottification={handleNottification} />
        </Togglable> */}
    </div>
  )
}

export default App