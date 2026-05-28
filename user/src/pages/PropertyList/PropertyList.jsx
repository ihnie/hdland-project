import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axios from "axios";
import { BedDouble, Scaling, ImageIcon } from "lucide-react";
import "./PropertyList.css";

const API_URL = "http://localhost:5000/api";

const PropertyList = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category") || "";
  const districtParam = searchParams.get("district") || "";
  const postedByParam = searchParams.get("postedBy") || "";
  const statusParam = searchParams.get("status") || "";
  const minPriceParam = searchParams.get("minPrice") || "";
  const maxPriceParam = searchParams.get("maxPrice") || "";

  const [properties, setProperties] = useState([]);
  const [roomTypes, setRoomTypes] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [viewMode, setViewMode] = useState("grid");
  const [statusFilter, setStatusFilter] = useState(statusParam);
  const [categoryFilter, setCategoryFilter] = useState(categoryParam);
  const [districtFilter, setDistrictFilter] = useState(districtParam);
  const [searchText, setSearchText] = useState("");
  const [minPrice, setMinPrice] = useState(minPriceParam ? Number(minPriceParam) : 2000000);
  const [maxPrice, setMaxPrice] = useState(maxPriceParam ? Number(maxPriceParam) : 10000000);
  const [areaMin, setAreaMin] = useState("");
  const [areaMax, setAreaMax] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(!!(minPriceParam || maxPriceParam));
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMeta = async () => {
      try {
        const [rtRes, dRes] = await Promise.all([
          axios.get(`${API_URL}/room-types`),
          axios.get(`${API_URL}/districts`),
        ]);
        setRoomTypes(rtRes.data);
        setDistricts(dRes.data);
      } catch {
        // silent
      }
    };
    fetchMeta();
  }, []);

  useEffect(() => {
    setCategoryFilter(categoryParam);
    setDistrictFilter(districtParam);
    setStatusFilter(statusParam);
    if (minPriceParam) {
      setMinPrice(Number(minPriceParam));
      setShowAdvanced(true);
    }
    if (maxPriceParam) {
      setMaxPrice(Number(maxPriceParam));
      setShowAdvanced(true);
    }
    setCurrentPage(1);
  }, [categoryParam, districtParam, statusParam, minPriceParam, maxPriceParam]);

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      try {
        const params = { page: currentPage, limit: 8 };
        if (categoryFilter) params.category = categoryFilter;
        if (districtFilter) params.district = districtFilter;
        if (statusFilter) params.status = statusFilter;
        if (postedByParam) params.postedBy = postedByParam;
        if (searchText) params.search = searchText;
        if (showAdvanced) {
          params.minPrice = minPrice;
          params.maxPrice = maxPrice;
          if (areaMin) params.areaMin = areaMin;
          if (areaMax) params.areaMax = areaMax;
        }
        const res = await axios.get(`${API_URL}/properties`, { params });
        setProperties(res.data.properties || []);
        setTotalPages(res.data.totalPages || 1);
        setTotal(res.data.total || 0);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, [categoryFilter, districtFilter, statusFilter, minPrice, maxPrice, areaMin, areaMax, currentPage, searchText, showAdvanced, postedByParam]);

  const handleReset = () => {
    setCategoryFilter("");
    setDistrictFilter("");
    setMinPrice(2000000);
    setMaxPrice(10000000);
    setAreaMin("");
    setAreaMax("");
    setStatusFilter("");
    setSearchText("");
    setCurrentPage(1);
  };

  const formatVND = (val) => new Intl.NumberFormat("vi-VN").format(val);
  const getRoomTypeName = (id) => roomTypes.find((r) => r._id === id)?.name || "";
  const getDistrictName = (id) => districts.find((d) => d._id === id)?.name || "";

  const pageTitle = categoryFilter
    ? getRoomTypeName(categoryFilter) || "Danh sách phòng"
    : districtFilter
      ? getDistrictName(districtFilter) || "Danh sách phòng"
      : "Tất cả phòng";

  return (
    <div className="property-list-page">
      <div className="pl-filter-section">
        <div className="pl-filter-wrapper">
          <div className="pl-filter-row">
            <div className="pl-search-input">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                placeholder="Nhập từ khóa..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              className="pl-select"
            >
              <option value="">Trạng thái</option>
              <option value="available">Còn trống</option>
              <option value="rented">Đã thuê</option>
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => { setCategoryFilter(e.target.value); setCurrentPage(1); }}
              className="pl-select"
            >
              <option value="">Loại phòng</option>
              {roomTypes.map((rt) => (
                <option key={rt._id} value={rt._id}>{rt.name}</option>
              ))}
            </select>

            <button
              type="button"
              className={`pl-btn-red pl-btn-advanced ${showAdvanced ? "active" : ""}`}
              onClick={() => setShowAdvanced(!showAdvanced)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" />
                <line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" />
                <line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" />
                <line x1="1" y1="14" x2="7" y2="14" /><line x1="9" y1="8" x2="15" y2="8" />
                <line x1="17" y1="16" x2="23" y2="16" />
              </svg>
              Nâng cao
            </button>

            <button type="button" className="pl-btn-red pl-btn-search" onClick={() => setCurrentPage(1)}>
              Tìm kiếm
            </button>
          </div>

          {showAdvanced && (
            <>
              <div className="pl-filter-row pl-filter-row2">
                <select className="pl-select" disabled>
                  <option>Thành phố</option>
                  <option>Hà Nội</option>
                </select>

                <select
                  value={districtFilter}
                  onChange={(e) => { setDistrictFilter(e.target.value); setCurrentPage(1); }}
                  className="pl-select"
                >
                  <option value="">Quận/Huyện</option>
                  {districts.map((d) => (
                    <option key={d._id} value={d._id}>{d.name}</option>
                  ))}
                </select>

                <input
                  type="number"
                  className="pl-input"
                  placeholder="Diện tích từ"
                  value={areaMin}
                  onChange={(e) => setAreaMin(e.target.value)}
                />
                <input
                  type="number"
                  className="pl-input"
                  placeholder="Diện tích đến"
                  value={areaMax}
                  onChange={(e) => setAreaMax(e.target.value)}
                />
              </div>

              <div className="pl-price-slider">
                <p className="pl-price-label">
                  Khoảng giá từ <strong>{formatVND(minPrice)} VND</strong> đến <strong>{formatVND(maxPrice)} VND</strong>
                </p>
                <div className="pl-range-track">
                  <input
                    type="range"
                    min="0"
                    max="20000000"
                    step="500000"
                    value={minPrice}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (val < maxPrice) setMinPrice(val);
                    }}
                    className="pl-range-input"
                  />
                  <input
                    type="range"
                    min="0"
                    max="20000000"
                    step="500000"
                    value={maxPrice}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (val > minPrice) setMaxPrice(val);
                    }}
                    className="pl-range-input"
                  />
                </div>
              </div>

              <div className="pl-amenities">
                {["Điều hòa", "Nóng lạnh", "Ban công", "Gác lửng", "Thang máy", "Bảo vệ", "Tự do giờ giấc", "Wifi"].map((item) => (
                  <label key={item} className="pl-amenity-item">
                    <input type="checkbox" />
                    <span>{item}</span>
                  </label>
                ))}
                <button className="pl-filter-reset" onClick={handleReset}>Đặt lại</button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="pl-container">
        <div className="pl-breadcrumb">
          <Link to="/">Trang chủ</Link>
          <span>&gt;</span>
          <Link to="/loai-phong">Danh sách phòng</Link>
          {(categoryFilter || districtFilter) && (
            <>
              <span>&gt;</span>
              <span className="pl-breadcrumb-current">{pageTitle}</span>
            </>
          )}
        </div>

        <h1 className="pl-title">{pageTitle}</h1>

        <div className="pl-layout">
          <div className="pl-main">
            <div className="pl-toolbar">
              <span className="pl-count">{total || properties.length} phòng</span>
              <div className="pl-toolbar-right">
                <div className="pl-view-toggle">
                  <button
                    className={viewMode === "grid" ? "active" : ""}
                    onClick={() => setViewMode("grid")}
                    aria-label="Xem dạng lưới"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="3" y="3" width="7" height="7" rx="1" />
                      <rect x="14" y="3" width="7" height="7" rx="1" />
                      <rect x="3" y="14" width="7" height="7" rx="1" />
                      <rect x="14" y="14" width="7" height="7" rx="1" />
                    </svg>
                  </button>
                  <button
                    className={viewMode === "list" ? "active" : ""}
                    onClick={() => setViewMode("list")}
                    aria-label="Xem dạng danh sách"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="3" y="4" width="18" height="4" rx="1" />
                      <rect x="3" y="10" width="18" height="4" rx="1" />
                      <rect x="3" y="16" width="18" height="4" rx="1" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="pl-loading">Đang tải...</div>
            ) : (
              <div className={`pl-grid ${viewMode === "list" ? "pl-grid-list" : ""}`}>
                {properties.map((item) => (
                  <Link to={`/property/${item._id}`} className={`pl-card pl-card-link ${viewMode === "list" ? "pl-card-list" : ""}`} key={item._id}>
                    {viewMode === "list" ? (
                      <>
                        <div className="pl-card-image">
                          <img
                            src={item.images?.[0] ? (item.images[0].startsWith("http") ? item.images[0] : `http://localhost:5000/uploads/${item.images[0]}`) : "/hero-bg.png"}
                            alt={item.title}
                          />
                        </div>
                        <div className="pl-card-info">
                          <div className="pl-list-top">
                            <span className={`pl-list-badge ${item.status === "rented" ? "rented" : ""}`}>
                              {item.status === "available" ? "CHO THUÊ" : "ĐÃ THUÊ"}
                            </span>
                            <span className="pl-list-price">{new Intl.NumberFormat("vi-VN").format(item.price)} VNĐ</span>
                          </div>
                          <h3>{item.title}</h3>
                          <p className="pl-card-address">{item.address}</p>
                          <div className="pl-list-bottom">
                            <div className="pl-card-meta-left">
                              <span>
                                <BedDouble size={14} />
                                {item.roomArea} m²
                              </span>
                              <span className="pl-card-category">{item.roomType?.name}</span>
                            </div>
                            <span className="pl-card-detail-btn">Xem chi tiết</span>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="pl-card-image">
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
                        <div className="pl-card-info">
                          <h3>{item.title}</h3>
                          <p className="pl-card-address">{item.address}, {item.district?.name}</p>
                          <div className="pl-card-meta">
                            <div className="pl-card-meta-left">
                              <span>
                                <BedDouble size={16} />
                                {item.roomType?.name || "—"}
                              </span>
                              <span>
                                <Scaling size={16} />
                                {item.roomArea} m²
                              </span>
                            </div>
                            <span className="pl-card-category">{item.roomType?.name}</span>
                          </div>
                        </div>
                      </>
                    )}
                  </Link>
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="pl-pagination">
                {currentPage > 1 && (
                  <button className="pl-page-btn" onClick={() => setCurrentPage(currentPage - 1)}>&lt;</button>
                )}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    className={`pl-page-btn ${p === currentPage ? "active" : ""}`}
                    onClick={() => setCurrentPage(p)}
                  >
                    {p}
                  </button>
                ))}
                {currentPage < totalPages && (
                  <button className="pl-page-btn" onClick={() => setCurrentPage(currentPage + 1)}>&gt;</button>
                )}
              </div>
            )}
          </div>

          <aside className="pl-sidebar">
            <div className="pl-sidebar-box">
              <h3 className="pl-sidebar-title">Phòng nổi bật</h3>
              <div className="pl-featured-card">
                <div className="pl-featured-img">
                  <img src="/hero-bg.png" alt="Phòng nổi bật" />
                  <span className="pl-featured-badge">NỔI BẬT</span>
                  <span className="pl-featured-status">CHO THUÊ</span>
                  <span className="pl-featured-price">7.000.000 VNĐ</span>
                  <span className="pl-featured-address">Số 26 Nguyễn Văn Huyên - Cầu Giấy</span>
                </div>
              </div>
            </div>

            <div className="pl-sidebar-box">
              <h3 className="pl-sidebar-title">Loại phòng</h3>
              <ul className="pl-sidebar-list">
                {roomTypes.map((rt) => (
                  <li key={rt._id}><Link to={`/loai-phong?category=${rt._id}`}>{rt.name}</Link></li>
                ))}
                <li><Link to="/loai-phong">Tất cả phòng</Link></li>
              </ul>
            </div>

            <div className="pl-sidebar-box">
              <h3 className="pl-sidebar-title">Phòng theo quận/huyện</h3>
              <ul className="pl-sidebar-list">
                {districts.map((d) => (
                  <li key={d._id}><Link to={`/loai-phong?district=${d._id}`}>{d.name}</Link></li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default PropertyList;
