import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { fetchPokemonList, fetchPokemonByName } from './api/pokemon.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// fetchPokemonList(10, 0)
//   .then((data) => console.log('Pokemon List:', data))
//   .catch((error) => console.error('Error fetching Pokemon list:', error));

// fetchPokemonByName('Charizard')
//   .then((p) => console.log("Pokemon", p.name, p.id))
//   .catch((error) => console.error('Error fetching Pokemon:', error));