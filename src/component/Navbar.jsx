import React from "react";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  return (
    <div>
      <nav className="bg-gray-800 py-2 text-white">
        <ul className="flex justify-center gap-6">
          <li className="hover:text-blue-500">
            <NavLink to="/" className={({ isActive }) =>
          isActive ? "text-red-500" : "text-white"
        }>Home</NavLink>
          </li>
          <li className="hover:text-blue-500">
            <NavLink to="/about" className={({ isActive }) =>
          isActive ? "text-red-500" : "text-white"
        }>About</NavLink>
          </li>
          <li className="hover:text-blue-500">
            <NavLink to="/services" className={({ isActive }) =>
          isActive ? "text-red-500" : "text-white"
        }>Services</NavLink>
          </li>
          <li className="hover:text-blue-500">
            <NavLink to="/contact" className={({ isActive }) =>
          isActive ? "text-red-500" : "text-white"
        }>Contact</NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
