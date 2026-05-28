import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./News.css";

const News = () => {
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const res = await axios.get("http://localhost:5000/api/posts", {
          params: { page: currentPage, limit: 5 },
        });
        setPosts(res.data.posts || []);
        setTotalPages(res.data.totalPages || 1);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, [currentPage]);

  const timeAgo = (date) => {
    const now = new Date();
    const diff = Math.floor((now - new Date(date)) / (1000 * 60 * 60 * 24));
    if (diff === 0) return "Hôm nay";
    if (diff === 1) return "1 ngày trước";
    return `${diff} ngày trước`;
  };

  const placeholderPosts = [
    {
      _id: "p1",
      title: "Kinh nghiệm thuê căn hộ mini ở Hà Nội cho người mới",
      excerpt: "Bạn đang tìm một căn hộ mini phù hợp tại Hà Nội? Bài viết này sẽ chia sẻ những kinh nghiệm quan trọng để giúp bạn chọn được nơi ở ưng ý với chi phí hợp lý.",
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    },
    {
      _id: "p2",
      title: "Top 5 khu vực thuê phòng giá tốt tại Cầu Giấy",
      excerpt: "Cầu Giấy là một trong những quận sôi động nhất Hà Nội. Với vị trí thuận tiện và giao thông phát triển, khu vực này luôn là lựa chọn hàng đầu của sinh viên và người đi làm.",
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    },
    {
      _id: "p3",
      title: "Hướng dẫn đăng ký tạm trú khi thuê phòng",
      excerpt: "Khi thuê phòng tại Hà Nội, đăng ký tạm trú là thủ tục cần thiết. Bài viết này hướng dẫn chi tiết để bạn hoàn thành nhanh chóng và đúng quy định.",
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    },
  ];

  const displayPosts = posts.length > 0 ? posts : placeholderPosts;

  return (
    <div className="news-page">
      <div className="news-banner">
        <div className="news-banner-bg">
          <img src="/hero-bg.png" alt="" />
          <div className="news-banner-overlay"></div>
        </div>
        <div className="news-banner-content">
          <h1>Tin tức & bài viết</h1>
        </div>
      </div>

      <div className="news-container">
        {loading ? (
          <div className="news-loading">Đang tải...</div>
        ) : (
          <div className="news-list">
            {displayPosts.map((post) => (
              <article className="news-card" key={post._id}>
                <div className="news-card-thumb">
                  <Link to={`/bai-viet/${post._id}`}>
                    <img
                      src={post.image ? (post.image.startsWith("http") ? post.image : `http://localhost:5000/uploads/${post.image}`) : "/hero-bg.png"}
                      alt={post.title}
                    />
                  </Link>
                </div>
                <div className="news-card-content">
                  <div className="news-card-body">
                    <h2 className="news-card-title">
                      <Link to={`/bai-viet/${post._id}`}>{post.title}</Link>
                    </h2>
                    <p className="news-card-excerpt">{post.excerpt}</p>
                  </div>
                  <div className="news-card-footer">
                    <div className="news-card-meta">
                      <span className="news-card-date">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                          <line x1="16" y1="2" x2="16" y2="6" />
                          <line x1="8" y1="2" x2="8" y2="6" />
                          <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        {timeAgo(post.createdAt)}
                      </span>
                    </div>
                    <Link to={`/bai-viet/${post._id}`} className="news-card-btn">
                      Xem chi tiết
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="news-pagination">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                className={`news-page-btn ${p === currentPage ? "active" : ""}`}
                onClick={() => setCurrentPage(p)}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default News;
