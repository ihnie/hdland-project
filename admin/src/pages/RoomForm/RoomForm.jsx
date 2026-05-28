import { useState, useEffect } from "react";
import axios from "axios";
import "./RoomForm.css";

const API_URL = "http://localhost:5000/api";

function RoomForm({ editId, onNavigate }) {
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
    isFeatured: false,
  });
  const [images, setImages] = useState(null);
  const [roomTypes, setRoomTypes] = useState([]);
  const [areas, setAreas] = useState([]);
  const [amenities, setAmenities] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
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

  useEffect(() => {
    if (editId) {
      const fetchRoom = async () => {
        try {
          const res = await axios.get(`${API_URL}/properties/${editId}`);
          const room = res.data;
          setForm({
            title: room.title || "",
            roomType: room.roomType?._id || "",
            area: room.area?._id || "",
            description: room.description || "",
            address: room.address || "",
            city: room.city || "",
            district: room.district?._id || "",
            price: room.price || "",
            roomArea: room.roomArea || "",
            businessType: room.businessType || "cho-thue",
            amenities: room.amenities?.map((a) => a._id) || [],
            isFeatured: room.isFeatured || false,
          });
        } catch {
          setError("Không thể tải thông tin phòng");
        }
      };
      fetchRoom();
    }
  }, [editId]);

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
      formData.append("isFeatured", form.isFeatured);
      if (form.roomArea) formData.append("roomArea", form.roomArea);
      if (images) {
        for (let i = 0; i < images.length; i++) {
          formData.append("images", images[i]);
        }
      }

      if (editId) {
        await axios.put(`${API_URL}/properties/${editId}`, formData, {
          headers: { ...headers, "Content-Type": "multipart/form-data" },
        });
      } else {
        await axios.post(`${API_URL}/properties`, formData, {
          headers: { ...headers, "Content-Type": "multipart/form-data" },
        });
      }

      onNavigate("rooms-all");
    } catch (err) {
      setError(err.response?.data?.message || "Có lỗi xảy ra");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="room-form-page">
      <div className="room-form-header">
        <h1>{editId ? "Sửa phòng" : "Thêm phòng mới"}</h1>
        <button className="btn-back" onClick={() => onNavigate("rooms-all")}>
          ← Quay lại
        </button>
      </div>

      <form className="room-form-card" onSubmit={handleSubmit}>
        {error && <div className="form-error">{error}</div>}

        <div className="form-grid">
          <div className="form-group full">
            <label>Tên phòng *</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Nhập tên phòng"
              required
            />
          </div>

          <div className="form-group">
            <label>Loại phòng</label>
            <select name="roomType" value={form.roomType} onChange={handleChange}>
              <option value="">-- Chọn loại phòng --</option>
              {roomTypes.map((rt) => (
                <option key={rt._id} value={rt._id}>
                  {rt.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Khu vực</label>
            <select name="area" value={form.area} onChange={handleChange}>
              <option value="">-- Chọn khu vực --</option>
              {areas.map((a) => (
                <option key={a._id} value={a._id}>
                  {a.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Hình thức kinh doanh</label>
            <select name="businessType" value={form.businessType} onChange={handleChange}>
              <option value="cho-thue">Cho thuê</option>
              <option value="ban">Bán</option>
            </select>
          </div>

          <div className="form-group">
            <label>Giá (VNĐ) *</label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="Nhập giá"
              required
            />
          </div>

          <div className="form-group">
            <label>Diện tích (m²)</label>
            <input
              type="number"
              name="roomArea"
              value={form.roomArea}
              onChange={handleChange}
              placeholder="Nhập diện tích"
            />
          </div>

          <div className="form-group">
            <label>Thành phố</label>
            <select name="city" value={form.city} onChange={handleChange}>
              <option value="">-- Chọn tỉnh/thành --</option>
              <option value="Hà Nội">Hà Nội</option>
              <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
              <option value="Đà Nẵng">Đà Nẵng</option>
              <option value="Hải Phòng">Hải Phòng</option>
              <option value="Cần Thơ">Cần Thơ</option>
              <option value="An Giang">An Giang</option>
              <option value="Bà Rịa - Vũng Tàu">Bà Rịa - Vũng Tàu</option>
              <option value="Bắc Giang">Bắc Giang</option>
              <option value="Bắc Kạn">Bắc Kạn</option>
              <option value="Bạc Liêu">Bạc Liêu</option>
              <option value="Bắc Ninh">Bắc Ninh</option>
              <option value="Bến Tre">Bến Tre</option>
              <option value="Bình Định">Bình Định</option>
              <option value="Bình Dương">Bình Dương</option>
              <option value="Bình Phước">Bình Phước</option>
              <option value="Bình Thuận">Bình Thuận</option>
              <option value="Cà Mau">Cà Mau</option>
              <option value="Cao Bằng">Cao Bằng</option>
              <option value="Đắk Lắk">Đắk Lắk</option>
              <option value="Đắk Nông">Đắk Nông</option>
              <option value="Điện Biên">Điện Biên</option>
              <option value="Đồng Nai">Đồng Nai</option>
              <option value="Đồng Tháp">Đồng Tháp</option>
              <option value="Gia Lai">Gia Lai</option>
              <option value="Hà Giang">Hà Giang</option>
              <option value="Hà Nam">Hà Nam</option>
              <option value="Hà Tĩnh">Hà Tĩnh</option>
              <option value="Hải Dương">Hải Dương</option>
              <option value="Hậu Giang">Hậu Giang</option>
              <option value="Hòa Bình">Hòa Bình</option>
              <option value="Hưng Yên">Hưng Yên</option>
              <option value="Khánh Hòa">Khánh Hòa</option>
              <option value="Kiên Giang">Kiên Giang</option>
              <option value="Kon Tum">Kon Tum</option>
              <option value="Lai Châu">Lai Châu</option>
              <option value="Lâm Đồng">Lâm Đồng</option>
              <option value="Lạng Sơn">Lạng Sơn</option>
              <option value="Lào Cai">Lào Cai</option>
              <option value="Long An">Long An</option>
              <option value="Nam Định">Nam Định</option>
              <option value="Nghệ An">Nghệ An</option>
              <option value="Ninh Bình">Ninh Bình</option>
              <option value="Ninh Thuận">Ninh Thuận</option>
              <option value="Phú Thọ">Phú Thọ</option>
              <option value="Phú Yên">Phú Yên</option>
              <option value="Quảng Bình">Quảng Bình</option>
              <option value="Quảng Nam">Quảng Nam</option>
              <option value="Quảng Ngãi">Quảng Ngãi</option>
              <option value="Quảng Ninh">Quảng Ninh</option>
              <option value="Quảng Trị">Quảng Trị</option>
              <option value="Sóc Trăng">Sóc Trăng</option>
              <option value="Sơn La">Sơn La</option>
              <option value="Tây Ninh">Tây Ninh</option>
              <option value="Thái Bình">Thái Bình</option>
              <option value="Thái Nguyên">Thái Nguyên</option>
              <option value="Thanh Hóa">Thanh Hóa</option>
              <option value="Thừa Thiên Huế">Thừa Thiên Huế</option>
              <option value="Tiền Giang">Tiền Giang</option>
              <option value="Trà Vinh">Trà Vinh</option>
              <option value="Tuyên Quang">Tuyên Quang</option>
              <option value="Vĩnh Long">Vĩnh Long</option>
              <option value="Vĩnh Phúc">Vĩnh Phúc</option>
              <option value="Yên Bái">Yên Bái</option>
            </select>
          </div>

          <div className="form-group">
            <label>Quận</label>
            <select name="district" value={form.district} onChange={handleChange}>
              <option value="">-- Chọn quận --</option>
              {districts.map((d) => (
                <option key={d._id} value={d._id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group full">
            <label>Địa chỉ *</label>
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Nhập địa chỉ chi tiết"
              required
            />
          </div>

          <div className="form-group full">
            <label>Mô tả *</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Nhập mô tả phòng"
              rows="4"
              required
            />
          </div>

          <div className="form-group full">
            <label>Hình ảnh</label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => setImages(e.target.files)}
            />
          </div>

          <div className="form-group full">
            <label className="featured-checkbox">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, isFeatured: e.target.checked }))
                }
              />
              <span>Chung Cư Mini Nổi Bật</span>
            </label>
          </div>

          <div className="form-group full">
            <label>Tiện ích</label>
            <div className="amenity-grid">
              {amenities.length === 0 ? (
                <span className="no-data">Chưa có tiện ích. Vui lòng thêm trong mục Tiện ích.</span>
              ) : (
                amenities.map((am) => (
                  <label key={am._id} className="amenity-checkbox">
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

        <div className="form-actions">
          <button type="button" className="btn-cancel" onClick={() => onNavigate("rooms-all")}>
            Hủy
          </button>
          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? "Đang lưu..." : editId ? "Cập nhật" : "Thêm phòng"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default RoomForm;
