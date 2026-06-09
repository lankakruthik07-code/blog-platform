import { useEffect, useState } from "react";
import API from "../services/api";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({
    title: "",
    content: "",
  });
  const [comments, setComments] = useState({});
  const [commentText, setCommentText] = useState({});

  const fetchPosts = async () => {
    const res = await API.get("/posts");
    setPosts(res.data);

    res.data.forEach((post) => {
      fetchComments(post._id);
    });
  };

  const fetchComments = async (postId) => {
    const res = await API.get(`/comments/${postId}`);
    setComments((prev) => ({
      ...prev,
      [postId]: res.data,
    }));
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const createPost = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    await API.post("/posts", form, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setForm({ title: "", content: "" });
    fetchPosts();
  };

  const addComment = async (postId) => {
    const token = localStorage.getItem("token");

    await API.post(
      `/comments/${postId}`,
      { text: commentText[postId] },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setCommentText({ ...commentText, [postId]: "" });
    fetchComments(postId);
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div>
      <h1>All Blog Posts</h1>

      <button onClick={logout}>Logout</button>

      <br />
      <br />

      <form onSubmit={createPost}>
        <input
          placeholder="Post title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <br />

        <textarea
          placeholder="Post content"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
        />

        <br />

        <button type="submit">Create Post</button>
      </form>

      <hr />

      {posts.map((post) => (
        <div key={post._id}>
          <h2>{post.title}</h2>
          <p>{post.content}</p>
          <small>Author: {post.author?.username}</small>

          <h4>Comments</h4>

          {(comments[post._id] || []).map((comment) => (
            <p key={comment._id}>
              <b>{comment.author?.username}: </b>
              {comment.text}
            </p>
          ))}

          <input
            placeholder="Write a comment"
            value={commentText[post._id] || ""}
            onChange={(e) =>
              setCommentText({
                ...commentText,
                [post._id]: e.target.value,
              })
            }
          />

          <button onClick={() => addComment(post._id)}>Add Comment</button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default Posts;