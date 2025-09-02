
'use client';

export default function About() {
  return (
    <section id="sobre" className="py-24 px-6 bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-8">
              Sobre a <span className="text-blue-400">Dall'Agnol Engenharia</span>
            </h2>
            
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                A <strong className="text-white">Dall'Agnol Engenharia</strong> nasceu do desejo de transformar conhecimento e experiência em soluções de valor para o setor da construção civil. Embora jovem como empresa, carrega consigo a trajetória e a vivência profissional de <strong className="text-white">Argel Tiago Dall'Agnol</strong>, que há anos atua com projetos, detalhamentos técnicos e representações arquitetônicas.
              </p>
              
              <p>
                Aqui, cada etapa é conduzida de forma direta e personalizada, unindo <strong className="text-blue-400">precisão técnica</strong>, <strong className="text-blue-400">criatividade</strong> e <strong className="text-blue-400">compromisso</strong> com resultados que fazem a diferença. A ausência de uma equipe amplia o caráter autoral do trabalho: cada projeto é tratado com dedicação exclusiva, garantindo clareza, eficiência e excelência em cada detalhe.
              </p>
              
              <p>
                Nosso propósito é transformar ideias em representações sólidas e funcionais, sempre com foco em agregar valor e facilitar a execução no canteiro de obras. 
              </p>
              
              <p>
                Na <strong className="text-white">Dall'Agnol Engenharia</strong>, cada projeto é uma oportunidade de unir experiência, paixão e inovação em soluções que inspiram e duram no tempo.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <img
              src="https://static.readdy.ai/image/35b52df4cd8aaeb25f067084adbd6a29/bae35ed0eb14c2bcb120cbb3296dca8d.png"
              alt="Argel Tiago Dall'Agnol"
              className="w-full h-[600px] object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
