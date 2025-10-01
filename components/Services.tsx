
'use client';

export default function Services() {
  const services = [
    {
      title: "Projetos de Engenharia e Detalhamentos",
      description: "Desenvolvimento completo de projetos estruturais, instalações e detalhamentos técnicos com precisão e conformidade normativa.",
      image: "https://static.readdy.ai/image/35b52df4cd8aaeb25f067084adbd6a29/75faddc2314ae12691576c30003bc785.png"
    },
    {
      title: "Modelagem 3D",
      description: "Criação de modelos tridimensionais detalhados que permitem visualização completa e análise aprofundada de cada elemento do projeto.",
      image: "https://static.readdy.ai/image/35b52df4cd8aaeb25f067084adbd6a29/0c8b81af0cd90ad8b36b98551caa4292.png"
    },
    {
      title: "Renders Hiper-realistas",
      description: "Visualizações fotorrealísticas que transformam conceitos em imagens impressionantes, facilitando a comunicação e aprovação de projetos.",
      image: "https://readdy.ai/api/search-image?query=Hyper-realistic%20architectural%20rendering%20on%20professional%20monitors%2C%20photorealistic%203D%20visualization%20of%20modern%20buildings%2C%20stunning%20architectural%20renders%20with%20perfect%20lighting%20and%20materials%2C%20high-end%20visualization%20software%2C%20ultra-detailed%20architectural%20imagery%2C%20professional%20rendering%20workstation&width=500&height=400&seq=service-renders&orientation=landscape"
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="servicos" className="py-24 px-6 bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
            Nossos <span className="text-blue-400">Serviços</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Soluções completas em engenharia e design, da concepção à execução
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-gray-800 hover:bg-gray-750 transition-all duration-300 hover:scale-105 cursor-pointer group"
              onClick={scrollToContact}
            >
              <div className="overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-64 object-cover object-top group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-medium text-white mb-4 group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-300 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
