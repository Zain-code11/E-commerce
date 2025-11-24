import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import "./index.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import TopRated from "./pages/TopRated";
import KidsWear from "./pages/KidsWear";
import MensWear from "./pages/MensWear";
import Electronics from "./pages/Electronics";
import NotFound from "./pages/NotFound";

function App() {
  const [orderPopup, setOrderPopup] = useState(false);
  const handleOrderPopup = () => {
    setOrderPopup(!orderPopup);
  };

  return (
    <Router>
      <Layout handleOrderPopup={handleOrderPopup}>
        <Routes>
          <Route path="/" element={<Home handleOrderPopup={handleOrderPopup} />} />
          <Route path="/top-rated" element={<TopRated handleOrderPopup={handleOrderPopup} />} />
          <Route path="/kids-wear" element={<KidsWear handleOrderPopup={handleOrderPopup} />} />
          <Route path="/mens-wear" element={<MensWear handleOrderPopup={handleOrderPopup} />} />
          <Route path="/electronics" element={<Electronics handleOrderPopup={handleOrderPopup} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
