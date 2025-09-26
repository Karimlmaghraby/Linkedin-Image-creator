
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold text-gray-800 text-center">
          AI LinkedIn Photo Generator
        </h1>
        <p className="text-center text-gray-500 mt-1">
          Create the perfect professional headshot for your profile.
        </p>
      </div>
    </header>
  );
};

export default Header;
