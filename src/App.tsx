import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../src/assets/pages/Home";
import NewsDetail from "../src/assets/pages/NewsDetails";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/news/:id" element={<NewsDetail />} />
      </Routes>
    </BrowserRouter>
  );
}
