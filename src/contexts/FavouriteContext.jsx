import { createContext, useContext, useState } from "react";

const FavouriteContext = createContext();

const FavouriteProvider = ({ children }) => {
    const [favouriteCards, setFavouriteCards] = useState([]);

    const addFavouriteCard = id => {
        setFavouriteCards((oldFavourites) =>
            oldFavourites.includes(id) ? oldFavourites : [...oldFavourites, id]
        )
    }

    const removeFavouriteCard = id => {
        setFavouriteCards((oldFavourites) =>
            oldFavourites.includes(id) ? oldFavourites.filter((favouriteId) => favouriteId !== id) : oldFavourites)
    }

    const isFavouriteCard = id => favouriteCards.includes(id);

    const value = {
        favouriteCards,
        addFavouriteCard,
        removeFavouriteCard,
        isFavouriteCard
    }

    return (
        <FavouriteContext.Provider value={value}>
            {children}
        </FavouriteContext.Provider>
    );
}

const useFavourites = () => {
    const context = useContext(FavouriteContext);
    return context;
}

export { FavouriteProvider, useFavourites }