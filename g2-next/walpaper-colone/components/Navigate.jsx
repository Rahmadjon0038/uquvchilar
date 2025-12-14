import Link from "next/link";
import React from "react";

function Navigate() {
  return (
    <div className="px-[160px] py-4 grid grid-cols-4 gap-6 text-center">
      <Link
        href={"/mountains"}
        className="border-2 border-blue-400 rounded-xl hover:cursor-pointer hover:border-blue-800 p-4"
      >
        <h1 className="text-xl">Tog'lar</h1>
      </Link>
      <Link
        href={"/cars"}
        className="border-2 border-blue-400 rounded-xl hover:cursor-pointer hover:border-blue-800 p-4"
      >
        <h1 className="text-xl">Mashinalar</h1>
      </Link>
      <div className="border-2 border-blue-400 rounded-xl hover:cursor-pointer hover:border-blue-800 p-4">
        <h1 className="text-xl">Tog'lar</h1>
      </div>
      <div className="border-2 border-blue-400 rounded-xl hover:cursor-pointer hover:border-blue-800 p-4">
        <h1 className="text-xl">Tog'lar</h1>
      </div>
      <div className="border-2 border-blue-400 rounded-xl hover:cursor-pointer hover:border-blue-800 p-4">
        <h1 className="text-xl">Tog'lar</h1>
      </div>
      <div className="border-2 border-blue-400 rounded-xl hover:cursor-pointer hover:border-blue-800 p-4">
        <h1 className="text-xl">Tog'lar</h1>
      </div>
      <div className="border-2 border-blue-400 rounded-xl hover:cursor-pointer hover:border-blue-800 p-4">
        <h1 className="text-xl">Tog'lar</h1>
      </div>
      <div className="border-2 border-blue-400 rounded-xl hover:cursor-pointer hover:border-blue-800 p-4">
        <h1 className="text-xl">Tog'lar</h1>
      </div>
    </div>
  );
}

export default Navigate;
