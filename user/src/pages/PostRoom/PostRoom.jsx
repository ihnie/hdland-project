import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./PostRoom.css";

const API_URL = "http://localhost:5000/api";
const CITY_OPTIONS = [
  "Hà Nội",
  "TP. Hồ Chí Minh",
  "Đà Nẵng",
  "Hải Phòng",
  "Cần Thơ",
  "An Giang",
  "Bà Rịa - Vũng Tàu",
  "Bắc Giang",
  "Bắc Kạn",
  "Bạc Liêu",
  "Bắc Ninh",
  "Bến Tre",
  "Bình Định",
  "Bình Dương",
  "Bình Phước",
  "Bình Thuận",
  "Cà Mau",
  "Cao Bằng",
  "Đắk Lắk",
  "Đắk Nông",
  "Điện Biên",
  "Đồng Nai",
  "Đồng Tháp",
  "Gia Lai",
  "Hà Giang",
  "Hà Nam",
  "Hà Tĩnh",
  "Hải Dương",
  "Hậu Giang",
  "Hòa Bình",
  "Hưng Yên",
  "Khánh Hòa",
  "Kiên Giang",
  "Kon Tum",
  "Lai Châu",
  "Lâm Đồng",
  "Lạng Sơn",
  "Lào Cai",
  "Long An",
  "Nam Định",
  "Nghệ An",
  "Ninh Bình",
  "Ninh Thuận",
  "Phú Thọ",
  "Phú Yên",
  "Quảng Bình",
  "Quảng Nam",
  "Quảng Ngãi",
  "Quảng Ninh",
  "Quảng Trị",
  "Sóc Trăng",
  "Sơn La",
  "Tây Ninh",
  "Thái Bình",
  "Thái Nguyên",
  "Thanh Hóa",
  "Thừa Thiên Huế",
  "Tiền Giang",
  "Trà Vinh",
  "Tuyên Quang",
  "Vĩnh Long",
  "Vĩnh Phúc",
  "Yên Bái",
];

const PostRoom = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    roomType: "",
    area: "",
    description: "",
    address: "",
    city: "",
    district: "",
    price: "",
    roomArea: "",
    businessType: "cho-thue",
    amenities: [],
  });
  const [images, setImages] = useState(null);
  const [roomTypes, setRoomTypes] = useState([]);
  const [areas, setAreas] = useState([]);
  const [amenities, setAmenities] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    const fetchData = async () => {
      try {
        const [rtRes, aRes, amRes, dRes] = await Promise.all([
          axios.get(`${API_URL}/room-types`),
          axios.get(`${API_URL}/areas`),
          axios.get(`${API_URL}/amenities`),
          axios.get(`${API_URL}/districts`),
        ]);
        setRoomTypes(rtRes.data);
        setAreas(aRes.data);
        setAmenities(amRes.data);
        setDistricts(dRes.data);
      } catch {
        // silent
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAmenityToggle = (id) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(id)
        ? prev.amenities.filter((a) => a !== id)
        : [...prev.amenities, id],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("description", form.description);
      formData.append("price", form.price);
      formData.append("address", form.address);
      formData.append("city", form.city);
      formData.append("district", form.district);
      formData.append("roomType", form.roomType);
      formData.append("area", form.area);
      formData.append("businessType", form.businessType);
      formData.append("amenities", form.amenities.join(","));
      if (form.roomArea) formData.append("roomArea", form.roomArea);
      if (images) {
        for (let i = 0; i < images.length; i += 1) {
          formData.append("images", images[i]);
        }
      }

      await axios.post(`${API_URL}/properties`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      navigate("/bai-dang-cua-toi");
    } catch (err) {
      setError(err.response?.data?.message || "Có lỗi xảy ra.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-room-page">
      <div className="post-room-container">
        <h1>Đăng tin cho thuê phòng</h1>
        <p className="post-room-desc">Bài đăng sẽ được quản trị viên duyệt trước khi hiển thị.</p>

        <form className="post-room-form" onSubmit={handleSubmit}>
          {error && <div className="post-room-error">{error}</div>}

          <div className="prf-grid">
            <div className="prf-group full">
              <label>Tên phòng *</label>
              <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="Nhập tên phòng" required />
            </div>

            <div className="prf-group">
              <label>Loại phòng</label>
              <select name="roomType" value={form.roomType} onChange={handleChange}>
                <option value="">-- Chọn loại phòng --</option>
                {roomTypes.map((rt) => (
                  <option key={rt._id} value={rt._id}>{rt.name}</option>
                ))}
              </select>
            </div>

            <div className="prf-group">
              <label>Khu vực</label>
              <select name="area" value={form.area} onChange={handleChange}>
                <option value="">-- Chọn khu vực --</option>
                {areas.map((a) => (
                  <option key={a._id} value={a._id}>{a.name}</option>
                ))}
              </select>
            </div>

            <div className="prf-group">
              <label>Hình thức</label>
              <select name="businessType" value={form.businessType} onChange={handleChange}>
                <option value="cho-thue">Cho thuê</option>
                <option value="ban">Bán</option>
              </select>
            </div>

            <div className="prf-group">
              <label>Giá (VNĐ) *</label>
              <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="Nhập giá" required />
            </div>

            <div className="prf-group">
              <label>Diện tích (m²)</label>
              <input type="number" name="roomArea" value={form.roomArea} onChange={handleChange} placeholder="Nhập diện tích" />
            </div>

            <div className="prf-group">
              <label>Thành phố</label>
              <select name="city" value={form.city} onChange={handleChange}>
                <option value="">-- Chọn tỉnh/thành --</option>
                {CITY_OPTIONS.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            <div className="prf-group">
              <label>Quận/Huyện</label>
              <select name="district" value={form.district} onChange={handleChange}>
                <option value="">-- Chọn quận/huyện --</option>
                {districts.map((d) => (
                  <option key={d._id} value={d._id}>{d.name}</option>
                ))}
              </select>
            </div>

            <div className="prf-group full">
              <label>Địa chỉ *</label>
              <input type="text" name="address" value={form.address} onChange={handleChange} placeholder="Nhập địa chỉ chi tiết" required />
            </div>

            <div className="prf-group full">
              <label>Mô tả *</label>
              <textarea name="description" value={form.description} onChange={handleChange} placeholder="Nhập mô tả phòng" rows="4" required></textarea>
            </div>

            <div className="prf-group full">
              <label>Hình ảnh</label>
              <input type="file" multiple accept="image/*" onChange={(e) => setImages(e.target.files)} />
            </div>

            <div className="prf-group full">
              <label>Tiện ích</label>
              <div className="prf-amenity-grid">
                {amenities.length === 0 ? (
                  <span className="prf-no-data">Chưa có tiện ích</span>
                ) : (
                  amenities.map((am) => (
                    <label key={am._id} className="prf-amenity-item">
                      <input
                        type="checkbox"
                        checked={form.amenities.includes(am._id)}
                        onChange={() => handleAmenityToggle(am._id)}
                      />
                      <span>{am.name}</span>
                    </label>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="prf-actions">
            <button type="button" className="prf-btn-cancel" onClick={() => navigate("/")}>Hủy</button>
            <button type="submit" className="prf-btn-submit" disabled={loading}>
              {loading ? "Đang gửi..." : "Đăng tin"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostRoom;
