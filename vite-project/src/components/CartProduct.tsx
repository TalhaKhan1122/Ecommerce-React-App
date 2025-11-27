import { faDeleteLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./Cart.css";
import { useState } from "react";
import { axiosInstance } from "../api/axiosInstance";
import { toast } from "react-toastify";

interface CartItem {
  _id: string;
  image: string;
  name: string;
  price: number;
  quantity: number;
  color: string[];
  size: string[];
}

interface CartProductProps {
  value: CartItem;
  fetchCartItems: () => void;
}

const CartProduct = ({ value, fetchCartItems }: CartProductProps) => {
  const { _id, image, name, price, quantity, color, size } = value;
  const [productQuantity, setProductQuantity] = useState(quantity);
  const [isUpdated, setIsUpdated] = useState(false);

  const handleUpdateClick = async (id: string, productQuantity: number) => {
    // console.log("id is:", id, "productQuantity", productQuantity);
    try {
      const response = await axiosInstance.put(`cart/updateCartItem/${id}`, {
        quantity: productQuantity,
      });
      if (response.status === 200) {
        toast.success("Cart Item Updated");
        fetchCartItems();
        setIsUpdated(false);
      }
    } catch (error) {
      console.error("Failed to update quantity", error);
    }
  };

  const increment = () => {
    setProductQuantity((prev) => prev + 1);
    setIsUpdated(true);
  };

  const decrement = () => {
    setProductQuantity((prev) => prev - 1);
    setIsUpdated(true);
  };

  const removeItemFromCart = async (id: string) => {
    try {
      const response = await axiosInstance.delete(`/cart/removeItemCart/${id}`);
      if (response.data.data) {
        toast.error("Item Removed From Cart");
        fetchCartItems();
        setProductQuantity(quantity);
      }
    } catch (error) {
      console.error("Error removing item from cart", error);
    }
  };

  return (
    <div className="cart-content">
      <img
        src={`${import.meta.env.VITE_PORT}${image}`}
        alt={name}
        className="cart-image"
      />
      <h4>{name}</h4>
      <p>{`Rs. ${price}`}</p>

      <div className="color" style={{ background: color }}></div>
      <p className="size">{size}</p>

      <div className="quantity-container">
        <button onClick={decrement}>-</button>
        <span style={{ marginTop: "5px" }}>{productQuantity}</span>
        <button title="Add more" onClick={increment}>
          +
        </button>
      </div>

      <button
        onClick={() => handleUpdateClick(_id, productQuantity)}
        disabled={!isUpdated}
        className={`update-button ${!isUpdated ? "disabled" : ""}`}
      >
        Update
      </button>

      <p>{`Rs. ${price * productQuantity}`}</p>

      <FontAwesomeIcon
        onClick={() => removeItemFromCart(_id)}
        icon={faDeleteLeft}
        className="delete-icon"
        title={`Remove ${name} from cart`}
      />
    </div>
  );
};

export default CartProduct;
