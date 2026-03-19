import CharacterListCard from "../components/CharacterListCard";
import { useFavourites } from "../contexts/FavouriteContext";

export default function HomePage({ characters }) {
    const { favouriteCards, addFavouriteCard, removeFavouriteCard, isFavouriteCard } = useFavourites();
    const favouriteCharacters = characters.filter(singleCharacter => favouriteCards.includes(singleCharacter.id))

    return (
        <section className="hero-section">
            <div className="hero-content">
                <h1 className="hero-title">
                    <br />
                    <span className="text-accent">Rick and Morty</span>
                    <br />
                </h1>

                {
                    favouriteCards.length === 0 ?
                        (
                            <p className="hero-subtitle">
                                La lista dei tuoi favoriti e' vuota
                            </p>
                        ) :
                        (
                            <>
                                <p className="hero-subtitle">
                                    Ecco la lista dei tuoi favoriti
                                </p>
                                <section className="characters">
                                    {favouriteCharacters.map(character => (
                                        <CharacterListCard
                                            key={character.id}
                                            character={character}
                                            addFavouriteCard={addFavouriteCard}
                                            removeFavouriteCard={removeFavouriteCard}
                                            isFavouriteCard={isFavouriteCard}
                                        />
                                    ))}
                                </section>
                            </>
                        )
                }
                {/* 
                <div className="hero-actions">
                    <Link to="/characters" className="btn btn-large">
                        Inizia l'esplorazione
                    </Link>
                    <a
                        href="https://rickandmortyapi.com/"
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary btn-large"
                    >
                        Documentazione API
                    </a>
                </div> */}
            </div>
        </section>
    );
}