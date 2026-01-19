import { createContext } from "react";
import { User } from "../../interfaces/User";

interface UserDataContextType {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  logout: () => void;
}

export const UserDataContext = createContext<UserDataContextType>({
  user: null,
  isAuthenticated: false,
  setUser: () => {},
  logout: () => {},
});
