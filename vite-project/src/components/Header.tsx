import { faCartArrowDown } from "@fortawesome/free-solid-svg-icons";
import { faHeart as faHeartRegular } from "@fortawesome/free-regular-svg-icons";
import "./Header.css";
import shopMart from "../../public/images/shopMart-2.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import LightMode from "../../public/images/icons8-light-mode-78.png";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { axiosInstance } from "../api/axiosInstance";
import { useEffect, useState } from "react";

const Header = () => {
  const { logout } = useAuth();
  const { user } = useAuth();
  const [cartItem, setCartItem] = useState(0);

  const token = localStorage.getItem("token");

  const fetchCartItems = async () => {
    try {
      const response = await axiosInstance.get("cart/getCartItems");
      const dataObj = response.data.data.length;
      setCartItem(dataObj);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (user?.token) {
      fetchCartItems();
    }
  }, [cartItem]);

  return (
    <>
      <header>
        <div className="logo-content">
          <img src={shopMart} className="image-shopMart" />
          <Link to="/home">
            <span style={{ fontSize: "20px", fontStyle: "italic" }}>
              ShopMart
            </span>
          </Link>
        </div>
        <div className="heading-content">
          {" "}
          <ul id="nav-ul">
            <li style={{ color: "black" }}>
              <Link to={"/home"}>Home </Link>
            </li>
            <li style={{ color: "black" }}>
              <Link to={"/shop"}>Shop </Link>
            </li>
            <li>About</li>
            <li>Contact us</li>
          </ul>{" "}
        </div>
        {!token ? (
          <div className="buttons">
            <li>
              <Link to="/login">
                <button className="login">Login</button>
              </Link>
            </li>
          </div>
        ) : (
          <div className="user-profile">
            <span className="user">{user?.userName || "Guest"}</span>
          </div>
        )}
        <div className="cart-container">
          <ul id="nav-ul-2">
            <li>
              <img src={LightMode} alt="" style={{ width: "45px" }} />
            </li>

            <li style={{ position: "relative" }}>
              {" "}
              <Link to="/favourite">
                <FontAwesomeIcon icon={faHeartRegular} />
                <sup>0</sup>
              </Link>
            </li>
            <li style={{ position: "relative" }}>
              <Link to="/cart">
                {" "}
                <FontAwesomeIcon icon={faCartArrowDown} />
                <sup>{cartItem}</sup>
              </Link>
            </li>
            {token && (
              <li>
                <Link to="/login">
                  <button className="logout" onClick={logout}>
                    Logout
                  </button>
                </Link>
              </li>
            )}
          </ul>
        </div>
      </header>
    </>
  );
};

export default Header;
