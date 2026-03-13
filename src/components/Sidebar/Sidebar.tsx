import { useState } from "react";
import SidebarMenu from "./SidebarMenu";
import MenuIcon from "../Icons/MenuIcon";
import "./Sidebar.css";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button className="sidebar-toggle" onClick={() => setIsOpen(!isOpen)}>
        <MenuIcon
          className="menu-icon"
          style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
        />
      </button>
      <div className={`sidebar ${isOpen ? "open" : "closed"}`}>
        <SidebarMenu />
      </div>
    </>
  );
}


