import pokemonService from './services/pokemon';
import Footer from './components/Footer';
import Header from './components/Header';
import Body from './components/Body';
import { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [pokemonList, setPokemonList] = useState([]);
  const [newFilter, setNewFilter] = useState('');
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [pokemonId, setPokemonId] = useState(1);
  const [prevName, setPrevName] = useState('');
  const [nextName, setNextName] = useState('');
  const [activeAbility, setActiveAbility] = useState(null);

  useEffect(() => {
    pokemonService.getAll().then((data) => {
      setPokemonList(data.results);
    });
  }, []);

  useEffect(() => {
    pokemonService
      .getOne(pokemonId)
      .then((current) => {
        setSelectedPokemon(current);
        if (pokemonId > 1) {
          pokemonService
            .getOne(pokemonId - 1)
            .then((prev) => setPrevName(prev.name));
        } else {
          setPrevName('');
        }
        if (pokemonId < 1025) {
          pokemonService
            .getOne(pokemonId + 1)
            .then((next) => setNextName(next.name));
        } else {
          setNextName('');
        }
      })
      .catch((error) => {
        console.error(error);
      });
  }, [pokemonId]);

  const handlePokemonSearch = (event) => {
    setNewFilter(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (newFilter) {
      pokemonService
        .getOne(newFilter)
        .then((pokemon) => {
          setSelectedPokemon(pokemon);
          setPokemonId(pokemon.id);
        })
        .catch((error) => {
          console.error('Error fetching pokemon:', error);
        });
    }
  };

  const fetchAbilityDetails = (url) => {
    if (activeAbility?.url === url) {
      setActiveAbility(null);
      return;
    }
    pokemonService
      .getAbility(url)
      .then((data) => {
        const effectEntry = data.effect_entries.find(
          (e) => e.language.name === 'en'
        );
        const effect = effectEntry ? effectEntry.effect : 'No effect found';

        const pokemonList = data.pokemon.map((p) => p.pokemon.name);

        setActiveAbility({
          url,
          name: data.name,
          effect,
          pokemon: pokemonList,
        });
      })
      .catch((error) => {
        console.error('Error fetching ability details', error);
      });
  };

  return (
    <div className="appContainer">
      <Header
        newFilter={newFilter}
        handlePokemonSearch={handlePokemonSearch}
        pokemonList={pokemonList}
        handleSubmit={handleSubmit}
      />
      {selectedPokemon && (
        <Body
          pokemon={selectedPokemon}
          activeAbility={activeAbility}
          fetchAbilityDetails={fetchAbilityDetails}
        />
      )}
      <Footer
        pokemonId={pokemonId}
        setPokemonId={setPokemonId}
        prevName={prevName}
        nextName={nextName}
      />
    </div>
  );
};

export default App;
