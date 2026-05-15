import {useEffect, useState} from 'react'
import PokemonCard from './PokemonCard'
import { getPokemones } from '../services/pokeApp'

const PokemonList = () => {
    const [pokemones, setPokemones] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [baseExperience, setBaseExperience] = useState('')

    const filtrarPokemones = pokemones.filter((pokemon) => {
        const matchesName = pokemon.name.toLowerCase().includes(search.toLowerCase())
        const matchesBaseExperience = baseExperience === ''
            ? true
            : pokemon.base_experience >= Number(baseExperience)

        return matchesName && matchesBaseExperience
    })
    useEffect(() => {
        const fetchData = async () =>{
            try {
                const data = await getPokemones();
                setPokemones(data);
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [])

    if(loading)
        return(
            <div>
                Cargando pokemones...
            </div>
        )
    return(
        <div className='grid grid-cols-2 gap-4'>
            <input
                type="text"
                placeholder="Buscar pokemones..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
                type="number"
                placeholder="Buscar por experiencia base"
                value={baseExperience}
                onChange={(e) => setBaseExperience(e.target.value)}
                className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className='grid grid-cols-2 gap-4'>
                {filtrarPokemones.map((pokemon) => (
                    <PokemonCard key={pokemon.id} pokemon={pokemon}/>
                ))}
            </div>
        </div>
    )
}

export default PokemonList;