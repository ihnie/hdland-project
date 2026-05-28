import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import "./PropertyDetail.css";

const PropertyDetail = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`http://localhost:5000/api/properties/${id}`);
        setProperty(res.data);
        const simRes = await axios.get("http://localhost:5000/api/properties", {
          params: { category: res.data.category, limit: 4 },
        });
        setSimilar(simRes.data.properties?.filter((p) => p._id !== id).slice(0, 4) || []);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    if (id && !id.startsWith("placeholder")) {
      fetchData();
    } else {
      setProperty({
        _id: id,
        title: "REN 241 - Căn 1K1N Nguyễn Khang mới setup full nội thất",
        description: "Khai trương tòa nhà mới tinh số 3 ngõ 3 Phú Kiều.\nFull nội thất, có ban công.\nPhòng 1k1n phù hợp với hộ gia đình hoặc các bạn sinh viên ở cùng nhau.\nPCCC đầy đủ, có thang thoát hiểm.\nNhà để xe siêu rộng rãi.\nKhông chung chủ, khóa cổng vân tay, giờ giấc tự do thoải mái.\nZalo tư vấn: 0862.022.876",
        price: 4500000,
        roomArea: 29,
        address: "Ngõ 3 Phú Kiều",
        district: { name: "Bắc Từ Liêm" },
        category: "1pn",
        images: [],
        amenities: ["Bàn", "Ban công", "Bình nóng lạnh", "Đệm", "Điều hòa", "Ghế", "Giường", "Hút mùi", "Kệ bếp", "Máy giặt chung", "Rèm", "Thang máy", "Tủ bếp", "Tủ lạnh", "Tủ quần áo", "WiFi"],
        status: "available",
        createdAt: new Date(),
      });
      setSimilar([
        { _id: "s1", title: "Phòng 1K1N ngõ 217 Mai Dịch", address: "Ngõ 217 Mai Dịch", price: 5800000, images: [], status: "available" },
        { _id: "s2", title: "Phòng 1K1N Đại lộ Thăng Long", address: "Ngõ 2 Đại lộ Thăng Long", price: 5000000, images: [], status: "available" },
      ]);
      setLoading(false);
    }
  }, [id]);

  const formatVND = (val) => new Intl.NumberFormat("vi-VN").format(val);

  if (loading) return <div className="pd-loading">Đang tải...</div>;
  if (!property) return <div className="pd-loading">Không tìm thấy phòng</div>;

  const images = property.images?.length > 0
    ? property.images.map((img) => img.startsWith("http") ? img : `http://localhost:5000/uploads/${img}`)
    : ["/hero-bg.png"];

  return (
    <div className="pd-page">
      <div className="pd-container">
        <nav className="pd-breadcrumb">
          <Link to="/">Trang chủ</Link>
          <span>/</span>
          <Link to="/loai-phong">Danh sách phòng</Link>
          <span>/</span>
          <span className="pd-breadcrumb-current">{property.title}</span>
        </nav>

        <div className="pd-header">
          <div>
            <span className={`pd-badge ${property.businessType === "ban" ? "sell" : ""}`}>
              {property.businessType === "ban" ? "BÁN" : "CHO THUÊ"}
            </span>
            <h1 className="pd-title">{property.title}</h1>
            <div className="pd-address-line">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {property.address}{property.district?.name ? `, ${property.district.name}` : ""}, Hà Nội
            </div>
          </div>
          <span className="pd-price">{formatVND(property.price)} VNĐ</span>
        </div>

        <div className="pd-layout">
          <div className="pd-main">
            <div className="pd-gallery">
              <div className="pd-gallery-main">
                <img src={images[activeImg]} alt={property.title} />
                <button className="pd-gallery-prev" onClick={() => setActiveImg((prev) => (prev > 0 ? prev - 1 : images.length - 1))}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
                </button>
                <button className="pd-gallery-next" onClick={() => setActiveImg((prev) => (prev < images.length - 1 ? prev + 1 : 0))}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
                </button>
              </div>
              <div className="pd-thumbs">
                {images.map((img, i) => (
                  <div
                    key={i}
                    className={`pd-thumb ${i === activeImg ? "active" : ""}`}
                    onClick={() => setActiveImg(i)}
                  >
                    <img src={img} alt="" />
                  </div>
                ))}
              </div>
            </div>

            <div className="pd-section">
              <h2>Địa chỉ</h2>
              <table className="pd-address-table">
                <tbody>
                  <tr>
                    <td className="pd-label">Địa chỉ</td>
                    <td>{property.address}</td>
                    <td className="pd-label">Quận/Huyện</td>
                    <td>{property.district?.name}</td>
                  </tr>
                  <tr>
                    <td className="pd-label">Thành phố</td>
                    <td>Hà Nội</td>
                    <td></td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="pd-section">
              <h2>Mô tả</h2>
              <div className="pd-description">
                {property.description?.split("\n").map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </div>

            <div className="pd-section">
              <div className="pd-section-header">
                <h2>Thông tin chi tiết</h2>
                <span className="pd-updated">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  Cập nhật ngày {new Date(property.createdAt).toLocaleDateString("vi-VN")}
                </span>
              </div>
              <div className="pd-detail-box">
                <div className="pd-detail-row">
                  <span className="pd-detail-label">Giá:</span>
                  <span className="pd-detail-value">{formatVND(property.price)} VNĐ</span>
                  <span className="pd-detail-label">Loại phòng:</span>
                  <span className="pd-detail-value">{property.roomType?.name || "—"}</span>
                </div>
                <div className="pd-detail-row">
                  <span className="pd-detail-label">Diện tích:</span>
                  <span className="pd-detail-value">{property.roomArea} m²</span>
                  <span className="pd-detail-label">Hình thức:</span>
                  <span className="pd-detail-value">Cho thuê</span>
                </div>
              </div>
            </div>

            {property.amenities?.length > 0 && (
              <div className="pd-section">
                <h2>Tiện ích</h2>
                <div className="pd-amenities">
                  {property.amenities.map((item) => (
                    <span key={item._id || item} className="pd-amenity">
                      <svg width="18" height="18" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="11" fill="#22c55e" />
                        <polyline points="7 12 10.5 15.5 17 9" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {item.name || item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {similar.length > 0 && (
              <div className="pd-section pd-similar">
                <h2>Phòng tương tự</h2>
                <div className="pd-similar-grid">
                  {similar.map((item) => (
                    <Link to={`/property/${item._id}`} className="pd-similar-card" key={item._id}>
                      <div className="pd-similar-img">
                        <img src={item.images?.[0] ? (item.images[0].startsWith("http") ? item.images[0] : `http://localhost:5000/uploads/${item.images[0]}`) : "/hero-bg.png"} alt="" />
                        <span className={`pd-similar-status ${item.status === "rented" ? "rented" : ""}`}>
                          {item.status === "available" ? "CHO THUÊ" : "ĐÃ THUÊ"}
                        </span>
                        <span className="pd-similar-price">{formatVND(item.price)} VNĐ</span>
                      </div>
                      <h4>{item.title}</h4>
                      <p>{item.address}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="pd-sidebar">
            {property.postedBy && property.postedBy.role !== "admin" && (
              <div className="pd-contact-card">
                <div className="pd-contact-header">
                  <div className="pd-contact-avatar">
                    {property.postedBy.username?.charAt(0).toUpperCase()}
                  </div>
                  <div className="pd-contact-user-info">
                    <span className="pd-contact-name">
                      {property.postedBy.username}
                    </span>
                    <Link to={`/loai-phong?postedBy=${property.postedBy._id}`} className="pd-contact-link">
                      Xem danh sách tin đăng
                    </Link>
                  </div>
                </div>
                <form className="pd-contact-form" onSubmit={(e) => { e.preventDefault(); alert("Đã gửi tin nhắn!"); }}>
                  <input type="text" placeholder="Tên" required />
                  <input type="tel" placeholder="Số điện thoại" required />
                  <input type="email" placeholder="Email" />
                  <textarea rows="4" defaultValue={`Xin chào, tôi đang quan tâm [${property.title}]`} />
                  <button type="submit" className="pd-contact-btn">Gửi tin nhắn</button>
                </form>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
