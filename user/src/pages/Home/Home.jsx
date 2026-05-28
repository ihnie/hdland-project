import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { BedDouble, Scaling, ImageIcon } from "lucide-react";
import useScrollReveal from "../../hooks/useScrollReveal";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [roomTypes, setRoomTypes] = useState([]);
  const [districtPage, setDistrictPage] = useState(0);
  const [searchForm, setSearchForm] = useState({
    category: "",
    district: "",
    priceRange: "",
  });

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchForm.category) params.set("category", searchForm.category);
    if (searchForm.district) params.set("district", searchForm.district);
    if (searchForm.priceRange) {
      const [min, max] = searchForm.priceRange.split("-");
      if (min) params.set("minPrice", min);
      if (max) params.set("maxPrice", max);
    }
    navigate(`/loai-phong?${params.toString()}`);
  };

  const handleTabClick = (status) => {
    if (status) {
      navigate(`/loai-phong?status=${status}`);
    } else {
      navigate("/loai-phong");
    }
  };

  useEffect(() => {
    if (districts.length <= 4) return;
    const totalPages = Math.ceil(districts.length / 4);
    const timer = setInterval(() => {
      setDistrictPage((prev) => (prev + 1) % totalPages);
    }, 5000);
    return () => clearInterval(timer);
  }, [districts]);

  const featuredRef = useScrollReveal();
  const categoryRef = useScrollReveal();
  const districtRef = useScrollReveal();
  const testimonialRef = useScrollReveal();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [propRes, distRes, rtRes] = await Promise.all([
          axios.get("http://localhost:5000/api/properties?limit=50"),
          axios.get("http://localhost:5000/api/districts"),
          axios.get("http://localhost:5000/api/room-types"),
        ]);
        setProperties(propRes.data.properties || []);
        setDistricts(distRes.data || []);
        setRoomTypes(rtRes.data || []);
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, []);

  const getRoomTypeImage = (rtId) => {
    const prop = properties.find((p) => p.roomType?._id === rtId && p.images?.length > 0);
    if (!prop) return "/hero-bg.png";
    const img = prop.images[0];
    return img.startsWith("http") ? img : `http://localhost:5000/uploads/${img}`;
  };

  const getRoomTypeCount = (rtId) => properties.filter((p) => p.roomType?._id === rtId).length;

  const testimonials = [
    {
      content: "Phòng rộng rãi, sạch sẽ và hiện đại. Mình rất hài lòng với chất lượng dịch vụ của HN LAND.",
      author: "Quang Vũ",
    },
    {
      content: "Mình đã thuê tại HN LAND hơn 1 năm. Nhân viên hỗ trợ nhiệt tình, giá hợp lý và phòng đúng như mô tả.",
      author: "Minh Trà",
    },
    {
      content: "Tìm phòng nhanh, dễ chọn. Phòng đầy đủ nội thất, an ninh tốt và vào ở rất thuận tiện.",
      author: "Thanh Hải",
    },
  ];

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-bg">
          <img src="/hero-bg.png" alt="" />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <h1>HN LAND</h1>
          <p>
            HN LAND là đơn vị cho thuê căn hộ mini uy tín tại Hà Nội. Chúng tôi cung cấp đa dạng
            loại phòng từ studio đến căn hộ 2 phòng ngủ, đầy đủ tiện ích với mức giá hợp lý.
          </p>

          <div className="hero-tabs">
            <button className="hero-tab" onClick={() => handleTabClick("")}>Tất cả</button>
            <button className="hero-tab" onClick={() => handleTabClick("available")}>Còn trống</button>
            <button className="hero-tab" onClick={() => handleTabClick("rented")}>Đã thuê</button>
          </div>
        </div>
      </section>

      <div className="search-bar">
        <div className="search-bar-inner">
          <select
            value={searchForm.category}
            onChange={(e) => setSearchForm({ ...searchForm, category: e.target.value })}
          >
            <option value="">Loại phòng</option>
            {roomTypes.map((rt) => (
              <option key={rt._id} value={rt._id}>{rt.name}</option>
            ))}
          </select>

          <select
            value={searchForm.district}
            onChange={(e) => setSearchForm({ ...searchForm, district: e.target.value })}
          >
            <option value="">Quận/Huyện</option>
            {districts.map((d) => (
              <option key={d._id} value={d._id}>{d.name}</option>
            ))}
          </select>

          <select
            value={searchForm.priceRange}
            onChange={(e) => setSearchForm({ ...searchForm, priceRange: e.target.value })}
          >
            <option value="">Mức giá theo tháng</option>
            <option value="0-5000000">Dưới 5 triệu</option>
            <option value="5000000-8000000">Từ 5 - 8 triệu</option>
            <option value="8000000-12000000">Từ 8 - 12 triệu</option>
            <option value="12000000-">Trên 12 triệu</option>
          </select>

          <button className="search-btn" onClick={handleSearch}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            Tìm kiếm
          </button>
        </div>
      </div>

      <section className="section reveal-fade-up" ref={featuredRef}>
        <div className="section-container">
          <h2 className="section-title">Căn hộ mini nổi bật</h2>
          <div className="property-grid">
            {properties.length > 0 ? (
              properties.slice(0, 3).map((item) => (
                <Link to={`/property/${item._id}`} className="property-card" key={item._id}>
                  <div className="property-image">
                    <img
                      src={item.images?.[0] ? (item.images[0].startsWith("http") ? item.images[0] : `http://localhost:5000/uploads/${item.images[0]}`) : "/hero-bg.png"}
                      alt={item.title}
                    />
                    {item.isFeatured && <span className="property-badge-featured">NỔI BẬT</span>}
                    <span className="property-badge-status">
                      {item.businessType === "ban" ? "BÁN" : "CHO THUÊ"}
                    </span>
                    <span className="property-img-count">
                      <ImageIcon size={14} />
                      {item.images?.length || 0}
                    </span>
                  </div>
                  <div className="property-info">
                    <h3>{item.title}</h3>
                    <p className="property-address">{item.address}, {item.district?.name}</p>
                    <div className="property-meta">
                      <div className="property-meta-left">
                        <span>
                          <BedDouble size={16} />
                          {item.roomType?.name || "—"}
                        </span>
                        <span>
                          <Scaling size={16} />
                          {item.roomArea} m²
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <p style={{ color: "#94a3b8", textAlign: "center", gridColumn: "1/-1" }}>Chưa có phòng nổi bật</p>
            )}
          </div>
        </div>
      </section>

      <section className="section section-gray reveal-fade-up" ref={categoryRef}>
        <div className="section-container">
          <h2 className="section-title">Tìm theo loại phòng</h2>
          <div className="category-grid">
            {roomTypes.map((type) => (
              <Link to={`/loai-phong?category=${type._id}`} className="category-card" key={type._id}>
                <img src={getRoomTypeImage(type._id)} alt={type.name} />
                <div className="category-overlay">
                  <div className="category-top">
                    <span className="category-count">{getRoomTypeCount(type._id)} phòng</span>
                    <h3>{type.name}</h3>
                  </div>
                  <span className="category-viewmore">
                    Xem thêm
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section reveal-slide-left" ref={districtRef}>
        <div className="section-container">
          <div className="district-section">
            <div className="district-title">
              <h2>Tìm theo<br />quận/huyện</h2>
            </div>
            <div className="district-grid">
              {districts.slice(districtPage * 4, districtPage * 4 + 4).map((d) => (
                <Link to={`/khu-vuc/${d.name}`} className="district-card" key={d._id}>
                  <img
                    src={d.image ? `http://localhost:5000/uploads/${d.image}` : "/hero-bg.png"}
                    alt={d.name}
                  />
                  <div className="district-overlay">
                    <h3>{d.name}</h3>
                    <span className="district-link">
                      Xem thêm
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-gray reveal-fade-up" ref={testimonialRef}>
        <div className="section-container">
          <h2 className="section-title">Khách hàng nói gì về HN LAND</h2>
          <div className="testimonial-grid">
            {testimonials.map((t, i) => (
              <div className="testimonial-card" key={i}>
                <div className="testimonial-quote">❝</div>
                <p>{t.content}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.author.charAt(0)}</div>
                  <div>
                    <span>Từ</span>
                    <strong>{t.author}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
