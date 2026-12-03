function PokemonCard({ pokemon }) {
  const imagem =
    pokemon.sprites.other['official-artwork'].front_default ||
    pokemon.sprites.front_default

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 text-center shadow-lg">

      <h2 className="text-2xl font-bold text-yellow-400 capitalize">
        {pokemon.name}
      </h2>

      <p className="text-slate-400">
        Pokémon #{pokemon.id}
      </p>

      <img
        src={imagem}
        alt={pokemon.name}
        className="w-56 h-56 object-contain mx-auto"
      />

      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="bg-slate-700 p-3 rounded-xl text-white">
          <p className="text-sm text-slate-300">Altura</p>
          <strong>{pokemon.height / 10} m</strong>
        </div>

        <div className="bg-slate-700 p-3 rounded-xl text-white">
          <p className="text-sm text-slate-300">Peso</p>
          <strong>{pokemon.weight / 10} kg</strong>
        </div>
      </div>

      <div className="flex justify-center gap-2 flex-wrap mt-5">
        {pokemon.types.map((item) => (
          <span
            key={item.type.name}
            className="bg-yellow-400 text-slate-950 px-4 py-2 rounded-full font-bold capitalize"
          >
            {item.type.name}
          </span>
        ))}
      </div>

    </div>
  )
}

export default PokemonCard