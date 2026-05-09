// App.tsx
import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Header } from "./components/Header";
import { Login } from "./components/Login";
import { Register } from "./components/Register";
import { MoviesPage } from "./pages/MoviesPage";
import { SearchPage } from "./pages/SearchPage";

export const App = () => {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token")
  );
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [email, setEmail] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        setEmail(payload.sub);
      } catch {
        localStorage.removeItem("token");
        setToken(null);
      }
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    }
  }, [token]);

  useEffect(() => {
    if (!token) {
      setCheckingAuth(false);
      return;
    }

    fetch("http://localhost:8080/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error();
      })
      .catch(() => {
        localStorage.removeItem("token");
        setToken(null);
      })
      .finally(() => setCheckingAuth(false));
  }, [token]);

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  if (checkingAuth) return <div>Loading...</div>;

  return (
    <>
      {token && <Header email={email} onLogout={logout} />}

      <Routes>
        <Route
          path="/"
          element={<Navigate to={token ? "/movies" : "/login"} />}
        />
        <Route path="/login" element={<Login onLogin={setToken} />} />
        <Route path="/register" element={<Register onRegister={setToken} />} />
        <Route
          path="/movies"
          element={
            token ? <MoviesPage token={token} /> : <Navigate to="/login" />
          }
        />
        <Route path="*" element={<Navigate to="/" />} />
        
        <Route
          path="/search"
          element={
          token ? <SearchPage token={token} /> : <Navigate to="/login" />
          } 
        />
        
      </Routes>
    </>
  );
};
