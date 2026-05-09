import { useState } from "react";
import { Login } from "../components/Login";
import { Register } from "../components/Register";
import "./AuthPage.css";

export const AuthPage = ({ onAuth }: { onAuth: (token: string) => void }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="auth-container">
      <div className="auth-card">
        {isLogin ? <Login onLogin={onAuth} /> : <Register onRegister={onAuth} />}

        <p className="auth-switch" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
        </p>
      </div>
    </div>
  );
};
