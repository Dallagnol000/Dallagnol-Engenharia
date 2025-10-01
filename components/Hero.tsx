
'use client';

export default function Hero() {
  const scrollToPortfolio = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=Professional%20civil%20engineering%20workspace%20with%20architectural%20blueprints%20technical%20drawings%20construction%20plans%20on%20modern%20desk%20with%20engineering%20tools%20calculator%20ruler%20and%20laptop%20showing%20structural%20design%20software%20clean%20organized%20workspace%20with%20natural%20lighting%20highlighting%20precision%20and%20technical%20expertise%20in%20construction%20industry&width=1920&height=1080&seq=hero-bg-002&orientation=landscape')`
        }}
      >
        <div className="absolute inset-0 bg-gray-900/60"></div>
      </div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <h1 className="text-5xl md:text-7xl font-light text-white mb-6 leading-tight">
          Projetos que inspiram
          <br />
          <span className="text-blue-400">confiança</span> e marcam
          <br />
          gerações
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-12 font-light">
          Transformando ideias em obras que impressionam
        </p>
        
        <button 
          onClick={scrollToPortfolio}
          className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-4 text-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer whitespace-nowrap rounded-xl"
        >
          Ver Portfólio
        </button>
      </div>
    </section>
  );
}
