"use client";

import { useState } from "react";
import "./Home.css";
import placeholderImg from "./anime.jpg"; // Assuming you have this image in your src folder

function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  // Sample data with placeholder images
  const dataFilm = Array(8).fill({
    image: placeholderImg,
  });

  return (
    <div className="home">
      <div className="hero-section">
        <div className="content-wrapper">
          <div className="title">
            <h1>ECHOES OF THE MOON</h1>
          </div>
          <div className="desc">
            <div className="publisher">
              <p>
                original film Zev<span>cine</span>
              </p>
            </div>
            <div className="valueFilm">
              <p>most film 2023</p>
            </div>
          </div>
          <div className="filmButton">
            <div className="play">
              <button>BUY</button>
            </div>
            <div className="plus">
              <button aria-label="Add to list">+</button>
            </div>
          </div>
        </div>
      </div>

      <div className="film">
        <div className="film-header">
          <h2>My List</h2>
          <div className="search">
            <input
              type="text"
              placeholder="SEARCH.."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="bookmark">
          {dataFilm.map((film, index) => (
            <div className="image-container" key={index}>
              <img
                src={film.image || "/placeholder.svg"}
                alt={`Film thumbnail ${index + 1}`}
                className="film-image"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
