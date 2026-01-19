import { ReactNode, useEffect, useState } from "react";
import { User } from "../../interfaces/User";
import { UserDataContext } from "./UserDataContext";

interface UserProviderProps {
  children: ReactNode;
}

export function UserDataProvider({ children }: UserProviderProps) {
  const [user, setUserState] = useState<User | null>(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUserState(JSON.parse(storedUser));
    }
  }, []);

  const setUser = (user: User | null) => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
    setUserState(user);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUserState(null);
  };

  return (
    <UserDataContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        setUser,
        logout,
      }}
    >
      {children}
    </UserDataContext.Provider>
  );
}
