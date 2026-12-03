function About() {
  return (
    <section className="max-w-3xl mx-auto py-10">

      <h1 className="text-4xl font-bold text-yellow-400 text-center mb-8">
        Sobre o projeto
      </h1>

      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8">

        <h2 className="text-2xl font-bold mb-4">
          atividade-react8
        </h2>

        <p className="text-slate-300 mb-5">
          O PokéBuscador é uma aplicação desenvolvida com React
          que permite pesquisar Pokémon através da API pública PokeAPI.
        </p>

        <h3 className="text-yellow-400 font-bold mb-3">
          Tecnologias utilizadas:
        </h3>

        <ul className="list-disc pl-6 text-slate-300 space-y-2">
          <li>React</li>
          <li>JavaScript</li>
          <li>Vite</li>
          <li>Tailwind CSS</li>
          <li>React Router DOM</li>
          <li>Context API</li>
          <li>LocalStorage</li>
          <li>Fetch API</li>
          <li>PokeAPI</li>
        </ul>

      </div>
    </section>
  )
}

export default About