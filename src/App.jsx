import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import NotFound from "./components/NotFound";
import Details from "./components/Details";
import "bootstrap/dist/css/bootstrap.min.css";
import MeteoNavbar from "./components/MeteoNavbar";
import MeteoFooter from "./components/MeteoFooter";
import "./assets/css/style.css";

function App() {
  return (
    <>
      <BrowserRouter>
        <MeteoNavbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/details/:cityName" element={<Details />} />
        </Routes>
        <MeteoFooter />
      </BrowserRouter>
    </>
  );
}

export default App;
