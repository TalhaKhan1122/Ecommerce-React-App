import { useEffect, useState } from "react";
import Header from "./Header";
import Banner from "./Banner";
import "./Shop.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter, faGrip } from "@fortawesome/free-solid-svg-icons";
import Card from "./Card";
import { ToastContainer } from "react-toastify";
import { axiosInstance } from "../api/axiosInstance";
import { Product } from "../utils/products";
import Policy from "./Policy";
import Footer from "./Footer";

const Shop = () => {
  const [originalProducts, setOriginalProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [searchText, setSearchText] = useState("");
  const [sortOption, setSortOption] = useState("select");
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const response = await axiosInstance.get("ecommerce/data");
      const data = response.data.data;
      setOriginalProducts(data);
      setFilteredProducts(data);
    } catch (error) {
      console.error("Error fetching product data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    let result = [...originalProducts];

    if (searchText) {
      result = result.filter((item) =>
        item.name.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    if (sortOption === "lowestToHighest") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === "highestToLowest") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === "sortAlphabetical") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredProducts(result);
  }, [searchText, sortOption, originalProducts]);

  return (
    <>
      <Header />
      <Banner title="Shop" />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        style={{ zIndex: "100000", marginTop: "50px" }}
      />

      <div className="slider">
        <div className="left-content">
          <FontAwesomeIcon icon={faFilter} />
          <span>Filter</span>
          <FontAwesomeIcon icon={faGrip} />
          <span>{`Showing Results ${filteredProducts.length} of ${originalProducts.length}`}</span>
        </div>

        <div className="searching">
          <input
            type="text"
            placeholder="Search..."
            className="filter-input"
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>

        <div className="right-content">
          <p>Sort by</p>
          <select
            id="select-box"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="select">Select</option>
            <option value="highestToLowest">Maximum To Minimum</option>
            <option value="lowestToHighest">Minimum To Maximum</option>
            <option value="sortAlphabetical">Sort by Alphabetical Order</option>
          </select>
        </div>
      </div>

      {loading ? (
        <h2 style={{ textAlign: "center", marginTop: "3rem" }}>Loading...</h2>
      ) : filteredProducts.length === 0 ? (
        <h1
          style={{
            textAlign: "center",
            marginTop: "3rem",
            marginBottom: "10rem",
          }}
        >
          No Item Found
        </h1>
      ) : (
        <div className="card-list">
          {filteredProducts.map((product: Product) => (
            <Card key={product._id} value={product} />
          ))}
        </div>
      )}

      <Policy />
      <Footer />
    </>
  );
};

export default Shop;
