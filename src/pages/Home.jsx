import { Link } from 'react-router-dom'
import Button from '../components/Button'

function Home() {
  return (
    <section className="text-center py-16">

      <h1 className="text-4xl md:text-6xl font-bold mb-6">
        Bem-vindo ao <span className="text-yellow-400">PokéBuscador!</span>
      </h1>

      <p className="text-lg opacity-70 mb-8">
        Descubra informações sobre seus Pokémon favoritos.
      </p>

      <Link to="/pokedex">
        <Button>
          Acessar Pokédex
        </Button>
      </Link>

      <div className="text-7xl mt-12">
        ⚡ 🔥 💧 🌿
      </div>

    </section>
  )
}

export default Home