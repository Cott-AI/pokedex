const Search = ({
  newFilter,
  handlePokemonSearch,
  pokemonList,
  handleSubmit,
}) => {
  return (
    <form onSubmit={handleSubmit}>
      <input
        value={newFilter}
        onChange={handlePokemonSearch}
        placeholder="Search Pokemon..."
        list="suggestions"
      />
      <datalist id="suggestions">
        {Object.values(pokemonList).map((pokemon) => (
          <option key={pokemon.url} value={pokemon.name} />
        ))}
      </datalist>
      <input type="submit" value="Search" />
    </form>
  );
};

export default Search;
