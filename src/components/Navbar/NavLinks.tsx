import React from "react";
import { Link } from "react-router-dom";

function NavLinks() {
    const links = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/Features" },
    { name: "Pricing", path: "/Pricing" },
    { name: "FAQ", path: "/FAQ" },
    { name: "Contact", path: "/Contact" },
    { name: "About", path: "/About" },
  ];

  return (
    <ul className="nav-links">
       {links.map((link) => (
        <li key={link.name}>
          <Link to={link.path}>{link.name}</Link>
        </li>
      ))}
    </ul>
  );
}

export default NavLinks;