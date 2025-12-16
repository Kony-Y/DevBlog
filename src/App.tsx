import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import { useState } from "react";
import { AuthContext } from '@/contexts/authContext';

// Import new components for the blog system
import { Empty } from "@/components/Empty";
import Categories from "@/pages/Categories";
import CategoryDetail from "@/pages/CategoryDetail";
import Tags from "@/pages/Tags";
import TagDetail from "@/pages/TagDetail";
import PostDetail from "@/pages/PostDetail";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Privacy from "@/pages/Privacy";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, setIsAuthenticated, logout }}
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/categories/:id" element={<CategoryDetail />} />
        <Route path="/tags" element={<Tags />} />
        <Route path="/tags/:name" element={<TagDetail />} />
        <Route path="/posts/:id" element={<PostDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<Empty />} />
      </Routes>
    </AuthContext.Provider>
  );
}
