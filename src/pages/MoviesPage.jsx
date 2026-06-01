import { useState } from 'react'
import { movies as initialMovies } from '../utils/movies'

function MoviesPage() {
    const [movies, setMovies] = useState(initialMovies)
    const [title, setTitle] = useState('')
    const [director, setDirector] = useState('')
    const [genre, setGenre] = useState('')
    const [watched, setWatched] = useState(false)
    const [error, setError] = useState('')

    function handleAdd() {
        if (!title.trim() || !director.trim()) {
            setError('Title and director are required!')
            return
        }
        setError('')
        const newMovie = { id: Date.now(), title, director, genre, watched }
        setMovies([...movies, newMovie])
        setTitle('')
        setDirector('')
        setGenre('')
        setWatched(false)
    }

    function handleToggle(id) {
        setMovies(movies.map(m => m.id === id ? { ...m, watched: !m.watched } : m))
    }

    function handleDelete(id) {
        setMovies(movies.filter(m => m.id !== id))
    }

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">Movies</h1>

            <div className="bg-gray-100 p-4 rounded-lg mb-6">
                <h2 className="text-xl font-bold mb-3">Add Movie</h2>
                {error && <p className="text-red-500 mb-2">{error}</p>}
                <input className="border p-2 rounded mr-2 mb-2" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
                <input className="border p-2 rounded mr-2 mb-2" placeholder="Director" value={director} onChange={e => setDirector(e.target.value)} />
                <input className="border p-2 rounded mr-2 mb-2" placeholder="Genre" value={genre} onChange={e => setGenre(e.target.value)} />
                <label className="mr-4">
                    <input type="checkbox" checked={watched} onChange={e => setWatched(e.target.checked)} className="mr-1" />
                    Watched
                </label>
                <button onClick={handleAdd} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    Add
                </button>
            </div>

            <div className="grid gap-4">
                {movies.map(movie => (
                    <div key={movie.id} className="bg-white border rounded-lg p-4 shadow flex justify-between items-start">
                        <div>
                            <h2 className="text-xl font-bold">{movie.title}</h2>
                            <p className="text-gray-600">Director: {movie.director}</p>
                            <p className="text-gray-600">Genre: {movie.genre}</p>
                            <p className={movie.watched ? "text-green-600" : "text-red-500"}>
                                {movie.watched ? "✅ Watched" : "❌ Not Watched"}
                            </p>
                        </div>
                        <div className="flex flex-col gap-2">
                            <button onClick={() => handleToggle(movie.id)} className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">
                                Toggle Watched
                            </button>
                            <button onClick={() => handleDelete(movie.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MoviesPage