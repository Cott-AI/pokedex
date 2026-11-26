import Search from './Search';

const Header = ({
  newFilter,
  handlePokemonSearch,
  pokemonList,
  handleSubmit,
}) => {
  return (
    <div className="headerContainer">
      <h1>Pokedex</h1>
      <Search
        newFilter={newFilter}
        handlePokemonSearch={handlePokemonSearch}
        pokemonList={pokemonList}
        handleSubmit={handleSubmit}
      />
    </div>
  );
};

export default Header;
