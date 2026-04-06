// components/Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-10 p-6">
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        
        <div>
          <h2 className="font-bold text-lg">NewsApp</h2>
          <p className="text-sm text-gray-400">
            Stay updated with latest news
          </p>
        </div>

        <div className="flex gap-6">
          <a href="#" className="hover:text-blue-400">About Us</a>
          <a href="#" className="hover:text-blue-400">YouTube</a>
          <a href="#" className="hover:text-blue-400">GitHub</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;