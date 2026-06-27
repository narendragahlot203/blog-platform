import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const createBlog = async () => {
    try {
      await axios.post("http://localhost:5000/api/blog/create", {
        title,
        content,
      });

      alert("Blog Created");
      setTitle("");
      setContent("");
      getBlogs();
    } catch (error) {
      console.log(error);
    }
  };

  const getBlogs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/blog");
      setBlogs(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateBlog = async () => {
    try {
      await axios.put(`http://localhost:5000/api/blog/${editId}`, {
        title,
        content,
      });

      alert("Blog Updated");

      setTitle("");
      setContent("");
      setEditId(null);
      setIsEditing(false);
      getBlogs();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteBlog = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/blog/${id}`);
      getBlogs();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getBlogs();
  }, []);

  return (
    <div className="container">
      <h1>BLOG PLATFORM</h1>

      <div className="form-box">
        <input
          type="text"
          placeholder="Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Blog Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button onClick={isEditing ? updateBlog : createBlog}>
          {isEditing ? "Update Blog" : "Create Blog"}
        </button>
      </div>

      <br />

      <input
        type="text"
        placeholder="Search Blog..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <hr />

      {blogs
        .filter((blog) =>
          blog.title.toLowerCase().includes(search.toLowerCase())
        )
        .map((blog) => (
          <div className="blog-card" key={blog._id}>
            <h2>{blog.title}</h2>
            <p>{blog.content}</p>

            <button
              onClick={() => {
                setEditId(blog._id);
                setTitle(blog.title);
                setContent(blog.content);
                setIsEditing(true);
              }}
            >
              EDIT
            </button>

            <button onClick={() => deleteBlog(blog._id)}>
              DELETE
            </button>
          </div>
        ))}
    </div>
  );
}

export default App;