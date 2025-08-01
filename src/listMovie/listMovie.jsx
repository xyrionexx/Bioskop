"use client";

import { useRef, useState } from "react";
import movie from "./Movie.mp4";
import image from "./image.jpg";
import "./listmovie.css";

const dataFilm = [
  { image: image },
  { image: image },
  { image: image },
  { image: image },
  { image: image },
];

export default function Movie() {
  const items = Array(10).fill({
    title: "LIGHTFALL",
    year: "2016",
    image: image, // Using your imported image instead of placeholder
  });

  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Calculate total pages
  const totalPages = Math.ceil(items.length / itemsPerPage);

  // Get current items
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = items.slice(indexOfFirstItem, indexOfLastItem);

  const handlePlay = () => {
    videoRef.current.play();
    setIsPlaying(true);
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <>
      <div className="movie">
        <div className="videoTrailer">
          <video ref={videoRef} onClick={handlePlay} controls={false}>
            <source src={movie} type="video/mp4" />
            Browser kamu tidak mendukung tag video.
          </video>

          {!isPlaying && (
            <div className="trailerButton">
              <button onClick={handlePlay}>▶</button>
            </div>
          )}
          <div className="titleFilm">
            <h1>LightFall</h1>
          </div>
          <div className="descFilm">
            <h2>EXCLUSIVE TRAILER HD</h2>
          </div>
          <div className="ratingFilm">
            <h3>
              2016 <span>⭐ 9.2 </span>
            </h3>
          </div>
        </div>

        <div className="listFilm">
          <div className="titleList">
            <h2>NEWS FILM</h2>
          </div>
          <div className="dataFilm">
            {dataFilm.map((film, index) => (
              <div className="imageFilm" key={index}>
                <img src="https://picsum.photos/200/300" alt="film" />
                <div className="biodataFilm">
                  <h2>LIGHTFALL</h2>
                  <p>2016</p>
                  <button>Buy Now!</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mostFilm">
          <div className="buttonDesc">
            <button>Content</button>
            <button>Detail</button>
          </div>
          <div className="titleMostFilm">ECHOES OF THE MOON</div>
          <div className="genre">
            <ul>
              <li>adventure</li>
              <li>Misteri</li>
            </ul>
          </div>
          <div className="descMostFilm">
            Di masa depan yang jauh, ketika manusia telah membangun koloni di
            Bulan, seorang arkeolog wanita yang diasingkan menemukan sinyal
            misterius dari kedalaman kawah tersembunyi. Sinyal itu diyakini
            berasal dari peradaban kuno yang telah lama hilang—bukan dari Bumi.
            Saat ia mencoba mengungkap rahasia yang bisa mengguncang seluruh
            sejarah umat manusia, ia harus berhadapan dengan kekuatan gelap yang
            ingin menjaga kebenaran tetap terkubur.
          </div>
        </div>

        {/* Image Gallery with Pagination - Matched to the style above */}
        <div className="listFilm">
          <div className="titleList">
            <h2>IMAGE GALLERY</h2>
          </div>
          <div className="dataFilm">
            {currentItems.map((item, index) => (
              <div className="imageFilm" key={index}>
                <img src={item.image || "/placeholder.svg"} alt={item.title} />
                <div className="biodataFilm">
                  <h2>{item.title}</h2>
                  <p>{item.year}</p>
                  <button>Buy Now!</button>
                </div>
              </div>
            ))}
          </div>

          <div className="pagination">
            <div className="paginationContent">
              <a
                href="#"
                className={`paginationItem paginationPrevious ${
                  currentPage === 1 ? "disabled" : ""
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage > 1) handlePageChange(currentPage - 1);
                }}
              >
                <span className="paginationArrow">←</span> Previous
              </a>

              {[...Array(Math.min(3, totalPages))].map((_, i) => (
                <a
                  key={i}
                  href="#"
                  className={`paginationItem paginationLink ${
                    currentPage === i + 1 ? "active" : ""
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    handlePageChange(i + 1);
                  }}
                >
                  {i + 1}
                </a>
              ))}

              {totalPages > 3 && <span className="paginationItem">...</span>}

              <a
                href="#"
                className={`paginationItem paginationNext ${
                  currentPage === totalPages ? "disabled" : ""
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage < totalPages)
                    handlePageChange(currentPage + 1);
                }}
              >
                Next <span className="paginationArrow">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
