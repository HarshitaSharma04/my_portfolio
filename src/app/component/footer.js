import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 px-6">
      <div className="max-w-4xl mx-auto flex flex-col items-center space-y-4">
        {/* Optional: Your name/logo */}
        <h2 className="text-xl font-bold text-yellow-400">Harshita Sharma</h2>

        <hr className="border-gray-700 w-full" />

        <p className="text-center text-gray-500 text-sm select-none">
          &copy; {new Date().getFullYear()} Harshita Sharma. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
