import Header from "./Header";
import "./SingleProduct.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faStarHalfStroke } from "@fortawesome/free-solid-svg-icons";
import Sofa1 from "../../public/images/Cloud sofa three seater + ottoman_1 1.png";
import Sofa2 from "../../public/images/Cloud sofa three seater + ottoman_2 1.png";
import { Link } from "react-router-dom";
import { Product } from "../utils/products";
import Card from "./Card";
import { ToastContainer, toast } from "react-toastify";

import { useState, useEffect } from "react";
import { textData } from "../utils/products";
import Footer from "./Footer";
import { useParams } from "react-router-dom";
import { axiosInstance } from "../api/axiosInstance";

const SingleProduct = () => {
  const [count, setCount] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [text, setText] = useState<string>(textData.description);
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [products, setProducts] = useState<Product | null>(null);

  const [productData, setProductData] = useState<Product | null>(null);

  const [image, setImage] = useState("");
  const { id } = useParams();
  const token = localStorage.getItem("token");

  const getDataById = async () => {
    try {
      const response = await axiosInstance.get(
        `ecommerce/getSelectedProduct/${id}`
      );

      setProductData(response.data.data[0]);
      setImage(response.data.data[0].image);
    } catch (error) {
      console.error(error);
    }
  };
  const fetchData = async () => {
    try {
      const response = await axiosInstance.get("ecommerce/data");
      if (response.status === 200) {
        const data = response.data.data;
        const products = data.slice(0, 4);
        setProducts(products);
      }
    } catch (error) {
      console.error("Error fetching product data:", error);
    }
  };
  useEffect(() => {
    getDataById();
    fetchData();
  }, [id]);

  const increment = () => {
    if (count < 20) {
      setCount(count + 1);
    }
    return;
  };
  const decrement = () => {
    if (count <= 1) return count;
    setCount(count - 1);
  };

  const cart = async (
    name: string,
    image: string,
    price: number,
    quantity: number,
    title: string,
    size: string,
    color: string
  ) => {
    try {
      setCount(1);
      const response = await axiosInstance.post("cart/cart", {
        items: {
          name,
          image,
          price,
          quantity,
          title,
          size,
          color,
        },
      });

      if (response.status === 200) {
        toast.success("Item Added to Cart");
      }
      console.log("response in addtoCart", response.data);
    } catch (error: unknown) {
      if (error instanceof Error) {
        if (error.message === "Unauthorized: Invalid token") {
          toast.error("Session Expired");
        }
      }
    }
  };

  const addToCart = (data: {
    id: number;
    image: string;
    name: string;
    price: number;
    quantity: number;
    isFavourite?: boolean;
    title: string;
    size: string;
    color: string;
  }) => {
    if (!token) {
      toast.warning("Login or Signup to Cart Items");
    } else {
      const { name, image, price, quantity, title, size, color } = data;
      if (!selectedSize && !selectedColor) {
        toast.warning("Please Select Size and Color");
      } else if (!selectedColor) {
        toast.warning("Please Select Color");
      } else if (!selectedSize) {
        toast.warning("Please Select Size");
      } else if (selectedColor && selectedSize) {
        cart(name, image, price, quantity, title, size, color);
      }
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div>
        <Header />
        <ToastContainer
          position="top-right"
          autoClose={3000}
          style={{ zIndex: "100000", marginTop: "50px" }}
        />

        <section className="section-1">
          <div className="section-1-downward">
            <div className="section-1-downward-left">
              <div className="section-1-downward-left-left">
                {productData?.images.map((image: string, idx: number) => {
                  return (
                    <img
                      onMouseEnter={() => setImage(image)}
                      key={idx}
                      src={`${import.meta.env.VITE_PORT}${image}`}
                      alt=""
                      className="image-section-1-left"
                    />
                  );
                })}
              </div>
              <div className="section-1-downward-left-right">
                <img
                  src={`${import.meta.env.VITE_PORT}${image}`}
                  alt=""
                  className="image-section-1-right"
                />
              </div>
            </div>
            <div className="section-1-downward-right">
              <p style={{ fontSize: "30px" }}>{productData?.name}</p>
              <p
                style={{ fontSize: "20px", color: "gray" }}
              >{`Rs. ${productData?.price}`}</p>

              <div className="star-container">
                <FontAwesomeIcon icon={faStar} className="star-icon" />
                <FontAwesomeIcon icon={faStar} className="star-icon" />
                <FontAwesomeIcon icon={faStar} className="star-icon" />
                <FontAwesomeIcon icon={faStar} className="star-icon" />
                <FontAwesomeIcon
                  icon={faStarHalfStroke}
                  className="star-icon"
                />
                <span className="customer-review-line"></span>
                <p
                  style={{ color: "rgb(247, 217, 90)", fontWeight: "bold" }}
                >{`${productData?.stars} Customer Review`}</p>
                <p
                  style={{ color: "black", fontWeight: "bold" }}
                >{` [${productData?.reviews}] Reviews`}</p>
              </div>
              <p style={{ fontSize: "16px" }}>{productData?.description}</p>
              <h4
                style={{ fontSize: "20px", color: "gray", marginTop: "1rem" }}
              >
                Size:
              </h4>

              <div className="sizes">
                {Array.isArray(productData?.sizes) &&
                  productData.sizes.map((size) => (
                    <p
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      style={{
                        backgroundColor:
                          selectedSize === size ? "orange" : "whitesmoke",
                      }}
                    >
                      {size}
                    </p>
                  ))}
              </div>
              <p style={{ color: "gray", fontSize: "20px" }}>Color:</p>
              <div className="color-boxes">
                {Array.isArray(productData?.colors) &&
                  productData?.colors.map((color) => (
                    <div
                      key={color}
                      style={{
                        backgroundColor: color,
                        opacity: selectedColor === color ? "100%" : "50%",
                        border:
                          selectedColor === color ? "2px solid black" : "",
                        width: "30px", // Optional: give it some size
                        height: "30px",
                        margin: "5px",
                        cursor: "pointer",
                      }}
                      onClick={() => setSelectedColor(color)}
                    ></div>
                  ))}
              </div>
              <div className="add-to-cart">
                <div className="counter">
                  <button onClick={decrement}>-</button>
                  <span>{count}</span>
                  <button title="Add more" onClick={increment}>
                    +
                  </button>
                </div>
                <button
                  className="cart-button"
                  onClick={() => {
                    if (productData) {
                      addToCart({
                        id: productData._id,
                        name: productData.name,
                        image: productData.image,
                        price: productData.price,
                        quantity: count,
                        title: productData.name,
                        size: selectedSize,
                        color: selectedColor,
                      });
                    }
                  }}
                >
                  Add to Cart
                </button>
              </div>
              <hr style={{ marginTop: "35px" }} />
              <div className="info">
                <div className="info-div-1">
                  <p>SKU</p>
                  <p>Category</p>
                  <p>Tags</p>
                </div>
                <div className="info-div-2">
                  <p>: {productData?.serialNumber}</p>
                  <p>: {productData?.category}</p>
                  <p>: {`${productData?.tags} ,`}</p>
                  <div>
                    <FontAwesomeIcon icon="facebook-f" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-2">
          <div className="section-2-uper">
            <span
              style={{ cursor: "pointer" }}
              onClick={() => {
                setText(textData.description);
              }}
            >
              Description
            </span>
            <span
              style={{ cursor: "pointer" }}
              onClick={() => {
                setText(textData.additionalInformation);
              }}
            >
              Additional Information
            </span>
            <span>{`Review[${productData?.reviews}]`}</span>
          </div>
          <div className="section-2-middle">
            <p>{text}</p>
          </div>
          <div className="section-2-down">
            <img src={Sofa1} alt="" />
            <img src={Sofa2} alt="" />
          </div>
        </section>
        <section id="section-3">
          <div className="section-3-text-content">
            <h1 style={{ fontSize: "30px", marginTop: "5rem" }}>
              Related Products
            </h1>
            <p style={{ fontSize: "18px" }}>
              Find a bright deal to suit your taste with our great selection of
              suspension, floor and table lights
            </p>
          </div>
          <div className="card-list">
            {Array.isArray(products) &&
              products.map((product: Product, idx: number) => (
                <Card key={idx} value={product} />
              ))}
          </div>
          <div className="view-more " style={{ marginBottom: "5rem" }}>
            <Link to="/shop">
              <h1>View More</h1>
            </Link>
          </div>
        </section>
        <Footer />
      </div>
    </>
  );
};

export default SingleProduct;
