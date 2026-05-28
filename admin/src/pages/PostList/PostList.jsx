import { useState, useEffect } from "react";
import axios from "axios";
import "../RoomList/RoomList.css";

const API_URL = "http://localhost:5000/api";

function PostList({ onNavigate }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  const fetchPosts = async () => {
    try {
      const res = await axios.get(`${API_URL}/posts`, { headers });
      setPosts(res.data.posts || []);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa bài viết này?")) return;
    try {
      await axios.delete(`${API_URL}/posts/${id}`, { headers });
      fetchPosts();
    } catch {
      alert("Xóa thất bại");
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("vi-VN");
  };

  if (loading) {
    return (
      <div className="room-list-page">
        <div className="room-list-header">
          <h1>Bài viết</h1>
        </div>
        <div className="loading-text">Đang tải...</div>
      </div>
    );
  }

  return (
    <div className="room-list-page">
      <div className="room-list-header">
        <h1>Bài viết</h1>
        <button className="btn-create" onClick={() => onNavigate("posts-create")}>
          + Thêm bài viết
        </button>
      </div>

      <div className="room-list-card">
        <table className="room-table">
          <thead>
            <tr>
              <th width="50">STT</th>
              <th>Tiêu đề</th>
              <th>Tóm tắt</th>
              <th width="120">Ngày đăng</th>
              <th width="150">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {posts.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-row">
                  Chưa có bài viết nào
                </td>
              </tr>
            ) : (
              posts.map((post, index) => (
                <tr key={post._id}>
                  <td className="center">{index + 1}</td>
                  <td className="room-name">{post.title}</td>
                  <td style={{ maxWidth: 300, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {post.excerpt}
                  </td>
                  <td className="center">{formatDate(post.createdAt)}</td>
                  <td className="actions">
                    <button
                      className="btn-edit"
                      onClick={() => onNavigate("posts-edit", post._id)}
                    >
                      Sửa
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(post._id)}
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PostList;
