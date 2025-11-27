import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
const images: string[] = [
  "../../public/images/banner-1.jpg",
  "../../public/images/banner-2.jpg",
  "../../public/images/banner-3.jpg",
];
const HeroCaurosal: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div
      style={{
        marginTop: "50px",
        position: "relative",
        width: "100%",
        height: "650px",
        overflow: "hidden",
      }}
    >
      <Link to="/shop">
        <h1
          style={{
            position: "absolute",
            zIndex: 999,
            top: "400px",
            left: "200px",
            fontWeight: "5px",
            fontStyle: "italic",
          }}
        >
          ShopNow
        </h1>
        <FontAwesomeIcon
          icon={faArrowRight}
          style={{
            position: "absolute",
            zIndex: 999,
            top: "410px",
            left: "340px",
            fontWeight: "5px",
            fontSize: "20px",
            fontStyle: "italic",
          }}
        />
      </Link>
      {images.map((src, index) => (
        <img
          key={index}
          src={src}
          alt={`Slide ${index + 1}`}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: currentSlide === index ? 1 : 0,
            transition: "opacity 0.9s ease-in-out",
          }}
        />
      ))}
    </div>
  );
};
export default HeroCaurosal;
