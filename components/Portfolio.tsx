
'use client';

import { useState, useEffect } from 'react';

export default function Portfolio() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const projects = [
    {
      title: "Complexo Industrial de 8.274 m²",
      description: "Obra em pré moldado e estrutura metálica, projetada para alta performance",
      image: "https://static.readdy.ai/image/35b52df4cd8aaeb25f067084adbd6a29/d8767891dc561d718801aca438d4f1f7.png"
    },
    {
      title: "Fábrica 2.510 m² – Estrutura Pré-Moldada",
      description: "Sistema pré-moldado com mezaninos metálicos integrados. Solução rápida e robusta.",
      image: "https://static.readdy.ai/image/35b52df4cd8aaeb25f067084adbd6a29/135e785274e0c29e4132c5f4923b970e.png"
    },
    {
      title: "Edifício Residencial 2.400 m² – Estrutura Pré-Moldada",
      description: "5 pavimentos em sistema pré-moldado com fachada moderna e varandas ajardinadas.",
      image: "https://static.readdy.ai/image/35b52df4cd8aaeb25f067084adbd6a29/80a37c355dcd3721b25fb6e53ae99335.png"
    },
    {
      title: "Fachada residencial modernizada",
      description: "Renovação com elementos contemporâneos, iluminação valorizada e integração entre textura, madeira e paisagismo.",
      image: "https://static.readdy.ai/image/35b52df4cd8aaeb25f067084adbd6a29/a81cb72f29fc76327699de909760b342.png"
    },
    {
      title: "Centro de Padel em Estrutura Pré-Moldada",
      description: "Projeto com foco em praticidade e rapidez construtiva, utilizando sistema pré-moldado aliado a uma fachada clean e contemporânea.",
      image: "https://static.readdy.ai/image/35b52df4cd8aaeb25f067084adbd6a29/35e018c91e9612dcf031b07edb09a712.png"
    },
    {
      title: "Projeto Hidráulico com Tubulação Exposta",
      description: "Render desenvolvido com rasgo na parede para evidenciar a rede de água fria e quente, facilitando análise e planejamento executivo.",
      image: "https://static.readdy.ai/image/35b52df4cd8aaeb25f067084adbd6a29/51da69b9bebf6e8756f83de92751b310.png"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % projects.length);
    }, 8000);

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
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-16 left-0 right-0 text-center z-10 px-4">
                <h3 className="text-2xl md:text-4xl font-bold text-white mb-4 drop-shadow-lg">
                  {project.title}
                </h3>
                <p className="text-base md:text-xl text-white max-w-2xl mx-auto px-6 drop-shadow-md">
                  {project.description}
                </p>
              </div>
            </div>
          </div>
        ))}

        {projects.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 text-white p-3 transition-all duration-300 cursor-pointer"
            >
              <i className="ri-arrow-left-line text-2xl"></i>
            </button>

            <button
              onClick={goToNext}
              className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 text-white p-3 transition-all duration-300 cursor-pointer"
            >
              <i className="ri-arrow-right-line text-2xl"></i>
            </button>

            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                    index === currentSlide ? 'bg-blue-400' : 'bg-white/50 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
