import { useState } from 'react'
import { useParams } from 'react-router-dom'

const Blog = ({ blogs, user, handleLike, handleRemove }) => {
  const blogStyle = {
    paddingLeft: 2,
    marginBottom: 5
  }

  const id = useParams().id
  const blog = blogs.find(b => b.id === id)

  if (!blog) {
    return null
  }

  return (
    <div style={blogStyle} className='blog' data-testid='blog'>
      <div className='blog-content'>
        <h1>{blog.author} : {blog.title} </h1>
      </div>
      <div className='blog-secondary-content'>
        <a href={blog.url}>{blog.url}</a>
        <div>
          likes: {blog.likes}
          <button onClick={async () => handleLike(blog)}>like</button>
        </div>
        <div>Added by: {blog.user?.name ?? 'No data'}</div>
        {(user?.username || '') === blog.user?.username && <button onClick={async () => handleRemove(blog)}>remove</button>}
      </div>
    </div>
  )
}

export default Blog