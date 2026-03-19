import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";

import { FavouriteProvider } from "./contexts/FavouriteContext";
import DefaultLayout from "./layouts/DefaultLayout";
import HomePage from "./pages/HomePage";
import NotFound from "./pages/NotFound";
import CharactersListPage from "./pages/characters/CharactersListPage";
import CharacterDetailPage from "./pages/characters/CharacterDetailPage";
import AboutPage from "./pages/AboutPage";

export default function App() {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchCharacters(page)
  }, [page]);

  function fetchCharacters(currentPage) {
    axios.get(`https://rickandmortyapi.com/api/character?page=${currentPage}`)
      .then(response => setCharacters(response.data.results))
      .catch(error => console.warn(error))
  }

  function nextPage() {
    setPage(() => setPage(page + 1));
  }

  function prevPage() {
    if (page > 1) {
      setPage(() => setPage(page - 1));
    }
  }

  return (
    <FavouriteProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route path="/" element={<HomePage characters={characters} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/characters" element={< CharactersListPage
              characters={characters}
              page={page}
              prevPage={prevPage}
              nextPage={nextPage}
            />} />
            <Route path="/characters/:id" element={< CharacterDetailPage />} />
            <Route path="*" element={< NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </FavouriteProvider>
  )
}
