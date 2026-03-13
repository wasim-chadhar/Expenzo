import { Link } from "react-router-dom";
import "./Logo.css";

function Logo() {
  return (
    <Link to="/" className="logo">
      Brillent Bite's
    </Link>
  );
}

export default Logo;