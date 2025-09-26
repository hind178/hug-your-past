
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="w-full text-center py-8 md:py-12">
      <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
        Hug Your Past
      </h1>
      <p className="mt-3 text-lg text-gray-300 max-w-2xl mx-auto">
        Reconnect with your younger self. Upload two photos and let AI create a moment of embrace across time.
      </p>
    </header>
  );
};
