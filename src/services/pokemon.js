import axios from 'axios';

const baseUrl = 'https://pokeapi.co/api/v2/pokemon/';

const getAll = () => {
  const request = axios.get(`${baseUrl}?limit=1025&offset=0`);
  return request.then((response) => response.data);
};

const getOne = (query) => {
  const request = axios.get(`${baseUrl}${query}`);
  return request.then((response) => response.data);
};

const getAbility = (url) => {
  const request = axios.get(url);
  return request.then((response) => response.data);
};

export default { getAll, getOne, getAbility };
