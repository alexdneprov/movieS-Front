import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register, RegisterRequest } from "../api/authApi";

interface Props {
  onRegister: (token: string) => void;
}

export const Register = ({ onRegister }: Props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
  const [success, setSuccess] = useState("");
  
  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setError("");

  if (password.length < 6) {
    setError("Password must be at least 6 characters");
    return;
  }

  setLoading(true);

  try {
    await register({ email, password });
    setSuccess("Registration successful! Please log in.");
    navigate("/login");
  } catch (err: any) {
    if (err.response?.data?.message) {
      setError(err.response.data.message);
    } else if (err.response?.data?.errors) {
      const firstError = Object.values(err.response.data.errors)[0];
      setError(String(firstError));
    } else {
      setError("Something went wrong. Please try again.");
    }
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="register-container">
      <h2>Register</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="username"
            autoFocus
          />
        </div>

        <div className="form-group">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="new-password"
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>

      <div className="login-link">
        <span>Already have an account? </span>
        <Link to="/login">Login</Link>
      </div>
    </div>
  );
};
