import { useEffect, useState } from "react";
import API from "../services/api";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ title: "", content: "" });
  const [comments, setComments] = useState({});
  const [commentText, setCommentText] = useState({});

  const fetchPosts = async () => {
    const res = await API.get("/posts");
    setPosts(res.data);
    res.data.forEach((post) => fetchComments(post._id));
  };

  const fetchComments = async (postId) => {
    const res = await API.get(`/comments/${postId}`);
    setComments((prev) => ({ ...prev, [postId]: res.data }));
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const createPost = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    await API.post("/posts", form, {
      headers: { Authorization: `Bearer ${token}` },
    });

    setForm({ title: "", content: "" });
    fetchPosts();
  };

  const addComment = async (postId) => {
    const token = localStorage.getItem("token");

    await API.post(
      `/comments/${postId}`,
      { text: commentText[postId] },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setCommentText({ ...commentText, [postId]: "" });
    fetchComments(postId);
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="posts-page">
      <nav className="blog-navbar">
        <h2>NovaBlog</h2>
        <button onClick={logout}>Logout</button>
      </nav>

      <div className="posts-container">
        <header className="posts-header">
          <span className="badge">Creator Dashboard</span>
          <h1>All Blog Posts</h1>
          <p>Create blogs, read posts, and interact through comments.</p>
        </header>

        <form className="create-card" onSubmit={createPost}>
          <h2>Create New Post</h2>

          <input
            placeholder="Post title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <textarea
            placeholder="Write your blog content..."
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
          />

          <button type="submit">Publish Post</button>
        </form>

        <div className="blog-list">
          {posts.map((post) => (
            <div className="blog-card" key={post._id}>
              <h2>{post.title}</h2>
              <p>{post.content}</p>
              <small>Author: {post.author?.username || "Anonymous"}</small>

              <div className="comments-section">
                <h4>Comments</h4>

                {(comments[post._id] || []).map((comment) => (
                  <div className="comment" key={comment._id}>
                    <b>{comment.author?.username || "User"}:</b> {comment.text}
                  </div>
                ))}

                <div className="comment-box">
                  <input
                    placeholder="Write a comment..."
                    value={commentText[post._id] || ""}
                    onChange={(e) =>
                      setCommentText({
                        ...commentText,
                        [post._id]: e.target.value,
                      })
                    }
                  />

                  <button onClick={() => addComment(post._id)}>
                    Add Comment
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Posts;