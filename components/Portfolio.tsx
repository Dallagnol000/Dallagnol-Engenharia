
'use client';

import { useState, useEffect } from 'react';

export default function Portfolio() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const projects = [
    {
      title: "Visualização 3D de Interior",
      description: "Render em alta qualidade desenvolvido para evidenciar realismo em design de interiores.",
      image: "https://static.readdy.ai/image/35b52df4cd8aaeb25f067084adbd6a29/7161a453a0ebe0f70fd214eb8b99f3a5.png"
    },
    {
      title: "Centro de Padel – 3.382 m²",
      description: "Projeto arquitetônico desenvolvido em pré-moldado e estrutura metálica, com foco em esportes e integração urbana.",
      image: "https://static.readdy.ai/image/35b52df4cd8aaeb25f067084adbd6a29/b1e1be629a4316d340fd8fff303c71dd.png"
    },
    {
      title: "Design de Interiores – Chalé Moderno",
      description: "Projeto em 3D que explora integração visual entre interior e exterior, aliado a um design sofisticado.",
      image: "https://static.readdy.ai/image/35b52df4cd8aaeb25f067084adbd6a29/cf08ef7e4bdda8c10d2734169e232040.png"
    },
    {
      title: "Complexo Industrial de 8.274 m² – Fábrica e Administrativo",
      description: "Obra desenvolvida em pré-moldado e estrutura metálica, projetada para alta performance e funcionalidade.",
      image: "https://static.readdy.ai/image/35b52df4cd8aaeb25f067084adbd6a29/7579a5a7913a103d31388c10b7645f3b.png"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % projects.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [projects.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % projects.length);
  };

  return (
    <section id="portfolio" className="relative min-h-screen overflow-hidden bg-gray-900">
      <div className="text-center py-16 bg-gray-900 relative z-10">
        <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
          Nosso <span className="text-blue-400">Portfólio</span>
        </h2>
        <p className="text-xl text-gray-300">
          Projetos que definem o futuro da arquitetura e engenharia
        </p>
      </div>

      <div className="relative h-[calc(100vh-100px)]">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              className="w-full h-full bg-cover bg-center relative"
              style={{ backgroundImage: `url('${project.image}')` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-16 left-0 right-0 text-center z-10">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 drop-shadow-lg">
                  {project.title}
                </h3>
                <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto px-6 drop-shadow-md">
                  {project.description}
                </p>
              </div>
            </div>
          </div>
        ))}

        <button
          onClick={goToPrevious}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-gray-900/80 hover:bg-gray-800 text-white w-12 h-12 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg z-20 cursor-pointer rounded-lg"
        >
          <i className="ri-arrow-left-line text-xl"></i>
        </button>

        <button
          onClick={goToNext}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-gray-900/80 hover:bg-gray-800 text-white w-12 h-12 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg z-20 cursor-pointer rounded-lg"
        >
          <i className="ri-arrow-right-line text-xl"></i>
        </button>

        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
          {projects.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 cursor-pointer ${
                index === currentSlide ? 'bg-blue-400' : 'bg-gray-600 hover:bg-gray-500'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
