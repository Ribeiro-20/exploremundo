import React from 'react';
import PropTypes from 'prop-types';

export default function DestinoCard({ imagem, nome, descricao, preco }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-300">
      <div className="h-48 overflow-hidden">
        <img 
          src={imagem} 
          alt={nome} 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{nome}</h3>
        <p className="text-gray-600 mb-4">{descricao}</p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-blue-600">€{preco}</span>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Ver mais
          </button>
        </div>
      </div>
    </div>
  );
}

DestinoCard.propTypes = {
  imagem: PropTypes.string.isRequired,
  nome: PropTypes.string.isRequired,
  descricao: PropTypes.string.isRequired,
  preco: PropTypes.string.isRequired
};