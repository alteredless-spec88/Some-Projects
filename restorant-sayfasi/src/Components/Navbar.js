import React, { useState } from 'react';
import Logo from "../assests/pizzaLogo.jpg";
import { Link } from "react-router-dom";
import ReorderIcon from "@mui/icons-material/Reorder";
import "../styles/Navbar.css";

function Navbar() {

  const [openLinks, setOpenLinks] = useState(false);

  const toggleNavbar = () => {
    setOpenLinks(!openLinks);
  };

  return (
    <div className="navbar">
        <div className="leftSide" id={openLinks ? "open" : "close"}>
           <Link to="/" >
            <img src={Logo} alt=""  />
           </Link>
             <div className="hiddenLinks">
            <Link to="/"> Anasayfa </Link>
            <Link to="/menu"> Menü </Link>
            <Link to="/about"> Hakkımızda </Link>
            <Link to="/contact"> İletişim </Link>
            </div>
        </div>
          <div className="rightSide">
            <Link to="/"> Anasayfa </Link>
            <Link to="/menu"> Menü </Link>
            <Link to="/about"> Hakkımızda </Link>
            <Link to="/contact"> İletişim </Link>
            <button onClick={toggleNavbar}>
            <ReorderIcon />
            </button>
          </div>
      </div>
  );
}

export default Navbar;