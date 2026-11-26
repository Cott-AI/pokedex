const Footer = ({ pokemonId, setPokemonId, prevName, nextName }) => {
  return (
    <footer>
      <div className="pokemonButton">
        {prevName && (
          <button
            disabled={pokemonId <= 1}
            onClick={() => setPokemonId(pokemonId - 1)}
          >
            ← {prevName}
          </button>
        )}
      </div>
      <div className="pokemonButton">
        {nextName && (
          <button onClick={() => setPokemonId(pokemonId + 1)}>
            {nextName} →
          </button>
        )}
      </div>
    </footer>
  );
};

export default Footer;
