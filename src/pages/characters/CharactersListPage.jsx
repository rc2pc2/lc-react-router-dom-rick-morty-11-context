import CharacterListCard from "../../components/CharacterListCard";
import { useFavourites } from "../../contexts/FavouriteContext";

export default function CharactersListPage({ characters, page, prevPage, nextPage }) {
    const { addFavouriteCard, removeFavouriteCard, isFavouriteCard } = useFavourites();

    return (
        <main className="container">
            <header>
                <section className="pagination">

                    <h1>Database Personaggi</h1>
                    <section className="pagination">
                        <button
                            className="btn btn-secondary pagination-button"
                            onClick={prevPage}
                            disabled={page === 1}
                        >
                            ← Precedente
                        </button>

                        <span className="pagination-info">Pagina {page}</span>

                        <button
                            className="btn btn-secondary pagination-button"
                            onClick={nextPage}
                        >
                            Successiva →
                        </button>
                    </section>
                </section>
            </header>


            <section className="characters">
                {characters.map(character => (
                    <CharacterListCard
                        key={character.id}
                        character={character}
                        addFavouriteCard={addFavouriteCard}
                        removeFavouriteCard={removeFavouriteCard}
                        isFavouriteCard={isFavouriteCard}
                    />
                ))}
            </section>
        </main>
    );
}

