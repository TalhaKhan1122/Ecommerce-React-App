import { useEffect, useState } from "react";
import "./TotalCard.css";
import { axiosInstance } from "../api/axiosInstance";

const TotalCard = ({ data }: { data: CartItem[] }) => {
  const [totalPrice, setTotalPrice] = useState(0);
  useEffect(() => {
    if (data.length > 0) {
      const calculateTotalPrice = data.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
      );
      setTotalPrice(calculateTotalPrice);
    }
  }, [data]);
  const checkout = async () => {
    try {
      console.log("executed");
      const response = await axiosInstance.post("stripe/create-checkout-session", {
        items: data,
      });
      if (response.status === 200) {
        window.location.href = response.data.url;
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <h1 style={{ marginTop: "2rem", fontSize: "30px" }}>Cart Total</h1>
      <div className="subtotal">
        <h1>Subtotal</h1>
        <p>{`Rs. ${totalPrice}`}</p>
      </div>
      <div className="total">
        <h1>Total</h1>
        <p>{`Rs. ${totalPrice}`}</p>
      </div>

      <button className="checkout" onClick={() => checkout()}>
        Check Out
      </button>
    </>
  );
};

export default TotalCard;
