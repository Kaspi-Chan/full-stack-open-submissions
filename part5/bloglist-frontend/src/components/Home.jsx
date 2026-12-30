import { Link } from 'react-router-dom'

const Home = ({ sortedBlogs }) => {
  return (
    <div>
      <h2>blogs</h2>
      <ul>
        {sortedBlogs.map(blog =>
          <li key={blog.id} data-testid='blog'>
            <Link to={`/blogs/${blog.id}`}>
              {blog.title} by {blog.author}
            </Link>
          </li>
        )}
      </ul>
    </div>
  )

}

export default Home