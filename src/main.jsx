import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Movie from "./listMovie/listMovie";
import Home from "./home/home";
import Login from "./login/login";
import MovieDescription from "./descMovie/desc";
import Navbar from "./navbar/navbar";
import Footer from "./footer/footer";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <nav>
      <Navbar />
    </nav>
    <main>
      <Home />
    </main>
    {/* <footer>
      <Footer />
    </footer> */}
  </StrictMode>
);
