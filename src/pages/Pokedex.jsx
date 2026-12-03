import { useState } from 'react'
import { buscarPokemon } from '../services/api'
import Button from '../components/Button'
import PokemonCard from '../components/PokemonCard'

function Pokedex() {
  const [busca, setBusca] = useState('')
  const [pokemon, setPokemon] = useState(null)
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState('')

  async function pesquisar(event) {
    event.preventDefault()

    if (!busca.trim()) {
      setErro('Digite o nome de um Pokémon!')
      setPokemon(null)
      return
    }

    setLoading(true)
    setErro('')
    setPokemon(null)

    try {
      const dados = await buscarPokemon(busca)
      setPokemon(dados)
    } catch (error) {
      setErro(error.message)
    } finally {
      setLoading(false)
    }
  }

  function limpar() {
    setBusca('')
    setPokemon(null)
    setErro('')
  }

  return (
    <section className="py-10">

      <h1 className="text-4xl font-bold text-yellow-400 text-center mb-8">
        Pokédex 🔴
      </h1>

      <form
        onSubmit={pesquisar}
        className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto mb-10"
      >
        <input
          type="text"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Digite o nome do Pokémon..."
          className="flex-1 p-4 rounded-xl border border-slate-600 bg-slate-800 text-white outline-none focus:border-yellow-400"
        />

        <Button type="submit">
          {loading ? 'Buscando...' : 'Buscar'}
        </Button>
      </form>

      {loading && (
        <p className="text-center text-yellow-400 animate-pulse">
          Carregando Pokémon...
        </p>
      )}

      {erro && !loading && (
        <div className="text-center bg-red-950 border border-red-500 p-6 rounded-xl max-w-xl mx-auto">
          <p className="text-red-300 mb-4">{erro}</p>
          <Button onClick={limpar}>Limpar</Button>
        </div>
      )}

      {pokemon && !loading && (
        <div className="max-w-md mx-auto">
          <PokemonCard pokemon={pokemon} />

          <div className="text-center mt-6">
            <Button onClick={limpar}>
              Limpar busca
            </Button>
          </div>
        </div>
      )}

    </section>
  )
}

export default Pokedex