import Banner from "./Banner";
import "./Cart.css";
import Header from "./Header";
import CartProduct from "./CartProduct";
import TotalCard from "./TotalCard";
import { ToastContainer } from "react-toastify";
import { useEffect, useState } from "react";
import { axiosInstance } from "../api/axiosInstance";
import { useAuth } from "../context/AuthContext";

const Cart = () => {
  const { user } = useAuth();
  const [data, setData] = useState<[]>([]);

  const fetchCartItems = async () => {
    if (user?.token) {
      try {
        const response = await axiosInstance.get("/cart/getCartItems");
        const items = response.data.data;

        setData(items);
      } catch (error) {
        console.error(error);
      }
    }
  };
  useEffect(() => {
    fetchCartItems();
  }, [user?.token]);

  return (
    <div>
      <Header />
      <Banner title="Cart" />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        style={{ marginTop: "80px", zIndex: 1000 }}
      />
      <section id="section-cart">
        {data.length <= 0 ? (
          <h1 className="section-cart-left" style={{ fontSize: "30px" }}>
            No Item in Cart
          </h1>
        ) : (
          <div className="section-cart-left">
            {data.map((item, index) => (
              <CartProduct
                key={index}
                value={item}
                fetchCartItems={fetchCartItems}
              />
            ))}
          </div>
        )}
        <div className="section-cart-right">
          <TotalCard data={data} />
        </div>
      </section>
    </div>
  );
};

export default Cart;
