const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");

dotenv.config();

const RoomType = require("./models/RoomType");
const Area = require("./models/Area");
const Amenity = require("./models/Amenity");
const District = require("./models/District");
const Property = require("./models/Property");
const Post = require("./models/Post");
const User = require("./models/User");
const Setting = require("./models/Setting");

const MONGO_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/renhouse";

// Ảnh mẫu phòng - mỗi ảnh khác nhau hoàn toàn
const ROOM_IMAGES = [
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",  // studio apartment
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",  // modern living room
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",  // bedroom white
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800",  // kitchen modern
  "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800",  // bright kitchen
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",  // luxury house exterior
  "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800",  // cozy bedroom
  "https://images.unsplash.com/photo-1515263487990-61b07816b324?w=800",  // apartment building
  "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800",  // minimal bedroom
  "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800",  // bathroom modern
];

// Ảnh mẫu bài viết - mỗi ảnh khác nhau hoàn toàn
const POST_IMAGES = [
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800",  // keys real estate
  "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",  // suburban house
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",  // modern house
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",  // villa pool
  "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=800",  // apartment balcony
  "https://images.unsplash.com/photo-1560184897-ae75f418493e?w=800",  // city skyline
  "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800",  // interior design
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",  // luxury interior
  "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800",  // townhouse
  "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800",  // new apartment
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // ===== ROOM TYPES =====
    await RoomType.deleteMany({});
    const roomTypes = await RoomType.insertMany([
      { name: "Phòng đơn" },
      { name: "Studio" },
      { name: "1 phòng ngủ" },
      { name: "2 phòng ngủ" },
      { name: "Duplex" },
      { name: "Penthouse" },
      { name: "Phòng ghép" },
      { name: "Mini House" },
      { name: "Căn hộ dịch vụ" },
      { name: "Homestay" },
    ]);
    console.log(`✅ Seeded ${roomTypes.length} Room Types`);

    // ===== AREAS =====
    await Area.deleteMany({});
    const areas = await Area.insertMany([
      { name: "Trung tâm" },
      { name: "Gần trường đại học" },
      { name: "Gần bệnh viện" },
      { name: "Gần khu công nghiệp" },
      { name: "Ven đô" },
      { name: "Gần công viên" },
      { name: "Gần chợ/siêu thị" },
      { name: "Gần bến xe" },
      { name: "Khu dân cư mới" },
      { name: "Phố cổ" },
    ]);
    console.log(`✅ Seeded ${areas.length} Areas`);

    // ===== AMENITIES =====
    await Amenity.deleteMany({});
    const amenities = await Amenity.insertMany([
      { name: "WiFi" },
      { name: "Điều hòa" },
      { name: "Bình nóng lạnh" },
      { name: "Tủ lạnh" },
      { name: "Máy giặt" },
      { name: "Ban công" },
      { name: "Thang máy" },
      { name: "Giường" },
      { name: "Tủ quần áo" },
      { name: "Bếp" },
    ]);
    console.log(`✅ Seeded ${amenities.length} Amenities`);

    // ===== DISTRICTS =====
    await District.deleteMany({});
    const districts = await District.insertMany([
      { name: "Cầu Giấy" },
      { name: "Nam Từ Liêm" },
      { name: "Bắc Từ Liêm" },
      { name: "Thanh Xuân" },
      { name: "Đống Đa" },
      { name: "Hai Bà Trưng" },
      { name: "Hoàng Mai" },
      { name: "Tây Hồ" },
      { name: "Long Biên" },
      { name: "Hà Đông" },
    ]);
    console.log(`✅ Seeded ${districts.length} Districts`);

    // ===== ADMIN USER =====
    await User.deleteMany({});
    const hashedPass = await bcrypt.hash("admin123", 10);
    const admin = await User.create({
      username: "admin",
      email: "admin@hnland.vn",
      password: hashedPass,
      role: "admin",
    });
    console.log("✅ Seeded Admin user (admin / admin123)");

    // ===== PROPERTIES =====
    await Property.deleteMany({});
    const propertyData = [
      {
        title: "Căn hộ Studio cao cấp Nguyễn Khang - Full nội thất",
        description: "Căn hộ Studio mới xây, thiết kế hiện đại, đầy đủ nội thất cao cấp. Ban công thoáng mát, ánh sáng tự nhiên. An ninh 24/7, thang máy, giữ xe miễn phí.",
        price: 6500000, roomArea: 30, address: "Ngõ 3 Nguyễn Khang", city: "Hà Nội",
        district: districts[0]._id, roomType: roomTypes[1]._id, area: areas[0]._id,
        amenities: [amenities[0]._id, amenities[1]._id, amenities[2]._id, amenities[3]._id, amenities[5]._id],
        businessType: "cho-thue", isFeatured: true,
      },
      {
        title: "Phòng đơn giá rẻ gần Đại học Bách Khoa",
        description: "Phòng đơn sạch sẽ, gần trường Đại học Bách Khoa. Wifi miễn phí, điều hòa, giờ giấc tự do. Phù hợp sinh viên.",
        price: 3000000, roomArea: 18, address: "Ngõ 68 Trần Đại Nghĩa", city: "Hà Nội",
        district: districts[4]._id, roomType: roomTypes[0]._id, area: areas[1]._id,
        amenities: [amenities[0]._id, amenities[1]._id, amenities[7]._id],
        businessType: "cho-thue", isFeatured: false,
      },
      {
        title: "Căn hộ 1PN Lê Văn Lương - Mới 100%",
        description: "Căn hộ 1 phòng ngủ mới tinh tại Lê Văn Lương. Diện tích rộng rãi, nội thất đầy đủ, có ban công view đẹp. Gần Royal City, Vincom.",
        price: 8000000, roomArea: 40, address: "Số 15 Lê Văn Lương", city: "Hà Nội",
        district: districts[3]._id, roomType: roomTypes[2]._id, area: areas[6]._id,
        amenities: [amenities[0]._id, amenities[1]._id, amenities[2]._id, amenities[3]._id, amenities[4]._id, amenities[5]._id, amenities[6]._id],
        businessType: "cho-thue", isFeatured: true,
      },
      {
        title: "Duplex 2 tầng sang trọng Tây Hồ",
        description: "Duplex 2 tầng thiết kế sang trọng view Hồ Tây. Tầng dưới phòng khách + bếp, tầng trên phòng ngủ lớn. Full nội thất nhập khẩu.",
        price: 15000000, roomArea: 65, address: "Đường Quảng An", city: "Hà Nội",
        district: districts[7]._id, roomType: roomTypes[4]._id, area: areas[0]._id,
        amenities: amenities.map((a) => a._id),
        businessType: "cho-thue", isFeatured: true,
      },
      {
        title: "Phòng ghép giá sinh viên khu Cầu Giấy",
        description: "Phòng ghép 2-3 người, máy lạnh, wifi tốc độ cao. Gần các trường đại học, tiện đi lại. Bảo vệ 24/7.",
        price: 1800000, roomArea: 12, address: "Ngõ 191 Duy Tân", city: "Hà Nội",
        district: districts[0]._id, roomType: roomTypes[6]._id, area: areas[1]._id,
        amenities: [amenities[0]._id, amenities[1]._id, amenities[7]._id, amenities[8]._id],
        businessType: "cho-thue", isFeatured: false,
      },
      {
        title: "Mini House xinh xắn Hoàng Mai - Có sân thượng",
        description: "Mini House 1 phòng ngủ có sân thượng BBQ. Nội thất Scandinavian, bếp riêng, toilet riêng. Khu phố yên tĩnh an ninh.",
        price: 5500000, roomArea: 35, address: "Đường Giáp Bát", city: "Hà Nội",
        district: districts[6]._id, roomType: roomTypes[7]._id, area: areas[8]._id,
        amenities: [amenities[0]._id, amenities[1]._id, amenities[2]._id, amenities[5]._id, amenities[7]._id, amenities[9]._id],
        businessType: "cho-thue", isFeatured: false,
      },
      {
        title: "Căn hộ dịch vụ cao cấp Hai Bà Trưng",
        description: "Căn hộ dịch vụ trung tâm quận Hai Bà Trưng. Dọn phòng hàng tuần, giặt ủi miễn phí. Gần Vincom Bà Triệu, phố đi bộ.",
        price: 9500000, roomArea: 45, address: "Phố Bà Triệu", city: "Hà Nội",
        district: districts[5]._id, roomType: roomTypes[8]._id, area: areas[0]._id,
        amenities: amenities.map((a) => a._id),
        businessType: "cho-thue", isFeatured: true,
      },
      {
        title: "Căn hộ 2PN rộng rãi Long Biên - View sông Hồng",
        description: "Căn hộ 2 phòng ngủ view sông Hồng tuyệt đẹp. Khu đô thị Việt Hưng, an ninh khép kín. Full nội thất, có chỗ đỗ ô tô.",
        price: 12000000, roomArea: 70, address: "KĐT Việt Hưng", city: "Hà Nội",
        district: districts[8]._id, roomType: roomTypes[3]._id, area: areas[8]._id,
        amenities: amenities.map((a) => a._id),
        businessType: "cho-thue", isFeatured: false,
      },
      {
        title: "Homestay Hà Đông - Phong cách Nhật Bản",
        description: "Homestay phong cách Nhật Bản minimalist. Vị trí thuận tiện gần bến xe Hà Đông, trung tâm thương mại AEON Mall. Phù hợp cặp đôi, du khách.",
        price: 4000000, roomArea: 25, address: "Đường Quang Trung", city: "Hà Nội",
        district: districts[9]._id, roomType: roomTypes[9]._id, area: areas[7]._id,
        amenities: [amenities[0]._id, amenities[1]._id, amenities[2]._id, amenities[7]._id, amenities[8]._id],
        businessType: "cho-thue", isFeatured: false,
      },
      {
        title: "Penthouse Bắc Từ Liêm - Tầm nhìn toàn thành phố",
        description: "Penthouse tầng thượng với tầm nhìn panorama toàn thành phố. 2 phòng ngủ, 2 WC, phòng khách rộng rãi. Hồ bơi, gym, sauna.",
        price: 25000000, roomArea: 100, address: "Đường Phạm Văn Đồng", city: "Hà Nội",
        district: districts[2]._id, roomType: roomTypes[5]._id, area: areas[0]._id,
        amenities: amenities.map((a) => a._id),
        businessType: "cho-thue", isFeatured: true,
      },
    ];

    const properties = [];
    for (let i = 0; i < propertyData.length; i++) {
      const prop = await Property.create({
        ...propertyData[i],
        images: [ROOM_IMAGES[i], ROOM_IMAGES[(i + 3) % ROOM_IMAGES.length]],
        postedBy: admin._id,
        approvalStatus: "approved",
        status: "available",
      });
      properties.push(prop);
    }
    console.log(`✅ Seeded ${properties.length} Properties`);

    // ===== POSTS (Bài viết) =====
    await Post.deleteMany({});
    const posts = await Post.insertMany([
      {
        title: "Top 5 Khu Vực Cho Thuê Phòng Giá Rẻ Tại Hà Nội 2024",
        excerpt: "Khám phá 5 khu vực cho thuê phòng trọ giá rẻ nhất tại Hà Nội, phù hợp cho sinh viên và người đi làm.",
        content: "<h2>1. Cầu Giấy</h2><p>Khu vực Cầu Giấy luôn là lựa chọn hàng đầu cho sinh viên với mức giá từ 1.5 - 4 triệu/tháng. Gần nhiều trường đại học lớn.</p><h2>2. Thanh Xuân</h2><p>Thanh Xuân có nhiều khu trọ giá tốt, giao thông thuận tiện, gần các tuyến bus chính.</p><h2>3. Đống Đa</h2><p>Vị trí trung tâm, gần phố cổ nhưng giá phòng vẫn rất hợp lý.</p><h2>4. Bắc Từ Liêm</h2><p>Khu đô thị mới, phòng mới xây, giá cả phải chăng.</p><h2>5. Hà Đông</h2><p>Khu vực phía Tây phát triển mạnh, nhiều lựa chọn phòng đẹp giá tốt.</p>",
        image: POST_IMAGES[0],
      },
      {
        title: "Kinh Nghiệm Thuê Phòng Trọ Cho Sinh Viên Mới Ra Trường",
        excerpt: "Những lưu ý quan trọng khi tìm phòng trọ lần đầu cho các bạn sinh viên mới tốt nghiệp.",
        content: "<h2>Xác định ngân sách</h2><p>Nên dành tối đa 30% thu nhập cho tiền thuê phòng. Với mức lương fresh graduate khoảng 8-10 triệu, nên tìm phòng 2.5-3 triệu.</p><h2>Kiểm tra kỹ phòng</h2><p>Luôn đến xem phòng trực tiếp, kiểm tra hệ thống điện nước, cửa khóa, và khu vực xung quanh.</p><h2>Đọc kỹ hợp đồng</h2><p>Chú ý các điều khoản về đặt cọc, thời hạn hợp đồng, và quy định sinh hoạt.</p>",
        image: POST_IMAGES[1],
      },
      {
        title: "Xu Hướng Thiết Kế Phòng Trọ Hiện Đại 2024",
        excerpt: "Cập nhật những xu hướng thiết kế nội thất phòng trọ nhỏ gọn nhưng đầy đủ tiện nghi.",
        content: "<h2>Phong cách Minimalist</h2><p>Tối giản nhưng tinh tế, sử dụng tông màu trung tính và nội thất đa năng.</p><h2>Smart Room</h2><p>Tích hợp công nghệ thông minh: khóa vân tay, đèn tự động, điều hòa kết nối app.</p><h2>Không gian xanh</h2><p>Thêm cây xanh, ban công mini garden tạo không gian sống trong lành.</p>",
        image: POST_IMAGES[2],
      },
      {
        title: "So Sánh Giá Thuê Phòng Các Quận Hà Nội",
        excerpt: "Bảng so sánh chi tiết giá thuê phòng trọ trung bình tại các quận nội thành Hà Nội.",
        content: "<h2>Quận trung tâm</h2><p>Hoàn Kiếm, Ba Đình: 5-15 triệu/tháng. Đống Đa, Hai Bà Trưng: 3.5-10 triệu/tháng.</p><h2>Quận cận trung tâm</h2><p>Cầu Giấy, Thanh Xuân: 3-8 triệu/tháng. Nam/Bắc Từ Liêm: 2.5-6 triệu/tháng.</p><h2>Quận ngoại thành</h2><p>Hà Đông, Long Biên, Hoàng Mai: 2-5 triệu/tháng.</p>",
        image: POST_IMAGES[3],
      },
      {
        title: "Hướng Dẫn Trang Trí Phòng Trọ Với Chi Phí Dưới 1 Triệu",
        excerpt: "Biến phòng trọ đơn giản thành không gian sống aesthetic chỉ với ngân sách nhỏ.",
        content: "<h2>Đèn dây LED</h2><p>Chỉ từ 50-100k, đèn dây LED tạo không gian ấm cúng và romantic cho phòng.</p><h2>Tranh treo tường</h2><p>In tranh canvas giá rẻ hoặc tự vẽ tranh abstract để trang trí tường.</p><h2>Cây xanh mini</h2><p>Sen đá, xương rồng, cây lưỡi hổ - vừa đẹp vừa lọc không khí.</p>",
        image: POST_IMAGES[4],
      },
      {
        title: "Quy Định Pháp Luật Về Cho Thuê Phòng Trọ Cần Biết",
        excerpt: "Tổng hợp các quy định pháp luật quan trọng mà cả chủ nhà và người thuê cần nắm rõ.",
        content: "<h2>Hợp đồng thuê</h2><p>Luật Nhà ở 2014 quy định hợp đồng thuê phải lập thành văn bản khi thời hạn từ 6 tháng trở lên.</p><h2>Đặt cọc</h2><p>Thông thường đặt cọc 1-2 tháng tiền phòng. Cần ghi rõ điều kiện hoàn trả trong hợp đồng.</p><h2>Giá điện nước</h2><p>Giá điện không được vượt quá giá bán lẻ của EVN. Giá nước theo quy định địa phương.</p>",
        image: POST_IMAGES[5],
      },
      {
        title: "Review Chung Cư Mini Tốt Nhất Quận Cầu Giấy",
        excerpt: "Đánh giá chi tiết top 5 chung cư mini được yêu thích nhất tại quận Cầu Giấy.",
        content: "<h2>HN LAND Nguyễn Khang</h2><p>Rating: 4.8/5 ⭐ Giá từ 4.5 triệu. Full nội thất, thang máy, bảo vệ 24/7.</p><h2>Phòng trọ Duy Tân</h2><p>Rating: 4.5/5 ⭐ Giá từ 3 triệu. Gần ngã tư Duy Tân - Trần Thái Tông.</p><h2>Studio Mai Dịch</h2><p>Rating: 4.3/5 ⭐ Giá từ 5 triệu. Thiết kế hiện đại, có ban công.</p>",
        image: POST_IMAGES[6],
      },
      {
        title: "Mẹo Tiết Kiệm Điện Nước Khi Ở Phòng Trọ",
        excerpt: "Những mẹo thực tế giúp giảm hóa đơn điện nước hàng tháng khi ở phòng trọ.",
        content: "<h2>Tiết kiệm điện</h2><p>Tắt thiết bị khi không dùng, dùng đèn LED, cài nhiệt độ điều hòa 26-28°C.</p><h2>Tiết kiệm nước</h2><p>Kiểm tra rò rỉ thường xuyên, dùng vòi sen tiết kiệm nước, không để nước chảy liên tục khi rửa bát.</p><h2>Kết quả</h2><p>Áp dụng đúng cách có thể giảm 30-40% hóa đơn điện nước hàng tháng.</p>",
        image: POST_IMAGES[7],
      },
      {
        title: "Các Dịch Vụ Đi Kèm Phòng Trọ Cao Cấp",
        excerpt: "Tìm hiểu các dịch vụ tiện ích đi kèm trong các chung cư mini và phòng trọ cao cấp.",
        content: "<h2>Dọn phòng</h2><p>Nhiều tòa nhà cung cấp dịch vụ dọn phòng 1-2 lần/tuần miễn phí.</p><h2>Giặt ủi</h2><p>Phòng giặt chung hoặc dịch vụ giặt ủi riêng với chi phí hợp lý.</p><h2>Internet & TV</h2><p>Wifi tốc độ cao và truyền hình cáp thường được bao gồm trong giá thuê.</p><h2>An ninh</h2><p>Camera giám sát, bảo vệ 24/7, khóa vân tay hoặc thẻ từ.</p>",
        image: POST_IMAGES[8],
      },
      {
        title: "Cẩm Nang Chuyển Phòng Trọ Không Stress",
        excerpt: "Hướng dẫn từ A-Z quy trình chuyển phòng trọ suôn sẻ và tiết kiệm.",
        content: "<h2>Trước khi chuyển</h2><p>Thông báo chủ nhà trước 30 ngày, kiểm tra hợp đồng về điều kiện trả cọc.</p><h2>Chuẩn bị đồ đạc</h2><p>Phân loại đồ cần giữ/bỏ, đóng gói theo phòng, đánh nhãn thùng carton.</p><h2>Ngày chuyển</h2><p>Thuê xe tải nhỏ hoặc dịch vụ chuyển nhà. Kiểm tra phòng mới kỹ trước khi nhận.</p><h2>Sau khi chuyển</h2><p>Đăng ký tạm trú, thay đổi địa chỉ nhận hàng, làm quen hàng xóm.</p>",
        image: POST_IMAGES[9],
      },
    ]);
    console.log(`✅ Seeded ${posts.length} Posts`);

    // ===== SETTINGS =====
    await Setting.deleteMany({});
    await Setting.create({
      email: "info@hnland.vn",
      phone: "0862022876",
      address: "Số 6 ngõ 217 Mai Dịch, Cầu Giấy, Hà Nội",
    });
    console.log("✅ Seeded Settings");

    console.log("\n🎉 Seed hoàn tất! Tài khoản admin: admin / admin123");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed lỗi:", err);
    process.exit(1);
  }
}

seed();
