
'use client';

export default function Footer() {
  return (
    <footer id="contato" className="bg-gray-900 border-t border-gray-800 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <img
              src="https://static.readdy.ai/image/35b52df4cd8aaeb25f067084adbd6a29/329c31735dbf323e2f173ac3849a792a.png"
              alt="Dall'Agnol Engenharia"
              className="h-12 w-auto mb-4 filter contrast-125 brightness-110"
              style={{ imageRendering: 'crisp-edges' }}
            />
            <p className="text-gray-300 text-lg mb-6 max-w-md">
              Transformando ideias em obras que impressionam.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-medium text-white mb-6">Contato</h3>
            <div className="space-y-4">
              <div className="flex items-center text-gray-300">
                <i className="ri-phone-line text-blue-400 mr-3 w-5 h-5 flex items-center justify-center"></i>
                <span>(54) 9 9644-9449</span>
              </div>
              <div className="flex items-center text-gray-300">
                <i className="ri-mail-line text-blue-400 mr-3 w-5 h-5 flex items-center justify-center"></i>
                <span>dallagnol.eng@gmail.com</span>
              </div>
              <div className="flex items-center text-gray-300">
                <i className="ri-map-pin-line text-blue-400 mr-3 w-5 h-5 flex items-center justify-center"></i>
                <span>Getúlio Vargas, RS</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-medium text-white mb-6">Redes Sociais</h3>
            <div className="flex space-x-4">
              <a
                href="http://wa.me/5554996449449"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-green-600 text-white w-12 h-12 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg cursor-pointer rounded-lg"
              >
                <i className="ri-whatsapp-line text-xl"></i>
              </a>
              <a
                href="https://www.instagram.com/argel.tiago"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-pink-600 text-white w-12 h-12 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg cursor-pointer rounded-lg"
              >
                <i className="ri-instagram-line text-xl"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/argel-tiago-dall-agnol-ba8031249"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-blue-600 text-white w-12 h-12 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg cursor-pointer rounded-lg"
              >
                <i className="ri-linkedin-box-line text-xl"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400">
            © 2025 Dall'Agnol Engenharia e Design Ltda. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
