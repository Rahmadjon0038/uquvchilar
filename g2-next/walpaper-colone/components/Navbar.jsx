"use client";
import Link from "next/link";
import React from "react";

function Navbar() {
  const NavigateHome = () => {
    console.log("home");
  };

  return (
    <div className="flex border-b border-b-gray-300 justify-between items-center bg-white  p-4">
      <Link href={"/"} className="text-3xl ">
        Wallpapers.com
      </Link>
      <div className="flex gap-4 ">
        <button className="py-2 px-6 border border-gray-500 text-blue-600  rounded-xs  hover:bg-blue-600 hover:text-white">
          Login
        </button>
        <button className="py-2 px-6 border border-gray-500 text-blue-600  rounded-xs  hover:bg-blue-600 hover:text-white">
          Join free
        </button>
      </div>
    </div>
  );
}

export default Navbar;
