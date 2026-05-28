import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./MyPosts.css";

const API_URL = "http://localhost:5000/api";

const MyPosts = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    const fetchPosts = async () => {
      try {
        const res = await axios.get(`${API_URL}/properties/my-posts`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPosts(res.data);
      } catch {
        // silent
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return <span className="mp-badge mp-badge-pending">Chờ duyệt</span>;
      case "approved":
        return <span className="mp-badge mp-badge-approved">Đã duyệt</span>;
      case "rejected":
        return <span className="mp-badge mp-badge-rejected">Từ chối</span>;
      default:
        return null;
    }
  };

  const formatPrice = (price) => `${new Intl.NumberFormat("vi-VN").format(price)} đ`;

  return (
    <div className="my-posts-page">
      <div className="my-posts-container">
        <div className="my-posts-header">
          <h1>Bài đăng của tôi</h1>
          <Link to="/dang-tin" className="mp-btn-create">+ Đăng tin mới</Link>
        </div>

        {loading ? (
          <p className="mp-loading">Đang tải...</p>
        ) : posts.length === 0 ? (
          <div className="mp-empty">
            <p>Bạn chưa có bài đăng nào.</p>
            <Link to="/dang-tin" className="mp-btn-create">Đăng tin ngay</Link>
          </div>
        ) : (
          <div className="mp-grid">
            {posts.map((post) => (
              <div className="mp-card" key={post._id}>
                <div className="mp-card-image">
                  <img
                    src={post.images?.[0] ? (post.images[0].startsWith("http") ? post.images[0] : `http://localhost:5000/uploads/${post.images[0]}`) : "/hero-bg.png"}
                    alt={post.title}
                  />
                  {getStatusBadge(post.approvalStatus)}
                </div>
                <div className="mp-card-info">
                  <h3>{post.title}</h3>
                  <p className="mp-card-address">{post.address}</p>
                  <div className="mp-card-meta">
                    <span className="mp-card-price">{formatPrice(post.price)}</span>
                    <span className="mp-card-area">{post.roomArea ? `${post.roomArea} m²` : ""}</span>
                  </div>
                  <p className="mp-card-date">
                    Đăng ngày: {new Date(post.createdAt).toLocaleDateString("vi-VN")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyPosts;
