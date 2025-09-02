
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800">
      <nav className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img
              src="https://static.readdy.ai/image/35b52df4cd8aaeb25f067084adbd6a29/329c31735dbf323e2f173ac3849a792a.png"
              alt="Dall'Agnol Engenharia"
              className="h-12 w-auto object-contain"
            />
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('inicio')}
              className="text-gray-300 hover:text-white transition-all duration-300 hover:scale-105 cursor-pointer px-4 py-2 rounded-lg hover:bg-gray-800/50 whitespace-nowrap"
            >
              Início
            </button>
            <button 
              onClick={() => scrollToSection('sobre')}
              className="text-gray-300 hover:text-white transition-all duration-300 hover:scale-105 cursor-pointer px-4 py-2 rounded-lg hover:bg-gray-800/50 whitespace-nowrap"
            >
              Sobre
            </button>
            <button 
              onClick={() => scrollToSection('servicos')}
              className="text-gray-300 hover:text-white transition-all duration-300 hover:scale-105 cursor-pointer px-4 py-2 rounded-lg hover:bg-gray-800/50 whitespace-nowrap"
            >
              Serviços
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')}
              className="text-gray-300 hover:text-white transition-all duration-300 hover:scale-105 cursor-pointer px-4 py-2 rounded-lg hover:bg-gray-800/50 whitespace-nowrap"
            >
              Portfólio
            </button>
            <button 
              onClick={() => scrollToSection('contato')}
              className="text-gray-300 hover:text-white transition-all duration-300 hover:scale-105 cursor-pointer px-4 py-2 rounded-lg hover:bg-gray-800/50 whitespace-nowrap"
            >
              Contato
            </button>
          </div>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white w-10 h-10 flex items-center justify-center cursor-pointer rounded-lg hover:bg-gray-800/50 transition-all duration-300 hover:scale-105"
          >
            <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl`}></i>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-2">
            <button 
              onClick={() => scrollToSection('inicio')}
              className="block w-full text-left text-gray-300 hover:text-white transition-all duration-300 hover:scale-105 cursor-pointer px-4 py-3 rounded-lg hover:bg-gray-800/50 whitespace-nowrap"
            >
              Início
            </button>
            <button 
              onClick={() => scrollToSection('sobre')}
              className="block w-full text-left text-gray-300 hover:text-white transition-all duration-300 hover:scale-105 cursor-pointer px-4 py-3 rounded-lg hover:bg-gray-800/50 whitespace-nowrap"
            >
              Sobre
            </button>
            <button 
              onClick={() => scrollToSection('servicos')}
              className="block w-full text-left text-gray-300 hover:text-white transition-all duration-300 hover:scale-105 cursor-pointer px-4 py-3 rounded-lg hover:bg-gray-800/50 whitespace-nowrap"
            >
              Serviços
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')}
              className="block w-full text-left text-gray-300 hover:text-white transition-all duration-300 hover:scale-105 cursor-pointer px-4 py-3 rounded-lg hover:bg-gray-800/50 whitespace-nowrap"
            >
              Portfólio
            </button>
            <button 
              onClick={() => scrollToSection('contato')}
              className="block w-full text-left text-gray-300 hover:text-white transition-all duration-300 hover:scale-105 cursor-pointer px-4 py-3 rounded-lg hover:bg-gray-800/50 whitespace-nowrap"
            >
              Contato
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
