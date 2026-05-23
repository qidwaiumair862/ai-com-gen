import React from "react";
import { FaUserCircle } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";
import { RiSettings3Fill } from "react-icons/ri";
import { BsStars } from "react-icons/bs";

const Navbar = () => {
  return (
    <nav className="w-full h-[90px] border-b border-white/10 bg-black/40 backdrop-blur-xl sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 md:px-12 h-full flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
            <BsStars className="text-white text-xl" />
          </div>

          <div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
              GenUI
            </h1>

            <p className="text-xs text-gray-400 tracking-widest">
              AI COMPONENT GENERATOR
            </p>
          </div>

        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          {/* Upgrade Button */}
          <button className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:scale-105 transition duration-300 shadow-lg shadow-purple-500/30">

            <HiSparkles className="text-lg" />
            Upgrade

          </button>

          {/* Icons */}
          <div className="flex items-center gap-3">

            <div className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-purple-600 hover:text-white transition duration-300 cursor-pointer">
              <RiSettings3Fill className="text-xl" />
            </div>

            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/30 cursor-pointer hover:scale-105 transition duration-300">
              <FaUserCircle className="text-2xl" />
            </div>

          </div>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;