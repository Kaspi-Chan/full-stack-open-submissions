const Blog = ({ blog, user, handleLike, handleRemove }) => {
  const blogStyle = {
    paddingLeft: 2,
    marginBottom: 5
  }

  if (!blog) {
    return null
  }

  return (
    <div style={blogStyle} className='blog' data-testid='blog'>
      <h1 className='blog-title'>{blog.author} : {blog.title} </h1>
      <div className='blog-content'>
        <a href={blog.url}>{blog.url}</a>
        <div>
          likes: {blog.likes}
          {user && <button onClick={async () => handleLike(blog)}>like</button>}
        </div>
        <div>Added by: {blog.user?.name ?? 'No data'}</div>
        {(user?.username || '') === blog.user?.username && <button onClick={async () => handleRemove(blog)}>remove</button>}
      </div>
    </div>
  )
}

export default Blog