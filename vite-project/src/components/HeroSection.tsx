import "./HeroSection.css";
import SofaImage from "../../public/images/Cloud sofa three seater + ottoman_3 1.png";
import TableImage from "../../public/images/Granite square side table 1.png";
import Laptop from "../../public/images/Rectangle 14.png";
import Keyboard from "../../public/images/Rectangle 13.png";
import LaptopandKeyboard from "../../public/images/Rectangle 15.png";
import { axiosInstance } from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import Card from "./Card";
import Footer from "./Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Product, asgaardSofa } from "../utils/products";
import Header from "./Header";
import Policy from "./Policy";
import HeroCaurosal from "./HeroCaurosal";
import { useEffect, useState } from "react";

const HeroSection = () => {
  const naivgate = useNavigate();
  const [products, setProducts] = useState<Product | null>(null);
  const orderSofa = (id: number) => {
    naivgate(`/singleProduct/${id}`);
  };

  const fetchData = async () => {
    try {
      const response = await axiosInstance.get("ecommerce/data");
      const data = response.data.data;
      const images = data.slice(0, 4);
      console.log("images", images);

      setProducts(images);
    } catch (error) {
      console.error("Error fetching product data:", error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <>
      <Header />
      <div className="hero">
        <HeroCaurosal />
        <section id="section-2">
          <div className="content-1">
            <img src={TableImage} className="table-image" />
            <div className="sidetable-content">
              <h1 style={{ fontFamily: "monospace", fontSize: "28px" }}>
                Side table
              </h1>
              <h4 style={{ fontSize: "19px", cursor: "pointer" }}>View More</h4>
              <hr style={{ color: "black" }} />
            </div>
          </div>
          <div className="content-2">
            <img src={SofaImage} alt="" className="sofa-image" />
            <div className="sofa-content">
              <h1 style={{ fontFamily: "monospace", fontSize: "28px" }}>
                Sofa
              </h1>
              <h4 style={{ fontSize: "19px", cursor: "pointer" }}>View More</h4>
              <hr />
            </div>
          </div>
        </section>

        <section id="section-3-home">
          <div className="section-3-text-content">
            <h1 style={{ fontSize: "30px", marginTop: "10px" }}>
              Top Picks For You
            </h1>
            <p style={{ fontSize: "18px" }}>
              Find a bright deal to suit your taste with our great selection of
              suspension, floor and table lights
            </p>
          </div>
          <div className="card-list">
            {Array.isArray(products) &&
              products?.map((product: Product) => <Card value={product} />)}
          </div>
        </section>

        <section id="section-4">
          <div className="section-4-left">
            <img
              src={asgaardSofa.mainImage}
              alt=""
              className="section-4-left-img"
            />
          </div>
          <div className="section-4-right">
            <h4 style={{ fontSize: "23px" }}>New Arrivals</h4>
            <h1 style={{ fontSize: "50px" }}>{asgaardSofa.title}</h1>
            <button
              className="section-4-right-button"
              onClick={() => {
                orderSofa(asgaardSofa.id);
              }}
            >
              Order Now
            </button>
          </div>
        </section>

        <section id="section-5">
          <div className="section-5-blogs">
            <h1>Our Blogs</h1>
            <p>
              Find a bright idea to suit your taste with our great selection
            </p>
          </div>
          <div className="section-5-second">
            {[Keyboard, Laptop, LaptopandKeyboard].map((img, index) => (
              <div className="section-5-information-first" key={index}>
                <img src={img} alt="Blog" />
                <h5>Going all-in with millennial design</h5>
                <h3 className="readmore">Read More</h3>
                <div className="section-5-information-second">
                  <i>
                    <FontAwesomeIcon icon="clock" />
                  </i>
                  <p style={{ fontWeight: "bold" }}>5 min</p>
                  <p style={{ fontWeight: "bold" }}>12 Oct, 2023</p>
                </div>
              </div>
            ))}
          </div>
          <div>
            <p>View All Post</p>
          </div>
        </section>

        <section id="section-6">
          <h1>Our Instagram</h1>
          <p>Follow Our Store on Instagram</p>
          <button>Follow Us</button>
        </section>
        <Policy />
        <Footer />
      </div>
    </>
  );
};

export default HeroSection;
