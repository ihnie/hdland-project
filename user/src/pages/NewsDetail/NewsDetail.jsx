import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import "./NewsDetail.css";

const NewsDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`http://localhost:5000/api/posts/${id}`);
        setPost(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    if (id && !id.startsWith("p")) {
      fetchPost();
    } else {
      setPost({
        _id: id,
        title: "Kinh nghiệm thuê căn hộ mini ở Hà Nội cho người mới",
        content: `
          <h2>1. Xác định ngân sách</h2>
          <p>Trước khi bắt đầu tìm phòng, bạn nên xác định rõ mức chi phí thuê hàng tháng. Tại Hà Nội, giá thuê căn hộ mini thường dao động từ 3 đến 12 triệu đồng tùy khu vực và diện tích.</p>
          <h2>2. Chọn khu vực phù hợp</h2>
          <p>Hãy ưu tiên khu vực gần nơi làm việc hoặc trường học để tiết kiệm thời gian di chuyển. Các quận như Cầu Giấy, Nam Từ Liêm và Tây Hồ là lựa chọn phổ biến với nhiều mức giá.</p>
          <h2>3. Kiểm tra kỹ trước khi ký hợp đồng</h2>
          <p>Nên đến xem trực tiếp để kiểm tra điện, nước, an ninh và các tiện ích đi kèm. Đồng thời, cần đọc kỹ hợp đồng và chú ý điều khoản về tiền cọc, thời gian thuê.</p>
          <h2>4. Hỏi rõ các khoản phí phát sinh</h2>
          <p>Ngoài tiền thuê, bạn nên hỏi trước về điện, nước, internet, gửi xe và phí dịch vụ để tránh phát sinh ngoài dự kiến.</p>
        `,
        image: "",
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      });
      setLoading(false);
    }
  }, [id]);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

  if (loading) return <div className="nd-loading">Đang tải...</div>;
  if (!post) return <div className="nd-loading">Không tìm thấy bài viết</div>;

  return (
    <div className="news-detail-page">
      <div className="nd-banner">
        <div className="nd-banner-bg">
          <img
            src={post.image ? (post.image.startsWith("http") ? post.image : `http://localhost:5000/uploads/${post.image}`) : "/hero-bg.png"}
            alt=""
          />
          <div className="nd-banner-overlay"></div>
        </div>
        <div className="nd-banner-content">
          <h1>{post.title}</h1>
        </div>
      </div>

      <div className="nd-container">
        <div className="nd-meta">
          <span className="nd-date">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            {formatDate(post.createdAt)}
          </span>
        </div>

        <div
          className="nd-content"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <div className="nd-back">
          <Link to="/bai-viet" className="nd-back-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Quay lại danh sách bài viết
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsDetail;
