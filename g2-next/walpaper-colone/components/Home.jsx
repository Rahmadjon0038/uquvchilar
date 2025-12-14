import React from "react";
import { IoMdSearch } from "react-icons/io";

function Home() {
  return (
    <div>
      <div className="mybg h-[350px] flex items-center justify-center">
        <div className=" text-center text-white">
          <h1 className="text-5xl font-bold ">
            Wallpapers. <span className="font-[100]">com</span>
          </h1>
          <p className="py-3">
            Unleash Your Style - Download from Millions of Wallpapers
          </p>
          {/* ----------------- */}
          <div className=" w-[700px]  flex items-center rounded-xl bg-white text-black">
            <input
              type="text"
              placeholder="Search all wallpaper"
              className="p-4 text-xl w-full outline-0
              
              "
            />
            <IoMdSearch className="text-4xl mx-4 text-blue-400 cursor-pointer" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
