import React from 'react';
import DestinoCard from '../components/DestinoCard';

const destinos = [
  {
    id: 1,
    nome: "Praias do Algarve",
    descricao: "Sol, areia e mar cristalino. Pacotes de 3 a 7 dias com experiências únicas.",
    preco: "399",
    imagem: "https://lp-cms-production.imgix.net/2025-03/-CantoiStock-621695504-RFC.jpg?auto=compress&fit=crop&format=auto&h=800&q=50&w=1200"
  },
  {
    id: 2,
    nome: "Ilhas dos Açores",
    descricao: "Natureza intocada, trilhos e observação de baleias em paisagens deslumbrantes.",
    preco: "649",
    imagem: "https://www.vagamundos.pt/wp-content/uploads/2023/07/1-6.jpg"
  },
  {
    id: 3,
    nome: "Porto",
    descricao: "Explore a cidade histórica, deguste vinhos do Porto e cruzeiros no Douro.",
    preco: "299",
    imagem: "https://images.squarespace-cdn.com/content/v1/5b28fff536099b62320bc8a7/1d66cbc2-79fd-4f29-9967-2ee3d71fa919/Foto-Joao-Morgado-Piscina-das-Mares-810x538.jpg"
  },
  {
    id: 4,
    nome: "Madeira",
    descricao: "Aventuras na natureza, levadas famosas e gastronomia única da ilha.",
    preco: "549",
    imagem: "https://www.madeirarent.pt/storage/2023/06/20/bb6ce5f4a31954991150790fdc6fd983e00346d5.webp"
  },
  {
    id: 5,
    nome: "Lisboa",
    descricao: "Capital histórica com seus elétricos, pastéis de nata e vida noturna vibrante.",
    preco: "379",
    imagem: "https://www.cascais-portugal.com/images/650/praia-sao-pedro-estoril.jpg"
  },
  {
    id: 6,
    nome: "Rota das Vinhas do Douro",
    descricao: "Enoturismo e gastronomia nas melhores quintas do Vale do Douro.",
    preco: "499",
    imagem: "https://static.portugalbywine.com/media//MULTIMEDIA/FOTOS/258/0003E8DC3A53F8.jpg"
  }
];

export default function Destinos() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-12">Nossos Destinos</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {destinos.map((destino) => (
          <DestinoCard
            key={destino.id}
            nome={destino.nome}
            descricao={destino.descricao}
            preco={destino.preco}
            imagem={destino.imagem}
          />
        ))}
      </div>
    </div>
  );
}

