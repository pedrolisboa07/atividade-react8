import { Link } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme'

function Header() {
  const { theme, alternarTema } = useTheme()

  return (
    <header className="bg-slate-900 p-5">
      <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-4">

        <Link to="/" className="text-2xl font-bold text-yellow-400">
          ⚡ PokéBuscador
        </Link>

        <nav className="flex gap-5 items-center flex-wrap">
          <Link to="/" className="text-white hover:text-yellow-400">
            Início
          </Link>

          <Link to="/pokedex" className="text-white hover:text-yellow-400">
            Pokédex
          </Link>

          <Link to="/sobre" className="text-white hover:text-yellow-400">
            Sobre
          </Link>

          <button
            onClick={alternarTema}
            className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-bold"
          >
            {theme === 'dark' ? '☀️ Claro' : '🌙 Escuro'}
          </button>
        </nav>

      </div>
    </header>
  )
}

export default Header