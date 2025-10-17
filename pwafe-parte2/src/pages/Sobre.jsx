import React from 'react'
import Card from '../components/Card'

// Icons (you can import these from react-icons or another icon library)
const MissionIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z" />
  </svg>
)

const DestinationsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
)

const TeamIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
)

const cards = [
  {
    title: 'Missão',
    description: 'Inspirar viagens únicas e sustentáveis que preservam culturas e criam memórias inesquecíveis.',
    icon: MissionIcon,
    variant: 'primary'
  },
  {
    title: 'Destinos',
    description: 'Explora locais exóticos e culturais cuidadosamente selecionados para experiências autênticas.',
    icon: DestinationsIcon,
    variant: 'accent'
  },
  {
    title: 'Equipa',
    description: 'Guias experientes e apaixonados por aventura, prontos para tornar sua viagem extraordinária.',
    icon: TeamIcon,
    variant: 'secondary'
  }
]

export default function Sobre() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4 text-center">Sobre nós</h1>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          Somos a ExploreMundo — dedicados a criar experiências de viagem únicas 
          que conectam pessoas, culturas e lugares extraordinários.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <Card
              key={index}
              title={card.title}
              description={card.description}
              icon={card.icon}
              variant={card.variant}
              iconSize="lg"
              animate={true}
              className="transform hover:scale-105 transition-transform"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
