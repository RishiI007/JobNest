import React from "react";
import mlogo from "./mlogo.png";
import { Search } from "lucide-react";


const Navbar = () => {
  return (
    <div className="nav">
      <img src={mlogo}></img>
        <div className="bar">
          <h3>Home</h3>
          <h3>About</h3>
          <div className="search">
            <input
              type="text"
              placeholder="Search jobs..."
              className="search-input"
            />

            <button className="search-btn">
              <Search />
            </button>
          </div>
          <h3>Sign up</h3>
        </div>
    </div>
  );
};

export default Navbar;
