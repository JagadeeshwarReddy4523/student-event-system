import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#282c34" }}>
      <Link to="/" style={{ color: "white", marginRight: "15px" }}>Home</Link>
      <Link to="/events" style={{ color: "white", marginRight: "15px" }}>Events</Link>
      <Link to="/login" style={{ color: "white" }}>Login</Link>
    </nav>
  );
}
