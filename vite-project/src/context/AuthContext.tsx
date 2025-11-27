import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { useNavigate } from "react-router-dom";
interface User {
  email: string;
  userName: string;
  token: string;
}

interface UserContextType {
  user: User | null;
  setUser: (user: User) => void;
  login: (data: User) => void;
  logout: () => void;
}

const defaultAuthContextValue: UserContextType = {
  user: null,
  setUser: () => {},
  login: () => {},
  logout: () => {},
};

const AuthContext = createContext<UserContextType>(defaultAuthContextValue);

export const useAuth = () => {
  const context = useContext(AuthContext);

  return context;
};

export const UserContextProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();
  const logout = () => {
    console.log("called");
    setUser(null);
    localStorage.clear();
    navigate("/login");
  };
  const login = (data: User) => {
    const { email, userName, token } = data;
    console.log(email, userName, token);
    localStorage.setItem("email", email);
    localStorage.setItem("userName", userName);
    localStorage.setItem("token", token);
    setUser({ email, userName, token });
  };

  const checkLocalStorage = () => {
    const email_local = localStorage.getItem("email");
    const userName_local = localStorage.getItem("userName");
    const token_local = localStorage.getItem("token");
    if (email_local && userName_local && token_local) {
      setUser({
        email: email_local,
        userName: userName_local,
        token: token_local,
      });
    }
  };

  useEffect(() => {
    checkLocalStorage();
  }, []);
  return (
    <AuthContext.Provider value={{ user, setUser, logout, login }}>
      {children}
    </AuthContext.Provider>
  );
};
