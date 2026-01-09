import { useEffect, useState } from "react";
import { createBlog, getBlogs } from "../api/api";

const BlogForm = () => {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    image_link: "",
    short_description: "",
    long_description: "",
    published: false,
  });

  const [blogs, setBlogs] = useState([]);

  const fetchBlogs = async () => {
    try {
      const res = await getBlogs();

      // ✅ IMPORTANT FIX
      setBlogs(res.rows || []);
    } catch (err) {
      console.error("Failed to fetch blogs:", err);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createBlog(formData);
      fetchBlogs(); // refresh list
      setFormData({
        title: "",
        author: "",
        image_link: "",
        short_description: "",
        long_description: "",
        published: false,
      });
    } catch (error) {
      console.error(error);
      alert("Error creating blog");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        {/* FORM */}
        <form onSubmit={handleSubmit} style={styles.form}>
          <h2 style={styles.heading}>Create Blog</h2>

          <input
            type="text"
            name="title"
            placeholder="Blog Title"
            value={formData.title}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="text"
            name="author"
            placeholder="Author Name"
            value={formData.author}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="text"
            name="image_link"
            placeholder="Image URL"
            value={formData.image_link}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="text"
            name="short_description"
            placeholder="Short Description"
            value={formData.short_description}
            onChange={handleChange}
            style={styles.input}
          />

          <textarea
            name="long_description"
            placeholder="Write your blog content here..."
            rows="6"
            value={formData.long_description}
            onChange={handleChange}
            style={styles.textarea}
          />

          <label style={styles.checkboxWrapper}>
            <input
              type="checkbox"
              name="published"
              checked={formData.published}
              onChange={handleChange}
            />
            Publish this blog
          </label>

          <button type="submit" style={styles.button}>
            Create Blog
          </button>
        </form>

        {/* BLOG LIST */}
        <div style={styles.list}>
          <h3 style={styles.listHeading}>Blogs ({blogs.length})</h3>

          {blogs.length === 0 && (
            <p style={styles.empty}>No blogs created yet.</p>
          )}

          {blogs.map((blog) => (
            <div key={blog.id} style={styles.blogCard}>
              <h4>{blog.title || "Untitled Blog"}</h4>

              <p style={styles.author}>By {blog.author || "Unknown"}</p>

              {blog.image_link && (
                <img
                  src={blog.image_link}
                  alt={blog.title}
                  style={{
                    width: "100%",
                    borderRadius: "6px",
                    margin: "8px 0",
                  }}
                />
              )}

              <p>{blog.short_description}</p>

              <span
                style={{
                  ...styles.badge,
                  background: blog.published ? "#16a34a" : "#f59e0b",
                }}
              >
                {blog.published ? "Published" : "Draft"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogForm;

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f4f6f8",
    padding: "40px",
  },
  wrapper: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "30px",
  },
  form: {
    background: "#ffffff",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  heading: {
    fontSize: "22px",
    fontWeight: "600",
    color: "#333",
  },
  input: {
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  textarea: {
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
    resize: "vertical",
  },
  checkboxWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "14px",
  },
  button: {
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    background: "#2563eb",
    color: "#fff",
    fontSize: "15px",
    cursor: "pointer",
  },
  list: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
    overflowY: "auto",
    maxHeight: "80vh",
  },
  listHeading: {
    marginBottom: "15px",
    fontSize: "20px",
    fontWeight: "600",
  },
  blogCard: {
    padding: "15px",
    borderRadius: "8px",
    background: "#f9fafb",
    marginBottom: "12px",
  },
  author: {
    fontSize: "13px",
    color: "#666",
  },
  badge: {
    display: "inline-block",
    marginTop: "8px",
    padding: "4px 8px",
    borderRadius: "4px",
    color: "#fff",
    fontSize: "12px",
  },
  empty: {
    color: "#777",
  },
};
