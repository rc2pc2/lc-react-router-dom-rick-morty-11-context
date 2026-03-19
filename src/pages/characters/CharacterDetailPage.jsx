import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CharacterDetailCard from "../../components/CharacterDetailCard";
import { useFavourites } from "../../contexts/FavouriteContext";

export default function CharacterDetailPage() {
    const { id } = useParams();
    const [character, setCharacter] = useState();
    const navigate = useNavigate();
    const { favouriteCards, addFavouriteCard, removeFavouriteCard, isFavouriteCard } = useFavourites();


    function fetchCharacter() {
        axios.get(`https://rickandmortyapi.com/api/character/${id}`)
            .then(response => setCharacter(response.data))
            .catch(error => {
                navigate("/characters")
            })
    }

    useEffect(() => {
        fetchCharacter()
        // alert(id);
    }, []);

    return (
        <main className="container">
            {character ? (
                <>
                    <h1>
                        Single Character Page : {character.name}, {character.species},  {character.status}
                    </h1>

                    <CharacterDetailCard
                        character={character}
                        addFavouriteCard={addFavouriteCard}
                        removeFavouriteCard={removeFavouriteCard}
                        isFavouriteCard={isFavouriteCard}
                    />
                </>

            ) :
                (
                    <p>
                        Loading  character...
                    </p>
                )}

        </main>
    );
}

