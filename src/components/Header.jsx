import React from "react";
import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="flex justify-between items-center px-10 py-4 bg-linear-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
      
      {/* Logo + Title */}
      <div className="flex items-center gap-3">
        <img
          className="h-10 w-10 rounded-full border-2 border-white"
          src="https://th.bing.com/th/id/OIP.4OPGmvZ6cQAvjsX0Yx-2lAHaGP?w=215&h=181&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3"
          alt="Logo"
        />
        <h1 className="text-xl font-bold tracking-wide">
          User Management
        </h1>
      </div>

      {/* Navigation */}
      <ul className="flex gap-6 font-medium">
        <li>
          <NavLink to="/" className={({ isActive }) =>
            isActive ? "text-yellow-300" : "hover:text-yellow-200"
          }>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/users/add" className={({ isActive }) =>
            isActive ? "text-yellow-300" : "hover:text-yellow-200"
          }>
            Add User
          </NavLink>
        </li>

        <li>
          <NavLink to="/users" className={({ isActive }) =>
            isActive ? "text-yellow-300" : "hover:text-yellow-200"
          }>
            User List
          </NavLink>
        </li>
      </ul>
    </header>
  );
}

export default Header;