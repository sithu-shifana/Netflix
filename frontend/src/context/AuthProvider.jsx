import { useState } from "react";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const fakeUser = {
    email: "user@gmail.com",
    password: "12345"
  };

  const login = (email, password) => {
    if (email === fakeUser.email && password === fakeUser.password) {
      setUser({ email });
      setError("");
    } else {
      setUser(null);
      setError("Invalid email or password");
    }
  };

  const logout = () => {
    setUser(null);
    setError("");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, error }}>
      {children}
    </AuthContext.Provider>
  );
};
