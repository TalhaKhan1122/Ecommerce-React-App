import { useNavigate } from "react-router-dom";
import "./Card.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as faHeartRegular } from "@fortawesome/free-regular-svg-icons";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { axiosInstance } from "../api/axiosInstance";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

type CardProps = {
  value: {
    _id: string;
    name: string;
    price: number;
    image: string;
    reviews: number;
    isFavourite: boolean;
    size: string;
    color: string;
  };
};

const Card = ({ value }: CardProps) => {
  const { user } = useAuth();
  const [icon, setIcon] = useState(faHeartRegular);
  const [colorHeart, setColorHeart] = useState("black");
  const { _id, name, price, image } = value;
  const navigate = useNavigate();

  const addToFavourite = async () => {
    if (!user?.token) {
      toast.warning("Login or Signup to Favourite Item");
      return;
    }
    setIcon(faHeart);
    setColorHeart("red");

    try {
      const response = await axiosInstance.post("/favourite/favourite", {
        name,
        image,
        price,
      });
      if (response.status === 200) {
        toast.success("Item added to Favourite");
      } else if (response.status === 403) {
        toast.warning("Item already Favourite");
      }
    } catch (error) {
      console.error("Add to favourite error:", error);
    }
  };

  const removeFromFavourite = async () => {
    if (!user?.token) {
      toast.warning("Login or Signup to Favourite Item");
      return;
    }
    setIcon(faHeartRegular);
    setColorHeart("black");

    try {
      await axiosInstance.post(`/favourite/removeFavourtie/:${_id}`);
    } catch (error) {
      console.error("Remove from favourite error:", error);
    }
  };

  const handleFavouriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (icon === faHeartRegular) {
      addToFavourite();
    } else {
      removeFromFavourite();
    }
  };

  return (
    <div
      className="cards-container"
      title={name}
      onClick={() => navigate(`/singleProduct/${_id}`)}
    >
      <img
        src={`${import.meta.env.VITE_PORT}${image}`}
        alt={name}
        className="image-content"
      />
      <div className="info-container">
        <div style={{ display: "flex", gap: "1rem" }}>
          <p>{name}</p>
          <span onClick={handleFavouriteClick}>
            <FontAwesomeIcon icon={icon} style={{ color: colorHeart }} />
          </span>
        </div>
        <h4>Rs: {price}</h4>
      </div>
    </div>
  );
};

export default Card;
