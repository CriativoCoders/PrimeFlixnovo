import React, { useEffect, useState } from 'react';

const API_KEY = '6fa6600';

function Home() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('star wars');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}`)
      .then(res => res.json())
      .then(data => {
        if (data.Response === "True") {
          setMovies(data.Search);
        } else {
          setMovies([]);
        }
        setLoading(false);
      })
      .catch(() => {
        setMovies([]);
        setLoading(false);
      });
  }, [searchTerm]);

  return (
    <div>
      <h1>Catálogo API</h1>
      <input 
        type="text" 
        placeholder="Buscar filmes..." 
        value={searchTerm} 
        onChange={e => setSearchTerm(e.target.value)} 
        style={{ padding: '8px', width: '300px', marginBottom: '20px' }}
      />
      {loading && <p>Carregando...</p>}
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {movies.map(movie => (
          <div key={movie.imdbID} style={{ margin: 10, border: '1px solid #ccc', padding: 10, width: 200 }}>
            <img 
              src={movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/200x300?text=Sem+Imagem'} 
              alt={movie.Title} 
              style={{ width: '100%' }} 
            />
            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>
            <p>{movie.Type}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
