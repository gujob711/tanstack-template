import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

type Game = {
  name: string
  image: string
  synopsis: string
  genre: string
  release: string
}

const games: Game[] = [
  {
    name: 'The Legend of Zelda: Breath of the Wild',
    image: 'https://upload.wikimedia.org/wikipedia/en/a/a0/The_Legend_of_Zelda_Breath_of_the_Wild.jpg',
    synopsis: 'Link explora um Hyrule enorme para derrotar Calamity Ganon.',
    genre: 'Ação e aventura',
    release: '2017',
  },
  {
    name: 'God of War Ragnarök',
    image: 'https://upload.wikimedia.org/wikipedia/en/1/1e/God_of_War_Ragnar%C3%B6k_cover.jpg',
    synopsis: 'Kratos e Atreus enfrentam os deuses nórdicos no fim dos tempos.',
    genre: 'Ação',
    release: '2022',
  },
  {
    name: 'Red Dead Redemption 2',
    image: 'https://upload.wikimedia.org/wikipedia/en/4/44/Red_Dead_Redemption_II.jpg',
    synopsis: 'Arthur Morgan luta para sobreviver no Velho Oeste em declínio.',
    genre: 'Ação e aventura',
    release: '2018',
  },
  {
    name: 'Elden Ring',
    image: 'https://upload.wikimedia.org/wikipedia/en/b/b9/Elden_Ring_Box_art.jpg',
    synopsis: 'Um mundo sombrio criado por Hidetaka Miyazaki e George R. R. Martin.',
    genre: 'RPG de ação',
    release: '2022',
  },
  {
    name: 'Cyberpunk 2077',
    image: 'https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg',
    synopsis: 'Mercenários lutam pela sobrevivência na futurista Night City.',
    genre: 'RPG de ação',
    release: '2020',
  },
  {
    name: 'Super Mario Odyssey',
    image: 'https://upload.wikimedia.org/wikipedia/en/8/8d/Super_Mario_Odyssey.jpg',
    synopsis: 'Mario viaja por reinos coloridos para salvar a Princesa Peach.',
    genre: 'Plataforma',
    release: '2017',
  },
  {
    name: 'Overwatch 2',
    image: 'https://upload.wikimedia.org/wikipedia/en/4/4d/Overwatch_2_cover_art.jpg',
    synopsis: 'Heróis se enfrentam em batalhas competitivas em equipe.',
    genre: 'Tiro em equipe',
    release: '2022',
  },
  {
    name: 'Final Fantasy VII Remake',
    image: 'https://upload.wikimedia.org/wikipedia/en/5/5e/Final_Fantasy_VII_Remake_box_art.jpg',
    synopsis: 'Cloud e os Avalanche lutam contra a corporação Shinra.',
    genre: 'RPG de ação',
    release: '2020',
  },
  {
    name: 'Halo Infinite',
    image: 'https://upload.wikimedia.org/wikipedia/en/0/0e/Halo_Infinite.png',
    synopsis: 'Master Chief enfrenta o Banished em um novo ringworld.',
    genre: 'Tiro em primeira pessoa',
    release: '2021',
  },
]

function Home() {
  const [query, setQuery] = useState('')
  const filteredGames = games.filter((game) =>
    game.name.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-black text-white flex flex-col items-center p-4">
        <img src="/logo-text.svg" alt="Infogamers logo" className="h-16 mb-2" />
        <input
          type="text"
          placeholder="Buscar jogos..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full max-w-md p-2 rounded text-black"
        />
      </header>
      <main className="p-4 max-w-6xl mx-auto">
        <img src="/cover.svg" alt="Capa Infogamers" className="w-full mb-6 rounded" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredGames.map((game) => (
            <div key={game.name} className="border rounded shadow p-4 flex flex-col">
              <img
                src={game.image}
                alt={game.name}
                className="w-full h-40 object-cover mb-2 rounded"
              />
              <h2 className="font-bold text-lg mb-1">{game.name}</h2>
              <p className="text-sm mb-2">{game.synopsis}</p>
              <p className="text-xs text-gray-600">Gênero: {game.genre}</p>
              <p className="text-xs text-gray-600">Lançamento: {game.release}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export const Route = createFileRoute('/')({
  component: Home,
})

