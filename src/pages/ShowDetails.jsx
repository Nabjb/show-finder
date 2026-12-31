import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"

export default function ShowDetails(){

const { id } = useParams()
const [show, setShow] = useState(null)
const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem("favorites")) || [])

useEffect(() => {
    fetch(`https://api.tvmaze.com/shows/${id}`)
    .then(res => res.json())
    .then(data => setShow(data))
}, [id])

useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites))
}, [favorites])

if(!show) return <p className="loading">Loading...</p>

const isFavorite = favorites.some(fav => fav.id === show.id)

function toggleFavorite(){
    if(isFavorite){
        setFavorites(favorites.filter(fav => fav.id !== show.id))
    }else{
        setFavorites([...favorites, {
            id: show.id,
            name: show.name,
            image: show.image?.medium,
            premiered: show.premiered
        }])
    }
}

    return(
        <div className="details">
            <Link to="/" className="back">← Back</Link>

            <div className="details-content">
                {show.image?.original && <img src={show.image.original} alt={show.name} />}

                <div className="details-info">
                    <h1>{show.name}</h1>
                    <p className="meta">
                        {show.premiered?.slice(0, 4)} · {show.language} · ⭐ {show.rating?.average ?? "N/A"}
                    </p>
                    <p className="genres">{show.genres.join(", ")}</p>
                    <p className="summary">{show.summary?.replace(/<[^>]+>/g, "")}</p>
                    <button onClick={toggleFavorite}>
                        {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                    </button>
                </div>
            </div>
        </div>
    )
}
