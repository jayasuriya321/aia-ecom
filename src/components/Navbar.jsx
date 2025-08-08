import React from "react";
import logo from "../assets/logo_1.png";
import { Search, User, ShoppingBag } from "lucide-react";

export default function Navbar({ cartCount = 0, onCartClick }) {
  return (
    <nav className="bg-white/30 backdrop-blur-md shadow p-4 flex justify-between items-center fixed top-0 left-0 w-full z-50">
      {/* Logo */}
      <div className="flex items-center">
        <img src={logo} alt="Logo" className="h-10" />
      </div>

      {/* Icons */}
      <div className="flex gap-6 items-center">
        <Search className="w-6 h-6 text-gray-800 cursor-pointer hover:text-black" />
        <User className="w-6 h-6 text-gray-800 cursor-pointer hover:text-black" />
        
        {/* Cart Icon with Badge */}
        <button onClick={onCartClick} className="relative">
          <ShoppingBag className="w-6 h-6 text-gray-800 hover:text-black" />
          <span className="absolute -top-2 -right-2 bg-teal-900 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        </button>
      </div>
    </nav>
  );
}
