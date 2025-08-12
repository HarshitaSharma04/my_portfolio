import React from "react";
import Navbar from "./navbar";

function Header() {
  return (
    <header className="flex justify-between items-center px-6 md:px-10 h-[68px] gap-x-6 w-full sticky top-0 z-50 shadow-md bg-white">
      <h1 className="font-black text-xl sm:text-2xl">Harshita Sharma</h1>
      <Navbar />
    </header>
  );
}

export default Header;
