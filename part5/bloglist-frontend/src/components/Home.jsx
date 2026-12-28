import { Link } from "react-router-dom"
import Blog from "./Blog"

const Home = ({ sortedBlogs }) => {
  return (
    <div>
      <h2>blogs</h2>
      <ul>
        {sortedBlogs.map(blog =>
          <li key={blog.id}>
            <Link to={`/blogs/${blog.id}`}>
              {blog.title} by {blog.author}
            </Link>
          </li>
        )}
      </ul>
    </div>
      //   <Blog
      //     key={blog.id}
      //     blog={blog}
      //     handleLike={handleLike}
      //     handleRemove={handleRemove}
      //     user={user} />
  )

}

export default Home