import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import DestinoCard from '../components/DestinoCard';

const destinosDestaque = [
  {
    id: 1,
    nome: "Praias do Algarve",
    descricao: "Sol, areia e mar cristalino. Pacotes de 3 a 7 dias com experiências únicas.",
    preco: "399",
    imagem: "https://lp-cms-production.imgix.net/2025-03/-CantoiStock-621695504-RFC.jpg?auto=compress&fit=crop&format=auto&h=800&q=50&w=1200"
  },
  {
    id: 2,
    nome: "Porto",
    descricao: "Explore a cidade histórica, deguste vinhos do Porto e cruzeiros no Douro.",
    preco: "299",
    imagem: "https://images.squarespace-cdn.com/content/v1/5b28fff536099b62320bc8a7/1d66cbc2-79fd-4f29-9967-2ee3d71fa919/Foto-Joao-Morgado-Piscina-das-Mares-810x538.jpg"
  },
  {
    id: 3,
    nome: "Madeira",
    descricao: "Aventuras na natureza, levadas famosas e gastronomia única da ilha.",
    preco: "549",
    imagem: "https://www.madeirarent.pt/storage/2023/06/20/bb6ce5f4a31954991150790fdc6fd983e00346d5.webp"
  }
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      <section className="relative min-h-[80vh] flex items-center justify-center">
      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 z-0" 
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1682687982501-1e58ab814714")', 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.7)'
        }}
      />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 text-center text-white">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-lg">
          Bem-vindo à ExploreMundo
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto drop-shadow-lg">
          Transformando sonhos em destinos inesquecíveis. 
          Descubra experiências únicas e viagens personalizadas.
        </p>

        <button
            onClick={() => navigate('/destinos')}
          className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold
                    hover:bg-blue-700 transform hover:scale-105 transition-all
                    shadow-lg hover:shadow-xl"
        >
            Ver Destinos
        </button>
      </div>

      {/* Decorative bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/30 to-transparent z-[1]" />
      </section>

      {/* Featured Destinations Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Destinos em Destaque</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Descubra alguns dos nossos destinos mais populares e comece a planejar sua próxima aventura.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinosDestaque.map((destino) => (
              <DestinoCard
                key={destino.id}
                nome={destino.nome}
                descricao={destino.descricao}
                preco={destino.preco}
                imagem={destino.imagem}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/destinos"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg
                         hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
            >
              Ver Todos os Destinos
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

