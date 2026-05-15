import { useState } from 'react'
import PokemonList from './components/pokemonList'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <PokemonList />
    </div>
    </>
  )
}

export default App
