import { Link } from "react-router-dom";

interface Props {
  email?: string;
  onLogout: () => void;
}

export const Header = ({ email, onLogout }: Props) => (
  <header style={{ 
    display: "flex", 
    justifyContent: "space-between", 
    alignItems: "center",
    padding: "1rem", 
    borderBottom: "1px solid #ccc",
    backgroundColor: "#fff" 
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
      <h2 style={{ margin: 0 }}>Movies</h2>
      <nav style={{ display: "flex", gap: "15px" }}>
        <Link to="/movies" style={{ textDecoration: "none", color: "#007bff", fontWeight: "bold" }}>
          My Collection
        </Link>
        <Link to="/search" style={{ textDecoration: "none", color: "#007bff", fontWeight: "bold" }}>
          Find New
        </Link>
      </nav>
    </div>

    <div>
      <span style={{ marginRight: "1rem", fontWeight: "500" }}>{email}</span>
      <button 
        onClick={onLogout}
        style={{
          padding: "5px 10px",
          cursor: "pointer",
          backgroundColor: "#f44336",
          color: "white",
          border: "none",
          borderRadius: "4px"
        }}
      >
        Logout
      </button>
    </div>
  </header>
);