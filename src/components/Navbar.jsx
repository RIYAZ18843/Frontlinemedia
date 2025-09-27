import React from 'react';

const Header = () => {
  return (
    <header className="bg-gray-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
        <a className="flex title-font font-medium items-center mb-4 md:mb-0" href="#">
          <img 
            src="https://images.mid-day.com/images/images/2021/oct/Frontlines-Media_d.jpg" 
            alt="Frontlines Media Logo"
            className="w-20 h-20 object-contain"
          />
          <span className="ml-3 text-2xl font-bold">FrontLine Media</span>
        </a>
        <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center">
          <a href="#" className="mr-5 text-gray-300 hover:text-white transition">Home</a>
          <a href="#" className="mr-5 text-gray-300 hover:text-white transition">Client</a>
          <a href="#" className="mr-5 text-gray-300 hover:text-white transition">Services</a>
          <a href="#" className="mr-5 text-gray-300 hover:text-white transition">About</a>
        </nav>
        <button className="inline-flex items-center bg-indigo-600 text-white border-0 py-2 px-4 focus:outline-none hover:bg-indigo-700 rounded text-base mt-4 md:mt-0 transition">
          Get Started
          <svg
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            className="w-4 h-4 ml-2"
            viewBox="0 0 24 24"
          >
            <path d="M5 12h14M12 5l7 7-7 7"></path>
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;