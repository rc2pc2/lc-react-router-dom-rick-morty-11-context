import { useState, useEffect } from "react";
import axios from "axios";
import { BrowserRouter, Routes, Route } from "react-router-dom";


import { CountProvider } from './contexts/CountContext';
import DefaultLayout from "./layouts/DefaultLayout";
import HomePage from "./pages/HomePage";
import NotFound from "./pages/NotFound";
import CharactersListPage from "./pages/characters/CharactersListPage";
import CharacterDetailPage from "./pages/characters/CharacterDetailPage";
import AboutPage from "./pages/AboutPage";

export default function App() {
  const [favouriteCards, setFavouriteCards] = useState([]);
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

  const addFavouriteCard = id => {
    setFavouriteCards((oldFavourites) =>
      oldFavourites.includes(id) ? oldFavourites : [...oldFavourites, id]
      // if (oldFavourites.includes(id)) {
      //   return oldFavourites;
      // } else {
      //   return [...oldFavourites, id]
      // }
    )
  }

  const removeFavouriteCard = id => {
    setFavouriteCards((oldFavourites) =>
      oldFavourites.includes(id) ? oldFavourites.filter((favouriteId) => favouriteId !== id) : oldFavourites)
  }

  const isFavouriteCard = id => favouriteCards.includes(id);

  return (
    <CountProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route path="/" element={<HomePage
              characters={characters}
              favouriteCards={favouriteCards}
              addFavouriteCard={addFavouriteCard}
              removeFavouriteCard={removeFavouriteCard}
              isFavouriteCard={isFavouriteCard}
            />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/characters" element={< CharactersListPage
              characters={characters}
              page={page}
              prevPage={prevPage}
              nextPage={nextPage}
              addFavouriteCard={addFavouriteCard}
              removeFavouriteCard={removeFavouriteCard}
              isFavouriteCard={isFavouriteCard}

            />} />
            <Route path="/characters/:id" element={< CharacterDetailPage
              addFavouriteCard={addFavouriteCard}
              removeFavouriteCard={removeFavouriteCard}
              isFavouriteCard={isFavouriteCard}
            />} />
            <Route path="*" element={< NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CountProvider>
  )
}
