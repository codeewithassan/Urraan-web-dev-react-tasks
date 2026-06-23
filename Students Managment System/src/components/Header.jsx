import React from 'react';

const Header = ({ darkMode, setDarkMode }) => {
  return (
    <header className={`px-6 py-4 shadow-md flex justify-between items-center transition-colors duration-300 ${darkMode ? 'bg-gray-800 border-b border-gray-700' : 'bg-white'}`}>
      <h1 className="text-2xl font-bold tracking-wide">Student Portal</h1>
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium">{darkMode ? 'Dark Mode' : 'Light Mode'}</span>
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className={`w-14 h-7 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${darkMode ? 'bg-blue-600 justify-end' : 'bg-gray-300 justify-start'}`}
        >
          <span className="bg-white w-5 h-5 rounded-full shadow-md transform duration-300"></span>
        </button>
      </div>
    </header>
  );
}

export default Header