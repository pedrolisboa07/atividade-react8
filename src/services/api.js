const API_URL = 'https://pokeapi.co/api/v2'

export async function buscarPokemon(nome) {
  const resposta = await fetch(
    `${API_URL}/pokemon/${nome.toLowerCase().trim()}`
  )

  if (!resposta.ok) {
    if (resposta.status === 404) {
      throw new Error('Pokémon não encontrado!')
    }

    throw new Error('Erro ao conectar com a API.')
  }

  return await resposta.json()
}

export async function buscarListaPokemon() {
  const resposta = await fetch(`${API_URL}/pokemon?limit=20`)

  if (!resposta.ok) {
    throw new Error('Erro ao carregar Pokémon.')
  }

  return await resposta.json()
}