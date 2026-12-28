import BlogForm from "./BlogForm"

const CreateBlog = ({ addBlog, handleNottification }) => {
  return (
    <div>
      <h2>Create new</h2>
      <BlogForm addBlog={addBlog} handleNottification={handleNottification} />
    </div>
  )
}

export default CreateBlog