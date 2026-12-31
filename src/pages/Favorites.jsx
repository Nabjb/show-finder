import { useState } from "react"
import { Link } from "react-router-dom"

export default function Favorites(){

const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem("favorites")) || [])

function removeFavorite(id){
    const updated = favorites.filter(fav => fav.id !== id)
    setFavorites(updated)
    localStorage.setItem("favorites", JSON.stringify(updated))
}

if(favorites.length === 0){
    return(
        <div className="favorites">
            <h1>Favorites</h1>
            <p className="subtitle">No favorites yet. <Link to="/">Search for a show</Link> and add some.</p>
        </div>
    )
}

    return(
        <div className="favorites">
            <h1>Favorites</h1>
            <div className="results">
                {favorites.map(fav => (
                    <div key={fav.id} className="card">
                        <Link to={`/show/${fav.id}`}>
                            {fav.image
                                ? <img src={fav.image} alt={fav.name} />
                                : <div className="no-image">No image</div>}
                            <h3>{fav.name}</h3>
                            <p>{fav.premiered?.slice(0, 4)}</p>
                        </Link>
                        <button onClick={() => removeFavorite(fav.id)}>Remove</button>
                    </div>
                ))}
            </div>
        </div>
    )
}
