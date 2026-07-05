import React from 'react';

export const Header = () => {
  return (
    <header className="bg-amber-900 text-white py-6 shadow-lg">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-wider">ADULIS EXPLORER</h1>
        <nav>
          <ul className="flex space-x-6">
            <li><a href="#" className="hover:text-amber-200 transition">History</a></li>
            <li><a href="#" className="hover:text-amber-200 transition">Mission</a></li>
            <li><a href="#" className="hover:text-amber-200 transition">Exhibition</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-12 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-xl font-semibold mb-4">Adulis Explorer</h3>
            <p className="text-sm">Dedicated to uncovering and preserving the rich history of the lost city of Adulis, Eritrea.</p>
          </div>
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="https://eritrealive.com" className="hover:text-white">EritreaLive</a></li>
              <li><a href="#" className="hover:text-white">Castiglioni Museum</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Follow</h3>
            <div className="flex space-x-4">
              <span className="text-sm">@EritreaLive</span>
            </div>
          </div>
        </div>
        <div className="border-t border-stone-800 mt-12 pt-8 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Adulis Explorer. Content from EritreaLive.</p>
        </div>
      </div>
    </footer>
  );
};
