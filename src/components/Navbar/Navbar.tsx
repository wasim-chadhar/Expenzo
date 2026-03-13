import Logo from "./Logo";
import NavLinks from "./NavLinks";
import "./Navbar.css";
import Button from "../Buttons/Button";
import { useNavigate } from "react-router-dom";

function Navbar() {
      const navigate = useNavigate();

  return (
    <nav className="navbar">
      <Logo />
      <NavLinks />
<div className="nav-actions">
    <Button
          label="Login"
          variant="primary"
          onClick={() => navigate("/login")}
        />
    <Button
          label="Sign Up"
          variant="secondary"
          onClick={() => navigate("/signup")}
        />
  </div>

    </nav>
  );
}

export default Navbar;