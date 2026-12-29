import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Home from "./Home";
import AboutUs from "./AboutUs";
import Registration from "./Registration";
import Resources from "./Resources";
import ContactUs from "./ContactUs";
import HowItWorks from "./HowItWorks";
import FAQ from "./FAQ";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/AboutUs" element={<AboutUs />} />
        <Route path="/Reg" element={<Registration />} />
        <Route path="/Resources" element={<Resources />} />
        <Route path="/ContactUs" element={<ContactUs />} />
        <Route path="/How" element={<HowItWorks />} />
        <Route path="/FAQ" element={<FAQ />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
