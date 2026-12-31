import { useState } from "react"
import { Link } from "react-router-dom"

export default function Home(){

const [text, setText] = useState(() => sessionStorage.getItem("searchText") || "")
const [result, setResult] = useState(() => JSON.parse(sessionStorage.getItem("searchResults")) || [])
const [loading, setLoading] = useState(false)
const [error, setError] = useState("")

function searchShow(e){
    e.preventDefault()
    if(!text.trim()) return
    setLoading(true)
    setError("")
    fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(text)}`)
    .then(res => res.json())
    .then(data => {
        setResult(data)
        setLoading(false)
        if(data.length === 0) setError("No shows found. Try another name.")
        sessionStorage.setItem("searchText", text)
        sessionStorage.setItem("searchResults", JSON.stringify(data))
    })
}

    return(
        <div className="home">
            <h1>Show Finder</h1>
            <p className="subtitle">Search any TV show and save your favorites.</p>

            <form onSubmit={searchShow} className="search-form">
                <input
                id="search"
                type="search"
                placeholder="Search for a show..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                ></input>
                <button type="submit">Search</button>
            </form>

            {loading && <p className="loading">Loading...</p>}
            {error && <p className="error">{error}</p>}

            <div className="results">
                {result.map(item => (
                    <Link to={`/show/${item.show.id}`} key={item.show.id} className="card">
                        {item.show.image?.medium
                            ? <img src={item.show.image.medium} alt={item.show.name} />
                            : <div className="no-image">No image</div>}
                        <h3>{item.show.name}</h3>
                        <p>{item.show.premiered?.slice(0, 4)}</p>
                    </Link>
                ))}
            </div>
        </div>
    )
}
