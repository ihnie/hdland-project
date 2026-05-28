import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import PropertyList from "./pages/PropertyList/PropertyList";
import Contact from "./pages/Contact/Contact";
import News from "./pages/News/News";
import NewsDetail from "./pages/NewsDetail/NewsDetail";
import PropertyDetail from "./pages/PropertyDetail/PropertyDetail";
import PostRoom from "./pages/PostRoom/PostRoom";
import MyPosts from "./pages/MyPosts/MyPosts";

function App() {
  return (
    <Routes>
      {/* Layout chung: Header + Footer */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/loai-phong" element={<PropertyList />} />
        <Route path="/lien-he" element={<Contact />} />
        <Route path="/bai-viet" element={<News />} />
        <Route path="/bai-viet/:id" element={<NewsDetail />} />
        <Route path="/property/:id" element={<PropertyDetail />} />
        <Route path="/dang-tin" element={<PostRoom />} />
        <Route path="/bai-dang-cua-toi" element={<MyPosts />} />
      </Route>

      {/* Trang không có Layout */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

export default App;
