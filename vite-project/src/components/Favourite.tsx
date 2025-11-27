import Banner from "./Banner";
import Header from "./Header";
import "./Favourite.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStarHalfStroke } from "@fortawesome/free-regular-svg-icons";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { ToastContainer, toast } from "react-toastify";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { axiosInstance } from "../api/axiosInstance";

const Favourite = () => {
  const { user } = useAuth();
  const [favourite, setFavourite] = useState<[]>([]);
  const removeFavouriteClick = async (id: string) => {
    try {
      const response = await axiosInstance.delete(`/favourite/removeFavourite/${id}`);
      toast.error("Item removed from Favourite");
      if (response.status === 200) {
        fetchFavouriteItems();
      }
     
    } catch (error) {
      console.log("errror", error);
      toast.warning("Item already Favourite");
    }
  };

  const fetchFavouriteItems = async () => {
    if (user?.token) {
      try {
        const response = await axiosInstance.get("favourite/getfavouriteItems");
        setFavourite(response.data.data.items);
      } catch (error) {
        console.error("error", error);
      }
    }
  };

  useEffect(() => {
    fetchFavouriteItems();
  }, [user?.token]);

  return (
    <>
      <Header />
      <Banner title="Favourite" />

      <ToastContainer
        position="top-right"
        autoClose={3000}
        style={{ zIndex: "100000", marginTop: "50px" }}
      />

      {favourite.length === 0 ? (
        <h1 style={{ textAlign: "center", marginTop: "3rem" }}>
          No Items in the Favourite
        </h1>
      ) : (
        <main>
          {favourite.map((item:any) => (
            <div className="favourite-card">
              <div className="icon-heart">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFavouriteClick(item._id);
                  }}
                >
                  <FontAwesomeIcon
                    icon={faHeart}
                    color="red"
                    style={{ fontSize: "30px" }}
                  />
                </button>
              </div>
              <img src={`${import.meta.env.VITE_PORT}${item.image}`} alt="" />
              <h3>{item.name}</h3>
              <span></span>

              <div className="information-card">
                <span>4.7</span>
                <FontAwesomeIcon icon={faStar} className="star-icon" />
                <FontAwesomeIcon icon={faStar} className="star-icon" />
                <FontAwesomeIcon icon={faStar} className="star-icon" />
                <FontAwesomeIcon icon={faStar} className="star-icon" />
                <FontAwesomeIcon
                  icon={faStarHalfStroke}
                  className="star-icon"
                />
              </div>
              <span>Rs: {item.price}</span>
            </div>
          ))}
        </main>
      )}
    </>
  );
};

export default Favourite;
