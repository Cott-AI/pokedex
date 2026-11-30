import useAudio from './Audio';

const Body = ({ pokemon, activeAbility, fetchAbilityDetails }) => {
  const [playing, toggle] = useAudio(pokemon?.cries?.latest, 0.2);

  const typeColors = {
    fire: '#F08030',
    water: '#6890F0',
    grass: '#78C850',
    electric: '#F8D030',
    ice: '#98D8D8',
    fighting: '#C03028',
    poison: '#A040A0',
    ground: '#E0C068',
    flying: '#A890F0',
    psychic: '#F85888',
    bug: '#A8B820',
    rock: '#B8A038',
    ghost: '#705898',
    dragon: '#7038F8',
    dark: '#705848',
    steel: '#B8B8D0',
    fairy: '#EE99AC',
    normal: '#A8A878',
  };

  const types = pokemon.types.map((t) => t.type.name);
  const colors = types.map((t) => typeColors[t]);

  const background =
    colors.length > 1
      ? `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`
      : colors[0];

  return (
    <div className="pokemonData" style={{ background }}>
      <h2>
        {pokemon.name} #{pokemon.id}{' '}
      </h2>
      <div className="spriteContainer">
        <img src={pokemon.sprites.front_default} alt={pokemon.name} />

        <img src={pokemon.sprites.front_shiny} alt={`${pokemon.name} shiny`} />
        {pokemon.sprites.front_female && (
          <img
            src={pokemon.sprites.front_female}
            alt={`${pokemon.name} female`}
          />
        )}
        {pokemon.sprites.front_shiny_female && (
          <img
            src={pokemon.sprites.front_shiny_female}
            alt={`${pokemon.name} female shiny`}
          />
        )}
      </div>
      <div className="statistics">
        <p>Types: {types.join(', ')}</p>
        <ul>
          {pokemon.stats.map((statObj, index) => (
            <li key={index}>
              {statObj.stat.name}: {statObj.base_stat}
            </li>
          ))}
        </ul>
        <div>
          <p>Height: {(pokemon.height / 10).toFixed(2)} m</p>
          <p>Weight: {(pokemon.weight / 10).toFixed(1)} kg</p>
        </div>
      </div>
      <div className="abilities">
        <ul>
          {pokemon.abilities.map((abObj, index) => (
            <li className="abilityList" key={index}>
              <button
                className="abilityButton"
                onClick={() => fetchAbilityDetails(abObj.ability.url)}
              >
                {abObj.ability.name}
              </button>
              {activeAbility?.name === abObj.ability.name && (
                <div className="abilityDetails">
                  <p>
                    <strong>Effect:</strong> {activeAbility.effect}
                  </p>
                  <p>
                    <strong>Pokemon:</strong> {activeAbility.pokemon.join(', ')}
                  </p>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div className="cryButton">
        <button onClick={toggle}>{playing ? 'Stop cry' : 'Play cry'}</button>
      </div>
    </div>
  );
};

export default Body;
