import PokemonList from "./pages/pokemon/list/_PokemonList";
import { GlobalStyles } from "./styles/GlobalStyles";
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div>
      <GlobalStyles />
      <Routes>
        <Route path="/" element={<PokemonList />} />
      </Routes>
    </div>
  );
}

export default App;
