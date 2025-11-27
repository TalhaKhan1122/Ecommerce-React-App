import HeroSection from "./components/HeroSection";
import { Routes, Route, useNavigate } from "react-router-dom";
import Shop from "./components/Shop";
import SingleProduct from "./components/SingleProduct";
import Cart from "./components/Cart";
import Login from "./auth/login";
import Favourite from "./components/Favourite";
import Register from "./auth/register";
import { IdleTimerProvider } from "react-idle-timer";
import { UserContextProvider } from "./context/AuthContext";

function App() {
  const navigate = useNavigate();
  const onIdle = () => {
    localStorage.clear();
    navigate("/login");
  };
  return (
    <IdleTimerProvider timeout={180000} onIdle={onIdle}>
      <UserContextProvider>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/home" element={<HeroSection />} />
          <Route path="/singleProduct/:id" element={<SingleProduct />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/favourite" element={<Favourite />} />
        </Routes>
      </UserContextProvider>
    </IdleTimerProvider>
  );
}

export default App;
