import { Link } from "react-router-dom";
import { useFavourites } from "../contexts/FavouriteContext";

export default function CharacterListCard({ character }) {

    const { addFavouriteCard, removeFavouriteCard, isFavouriteCard } = useFavourites();

    // @ funzione che controlli se sono favourite oppure no
    const isFavourite = isFavouriteCard(character.id);

    // @ funzione che gestisca il click sul cuore
    const toggleFavourite = () => {
        if (isFavourite) {
            removeFavouriteCard(character.id)
        } else {
            addFavouriteCard(character.id)
        }
    }

    const statusClass = character.status === 'Alive' ? 'status-alive'
        : character.status === 'Dead' ? 'status-dead'
            : 'status-unknown';

    return (
        <article className='character character-list'>
            <div className="character-image">
                <img src={character.image} alt={`Ritratto di ${character.name}`} />
            </div>

            <div className="character-info">
                <div className="character-header">
                    <div className="card-header-heading">
                        <h2 className="character-name">
                            {character.name}
                        </h2>
                        <button
                            className={isFavourite ? 'heart-button is-active' : 'heart-button'}
                            onClick={toggleFavourite}
                        >
                            <svg className='heart-icon' viewBox="0 0 24 24">
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                            </svg>
                        </button>

                    </div>
                    <span className="status-wrapper">
                        <span className={`status-indicator ${statusClass}`}></span>
                        {character.status} - {character.species}
                    </span>

                </div>
                <div className="character-list-preview">
                    <div className="info-group">
                        <span className="info-label">Ultima posizione:</span>
                        <span className="info-value">{character.location?.name}</span>
                    </div>
                    <Link to={`/characters/${character.id}`} className="btn">
                        Dettagli completi
                    </Link>
                </div>
            </div>
        </article>
    );
}