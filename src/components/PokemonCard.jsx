const PokemonCard = ({pokemon}) => {
    return(
        <div className="bg-white rounded-xl shadow-md p-4 text-center hover:scale-105 transition">
            <img
                src={pokemon.sprites.front_shiny}
                alt={pokemon.name}
                className="w-24 h-24 mx-auto"
            />
            <h2 className="text-xl font-bold capitalize mt-2 text-gray-950">{pokemon.name}</h2>
            <p className="text-gray-500">Base Experience: {pokemon.base_experience}</p>
        </div>
    )
}

export default PokemonCard;